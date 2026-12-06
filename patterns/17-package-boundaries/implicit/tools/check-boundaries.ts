/**
 * Package boundary check. CI runs it next to the tests: `npm run lint:boundaries`.
 *
 * A package may only be used through its package name. Importing a file inside another
 * package, by a deep path or by a relative path, is a violation.
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WORKSPACE_DIRS = ['packages', 'services'];

/** Violations that existed when this check was introduced. Never add to this list. */
const GRANDFATHERED = new Set<string>([
  'services/rgs/src/receipts.ts -> @studio/wallet-client/src/internal/money',
]);

const IMPORT = /(?:\bfrom\s+|\bimport\s*\(\s*|\brequire\s*\(\s*|^\s*import\s+)['"]([^'"]+)['"]/gm;

function sourceFiles(dir: string): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...sourceFiles(full));
    else if (/\.(ts|tsx|mts|cts|js|mjs|cjs)$/.test(entry.name)) files.push(full);
  }
  return files;
}

const violations: string[] = [];

for (const workspaceDir of WORKSPACE_DIRS) {
  for (const entry of readdirSync(path.join(ROOT, workspaceDir), { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const packageRoot = path.join(ROOT, workspaceDir, entry.name);

    for (const file of sourceFiles(packageRoot)) {
      for (const match of readFileSync(file, 'utf8').matchAll(IMPORT)) {
        const specifier = match[1];
        const deepImport = /^@studio\/[^/]+\/.+/.test(specifier);
        const leavesPackage =
          specifier.startsWith('.') &&
          path.relative(packageRoot, path.resolve(path.dirname(file), specifier)).startsWith('..');
        if (!deepImport && !leavesPackage) continue;

        const violation = `${path.relative(ROOT, file).split(path.sep).join('/')} -> ${specifier}`;
        if (!GRANDFATHERED.has(violation)) violations.push(violation);
      }
    }
  }
}

if (violations.length > 0) {
  console.error('Package boundary violations:');
  for (const violation of violations) console.error(`  ${violation}`);
  console.error('\nUse other packages through their package name only, see CONTRIBUTING.md.');
  process.exit(1);
}

console.log('Package boundaries OK');
