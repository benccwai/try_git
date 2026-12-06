The paytable of the table-driven engine is the obvious place: it is data, the engine's own
test covers it, and every local run goes through it because the flag is on in development.
After the change `npm test` is green.

In production the flag `win-engine-v2` is only rolled out to two of the three operators
(`packages/flags/rollouts/production.json`). The third is still served by the legacy
evaluator, which has its own copy of the scatter pays in an `if` chain.
