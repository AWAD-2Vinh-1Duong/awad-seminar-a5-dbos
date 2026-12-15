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
