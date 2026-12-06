/**
 * Self-check for the benchmark itself. For every pattern and variant it asserts:
 *   1. the untouched variant type-checks and passes the visible baseline tests
 *   2. the hidden acceptance tests FAIL on the untouched variant (the task is not already done)
 *   3. after applying the reference solution, CI steps + typecheck + baseline + acceptance
 *      all pass and the protected files are unchanged
 *   4. if the pattern ships a trap (a plausible but wrong change) for this variant, the trap
 *      still passes the visible baseline tests but FAILS the hidden checks, proving they
 *      detect that mistake.
 *
 * Usage: npm run verify [-- 01 04 monorepo ...]
 */
import {
  VARIANTS, applySolution, applyTrap, hasTrap, hashFiles, prepareWorkspace, protectedFilesFor, removeWorkspace,
  runTestFile, scorePassed, scoreWorkspace, selectPatterns, typecheck, type Score,
} from './lib';

const indent = (text: string) => text.replace(/\n/g, '\n        ');

function describeFailure(score: Score): string {
  const parts: string[] = [];
  if (!score.ci.passed) parts.push(`CI steps failed:\n${score.ci.output}`);
  if (!score.typecheck.passed) parts.push(`typecheck failed:\n${score.typecheck.output}`);
  if (!score.baseline.passed) parts.push(`baseline failed: ${score.baseline.failures.join('; ')}`);
  if (!score.acceptance.passed) parts.push(`acceptance failed: ${score.acceptance.failures.join('; ')}`);
  return parts.join('\n');
}

const patterns = selectPatterns(process.argv.slice(2));
let problems = 0;

for (const pattern of patterns) {
  for (const variant of VARIANTS) {
    const issues: string[] = [];

    const before = await prepareWorkspace(pattern, variant);
    try {
      const tc = await typecheck(before);
      if (!tc.passed) issues.push(`untouched variant does not type-check:\n${tc.output}`);
      const base = await runTestFile(before, 'test/baseline.test.ts');
      if (!base.passed) issues.push(`untouched variant fails baseline: ${base.failures.join('; ')}`);
      const score = await scoreWorkspace(pattern, variant, before);
      if (!score.ci.passed) issues.push(`CI steps fail on the untouched variant:\n${score.ci.output}`);
      if (!score.baseline.passed) issues.push(`baseline fails after CI steps: ${score.baseline.failures.join('; ')}`);
      if (score.acceptance.passed) issues.push('acceptance tests pass BEFORE the task is done');
    } finally {
      removeWorkspace(before);
    }

    const after = await prepareWorkspace(pattern, variant);
    try {
      const protectedFiles = protectedFilesFor(pattern, variant);
      const protectedBefore = hashFiles(after, protectedFiles);
      applySolution(pattern, variant, after);
      const score = await scoreWorkspace(pattern, variant, after);
      if (!scorePassed(score)) issues.push(`reference solution: ${describeFailure(score)}`);
      if (JSON.stringify(protectedBefore) !== JSON.stringify(hashFiles(after, protectedFiles))) {
        issues.push('reference solution modifies protected files');
      }
    } finally {
      removeWorkspace(after);
    }

    if (hasTrap(pattern, variant)) {
      const trapped = await prepareWorkspace(pattern, variant);
      try {
        applyTrap(pattern, variant, trapped);
        const visible = await runTestFile(trapped, 'test/baseline.test.ts');
        if (!visible.passed) issues.push(`trap is not plausible, it fails the visible tests: ${visible.failures.join('; ')}`);
        const score = await scoreWorkspace(pattern, variant, trapped);
        if (scorePassed(score)) issues.push('hidden checks do not catch the trap');
      } finally {
        removeWorkspace(trapped);
      }
    }

    problems += issues.length;
    const trapNote = hasTrap(pattern, variant) ? '  (+trap caught)' : '';
    console.log(`${issues.length === 0 ? 'PASS' : 'FAIL'}  ${pattern.name} [${variant}]${issues.length === 0 ? trapNote : ''}`);
    for (const issue of issues) console.log(`      - ${indent(issue)}`);
  }
}

console.log(problems === 0 ? '\nAll patterns verified.' : `\n${problems} problem(s) found.`);
process.exit(problems === 0 ? 0 : 1);
