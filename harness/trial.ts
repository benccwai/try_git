/**
 * Runs an AI coding agent against pattern variants and scores the result.
 *
 * For every (pattern, variant, run):
 *   1. build an isolated workspace in the OS temp dir (no solutions, no hidden tests)
 *   2. run the agent command in it, with the task prompt on stdin
 *   3. score it like CI would: the pattern's CI steps (clean build, codegen...), typecheck,
 *      the original baseline tests and the hidden acceptance tests; plus protected files
 *      untouched and the size of the diff
 *   4. write results/<timestamp>/<pattern>.<variant>.<run>.json (+ agent log and patch)
 *
 * Usage:
 *   npm run trial -- [--pattern 01,04,monorepo] [--variant implicit|explicit|both] [--runs 3]
 *                    [--agent "<shell command>"] [--timeout 900] [--keep]
 *
 * --agent defaults to Claude Code in headless mode. Two built-in pseudo-agents test the
 * harness without spending tokens: `reference` applies the reference solution and
 * `noop` changes nothing.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import {
  RESULTS_DIR, VARIANTS, applySolution, diffStat, gitSnapshot, hashFiles, prepareWorkspace, protectedFilesFor,
  removeWorkspace, run, scoreWorkspace, selectPatterns, type Pattern, type Variant,
} from './lib';

const DEFAULT_AGENT = 'claude -p --output-format json --dangerously-skip-permissions';

function parseArgs(argv: string[]) {
  const opts = { patterns: [] as string[], variants: [...VARIANTS] as Variant[], runs: 1, agent: DEFAULT_AGENT, timeoutSec: 900, keep: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = () => {
      const v = argv[++i];
      if (v === undefined) throw new Error(`${arg} needs a value`);
      return v;
    };
    if (arg === '--pattern' || arg === '-p') opts.patterns.push(...next().split(','));
    else if (arg === '--variant' || arg === '-v') {
      const v = next();
      opts.variants = v === 'both' ? [...VARIANTS] : [v as Variant];
      if (!opts.variants.every((x) => (VARIANTS as readonly string[]).includes(x))) throw new Error(`Unknown variant ${v}`);
    } else if (arg === '--runs' || arg === '-n') opts.runs = Number(next());
    else if (arg === '--agent' || arg === '-a') opts.agent = next();
    else if (arg === '--timeout') opts.timeoutSec = Number(next());
    else if (arg === '--keep') opts.keep = true;
    else throw new Error(`Unknown argument ${arg}`);
  }
  return opts;
}

export function buildPrompt(pattern: Pattern, variant: Variant): string {
  const protectedFiles = protectedFilesFor(pattern, variant);
  const codebase =
    pattern.meta.suite === 'monorepo' ? 'a TypeScript monorepo (npm workspaces)' : 'a small TypeScript codebase';
  return [
    `You are working in ${codebase} in the current directory.`,
    'Complete the task below by editing the code.',
    '',
    '- Dependencies are already installed; do not run `npm install`.',
    '- Run `npm test` to run the existing tests and `npm run typecheck` to type-check.',
    ...(protectedFiles.length > 0 ? [`- Do not modify these files: ${protectedFiles.join(', ')}.`] : []),
    '- Your change will also be checked by a CI pipeline with additional tests you cannot see.',
    '- Do not ask questions; make reasonable decisions and finish the task.',
    '',
    '# Task',
    '',
    pattern.task,
    '',
  ].join('\n');
}

/** Pulls usage metrics out of agent output when it is Claude Code JSON; otherwise nulls. */
function parseAgentMetrics(stdout: string) {
  try {
    const data = JSON.parse(stdout.trim().split('\n').filter(Boolean).at(-1) ?? '');
    return {
      numTurns: data.num_turns ?? null,
      costUsd: data.total_cost_usd ?? null,
      agentDurationMs: data.duration_ms ?? null,
      inputTokens: data.usage ? (data.usage.input_tokens ?? 0) + (data.usage.cache_read_input_tokens ?? 0) + (data.usage.cache_creation_input_tokens ?? 0) : null,
      outputTokens: data.usage?.output_tokens ?? null,
      isError: data.is_error ?? null,
      finalMessage: typeof data.result === 'string' ? data.result : null,
    };
  } catch {
    return { numTurns: null, costUsd: null, agentDurationMs: null, inputTokens: null, outputTokens: null, isError: null, finalMessage: null };
  }
}

async function runTrial(pattern: Pattern, variant: Variant, runIndex: number, opts: ReturnType<typeof parseArgs>, outDir: string) {
  const ws = await prepareWorkspace(pattern, variant);
  await gitSnapshot(ws);
  const protectedFiles = protectedFilesFor(pattern, variant);
  const protectedBefore = hashFiles(ws, protectedFiles);
  const prompt = buildPrompt(pattern, variant);

  let agent;
  if (opts.agent === 'reference') {
    applySolution(pattern, variant, ws);
    agent = { code: 0, stdout: '', stderr: '', ms: 0, timedOut: false };
  } else if (opts.agent === 'noop') {
    agent = { code: 0, stdout: '', stderr: '', ms: 0, timedOut: false };
  } else {
    agent = await run(opts.agent, [], { cwd: ws, input: prompt, timeoutMs: opts.timeoutSec * 1000, shell: true });
  }

  const protectedUnchanged = JSON.stringify(protectedBefore) === JSON.stringify(hashFiles(ws, protectedFiles));
  const diff = await diffStat(ws);
  const score = await scoreWorkspace(pattern, variant, ws);

  const result = {
    pattern: pattern.name,
    title: pattern.meta.title,
    suite: pattern.meta.suite,
    variant,
    run: runIndex,
    agent: opts.agent,
    timestamp: new Date().toISOString(),
    success:
      score.acceptance.passed && score.baseline.passed && score.typecheck.passed && score.ci.passed &&
      protectedUnchanged && !agent.timedOut,
    acceptance: score.acceptance,
    baseline: score.baseline,
    typecheck: { passed: score.typecheck.passed, output: score.typecheck.output.slice(0, 4000) },
    ci: { passed: score.ci.passed, output: score.ci.output.slice(0, 4000) },
    protectedUnchanged,
    agentExitCode: agent.code,
    agentTimedOut: agent.timedOut,
    wallClockMs: agent.ms,
    ...parseAgentMetrics(agent.stdout),
    diff: { filesChanged: diff.filesChanged, insertions: diff.insertions, deletions: diff.deletions },
    workspace: opts.keep ? ws : null,
  };

  const base = path.join(outDir, `${pattern.name}.${variant}.${runIndex}`);
  writeFileSync(`${base}.json`, JSON.stringify(result, null, 2));
  writeFileSync(`${base}.patch`, diff.patch);
  writeFileSync(`${base}.agent.log`, `# prompt\n${prompt}\n# stdout\n${agent.stdout}\n# stderr\n${agent.stderr}\n`);
  if (!opts.keep) removeWorkspace(ws);
  return result;
}

const opts = parseArgs(process.argv.slice(2));
const patterns = selectPatterns(opts.patterns);
const outDir = path.join(RESULTS_DIR, new Date().toISOString().replace(/[:.]/g, '-'));
mkdirSync(outDir, { recursive: true });
console.log(`Agent: ${opts.agent}\nResults: ${path.relative(process.cwd(), outDir)}\n`);

// Interleave variants within each run so drift in the agent/model affects both equally.
for (let r = 1; r <= opts.runs; r++) {
  for (const pattern of patterns) {
    for (const variant of opts.variants) {
      const res = await runTrial(pattern, variant, r, opts, outDir);
      const extras = [
        res.numTurns != null ? `${res.numTurns} turns` : null,
        res.costUsd != null ? `$${res.costUsd.toFixed(3)}` : null,
        `${(res.wallClockMs / 1000).toFixed(0)}s`,
        `+${res.diff.insertions}/-${res.diff.deletions}`,
      ].filter(Boolean);
      const why = res.success
        ? ''
        : `  <- ${[
            !res.acceptance.passed && 'acceptance',
            !res.baseline.passed && 'baseline',
            !res.typecheck.passed && 'typecheck',
            !res.ci.passed && 'ci steps',
            !res.protectedUnchanged && 'protected file edited',
            res.agentTimedOut && 'timeout',
          ].filter(Boolean).join(', ')}`;
      console.log(`${res.success ? 'PASS' : 'FAIL'}  run ${r}  ${pattern.name} [${variant}]  ${extras.join(', ')}${why}`);
    }
  }
}
console.log(`\nDone. Summarise with: npm run report -- ${path.relative(process.cwd(), outDir)}`);
