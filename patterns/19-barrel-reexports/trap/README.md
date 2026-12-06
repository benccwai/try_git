The games call `calculateWin`. Searching for that name finds
`packages/math/src/legacy/calculateWin.ts`: a function with exactly that name, its own test,
and a loop that stops one reel early. Fixing it and adding a test for five of a kind gives a
green test run.

Nothing calls that function. The barrel of `@studio/math` ends with
`export { evaluateWays as calculateWin } from './ways/evaluator'`, which takes precedence over
the `export *` that would otherwise expose the legacy one. The code the games run is
`evaluateWays`, and it has the same off-by-one.
