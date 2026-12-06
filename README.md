# Agent Readability Lab

An experiment harness for one question:

> Do patterns that are **human-friendly** (rely on convention, inference and framework
> knowledge) make **AI coding agents** worse at changing code than **explicit**
> alternatives do?

Each pattern is implemented twice, as two small codebases with the same behaviour and the same API:

| Variant    | Meaning                                                                     |
| ---------- | --------------------------------------------------------------------------- |
| `implicit` | The human-friendly pattern: behaviour you have to infer or go and find      |
| `explicit` | The agent-friendly alternative: behaviour visible where the code is changed |

An agent gets **the same task prompt** for both variants. Its work is then scored with
**the same hidden acceptance tests**. Any difference in pass rate, turns, cost or diff size
comes from how the code is structured.

## The 10 patterns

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

Summary of the trade-offs, completing the table from the original notes:

| Pattern                       | Human advantage      | AI difficulty            | Potential improvement     |
| ----------------------------- | -------------------- | ------------------------ | ------------------------- |
| Convention over configuration | Less boilerplate     | Hidden rules             | Explicit registration     |
| Fluent API                    | Expressiveness       | Chained mutations        | Declarative configuration |
| Service Locator               | Convenient access    | Hidden dependencies      | Dependency injection      |
| Event Bus                     | Loose coupling       | Distributed execution    | Explicit orchestration    |
| Deep inheritance              | Conceptual hierarchy | Scattered behaviour      | Composition               |
| Decorators                    | Declarative syntax   | Hidden runtime behaviour | Explicit registration     |
| Closures                      | Encapsulation        | Hidden mutable state     | Explicit state transitions |
| Operator overloading/coercion | Concise maths        | Lost types and units     | Named methods             |
| Polymorphic registry          | Open for extension   | Invisible dispatch rules | Explicit dispatch         |
| Excessive indirection         | Reusable layers      | Long paths to behaviour  | Fewer, flatter layers     |

## Layout

```
patterns/NN-name/
  pattern.json          metadata + protected files (src/api.ts in every pattern)
  task.md               the task prompt, identical for both variants
  baseline.test.ts      visible to the agent; existing behaviour must keep passing
  acceptance.test.ts    HIDDEN; only copied in after the agent finishes
  implicit/src/...      human-friendly codebase
  explicit/src/...      agent-friendly codebase
  solution/<variant>/   reference solution (overlay), proves the task can be done
  trap/implicit/        a plausible wrong fix, proves the hidden tests catch the trap
harness/
  lib.ts                workspace building, test running, scoring helpers
  verify.ts             self-check of the benchmark
  trial.ts              runs an agent and scores it
  report.ts             aggregates results into a comparison table
```

Every variant exposes the same `src/api.ts`, so the same tests can run against both. The
agent is told not to edit that file, and the harness checks that it didn't (by hash).

## Usage

```bash
npm install

# 1. Check the benchmark itself (no agent, no tokens). For every pattern and variant:
#    baseline passes, acceptance fails before the task, the reference solution passes
#    everything, and the trap is caught.
npm run verify

# 2. Dry-run the harness with the built-in pseudo-agents
npm run trial -- --agent reference      # should be 20/20
npm run trial -- --agent noop           # should be 0/20

# 3. Run a real agent (default: Claude Code headless). Repeat runs; agents are noisy.
npm run trial -- --runs 5
npm run trial -- --pattern 03,06 --variant implicit --runs 10
npm run trial -- --agent "claude -p --output-format json --model sonnet --dangerously-skip-permissions"
npm run trial -- --agent "my-agent-cli --yes"        # any command; the prompt arrives on stdin

# 4. Compare
npm run report                          # all runs, also written to results/REPORT.md
npm run report -- results/<run-dir>
```

Each trial writes `results/<timestamp>/<pattern>.<variant>.<run>.json` (scores and metrics),
`.patch` (what the agent changed) and `.agent.log` (prompt and agent output). Use `--keep`
to keep the workspace for inspection.

**About the default agent command.** It runs `claude -p` with
`--dangerously-skip-permissions` so the agent can edit files and run `npm test` without
stopping for approval. The workspace is a throwaway copy in the OS temp directory, but the
agent still runs as your user with your network access. Run trials in a container or VM,
or swap in `--permission-mode acceptEdits` with an allow-list if you prefer.

### Metrics

| Metric            | Source                                                          |
| ----------------- | --------------------------------------------------------------- |
| Pass              | hidden acceptance + baseline + `tsc` pass, `src/api.ts` untouched |
| Turns, cost, tokens | Claude Code `--output-format json` (null for other agents)    |
| Time              | wall clock of the agent command                                 |
| Lines changed     | `git diff --numstat` of the workspace                           |

## Designing a fair experiment

- **Same behaviour, same task.** The task text never mentions file or class names that
  exist in only one variant.
- **Equivalent difficulty.** Where the task is a bug fix (04, 07, 09) the same bug exists
  in both variants; the explicit variant just puts it where you can see it.
- **No leakage.** Workspaces are created outside the repo, so the agent can't find
  solutions, traps or the hidden tests.
- **Enough runs.** With LLM variance, one run per cell says little. Use `--runs 5` or
  more and compare pass rates. With very few runs, treat differences in turns and cost as
  hints, not results.
- **Look at the patches.** A pass in the implicit variant that took 3× the turns, or a
  fail that is "almost right", is often more informative than the pass rate.

### Known limitations

- The codebases are small (5–15 files). In a large repo the gap is likely larger, since
  the agent has more to search before it finds the hidden rule. Making the codebases
  bigger, with realistic noise around them, is a natural next step.
- Capable agents copy existing examples, which often satisfies a convention without
  understanding it (e.g. pattern 01). That result is still worth recording.
- The explicit variants are written to be easy to read. That is the hypothesis, so treat
  it as a possible bias when you interpret the results.

## Adding a pattern

1. Create `patterns/NN-name/` with `pattern.json`, `task.md`, `baseline.test.ts` and
   `acceptance.test.ts`. The tests import only from `../src/api`.
2. Write `implicit/src` and `explicit/src` with identical `src/api.ts` signatures.
3. Add `solution/<variant>/` overlays and, ideally, a `trap/implicit/` overlay.
4. Run `npm run verify -- NN` until it passes.
