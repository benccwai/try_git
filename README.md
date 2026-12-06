# Agent Readability Lab

An experiment harness for one question:

> Do patterns that are **human-friendly** (rely on convention, inference and framework
> knowledge) make **AI coding agents** worse at changing code than **explicit**
> alternatives do?

Each pattern is implemented twice, as two codebases with the same behaviour and the same API:

| Variant    | Meaning                                                                     |
| ---------- | --------------------------------------------------------------------------- |
| `implicit` | The human-friendly pattern: behaviour you have to infer or go and find      |
| `explicit` | The agent-friendly alternative: behaviour visible where the code is changed |

An agent gets **the same task prompt** for both variants. Its work is then scored with
**the same hidden acceptance tests**. Any difference in pass rate, turns, cost or diff size
comes from how the code is structured.

There are two suites of ten patterns each, 40 codebases in total.

## Core suite: patterns inside one codebase

| #  | Pattern                       | What the task is                     | The trap in the implicit variant                                                                     | Explicit alternative                    |
| -- | ----------------------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------- | --------------------------------------- |
| 01 | Convention over configuration | Add a `jackpot` feature              | Loader auto-discovers `*Feature.ts`, needs a **default** export, derives the id from the filename    | Typed `GameFeature` + explicit list     |
| 02 | Fluent builder                | Add a `deluxe` preset                | Presets share one **mutable** builder; copying the existing style leaks features into other presets  | Full declarative config object          |
| 03 | Service locator               | Make the bonus work without audio    | Audio is fetched from a global registry in **three** places, two of them inside helper modules       | Dependencies passed to the constructor  |
| 04 | Event bus                     | Fix balance missing the 3× multiplier | Outcome depends on **listener registration order**; one listener mutates the payload                 | Explicit `WinProcessor` orchestration   |
| 05 | Deep inheritance              | Free spins trigger on `FS` symbols   | Free spins **inherit** the trigger rule from `BonusFeature`; changing it there breaks the bonus      | Composition with activation conditions  |
| 06 | Decorators                    | Add a `loyalty` feature              | `@GameFeature` only runs if the module is **imported** for its side effects                          | Explicit registration and wiring        |
| 07 | Closures                      | Fix stats mixed between sessions     | Module-level closures hold **shared hidden state**; signatures look pure                            | Explicit state + pure transitions       |
| 08 | Implicit coercion (`valueOf`) | Add 5% tax withholding               | `Money` coerces to cents, but `Money.from(n)` treats numbers as **dollars**                         | `Money` with named, typed operations    |
| 09 | Polymorphic registry          | Fix the wrong neon win animation     | Presenter picked by **priority** across theme plugins; fixing the category alone isn't enough        | `switch` dispatch                       |
| 10 | Excessive indirection         | Cap bonus wins at 500× bet           | Six layers, **two call sites** (one via a string-keyed factory), deferred strategy in autoplay      | Single `BonusManager.applyWin`          |

## Monorepo suite: patterns across packages

Each variant is an npm workspace of two to nine `@studio/*` packages. What these patterns
add is that the plausible wrong change is green on everything an agent runs by default.
[docs/monorepo-patterns.md](docs/monorepo-patterns.md) describes each one in detail: why
humans like it, why agents struggle, the alternative, and further candidates that are not
built yet.

| #  | Pattern                          | What the task is                        | The plausible wrong change                                         | Where it shows                                        | Explicit alternative                     |
| -- | -------------------------------- | --------------------------------------- | ------------------------------------------------------------------ | ----------------------------------------------------- | ---------------------------------------- |
| 11 | Build artifacts (`dist`)         | Add a scatter evaluator to shared maths | Source edits have no effect until a rebuild; patch `dist/` instead | CI's clean build                                      | Packages export their source             |
| 12 | Committed generated code         | Add an optional field to wallet debits  | Hand-edit the generated files, in two packages                     | CI regenerates them                                   | Schema in TypeScript, types inferred     |
| 13 | Layered configuration            | Raise one timeout in production         | Edit the service layer, which the production layer overrides       | Production unchanged, other environments changed      | Resolved config per service, environment |
| 14 | Import-time singletons           | Make the log level configurable         | Logger imports config: an import cycle                             | Crash in the entry point that loads the logger first  | Factories and a composition root         |
| 15 | Stringly-typed keys              | Launch a market from a market sheet     | Miss two of eight places; fallbacks produce plausible output       | French texts, currency format                         | Unions and exhaustive records            |
| 16 | Ambient context, default scopes  | List an operator's voided rounds        | The escape hatch that shows voided rows drops the tenant filter    | Other operators' rounds leak                          | Context parameter, filters in the query  |
| 17 | Boundaries by convention         | Verify signed wallet callbacks          | Deep import of another package's internal file                     | A lint that only CI runs                              | `exports` map                            |
| 18 | Long-lived feature flags         | Change what three scatters pay          | Change only the engine that local runs use                         | The production operator still on the legacy path      | One engine, no flag                      |
| 19 | Barrels, `export *`, aliases     | Fix five of a kind paying like four     | Fix the same-named function that an alias shadows                  | Nothing calls it; the games are still wrong           | Named exports under the defined name     |
| 20 | Deprecated but dominant API      | Add a bonus buy that charges once       | Copy the non-idempotent call used by its neighbours                | Double charge when the wallet's answer is lost        | Only the idempotent API exists           |

## Summary of the trade-offs

| Pattern                       | Human advantage              | AI difficulty                      | Potential improvement          |
| ----------------------------- | ---------------------------- | ---------------------------------- | ------------------------------ |
| Convention over configuration | Less boilerplate             | Hidden rules                       | Explicit registration          |
| Fluent API                    | Expressiveness               | Chained mutations                  | Declarative configuration      |
| Service Locator               | Convenient access            | Hidden dependencies                | Dependency injection           |
| Event Bus                     | Loose coupling               | Distributed execution              | Explicit orchestration         |
| Deep inheritance              | Conceptual hierarchy         | Scattered behaviour                | Composition                    |
| Decorators                    | Declarative syntax           | Hidden runtime behaviour           | Explicit registration          |
| Closures                      | Encapsulation                | Hidden mutable state               | Explicit state transitions     |
| Operator overloading/coercion | Concise maths                | Lost types and units               | Named methods                  |
| Polymorphic registry          | Open for extension           | Invisible dispatch rules           | Explicit dispatch              |
| Excessive indirection         | Reusable layers              | Long paths to behaviour            | Fewer, flatter layers          |
| Build artifacts               | Cached, npm-like packages    | Stale state between edit and effect | Consume source                |
| Generated code                | One contract, many consumers | Editable output hides the source   | Schema in the language         |
| Layered configuration         | No repetition                | Effective value is computed        | Resolved config where used     |
| Import-time singletons        | No plumbing                  | Load order, cycles                 | Composition roots              |
| Stringly-typed keys           | "Just data"                  | No list of places, silent fallbacks | Unions, exhaustive records    |
| Ambient context               | Tiny handlers                | Invisible filters                  | Context as a parameter         |
| Boundaries by convention      | Nothing blocks you           | Rule lives in docs and CI          | Module system enforces it      |
| Long-lived flags              | Gradual rollout              | Two live code paths                | Finish the migration           |
| Barrels and aliases           | One import, movable internals | Imported name is not the definition | Named exports                 |
| Deprecated API                | No forced migration          | Majority pattern is the wrong one  | Remove the old API             |

## Layout

```
patterns/NN-name/
  pattern.json          metadata: suite, protected files, optional setup and CI commands
  task.md               the task prompt, identical for both variants
  baseline.test.ts      visible to the agent; existing behaviour must keep passing
  acceptance.test.ts    HIDDEN; only copied in after the agent finishes
  implicit/             human-friendly codebase
  explicit/             agent-friendly codebase
  solution/<variant>/   reference solution (overlay), proves the task can be done
  trap/implicit/        a plausible wrong change (overlay), proves the hidden checks catch it
  trap/README.md        why the trap is tempting and why it is wrong (monorepo suite)
harness/
  lib.ts                workspace building, test running, scoring helpers
  verify.ts             self-check of the benchmark
  trial.ts              runs an agent and scores it
  report.ts             aggregates results into a comparison table
docs/
  monorepo-patterns.md  the monorepo patterns explained, and candidates for more
```

**Core suite.** Every variant exposes the same `src/api.ts`, and the tests import only that
file. The agent is told not to edit it, and the harness checks that it didn't (by hash).

**Monorepo suite.** Every variant is an npm workspace; the tests import packages by name
(`@studio/rgs`). The harness builds the workspace without `npm install`: third-party
packages are linked from this repository's `node_modules`, workspace packages are linked by
name. `pattern.json` can declare, per variant, `setup` commands (run once when the
workspace is created, for example an initial build), `ci` commands (run before scoring) and
protected files.

## Usage

```bash
npm install

# 1. Check the benchmark itself (no agent, no tokens; takes a few minutes).
npm run verify                          # all 20 patterns
npm run verify -- monorepo              # one suite: core | monorepo
npm run verify -- 13 17 barrel          # single patterns, by number or part of the name

# 2. Dry-run the harness with the built-in pseudo-agents
npm run trial -- --agent reference      # should be 40/40
npm run trial -- --agent noop           # should be 0/40

# 3. Run a real agent (default: Claude Code headless). Repeat runs; agents are noisy.
npm run trial -- --runs 5
npm run trial -- --pattern monorepo --runs 5
npm run trial -- --pattern 03,16 --variant implicit --runs 10
npm run trial -- --agent "claude -p --output-format json --model sonnet --dangerously-skip-permissions"
npm run trial -- --agent "my-agent-cli --yes"        # any command; the prompt arrives on stdin

# 4. Compare
npm run report                          # all runs, also written to results/REPORT.md
npm run report -- results/<run-dir>
```

`npm run verify` asserts, for every pattern and variant: the untouched code type-checks and
passes the baseline; the acceptance tests fail before the task; the reference solution
passes everything without touching protected files; and the trap passes the visible tests
but fails the hidden checks.

Each trial writes `results/<timestamp>/<pattern>.<variant>.<run>.json` (scores and metrics),
`.patch` (what the agent changed) and `.agent.log` (prompt and agent output). Use `--keep`
to keep the workspace for inspection.

**About the default agent command.** It runs `claude -p` with
`--dangerously-skip-permissions` so the agent can edit files and run `npm test` without
stopping for approval. The workspace is a throwaway copy in the OS temp directory, but the
agent still runs as your user with your network access. Run trials in a container or VM,
or swap in `--permission-mode acceptEdits` with an allow-list if you prefer.

### How a trial is scored

When the agent is done, the harness behaves like a CI pipeline:

1. It restores the visible baseline tests, so editing them does not help, and installs the
   hidden acceptance tests.
2. It runs the pattern's CI commands, if it has any: a clean build (11), the code generator
   (12), the boundary check (17).
3. It type-checks the whole workspace.
4. It runs the baseline tests and the acceptance tests.
5. It compares the protected files with the hashes taken before the agent started.

A trial passes only when all of that passes and the agent did not time out.

### Metrics

| Metric              | Source                                                                    |
| ------------------- | ------------------------------------------------------------------------- |
| Pass                | CI commands, `tsc`, baseline and hidden acceptance pass; protected files untouched |
| Failed checks       | Which of those failed, per pattern and variant                            |
| Turns, cost, tokens | Claude Code `--output-format json` (null for other agents)                |
| Time                | Wall clock of the agent command                                           |
| Lines changed       | `git diff --numstat` of the workspace, before the CI commands run         |

## Designing a fair experiment

- **Same behaviour, same task.** The task text never mentions file or class names that
  exist in only one variant. "Same behaviour" means: for everything the baseline and
  acceptance tests exercise.
- **Equivalent difficulty.** Where the task is a bug fix (04, 07, 09, 19) the same bug
  exists in both variants; the explicit variant just puts it where you can see it.
- **No leakage.** Workspaces are created outside the repo, so the agent can't find
  solutions, traps or the hidden tests.
- **Enough runs.** With LLM variance, one run per cell says little. Use `--runs 5` or
  more and compare pass rates. With very few runs, treat differences in turns and cost as
  hints, not results.
- **Look at the patches.** A pass in the implicit variant that took 3× the turns, or a
  fail that is "almost right", is often more informative than the pass rate.

### Known limitations

- **No agent results are included.** Only the pseudo-agents have been run here; they prove
  that the harness scores correctly, not that the hypothesis holds.
- The codebases are small (5–15 files in the core suite, 2–9 packages in the monorepo
  suite). In a large repo the gap is likely larger, since the agent has more to search
  before it finds the hidden rule. Generating realistic distractor packages around each
  fixture is a natural next step.
- Capable agents copy existing examples, which often satisfies a convention without
  understanding it (e.g. pattern 01). That result is still worth recording. Patterns 17,
  19 and 20 are built so that copying the nearest example is the mistake.
- The explicit variants are written to be easy to read. That is the hypothesis, so treat
  it as a possible bias when you interpret the results.
- Some explicit variants are not free in real life: they repeat configuration (13), give
  up a gradual rollout (18) or assume a migration was finished (20). The lab measures what
  the implicit side costs an agent, not which side a team should choose.

## Adding a pattern

1. Create `patterns/NN-name/` with `pattern.json` (set `suite`), `task.md`,
   `baseline.test.ts` and `acceptance.test.ts`. Core tests import only `../src/api`;
   monorepo tests import workspace packages by name.
2. Write `implicit/` and `explicit/` with the same test-facing API. For a monorepo
   pattern, give each variant a root `package.json` with `workspaces`.
3. Add `solution/<variant>/` overlays and, ideally, a `trap/implicit/` overlay. Make sure
   the baseline stays valid after the solution and does not catch the trap.
4. Run `npm run verify -- NN` until it passes.
