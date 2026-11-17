# Process Log: [Name of Member]
Rule: Add the newest log on the top of the process-log fie
Please log your daily progress using the format below. Add a new entry for every day you work on the project.

## [2026-11-17]
* **Tasks Completed today:**
  * [Task đầu tiên] Reviewed `AGENTS.md` against the code in the repo and the Seminar requirements (branch `docs/agents-review`).
  * Fixed in `AGENTS.md`: JavaScript-only runtime (removed the non-existent `npm run build`), fresh-clone prerequisites and `db:*` commands, self-contained `npm run measure`, exact metric definitions, log order, chaos script path. Removed SQLite from `context-for-agents.md`.
* **Issues / Blockers encountered:**
  * Every commit so far was pushed straight to `main`, which `AGENTS.md` forbids. Team needs to agree: keep the rule (and use PRs) or remove it.
  * Kill points must be fixed or seeded, otherwise the 5 runs cannot be reproduced exactly.
* **Next steps for tomorrow:**
  * T04: chaos script that kills both engines at the same Step K (reads `Starting Step N` from stdout).
  * T05: `npm run measure` (db reset, at least 5 runs, raw logs in `results/`).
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