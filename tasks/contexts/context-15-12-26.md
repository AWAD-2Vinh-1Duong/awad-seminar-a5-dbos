# Session Context: 2026-12-15 (T04, chaos script)

Read `context-17-11-26.md` and `tasks/logs/duong/Feedback-and-answers.md` first. This file only adds what T04 changed.

## What exists now (branch `test/chaos`)

- `src/scripts/chaos.js` exports `runChaos(engine, killAt, workflowID?)` and `countReExecuted(before, after)`.
  - `engine`: `baseline` or `durable`. `killAt`: integer 1-10, or `null` for a normal run with no crash.
  - It spawns the runner (`src/baseline/run.js` or `src/change/run.js <workflowID>`), reads stdout, and sends SIGKILL on `Starting Step K`. Then it restarts the same command (same workflow ID) and waits for exit code 0.
  - Returns `stepsBeforeKill`, `stepsAfterRestart`, `reExecutedStepNumbers`, `reExecutedSteps`, `reExecutedLlmCalls`, `summary` (the runner's JSON line: `totalExecutionTimeMs`, `totalTokensUsed`) and `logs` (raw stdout lines of both runs, for `results/`).
  - A fresh workflow ID is generated per call (`chaos-<engine>-k<K>-<timestamp>`), so runs never resume each other.
- CLI: `npm run chaos -- durable 6`. Tests: `npm test` (`node --test "src/**/*.test.js"`).

## Verified by running (Node 22.22.1, Postgres 16)

| Engine | K=3 | K=6 | K=7 |
|---|---|---|---|
| Baseline re-executed steps / LLM calls | 3 / 2 | 6 / 3 | 7 / 4 |
| DBOS re-executed steps / LLM calls | 1 / 1 | 1 / 0 | 1 / 1 |

Every finished run reported 750 tokens. Timings from this check are not metrics.

## Rules for T05/T06

1. Reuse `runChaos()`; do not re-implement kill logic in `measure`.
2. `summary.totalExecutionTimeMs` after a restart covers only the second process, not the time lost before the kill. Use normal runs (`killAt = null`) for the overhead metric.
3. The durable runner reads `DBOS_SYSTEM_DATABASE_URL`; `runChaos` passes the environment through, so a different Postgres port works without code changes.
4. Write `logs` into `results/` with relative paths only (AGENTS.md section 4).

## Update: T05, measure command (branch `feat/measure`, based on `test/chaos`)

- `npm run measure` = `node src/scripts/measure.js`. Steps: `npm run db:reset` unless `DBOS_SYSTEM_DATABASE_URL` is set; then 5 rounds; in each round, for scenario in [no crash, kill 3, kill 6, kill 7], run baseline then durable via `runChaos()`. 40 runs, about 8 minutes.
- Output: a new folder `results/<ISO timestamp with - instead of : and .>/` with `meta.json` and `run_<round>.json`. Each `run_N.json` is `{ round, runs: [...] }`; each run is the full `runChaos()` result plus `round` (including raw stdout in `logs`). For a no-crash run, `summary.totalExecutionTimeMs` is the overhead input; for a kill run, `reExecutedSteps` / `reExecutedLlmCalls`.
- First measurement committed: `results/2026-12-15T02-25-41-985Z/`. T06 should read the newest folder (sort names; ISO timestamps sort correctly).
- The run plan (5 full rounds) replaces the 5-run list in `Feedback-and-answers.md`; see AI-LOG 12. Needs Dương's confirmation.

## Update: T06, statistics (branch `feat/analyze`, based on `feat/measure`)

- `npm run analyze [results/<timestamp>]` (default: newest folder) writes `summary.json` beside the raw files and prints a table. `npm run measure` calls it automatically at the end.
- `summary.json` keys: `checkpointOverheadMsPerStep` (per-round (DBOS - baseline no-crash ms) / 10, paired by round), `totalTimeNoCrashMs.{baseline,durable}`, `reExecution.{baseline,durable}.<K>.{steps,llmCalls}`. Each stat is `{median, min, max, n, values}`.
- Numbers for T11 (from `results/2026-12-15T02-25-41-985Z/summary.json`, do not retype by hand without checking that file):
  - Overhead: median 13.3 ms/step, min 9.8, max 14.9 (n = 5).
  - No-crash total: baseline median 9028 ms (9027-9029), DBOS median 9162 ms (9125-9178).
  - Re-executed at K = 3/6/7: baseline steps 3/6/7, LLM calls 2/3/4; DBOS steps 1/1/1, LLM calls 1/0/1. min = max in every case.

## Update: T11, Findings and Recommendation (branch `docs/report-findings`)

- `REPORT.md` now has `## Findings`, `## Limitations`, `## Recommendation`. A comment at the top marks where Dương's T09 sections go (above Findings).
- Break-even estimate: 133 ms per run (10 x 13.3) vs the mock latency saved per crash (Steps 1..K-1: 1800 / 5100 / 5400 ms at K = 3 / 6 / 7) gives 7.4% / 2.6% / 2.5% crash rate. Derived, not measured.
- Not reported on purpose: time of the restarted DBOS run (not a defined metric).
