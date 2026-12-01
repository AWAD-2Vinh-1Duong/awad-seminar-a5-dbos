# Process Log: [Name of Member]
Rule: Add the newest log on the top of the process-log fie
Please log your daily progress using the format below. Add a new entry for every day you work on the project.

## [2026-12-01]
* **T10 completed:** Verified the stack and DBOS recovery against official sources and SDK 5.5.0 on branch `docs/fact-check`. Prepared the report text and references in [docs/fact-check.md](../../docs/fact-check.md) and recorded the handoff in [the session context](../contexts/context-01-12-26.md).
* **Follow-up:** Rechecked the remaining tasks. T10 can start now. T07 and the T14 demo depend on the measurement command.
* **Tasks Completed today:** Reviewed the current checkout with Codex to explain the experiment and project status. Verified that the Baseline completes all 10 steps on Node.js 24.18.0 with 750 mock tokens. Confirmed that T04–T06 and the measurement artifacts are still pending in this checkout.
* **Verification scope:** The prior DBOS recovery test was reviewed from the project logs. This session ran the Baseline only.

## [2026-11-17]
* **Tasks Completed today:**
  * [T03] Wrapped the 10-step baseline agent as a DBOS durable workflow in `src/change/agent.js` and `src/change/run.js` (branch `feat/durable`).
  * Added `docker-compose.yml` (Postgres 16, host port 5432), `.gitignore`, `@dbos-inc/dbos-sdk@^5.5.0`, and npm scripts `start:durable`, `db:up`, `db:down`, `db:reset`.
  * Added `src/baseline/run.js` and the `start:baseline` script (baseline logic in `agent.js` untouched).
  * Corrected the Database line in `AGENTS.md` (Postgres only; SQLite is not supported by DBOS for TypeScript).
  * Manual crash check on Node 24 and Node 22.22.3: killed the process at the start of Step 6, restarted with the same workflow ID; Steps 1-5 were not re-executed, only Step 6 was.
  * Created `tasks/contexts/context-17-11-26.md`.
* **Issues / Blockers encountered:**
  * Port 5432 must be free on the machine running `npm run db:up`. It was briefly occupied earlier; it was free when verified.
  * Baseline and Change currently duplicate the mock functions; they must be kept identical by hand.
  * Only manual single-run checks were done; no timing numbers from them may go in the report (that is T05/T06).
* **Next steps for tomorrow:**
  * Hand `src/change/` to Thế Vinh for T04 (chaos script); agree on how the chaos script finds Step boundaries from the logs.
  * T10: fact-check DBOS version and docs links for the report.
  * [Time spent: X hours]

## [YYYY-MM-DD]
* **Tasks Completed today:**
  * [Task 1] [Notes]
  * [Task 2] [Notes]
* **Issues / Blockers encountered:**
  * [Describe any bugs, knowledge gaps, or blockers]
* **Next steps for tomorrow:**
  * [Plan for next session]
  * [Time spent: X hours]

---
