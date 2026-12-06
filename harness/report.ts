/**
 * Aggregates trial results into a side-by-side comparison of implicit vs explicit.
 *
 * Usage: npm run report [-- results/<run-dir> ...]   (default: every run under results/)
 * Writes the markdown table to stdout and to results/REPORT.md.
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { RESULTS_DIR, SUITES, type Suite } from './lib';

interface Check {
  passed: boolean;
}

interface Result {
  pattern: string;
  title: string;
  /** Missing in results written before suites existed. */
  suite?: Suite;
  variant: 'implicit' | 'explicit';
  agent: string;
  success: boolean;
  acceptance?: Check;
  baseline?: Check;
  typecheck?: Check;
  ci?: Check;
  protectedUnchanged?: boolean;
  agentTimedOut?: boolean;
  numTurns: number | null;
  costUsd: number | null;
  wallClockMs: number;
  outputTokens: number | null;
  diff: { insertions: number; deletions: number };
}

const SUITE_TITLES: Record<Suite, string> = {
  core: 'Core suite: patterns inside one codebase',
  monorepo: 'Monorepo suite: patterns across packages',
};

function collect(dirs: string[]): Result[] {
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const p = path.join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (name.endsWith('.json')) files.push(p);
    }
  };
  dirs.forEach(walk);
  return files.map((f) => JSON.parse(readFileSync(f, 'utf8')) as Result).filter((r) => r.pattern && r.variant);
}

const suiteOf = (r: Result): Suite => r.suite ?? (Number(r.pattern.slice(0, 2)) > 10 ? 'monorepo' : 'core');

const mean = (xs: (number | null)[]) => {
  const v = xs.filter((x): x is number => typeof x === 'number');
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
};
const fmt = (x: number | null, digits = 1, prefix = '') => (x == null ? '–' : `${prefix}${x.toFixed(digits)}`);

/** Which checks the failed runs tripped over, e.g. "acceptance ×2, ci ×1". */
function failedChecks(rs: Result[]): string {
  const counts = new Map<string, number>();
  const add = (reason: string) => counts.set(reason, (counts.get(reason) ?? 0) + 1);
  for (const r of rs.filter((x) => !x.success)) {
    if (r.acceptance?.passed === false) add('acceptance');
    if (r.baseline?.passed === false) add('baseline');
    if (r.typecheck?.passed === false) add('typecheck');
    if (r.ci?.passed === false) add('ci');
    if (r.protectedUnchanged === false) add('protected');
    if (r.agentTimedOut) add('timeout');
  }
  return counts.size ? [...counts].map(([reason, n]) => `${reason} ×${n}`).join(', ') : '–';
}

function stats(rs: Result[]) {
  return {
    n: rs.length,
    pass: rs.filter((r) => r.success).length,
    turns: mean(rs.map((r) => r.numTurns)),
    cost: mean(rs.map((r) => r.costUsd)),
    secs: mean(rs.map((r) => r.wallClockMs / 1000)),
    lines: mean(rs.map((r) => r.diff.insertions + r.diff.deletions)),
  };
}

function row(label: string, implicit: Result[], explicit: Result[], bold = false): string {
  const si = stats(implicit);
  const se = stats(explicit);
  const b = (text: string) => (bold ? `**${text}**` : text);
  return [
    '',
    b(label),
    b(`${si.pass}/${si.n}`),
    b(`${se.pass}/${se.n}`),
    `${fmt(si.turns)} / ${fmt(se.turns)}`,
    `${fmt(si.cost, 3, '$')} / ${fmt(se.cost, 3, '$')}`,
    `${fmt(si.secs, 0)} / ${fmt(se.secs, 0)}`,
    `${fmt(si.lines, 0)} / ${fmt(se.lines, 0)}`,
    `${failedChecks(implicit)} / ${failedChecks(explicit)}`,
    '',
  ].join(' | ').trim();
}

const args = process.argv.slice(2);
const dirs = args.length ? args : existsSync(RESULTS_DIR) ? [RESULTS_DIR] : [];
const results = collect(dirs);
if (results.length === 0) {
  console.error('No results found. Run `npm run trial` first.');
  process.exit(1);
}

const of = (rs: Result[], variant: Result['variant']) => rs.filter((r) => r.variant === variant);

const lines: string[] = [];
for (const agent of [...new Set(results.map((r) => r.agent))]) {
  const mine = results.filter((r) => r.agent === agent);
  lines.push(`## Agent: \`${agent}\``, '');

  for (const suite of SUITES) {
    const inSuite = mine.filter((r) => suiteOf(r) === suite);
    if (inSuite.length === 0) continue;

    lines.push(`### ${SUITE_TITLES[suite]}`, '');
    lines.push('| Pattern | Implicit pass | Explicit pass | Turns (I / E) | Cost (I / E) | Time s (I / E) | Lines changed (I / E) | Failed checks (I / E) |');
    lines.push('| --- | --- | --- | --- | --- | --- | --- | --- |');
    for (const pattern of [...new Set(inSuite.map((r) => r.pattern))].sort()) {
      const runs = inSuite.filter((r) => r.pattern === pattern);
      lines.push(row(`${pattern.slice(0, 2)} ${runs[0].title}`, of(runs, 'implicit'), of(runs, 'explicit')));
    }
    lines.push(row(`All of ${suite}`, of(inSuite, 'implicit'), of(inSuite, 'explicit'), true), '');
  }

  if (new Set(mine.map(suiteOf)).size > 1) {
    lines.push('### Both suites', '');
    lines.push('| | Implicit pass | Explicit pass | Turns (I / E) | Cost (I / E) | Time s (I / E) | Lines changed (I / E) | Failed checks (I / E) |');
    lines.push('| --- | --- | --- | --- | --- | --- | --- | --- |');
    lines.push(row('All patterns', of(mine, 'implicit'), of(mine, 'explicit'), true), '');
  }
}

const report = [
  '# Agent readability results',
  '',
  'I = implicit (human-friendly pattern), E = explicit (agent-friendly alternative).',
  'Pass = CI steps, typecheck, baseline tests and hidden acceptance tests all pass, and the protected files are untouched.',
  'Failed checks counts, over the failed runs, which of those checks failed (a run can fail several).',
  '',
  lines.join('\n'),
].join('\n');
console.log(report);
if (existsSync(RESULTS_DIR)) writeFileSync(path.join(RESULTS_DIR, 'REPORT.md'), report);
