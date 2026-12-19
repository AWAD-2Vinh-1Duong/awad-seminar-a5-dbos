# Process Log: [Name of Member]
Rule: Add the newest log on the top of the process-log fie
Please log your daily progress using the format below. Add a new entry for every day you work on the project.

## [2026-12-19] (slide assets)
* **Tasks Completed today:**
  * Slide 08 chart `slides/assets/s08-overhead-by-round.{svg,png}` from `summary.json`; slide 10 QR `slides/assets/s10-repo-qr.{svg,png}` (decoded back, URL matches). Placeholders in `slides/slides-scripts.md` replaced.
* **Issues / Blockers encountered:**
  * The GitHub repo is private: the QR on slide 10 does not open for viewers until it is made public.
  * The new `slides.pdf` from Quang Vinh (deadline 18/12) is not in the repo yet; recording T15 waits for it.
* **Next steps for tomorrow:**
  * Record T15 (slides 07–10) by 20/12; merge the team's clips into one video by 21/12.
  * [Time spent: X hours]

## [2026-12-15] (T11)
* **Tasks Completed today:**
  * [T11] `REPORT.md` (branch `docs/report-findings`): Findings (re-execution and overhead tables with median, min, max), break-even estimate, Limitations, Recommendation (when to use DBOS and when not to).
* **Issues / Blockers encountered:**
  * `REPORT.md` was empty; T09 (Dương) still has to add the intro, setup and method above my sections. Dương should review T11 (AGENTS.md Tier 2).
* **Next steps for tomorrow:**
  * T12: slides with the team once T09 is in.
  * [Time spent: X hours]

## [2026-12-15] (T06)
* **Tasks Completed today:**
  * [T06] `src/scripts/analyze.js` (`npm run analyze`, branch `feat/analyze`): median and min/max from `results/<timestamp>/run_*.json`, written to `summary.json`; `npm run measure` now prints the summary at the end. Tests: `npm test` (5 pass).
  * Summary of `results/2026-12-15T02-25-41-985Z`: overhead 13.3 ms/step (min 9.8, max 14.9); re-executed steps baseline 3/6/7 vs DBOS 1/1/1, LLM calls 2/3/4 vs 1/0/1 at K = 3/6/7.
* **Issues / Blockers encountered:**
  * None. PRs #3 (T04) and #4 (T05) still wait for review; this branch is stacked on them.
* **Next steps for tomorrow:**
  * T11: Findings and Recommendation in `REPORT.md` (ask the team first, AGENTS.md Tier 2).
  * [Time spent: X hours]

## [2026-12-15] (T05)
* **Tasks Completed today:**
  * [T05] `npm run measure` (`src/scripts/measure.js`, branch `feat/measure`): db reset, 5 rounds x (no crash + kill at Steps 3, 6, 7) x 2 engines = 40 runs, raw results in `results/<timestamp>/` (`meta.json`, `run_1.json` ... `run_5.json`).
  * First full measurement: `results/2026-12-15T02-25-41-985Z/` (7 min 45 s, all 40 runs finished).
  * Changed the run plan from Dương's 5-run list to 5 full rounds (agreed by me, recorded in AI-LOG 12): the old plan gave only 2 overhead samples and 1 sample per kill point.
* **Issues / Blockers encountered:**
  * Port 5432 taken on my machine: ran with `DBOS_SYSTEM_DATABASE_URL` pointing to a temporary Postgres on port 5455, so the `db:reset` path of `measure` still needs one run on a machine where 5432 is free.
  * Dương should confirm the new run plan.
* **Next steps for tomorrow:**
  * T06: script that reads the latest `results/<timestamp>/` and prints median and min/max for overhead (ms/step), re-executed steps and LLM calls.
  * Tell Quang Vinh that `npm run measure` exists (unblocks T07 README).
  * [Time spent: X hours]

## [2026-12-15]
* **Tasks Completed today:**
  * [T04] Chaos script `src/scripts/chaos.js` on branch `test/chaos`. `npm run chaos -- <baseline|durable> [K]` kills the engine at `Starting Step K` with SIGKILL, restarts it (same workflow ID for DBOS) and prints re-executed steps and LLM calls. Without K it does a normal run.
  * Unit tests for the counting in `src/scripts/chaos.test.js` (`npm test`, 3 pass).
  * Manual check at K = 3, 6, 7: baseline re-executed 3/6/7 steps (2/3/4 LLM calls); DBOS re-executed 1 step each time (1/0/1 LLM calls). Matches the AGENTS.md definitions.
* **Issues / Blockers encountered:**
  * Port 5432 is used by another project on my machine; tested with a temporary Postgres on port 5455 and `DBOS_SYSTEM_DATABASE_URL`. README (T07) should mention this variable.
* **Next steps for tomorrow:**
  * T05: `npm run measure` (db reset, 5 runs with kill points [3, 6, 7] + normal runs, raw logs in `results/`), reusing `runChaos()`.
  * [Time spent: X hours]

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