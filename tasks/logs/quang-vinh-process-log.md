# Process Log: [Name of Member]
Rule: Add the newest log on the top of the process-log fie
Please log your daily progress using the format below. Add a new entry for every day you work on the project.

## [2026-12-19]
* **T12 deck built (branch `docs/slides`):** `slides/slides.md` (Marp, 10 slides, narration in speaker notes), `slides/slides.pdf` and a copy at the root `slides.pdf`, S04 diagram `slides/assets/s04-checkpoint-lanes.svg`, S06 filled with real logs from `run_1.json` (K = 6) and `npm run analyze` output. Re-ran `npm run chaos` baseline/durable at step 6 for the demo: same counts. See AI-LOG 23.
* **T12 redone with the md-slides skill:** downloaded the skill from github.com/zl190/md-slides into the `role-tasks.md` path (git-ignored, local only), applied its default-en template, lead title slide and last-slide rules, added `slides/visual-template-seminar-vi.md`, and rebuilt the PDF with `marp` itself (`--no-stdin` fixed the earlier hang). See AI-LOG 24.
* **T12 redone with frontend-slides:** surveyed the top slide skills on GitHub, chose frontend-slides (~34.8k stars) with the team member's picks (low density, Swiss Modern). Built `slides/slides.html` (13 slides, narration in comments), exported `slides/slides.pdf` + root `slides.pdf` with the skill's script. See AI-LOG 25.
* **Removed the old Marp deck:** deleted `slides/slides.md` and `slides/visual-template-seminar-vi.md` (AI-LOG 26). `slides/assets/s04-checkpoint-lanes.svg` stays because `slides-scripts.md` references it.
* **Ticked T07 and T12** in `checklist.md` (T07 also in `role-tasks.md`) at my request; pushed to PR #10 (AI-LOG 27). Still to verify: `db:reset` on a free port 5432; team review of the deck.
* **T12 open:** team review of the PDF; T12 not ticked in `checklist.md` yet. Next: T14 recording of slides 04–06 (deadline 20/12 per Dương's plan).
* **Sync:** Fetched the remote. There was no `dev` branch; `main` had T09, T11 and the slide script (PR #6, #7). Fast-forwarded local `main` to `f81b1e3`.
* **T07 pushed:** Created branch `dev` from the updated `main`, moved the T07 work onto it, renumbered my AI-LOG entry from 14 to 22 (14 already existed on `main`) and pushed `dev`. `main` was not changed.
* **Next:** test `npm run measure` with the default `db:reset` on a free port 5432; T12 (slides from `slides/slides-scripts.md`) and T14 (slides 04-06 and demo).

## [2026-12-15]
* **T07 drafted:** Rewrote `README.md` (now on branch `dev`) with the fresh-clone steps, expected output, troubleshooting and a corrected file tree. See AI-LOG 22.
* **Verification:** Cloned the repo to a temporary folder, ran `npm ci` and `npm run measure` (exit 0, 40 runs). Re-execution counts matched the committed run; overhead median was 31 ms/step (28.1-34.1) versus 13.3, so timings vary by machine.
* **Open issues:** The `db:reset` path was not tested because port 5432 is taken by another container on this machine; test it once on a free port before closing T07. `engines.node` is `>=20` while AGENTS.md says Node 22 (decide with the team). T14 (demo) can start after T07 is merged and T12 (slides) exists.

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
