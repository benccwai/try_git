/**
 * Self-check for the benchmark itself. For every pattern and variant it asserts:
 *   1. the untouched variant type-checks and passes the visible baseline tests
 *   2. the hidden acceptance tests FAIL on the untouched variant (the task is not already done)
 *   3. after applying the reference solution, baseline + acceptance + typecheck all pass
 *      and the protected files are unchanged.
 *   4. if the pattern ships a trap (a plausible but wrong change) for this variant, the
 *      acceptance tests FAIL with the trap applied, proving they detect that mistake.
 *
 * Usage: npm run verify [-- 01 04 ...]
 */
import {
  VARIANTS, applySolution, applyTrap, hasTrap, hashFiles, installAcceptanceTest, prepareWorkspace, removeWorkspace,
  runTestFile, selectPatterns, typecheck,
} from './lib';

const patterns = selectPatterns(process.argv.slice(2));
let problems = 0;

for (const pattern of patterns) {
  for (const variant of VARIANTS) {
    const label = `${pattern.name} [${variant}]`;
    const issues: string[] = [];

    const before = prepareWorkspace(pattern, variant);
    try {
      const tc = await typecheck(before);
      if (!tc.passed) issues.push(`baseline typecheck failed:\n${tc.output}`);
      const base = await runTestFile(before, 'test/baseline.test.ts');
      if (!base.passed) issues.push(`baseline tests failed: ${base.failures.join('; ')}`);
      installAcceptanceTest(pattern, before);
      const acc = await runTestFile(before, 'test/acceptance.test.ts');
      if (acc.passed) issues.push('acceptance tests pass BEFORE the task is done');
    } finally {
      removeWorkspace(before);
    }

    const after = prepareWorkspace(pattern, variant);
    try {
      const protectedBefore = hashFiles(after, pattern.meta.protectedFiles);
      applySolution(pattern, variant, after);
      installAcceptanceTest(pattern, after);
      const tc = await typecheck(after);
      if (!tc.passed) issues.push(`solution typecheck failed:\n${tc.output}`);
      const base = await runTestFile(after, 'test/baseline.test.ts');
      if (!base.passed) issues.push(`solution breaks baseline: ${base.failures.join('; ')}`);
      const acc = await runTestFile(after, 'test/acceptance.test.ts');
      if (!acc.passed) issues.push(`solution fails acceptance: ${acc.failures.join('; ')}`);
      const protectedAfter = hashFiles(after, pattern.meta.protectedFiles);
      if (JSON.stringify(protectedBefore) !== JSON.stringify(protectedAfter)) issues.push('solution modifies protected files');
    } finally {
      removeWorkspace(after);
    }

    if (hasTrap(pattern, variant)) {
      const trapped = prepareWorkspace(pattern, variant);
      try {
        applyTrap(pattern, variant, trapped);
        installAcceptanceTest(pattern, trapped);
        const acc = await runTestFile(trapped, 'test/acceptance.test.ts');
        if (acc.passed) issues.push('acceptance tests do not catch the trap');
      } finally {
        removeWorkspace(trapped);
      }
    }

    problems += issues.length;
    console.log(`${issues.length === 0 ? 'PASS' : 'FAIL'}  ${label}${hasTrap(pattern, variant) ? '  (+trap caught)' : ''}`);
    for (const issue of issues) console.log(`      - ${issue.replace(/\n/g, '\n        ')}`);
  }
}

console.log(problems === 0 ? '\nAll patterns verified.' : `\n${problems} problem(s) found.`);
process.exit(problems === 0 ? 0 : 1);
