/**
 * Aggregates trial results into a side-by-side comparison of implicit vs explicit.
 *
 * Usage: npm run report [-- results/<run-dir> ...]   (default: every run under results/)
 * Writes the markdown table to stdout and to results/REPORT.md.
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { RESULTS_DIR } from './lib';

interface Result {
  pattern: string;
  title: string;
  variant: 'implicit' | 'explicit';
  agent: string;
  success: boolean;
  numTurns: number | null;
  costUsd: number | null;
  wallClockMs: number;
  outputTokens: number | null;
  diff: { insertions: number; deletions: number };
}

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

const mean = (xs: (number | null)[]) => {
  const v = xs.filter((x): x is number => typeof x === 'number');
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
};
const fmt = (x: number | null, digits = 1, prefix = '') => (x == null ? '–' : `${prefix}${x.toFixed(digits)}`);

const args = process.argv.slice(2);
const dirs = args.length ? args : existsSync(RESULTS_DIR) ? [RESULTS_DIR] : [];
const results = collect(dirs);
if (results.length === 0) {
  console.error('No results found. Run `npm run trial` first.');
  process.exit(1);
}

const agents = [...new Set(results.map((r) => r.agent))];
const patterns = [...new Set(results.map((r) => r.pattern))].sort();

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

const lines: string[] = [];
for (const agent of agents) {
  const mine = results.filter((r) => r.agent === agent);
  lines.push(`## Agent: \`${agent}\``, '');
  lines.push('| Pattern | Implicit pass | Explicit pass | Turns (I / E) | Cost (I / E) | Time s (I / E) | Lines changed (I / E) |');
  lines.push('| --- | --- | --- | --- | --- | --- | --- |');
  const totals = { implicit: [] as Result[], explicit: [] as Result[] };
  for (const pattern of patterns) {
    const i = mine.filter((r) => r.pattern === pattern && r.variant === 'implicit');
    const e = mine.filter((r) => r.pattern === pattern && r.variant === 'explicit');
    if (i.length + e.length === 0) continue;
    totals.implicit.push(...i);
    totals.explicit.push(...e);
    const si = stats(i);
    const se = stats(e);
    const title = (i[0] ?? e[0]).title;
    lines.push(
      `| ${pattern.slice(0, 2)} ${title} | ${si.pass}/${si.n} | ${se.pass}/${se.n} | ${fmt(si.turns)} / ${fmt(se.turns)} | ${fmt(si.cost, 3, '$')} / ${fmt(se.cost, 3, '$')} | ${fmt(si.secs, 0)} / ${fmt(se.secs, 0)} | ${fmt(si.lines, 0)} / ${fmt(se.lines, 0)} |`,
    );
  }
  const ti = stats(totals.implicit);
  const te = stats(totals.explicit);
  lines.push(
    `| **All** | **${ti.pass}/${ti.n}** | **${te.pass}/${te.n}** | ${fmt(ti.turns)} / ${fmt(te.turns)} | ${fmt(ti.cost, 3, '$')} / ${fmt(te.cost, 3, '$')} | ${fmt(ti.secs, 0)} / ${fmt(te.secs, 0)} | ${fmt(ti.lines, 0)} / ${fmt(te.lines, 0)} |`,
    '',
  );
}

const report = `# Agent readability results\n\nI = implicit (human-friendly pattern), E = explicit (agent-friendly alternative).\nPass = hidden acceptance + baseline + typecheck pass and protected files untouched.\n\n${lines.join('\n')}`;
console.log(report);
if (existsSync(RESULTS_DIR)) writeFileSync(path.join(RESULTS_DIR, 'REPORT.md'), report);
