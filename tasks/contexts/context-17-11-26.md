# Session Context: 2026-11-17 (T03, DBOS durable workflow)

Read `context-16-11-26.md` first for the project rules. This file only adds what T03 changed.

## What exists now

- `src/change/agent.js`: the same 10 steps as `src/baseline/agent.js` (mocks, delays, prompts, step order copied verbatim). Each step runs inside `DBOS.runStep`; the flow is registered with `DBOS.registerWorkflow`. Step logging (`Starting Step N` / `Completed Step N`) is INSIDE the step, so a step replayed from the database prints nothing. After a crash, the log of the second run shows exactly the steps that were really re-executed.
- `src/change/run.js`: entry point. Workflow ID = argv[2] or `WORKFLOW_ID` or `agent-run-1`. `applicationVersion` is pinned to `1.0.0` (DBOS only recovers workflows of the same version). `DBOS.launch()` recovers PENDING workflows automatically.
- `src/baseline/run.js`: runner for the baseline (`npm run start:baseline`).
- `docker-compose.yml`: Postgres 16, host port 5432, container `awad-a5-dbos-postgres`.
- npm scripts: `start:baseline`, `start:durable`, `db:up`, `db:down`, `db:reset`. There is NO `measure` script yet (T05).

## Facts verified (from docs.dbos.dev and by running the code)

- DBOS for TypeScript requires Postgres. SQLite is not supported. Package `@dbos-inc/dbos-sdk` 5.5.0, Node >= 20.
- Checkpoints are rows in `dbos.operation_outputs` (columns `workflow_uuid`, `function_id`, `function_name`, `started_at_epoch_ms`, `completed_at_epoch_ms`); workflow state is in `dbos.workflow_status`.
- Kill with SIGKILL at the start of Step 6, then rerun with the same workflow ID: log shows `Recovering 1 workflows`, Steps 1-5 are skipped, Step 6 runs again, final `totalTokensUsed` is 750. Tested on Node 24.18.0 and Node 22.22.3.
- Not yet verified from the official docs: the exact moment at which recovery is triggered, beyond observing it at `DBOS.launch()`.

## Rules for T04/T05 (chaos and measure)

1. Workflow code must stay deterministic: clocks and randomness only inside steps. Measure total time in the caller, never inside the workflow.
2. A second run must use the SAME workflow ID to resume; a new ID starts a new workflow. Use a fresh ID per measurement run, and `npm run db:reset` for a clean database.
3. Step boundaries can be found from the stdout lines `Starting Step N` / `Completed Step N`.
4. A step that was running when the process died is executed again (at-least-once), so "re-executed steps" for DBOS is 1 for a crash during one step, not 0.
5. Any change to the mock logic or delays must be made in BOTH `src/baseline/agent.js` and `src/change/agent.js`. Changing delays needs human approval (AGENTS.md Tier 2).

## Open items

- Mock functions are duplicated between baseline and change; consider a shared module (needs Duong's agreement).
- T04, T05, T06, T07 and everything after are not started.

## Update: AGENTS.md review (Thế Vinh, same day)

- Branch `docs/agents-review`. `AGENTS.md` now defines the metrics exactly; T04/T05/T06 must follow those definitions (section 3, "Metric definitions").
- The stack is plain JavaScript ESM on Node 22. There is no TypeScript and no `npm run build`.
- A reviewer must only need `npm ci` then `npm run measure`; the measure script resets Postgres itself.
- Kill points are fixed or seeded and written to the raw log; both engines are killed at the same Step K.
- Open question for the team: all commits so far went straight to `main`, against the "never push to main" rule.
