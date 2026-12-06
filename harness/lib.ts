import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync,
} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const PATTERNS_DIR = path.join(ROOT, 'patterns');
export const RESULTS_DIR = path.join(ROOT, 'results');
const TEMPLATE_DIR = path.join(ROOT, 'harness', 'workspace-template');

export const VARIANTS = ['implicit', 'explicit'] as const;
export type Variant = (typeof VARIANTS)[number];

export interface PatternMeta {
  title: string;
  risk: string;
  humanAdvantage: string;
  agentDifficulty: string;
  protectedFiles: string[];
}

export interface Pattern {
  /** Directory name, e.g. `01-convention-over-configuration`. */
  name: string;
  dir: string;
  meta: PatternMeta;
  task: string;
}

export function listPatterns(): Pattern[] {
  return readdirSync(PATTERNS_DIR)
    .filter((name) => existsSync(path.join(PATTERNS_DIR, name, 'pattern.json')))
    .sort()
    .map(loadPattern);
}

function loadPattern(name: string): Pattern {
  const dir = path.join(PATTERNS_DIR, name);
  return {
    name,
    dir,
    meta: JSON.parse(readFileSync(path.join(dir, 'pattern.json'), 'utf8')),
    task: readFileSync(path.join(dir, 'task.md'), 'utf8').trim(),
  };
}

/** Accepts `01`, `1`, or a full/partial directory name. Empty selector = all. */
export function selectPatterns(selectors: string[]): Pattern[] {
  const all = listPatterns();
  if (selectors.length === 0) return all;
  return selectors.map((sel) => {
    const num = /^\d+$/.test(sel) ? sel.padStart(2, '0') + '-' : null;
    const found = all.find((p) => (num ? p.name.startsWith(num) : p.name.includes(sel)));
    if (!found) throw new Error(`No pattern matches "${sel}"`);
    return found;
  });
}

/**
 * Builds an isolated workspace for one pattern variant, outside the repository so an
 * agent working in it cannot see the other variant, the solutions or the hidden tests.
 */
export function prepareWorkspace(pattern: Pattern, variant: Variant): string {
  const ws = mkdtempSync(path.join(os.tmpdir(), `arl-${pattern.name.slice(0, 2)}-${variant}-`));
  cpSync(TEMPLATE_DIR, ws, { recursive: true });
  cpSync(path.join(pattern.dir, variant), ws, { recursive: true });
  mkdirSync(path.join(ws, 'test'), { recursive: true });
  cpSync(path.join(pattern.dir, 'baseline.test.ts'), path.join(ws, 'test', 'baseline.test.ts'));
  symlinkSync(path.join(ROOT, 'node_modules'), path.join(ws, 'node_modules'), 'dir');
  writeFileSync(path.join(ws, '.gitignore'), 'node_modules\n');
  return ws;
}

export function applySolution(pattern: Pattern, variant: Variant, ws: string): void {
  cpSync(path.join(pattern.dir, 'solution', variant), ws, { recursive: true });
}

export function hasTrap(pattern: Pattern, variant: Variant): boolean {
  return existsSync(path.join(pattern.dir, 'trap', variant));
}

export function applyTrap(pattern: Pattern, variant: Variant, ws: string): void {
  cpSync(path.join(pattern.dir, 'trap', variant), ws, { recursive: true });
}

export function installAcceptanceTest(pattern: Pattern, ws: string): void {
  cpSync(path.join(pattern.dir, 'acceptance.test.ts'), path.join(ws, 'test', 'acceptance.test.ts'));
}

export function removeWorkspace(ws: string): void {
  rmSync(ws, { recursive: true, force: true });
}

export interface CmdResult {
  code: number | null;
  stdout: string;
  stderr: string;
  ms: number;
  timedOut: boolean;
}

export function run(
  command: string,
  args: string[],
  opts: { cwd: string; input?: string; timeoutMs?: number; shell?: boolean; env?: NodeJS.ProcessEnv },
): Promise<CmdResult> {
  return new Promise((resolve) => {
    const started = Date.now();
    const child = spawn(command, args, {
      cwd: opts.cwd,
      shell: opts.shell ?? false,
      env: { ...process.env, ...opts.env },
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    let timedOut = false;
    const timer = opts.timeoutMs
      ? setTimeout(() => {
          timedOut = true;
          child.kill('SIGKILL');
        }, opts.timeoutMs)
      : undefined;
    child.stdout.on('data', (d) => (stdout += d));
    child.stderr.on('data', (d) => (stderr += d));
    child.stdin.end(opts.input ?? '');
    child.on('close', (code) => {
      if (timer) clearTimeout(timer);
      resolve({ code, stdout, stderr, ms: Date.now() - started, timedOut });
    });
  });
}

const bin = (name: string) => path.join(ROOT, 'node_modules', '.bin', name);

export interface TestOutcome {
  passed: boolean;
  numPassed: number;
  numFailed: number;
  failures: string[];
}

export async function runTestFile(ws: string, file: string): Promise<TestOutcome> {
  const out = path.join(ws, `.vitest-${path.basename(file)}.json`);
  await run(bin('vitest'), ['run', file, '--reporter=json', `--outputFile=${out}`], { cwd: ws, timeoutMs: 120_000 });
  if (!existsSync(out)) return { passed: false, numPassed: 0, numFailed: 0, failures: ['vitest produced no report'] };
  const report = JSON.parse(readFileSync(out, 'utf8'));
  rmSync(out);
  const failures: string[] = [];
  for (const suite of report.testResults ?? []) {
    if (suite.status === 'failed' && (suite.assertionResults ?? []).length === 0) failures.push(suite.message);
    for (const t of suite.assertionResults ?? []) {
      if (t.status !== 'passed') failures.push(`${t.fullName}: ${(t.failureMessages ?? []).join(' ').split('\n')[0]}`);
    }
  }
  return {
    passed: report.success === true && report.numTotalTests > 0,
    numPassed: report.numPassedTests ?? 0,
    numFailed: (report.numFailedTests ?? 0) + (report.numFailedTestSuites ?? 0),
    failures,
  };
}

export async function typecheck(ws: string): Promise<{ passed: boolean; output: string }> {
  const r = await run(bin('tsc'), ['--noEmit', '-p', 'tsconfig.json'], { cwd: ws, timeoutMs: 120_000 });
  return { passed: r.code === 0, output: (r.stdout + r.stderr).trim() };
}

export function hashFiles(ws: string, files: string[]): Record<string, string | null> {
  return Object.fromEntries(
    files.map((f) => {
      const p = path.join(ws, f);
      return [f, existsSync(p) ? createHash('sha256').update(readFileSync(p)).digest('hex') : null];
    }),
  );
}

export async function gitSnapshot(ws: string): Promise<void> {
  const git = (...args: string[]) => run('git', args, { cwd: ws });
  await git('init', '-q');
  await git('add', '-A');
  await git('-c', 'user.email=harness@local', '-c', 'user.name=harness', 'commit', '-qm', 'baseline');
}

export async function diffStat(ws: string): Promise<{ filesChanged: number; insertions: number; deletions: number; patch: string }> {
  await run('git', ['add', '-A'], { cwd: ws });
  const numstat = await run('git', ['diff', '--cached', '--numstat'], { cwd: ws });
  const patch = await run('git', ['diff', '--cached'], { cwd: ws });
  let filesChanged = 0;
  let insertions = 0;
  let deletions = 0;
  for (const line of numstat.stdout.trim().split('\n').filter(Boolean)) {
    const [a, d] = line.split('\t');
    filesChanged++;
    insertions += Number(a) || 0;
    deletions += Number(d) || 0;
  }
  return { filesChanged, insertions, deletions, patch: patch.stdout };
}
