# Process Log: [Name of Member]
Rule: Add the newest log on the top of the process-log fie
Please log your daily progress using the format below. Add a new entry for every day you work on the project.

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