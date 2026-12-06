import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, unlinkSync,
  writeFileSync,
} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const PATTERNS_DIR = path.join(ROOT, 'patterns');
export const RESULTS_DIR = path.join(ROOT, 'results');
const TEMPLATE_DIR = path.join(ROOT, 'harness', 'workspace-template');
const LAB_NODE_MODULES = path.join(ROOT, 'node_modules');

export const VARIANTS = ['implicit', 'explicit'] as const;
export type Variant = (typeof VARIANTS)[number];

export const SUITES = ['core', 'monorepo'] as const;
export type Suite = (typeof SUITES)[number];

type PerVariant<T> = Partial<Record<Variant, T>>;

export interface PatternMeta {
  title: string;
  /** `core`: one small package. `monorepo`: a multi-package npm workspace. */
  suite: Suite;
  risk: string;
  humanAdvantage: string;
  agentDifficulty: string;
  /** Files the agent is told not to edit; checked by hash. */
  protectedFiles: string[] | PerVariant<string[]>;
  /** Shell commands run once when the workspace is created, e.g. an initial build. */
  setup?: PerVariant<string[]>;
  /** Shell commands a CI pipeline would run before the tests, e.g. clean build or codegen. */
  ci?: PerVariant<string[]>;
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

/** Accepts `01`, `1`, a suite name (`core`, `monorepo`), or part of a directory name. Empty = all. */
export function selectPatterns(selectors: string[]): Pattern[] {
  const all = listPatterns();
  if (selectors.length === 0) return all;
  const picked = new Map<string, Pattern>();
  for (const sel of selectors) {
    let found: Pattern[];
    if ((SUITES as readonly string[]).includes(sel)) found = all.filter((p) => p.meta.suite === sel);
    else if (/^\d+$/.test(sel)) found = all.filter((p) => p.name.startsWith(sel.padStart(2, '0') + '-'));
    else found = all.filter((p) => p.name.includes(sel));
    if (found.length === 0) throw new Error(`No pattern matches "${sel}"`);
    for (const p of found) picked.set(p.name, p);
  }
  return [...picked.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function protectedFilesFor(pattern: Pattern, variant: Variant): string[] {
  const files = pattern.meta.protectedFiles;
  return Array.isArray(files) ? files : (files[variant] ?? []);
}

// ---------------------------------------------------------------------------
// Workspaces
// ---------------------------------------------------------------------------

function readJson(file: string): any {
  return JSON.parse(readFileSync(file, 'utf8'));
}

/** Directories of the npm workspace packages declared in the workspace's root package.json. */
function workspacePackageDirs(ws: string): string[] {
  const globs: string[] = readJson(path.join(ws, 'package.json')).workspaces ?? [];
  const dirs: string[] = [];
  for (const glob of globs) {
    if (glob.endsWith('/*')) {
      const parent = path.join(ws, glob.slice(0, -2));
      if (!existsSync(parent)) continue;
      for (const name of readdirSync(parent).sort()) {
        if (existsSync(path.join(parent, name, 'package.json'))) dirs.push(path.join(parent, name));
      }
    } else if (existsSync(path.join(ws, glob, 'package.json'))) {
      dirs.push(path.join(ws, glob));
    }
  }
  return dirs;
}

/**
 * Links every workspace package into node_modules under its package name, the way
 * `npm install` does for npm workspaces. Safe to call again after packages were added.
 */
export function linkWorkspacePackages(ws: string): void {
  const nm = path.join(ws, 'node_modules');
  if (!existsSync(nm) || lstatSync(nm).isSymbolicLink()) return;
  for (const dir of workspacePackageDirs(ws)) {
    const name: string | undefined = readJson(path.join(dir, 'package.json')).name;
    if (!name) continue;
    const link = path.join(nm, name);
    mkdirSync(path.dirname(link), { recursive: true });
    const stat = lstatSync(link, { throwIfNoEntry: false });
    if (stat?.isSymbolicLink()) unlinkSync(link);
    else if (stat) continue;
    symlinkSync(dir, link, 'dir');
  }
}

function installNodeModules(ws: string): void {
  const nm = path.join(ws, 'node_modules');
  const isMonorepo = Array.isArray(readJson(path.join(ws, 'package.json')).workspaces);
  if (!isMonorepo) {
    symlinkSync(LAB_NODE_MODULES, nm, 'dir');
    return;
  }
  // A real node_modules directory: third-party packages point at the lab's install,
  // workspace packages point at their folders inside the workspace.
  mkdirSync(nm);
  for (const entry of readdirSync(LAB_NODE_MODULES)) {
    symlinkSync(path.join(LAB_NODE_MODULES, entry), path.join(nm, entry));
  }
  linkWorkspacePackages(ws);
}

/**
 * Builds an isolated workspace for one pattern variant, outside the repository so an
 * agent working in it cannot see the other variant, the solutions or the hidden tests.
 */
export async function prepareWorkspace(pattern: Pattern, variant: Variant): Promise<string> {
  const ws = mkdtempSync(path.join(os.tmpdir(), `arl-${pattern.name.slice(0, 2)}-${variant}-`));
  cpSync(TEMPLATE_DIR, ws, { recursive: true });
  cpSync(path.join(pattern.dir, variant), ws, { recursive: true });
  mkdirSync(path.join(ws, 'test'), { recursive: true });
  cpSync(path.join(pattern.dir, 'baseline.test.ts'), path.join(ws, 'test', 'baseline.test.ts'));
  installNodeModules(ws);

  const gitignore = path.join(ws, '.gitignore');
  const existing = existsSync(gitignore) ? readFileSync(gitignore, 'utf8').trimEnd() + '\n' : '';
  writeFileSync(gitignore, `${existing}node_modules\n`);

  const setup = await runCommands(ws, pattern.meta.setup?.[variant] ?? []);
  if (!setup.passed) throw new Error(`Workspace setup failed for ${pattern.name} [${variant}]:\n${setup.output}`);
  return ws;
}

function overlay(pattern: Pattern, kind: 'solution' | 'trap', variant: Variant, ws: string): void {
  cpSync(path.join(pattern.dir, kind, variant), ws, { recursive: true });
}

export const applySolution = (pattern: Pattern, variant: Variant, ws: string) => overlay(pattern, 'solution', variant, ws);
export const applyTrap = (pattern: Pattern, variant: Variant, ws: string) => overlay(pattern, 'trap', variant, ws);

export function hasTrap(pattern: Pattern, variant: Variant): boolean {
  return existsSync(path.join(pattern.dir, 'trap', variant));
}

/**
 * Puts the hidden acceptance tests in place and restores the visible baseline tests,
 * so an agent cannot pass by editing or deleting the tests it was given.
 */
export function installTests(pattern: Pattern, ws: string): void {
  mkdirSync(path.join(ws, 'test'), { recursive: true });
  cpSync(path.join(pattern.dir, 'baseline.test.ts'), path.join(ws, 'test', 'baseline.test.ts'));
  cpSync(path.join(pattern.dir, 'acceptance.test.ts'), path.join(ws, 'test', 'acceptance.test.ts'));
}

export function removeWorkspace(ws: string): void {
  rmSync(ws, { recursive: true, force: true });
}

// ---------------------------------------------------------------------------
// Running things
// ---------------------------------------------------------------------------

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
    child.stdin.on('error', () => {});
    child.stdin.end(opts.input ?? '');
    child.on('error', (error) => {
      if (timer) clearTimeout(timer);
      resolve({ code: null, stdout, stderr: stderr + String(error), ms: Date.now() - started, timedOut });
    });
    child.on('close', (code) => {
      if (timer) clearTimeout(timer);
      resolve({ code, stdout, stderr, ms: Date.now() - started, timedOut });
    });
  });
}

const bin = (name: string) => path.join(LAB_NODE_MODULES, '.bin', name);

export interface StepResult {
  passed: boolean;
  output: string;
}

/** Runs shell commands in the workspace (with the lab's tool binaries on PATH); stops at the first failure. */
export async function runCommands(ws: string, commands: string[]): Promise<StepResult> {
  let output = '';
  for (const command of commands) {
    const r = await run(command, [], {
      cwd: ws,
      shell: true,
      timeoutMs: 180_000,
      env: { PATH: `${path.join(LAB_NODE_MODULES, '.bin')}${path.delimiter}${process.env.PATH ?? ''}` },
    });
    output += `$ ${command}\n${r.stdout}${r.stderr}`;
    if (r.code !== 0) return { passed: false, output: output.trim() };
  }
  return { passed: true, output: output.trim() };
}

export interface TestOutcome {
  passed: boolean;
  numPassed: number;
  numFailed: number;
  failures: string[];
}

export async function runTestFile(ws: string, file: string): Promise<TestOutcome> {
  const out = path.join(ws, `.vitest-${path.basename(file)}.json`);
  const r = await run(bin('vitest'), ['run', file, '--reporter=json', `--outputFile=${out}`], { cwd: ws, timeoutMs: 120_000 });
  if (!existsSync(out)) {
    const detail = (r.stderr || r.stdout).trim().split('\n').slice(0, 3).join(' ');
    return { passed: false, numPassed: 0, numFailed: 0, failures: [`vitest produced no report${detail ? `: ${detail}` : ''}`] };
  }
  const report = readJson(out);
  rmSync(out);
  const failures: string[] = [];
  for (const suite of report.testResults ?? []) {
    if (suite.status === 'failed' && (suite.assertionResults ?? []).length === 0) {
      failures.push(String(suite.message ?? 'test file failed to load').split('\n')[0]);
    }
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

export async function typecheck(ws: string): Promise<StepResult> {
  const r = await run(bin('tsc'), ['--noEmit', '-p', 'tsconfig.json'], { cwd: ws, timeoutMs: 120_000 });
  return { passed: r.code === 0, output: (r.stdout + r.stderr).trim() };
}

export interface Score {
  ci: StepResult;
  typecheck: StepResult;
  baseline: TestOutcome;
  acceptance: TestOutcome;
}

/**
 * Scores a workspace the way a CI pipeline would: fresh links for workspace packages,
 * the pattern's CI steps (clean build, codegen...), then type-check and both test files.
 */
export async function scoreWorkspace(pattern: Pattern, variant: Variant, ws: string): Promise<Score> {
  installTests(pattern, ws);
  linkWorkspacePackages(ws);
  const ci = await runCommands(ws, pattern.meta.ci?.[variant] ?? []);
  return {
    ci,
    typecheck: await typecheck(ws),
    baseline: await runTestFile(ws, 'test/baseline.test.ts'),
    acceptance: await runTestFile(ws, 'test/acceptance.test.ts'),
  };
}

export const scorePassed = (s: Score) => s.ci.passed && s.typecheck.passed && s.baseline.passed && s.acceptance.passed;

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
