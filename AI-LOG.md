Rule: Cập nhật AI Log mới nhất ở trên cùng (đầu file)
# AI-LOG - 25/12/2026 — Self-assessment
**Asked for:** Write `SELF_ASSESSMENT_REPORT.md` using the seminar rubric.

**Tools used:** Codex, repository documents, Git status and PDF metadata.

**Completed:** Filled all six rubric rows with provisional scores, evidence and limitations.

# AI-LOG - 25/12/2026
**Asked for:** Draft a plain-text Facebook post for group 23120190-23120202-23120242, including the research question, Vietnamese translation and results from the report, slide script and rubric.

**Completed:** Wrote `personal/post.txt` in the seminar workspace. Checked the reported statistics against the reference summary and included a placeholder for the talk link, which is not present in the tracked TALK.md.

# AI-LOG 28 - 21/12/2026
**Asked for:** Create a README in each folder under `src` describing files at the same level.

**Completed:** Added READMEs in `src`, `src/baseline`, `src/change`, and `src/scripts`, based on the current source. Checked file coverage and links; no runtime changes.

# AI-LOG 27 - 19/12/2026
**Asked for:** "đánh dấu hoàn thành x task lun đi r hãy tạo PR": tick Quang Vinh's finished tasks and put the change in a pull request.

**Tools used:** Claude Code (Opus 5.5), git, gh

**Changed:** Ticked T07 (README, merged in PR #9) and T12 (slide deck, PR #10) in `tasks/checklist.md`, and T07 in `tasks/role-tasks.md` (T12 has no checkbox there). Committed on `docs/slides`, so the change joins the open PR #10 instead of a second PR.

**Note:** Ticked at the author's request. Two items remain open from the logs: the default `db:reset` path of `npm run measure` (port 5432) is still untested (T07), and the team has not reviewed the deck yet (T12).


# AI-LOG 26 - 19/12/2026
**Asked for:** "xía slide cũ giúp tôi": delete the old slide deck.

**Tools used:** Claude Code (Opus 5.5), git

**Changed:** Removed `slides/slides.md` (Marp deck from AI-LOG 23–24) and `slides/visual-template-seminar-vi.md` with `git rm`; both stay in git history (commit 834bb8e). Updated the handoff line in `slides/slides-scripts.md` and `tasks/contexts/context-19-12-26.md`. The current deck is `slides/slides.html` with `slides/slides.pdf` and the root `slides.pdf`.

**Kept:** `slides/assets/s04-checkpoint-lanes.svg` (still referenced by `slides-scripts.md`), the git-ignored local md-slides skill folder, and older AI-LOG entries (history). `tasks/role-tasks.md` still says `slides.md`; not edited because it is Dương's assignment document.


# AI-LOG 25 - 19/12/2026
**Asked for:** "bạn hãy kiểm tra xem những skill làm slide mới nhất và được đánh giá cao tải về và làm theo giúp tôi": find the newest, best-rated slide-making skills, download one and rebuild the deck following it.

**Tools used:** Claude Code (Opus 5.5), `gh search repos` / `gh api`, git, Google Chrome headless, Playwright (installed by the skill's export script into a temp folder), pdftoppm

**Changed:** Compared candidates by stars and last push: zarazhangrui/frontend-slides (~34.8k stars, MIT), anthropics/skills `pptx`, minorun365/minorun-marp-skill (~436 stars, pushed 12/12/2026), archlizheng/frontend-slides-editable, yoanbernabeu/slidev-skills. Read the SKILL.md of frontend-slides and minorun-marp before choosing. The author picked frontend-slides with low density / speaker-led. Followed its phases: generated three title-slide previews (Swiss Modern preset, Neo-Grid Bold template, custom dark "write-ahead log" design) and opened them in the browser; the author picked Swiss Modern. Built `slides/slides.html` (single file with the skill's `viewport-base.css` verbatim, 1920x1080 stage, keyboard/wheel/swipe navigation, progress bar, inline editing). It has 13 slides: the 10 script slides were split for low density, keeping the presenters' order (Dương 1–4, Quang Vinh 5–9, Thế Vinh 10–13). Narration is in an HTML comment per slide. Diagrams (step strip, restart lanes, bars, dot chart) are drawn in HTML/CSS from `summary.json`, `meta.json` and `run_1.json`; the QR reuses `slides/assets/s10-repo-qr.svg`. Exported with the skill's `scripts/export-pdf.sh` to `slides/slides.pdf` (13 pages, 1.2 MB) and copied it to the root `slides.pdf`. Copied the skill to `slides/slide-making_skills/frontend-slides/` (git-ignored).

**Found / fixed:** The first export showed only the title slide; the other pages were blank or half-faded. The script navigates with `window.presentation.goToSlide()` and waits only about 0.6 s, while the deck's reveal animations last up to 1.4 s. Fixed in the deck (no change to the skill): it exposes `window.presentation.goToSlide` and disables transitions when `navigator.webdriver` is true; the progress bar and edit button are hidden in that mode. The script's final `xdg-open` blocked the shell, so the export was run from a copy with that line disabled.

**Not done:** `slides/slides.md` (Marp) and `slides/visual-template-seminar-vi.md` from AI-LOG 24 were kept but no longer match the PDF; deleting them is left to the team. T12 is not ticked until the team reviews the deck. The skill's Vercel deploy step was not used.


# AI-LOG 24 - 19/12/2026
**Asked for:** "tải skill về và làm theo skill giúp tôi đi": download the md-slides skill named in `role-tasks.md` and rebuild the T12 deck following it.

**Tools used:** Claude Code (Opus 5.5), `gh search repos`, git, Marp CLI 4.5.1, Google Chrome, pdftoppm

**Changed:** Found the skill at https://github.com/zl190/md-slides (its tree has exactly `.claude/skills/md-slides/SKILL.md`; commit e5d3f55). Cloned it to a temporary folder, read `SKILL.md`, `TOOLS.md` and the visual templates (instructions only, no scripts), then copied `.claude/` to `slides/slide-making_skills/md-slides/` and git-ignored that folder (third-party, no license). Applied the skill to `slides/slides.md`: frontmatter starts with the `default-en.md` template unchanged (theme default, Noto Sans stack, `small-table`), seminar CSS appended after it; title slide uses `<!-- _class: lead -->` with the `#` title / `##` subtitle / date pattern; the last slide ends with content instead of a comment. Added the custom look `slides/visual-template-seminar-vi.md` (flavor: general, visual, vi, standard), as the skill's template README suggests. Built the PDF with the skill's command `marp slides.md -o slides.pdf --allow-local-files` (plus `--html`, `--no-stdin`), copied it to the root `slides.pdf`, and checked all 10 pages with `pdftoppm`. Slide content and numbers are unchanged from AI-LOG 23.

**Rejected / found:** The earlier "marp --pdf hangs" was not a Chrome problem: Marp waits for stdin when not run in a terminal; `--no-stdin` fixes it, so the Chrome-print workaround in AI-LOG 23 is no longer used. The skill's Beamer/Pandoc/PPTX paths were not used (Marp is the skill's recommended tool). The skill files are not committed.


# AI-LOG 23 - 19/12/2026
**Asked for:** "ok tôi làm rồi á làm tiếp task tiếp theo giúp tôi": the next task of Quang Vinh, T12 (build the deck from `slides/slides-scripts.md`, save `slides/slides.md` and `slides/slides.pdf`). The md-slides `SKILL.md` named in `role-tasks.md` is not in the repo or on the machine; the author chose Marp instead, and a temporary Postgres on port 5455 for the demo data (port 5432 is taken by another project's container).

**Tools used:** Claude Code (Opus 5.5), Marp CLI 4.5.1 (installed in a temporary folder, not added to `package.json`), Google Chrome headless for the PDF, Node.js 24.18.0, Docker (Postgres 16)

**Changed:** Branch `docs/slides` (from `docs/slide-assets`, PR #8, merged with `main`). Added `slides/slides.md` (10 Marp slides, 16:9, the script's narration as speaker notes, Baseline dark grey / DBOS blue / crash red), `slides/slides.pdf` (10 pages) and the same PDF as `slides.pdf` at the repo root (it was a 0-byte placeholder). Added `slides/assets/s04-checkpoint-lanes.svg` (S04 diagram). S06 terminal blocks are excerpts of `logs.afterRestart` for K = 6, round 1, in `results/2026-12-15T02-25-41-985Z/run_1.json`, and the real output of `npm run analyze` on that folder (it rewrote `summary.json` with identical content). Re-ran `npm run chaos -- baseline 6` and `-- durable 6`: same counts (Baseline first step after restart 1, 6 re-executed steps, 3 LLM calls; DBOS 6, 1, 0). Filled the S04 and S06 placeholders in `slides-scripts.md` and ticked the deck handoff item. Every number on the slides was checked against `summary.json` / `meta.json`. Checked every page as an image; fixed overflow on slides 4 and 6 and the small text on slide 9.

**Rejected / not verified:** No new measurement in `results/`. The 19/12 chaos re-run is not a metric and is only mentioned as a consistency check. Speaker notes are not in the PDF (Marp notes stay in `slides.md`). T12 is not ticked in `checklist.md`: the team has to review the deck first. The repo is still private, so the QR on slide 10 does not open for viewers (noted by Thế Vinh).


# AI-LOG 22 - 15/12/2026 and 19/12/2026
**Asked for:** Task T07: write `README.md` so that a fresh clone reproduces the measurement ("ok làm tiếp giúp tôi").

**Asked for (19/12):** "đưa lên nhánh dev là được ko cần main đâu": commit T07 to a new branch `dev` (based on the updated `main`) and push it, without touching `main`. This entry was first numbered 14 locally and renumbered to 22 because `main` already had an AI-LOG 14.

**Tools used:** Claude Code (Sonnet 5.5, then Opus 5.5), Node.js 24.18.0, Docker (Postgres 16)

**Changed:** Rewrote `README.md` (committed on branch `dev`): prerequisites, the three commands (`git clone`, `npm ci`, `npm run measure`), what `measure` does, what output to expect, the other npm scripts, troubleshooting (port 5432 busy, own Postgres via `DBOS_SYSTEM_DATABASE_URL`) and a layout tree that matches the real files (the old tree listed `results/run_1.log` and wrong log paths). Verified in a clean `git clone` in a temporary folder: `npm ci` (0 vulnerabilities) and `npm run measure` finished with exit code 0 in 40 runs; no absolute paths in the raw files. Re-execution counts equal the reference run (baseline 3/6/7 steps and 2/3/4 LLM calls, DBOS 1/1/1 and 1/0/1). The overhead of this verification run was median 31 ms/step (min 28.1, max 34.1), against 13.3 in the committed run, so the README says that it varies with the machine. The verification results were not added to `results/`.

**Rejected / not verified:** Port 5432 is used on this machine by another project's container (`techstore_postgres`), which was left running. The check therefore used a temporary Postgres on port 5455 through `DBOS_SYSTEM_DATABASE_URL`, so the `npm run db:reset` path of `measure` was NOT exercised here and still needs one test on a machine with a free port 5432. The temporary container was removed. `package.json` still says `engines.node >=20` while AGENTS.md says Node 22; the check ran on Node 24.18.0, not 22.


# AI-LOG 21 - 16/12/2026
**Asked for:** Stage and commit the verified Slide 02 timeline update.

**Scope:** Commit the timeline and related logs on `docs/slide-handoff`.

# AI-LOG 20 - 16/12/2026
**Asked for:** Fill the Slide 02 timeline placeholder with verified workflow steps.

**Completed:** Added all ten step labels from the workflow source and checked both pre-crash traces for Step 6 in round 1.

# AI-LOG 19 - 16/12/2026
**Asked for:** Stage and commit the changes.

**Scope:** Commit the slide script, T12–T15 assignments and related logs on `docs/slide-handoff`. The separate md-slides checkout and the removal of the empty PDF placeholder are outside this commit.

# AI-LOG 18 - 16/12/2026
**Asked for:** Update `tasks/role-tasks.md` with the shared script review, Quang Vinh's Claude Code and md-slides workflow, the Markdown and PDF outputs, and the T13–T15 recording assignments.

**Completed:** Documented the three-step handoff and aligned the slide script's handoff checklist with it.

# AI-LOG 17 - 16/12/2026
**Asked for:** Write `slides/slides-scripts.md` with slide content, layout, visual and demo placeholders, assignments for Dương, Quang Vinh and Thế Vinh, and a 6–8 minute target within the 10 minute limit.

**Completed:** Prepared a Vietnamese script for 10 slides (7:10), aligned with T13–T15. Checked benchmark numbers against `summary.json` and the Step 6 demo reference against `run_1.json`. Slide design, recording and PDF export remain part of T12.

# AI-LOG 16 - 16/12/2026
**Asked for:** “Bạn hãy giúp tôi viết phàn dẫn nhập và mô tả cơ chế thực thi của hệ thống trong REPORT.md nhé” (T09).

**Tools used:** Codex, local source and measurement-artifact reads, official DBOS documentation.

**Completed:** Added the repository link, Introduction, System and execution mechanism, and Measurement method before the existing Findings. Documented the ten mock steps, baseline memory loss, DBOS output replay and state reconstruction, workflow identity, interrupted-step repetition, metric definitions and timing scope. Kept English consistent with the existing report. Marked T09 complete in both task lists and updated Dương's process log and today's context.

**Validation:** Compared the description with both workflow implementations, runners, chaos/measurement/analysis scripts and recorded metadata. Existing Findings, Limitations and Recommendation retained verbatim; no code, mock parameters or raw results changed. No runtime tests needed for this documentation task. User explicitly authorized the REPORT.md edit (AGENTS.md Tier 2).

# AI-LOG 15 - 19/12/2026
**Asked for:** The two slide assets assigned to Thế Vinh in `slides/slides-scripts.md`: the S08 per-round overhead chart and the S10 QR code to the repo.

**Tools used:** Claude Code (Opus 5.5), Node.js 22, npm packages `qrcode` 1.5.4 and `jsqr` 1.4.0 (installed outside the repo, not project dependencies), headless Chrome for SVG to PNG.

**Changed:** Added `slides/assets/s08-overhead-by-round.{svg,png}`: a dot chart of the 5 per-round overhead values with a median line, generated by reading `checkpointOverheadMsPerStep` from `results/2026-12-15T02-25-41-985Z/summary.json` (no values typed by hand). Added `slides/assets/s10-repo-qr.{svg,png}` for the GitHub repo URL; the PNG was decoded back with `jsqr` and matches the URL. Replaced the two placeholders in `slides/slides-scripts.md` with links to these files.

**Rejected:** Adding `qrcode` or a chart library to `package.json` (not needed to reproduce the measurement). Flagged instead of changing: the repo is private, so the QR will not open for viewers until a human makes it public.


# AI-LOG 14 - 15/12/2026
**Asked for:** Task T11: write the Findings and Recommendation part of `REPORT.md` from the T06 summary, including measurement limits and when not to use durable execution. Go-ahead given by Thế Vinh in chat; Dương still reviews it in the PR (AGENTS.md Tier 2).

**Tools used:** Claude Code (Opus 5.5), Node.js 22.22.1

**Changed:** `REPORT.md`: added `## Findings` (setup, re-execution table, overhead table, break-even estimate), `## Limitations` and `## Recommendation`, below a placeholder comment for Dương's T09 sections. Every number was copied from `results/2026-12-15T02-25-41-985Z/summary.json` and `meta.json`; the claim that DBOS restarts print only Steps K..10 was checked against all 15 durable kill runs in `run_1.json` ... `run_5.json`. The break-even rates (7.4% / 2.6% / 2.5%) are derived as 133 ms (10 x median overhead) divided by the mock latency of Steps 1..K-1, and are labelled as an estimate in the report.

**Rejected:** Reporting the time of the restarted DBOS run as a recovery-time metric: it is not a defined metric and is timed only around `startWorkflow` in the second process. Writing T09 sections (Dương's task). No rounding beyond what `summary.json` already holds.


# AI-LOG 13 - 15/12/2026
**Asked for:** Task T06: compute median and spread (min/max) of the metrics from the raw files written by `npm run measure`.

**Tools used:** Claude Code (Opus 5.5), Node.js 22.22.1

**Changed:** Added `src/scripts/analyze.js` (`npm run analyze [results/<timestamp>]`, default newest folder) and `src/scripts/analyze.test.js` (2 tests). It reads `run_*.json`, computes the checkpointing overhead per round as (DBOS no-crash ms - baseline no-crash ms) / 10, paired by round, plus median/min/max of no-crash time and of re-executed steps and LLM calls per engine and kill point, writes `summary.json` next to the raw files and prints a table. `measure.js` now calls it at the end, so `npm run measure` prints the metrics as AGENTS.md requires. Generated `results/2026-12-15T02-25-41-985Z/summary.json` from the T05 run: overhead median 13.3 ms/step (min 9.8, max 14.9); baseline re-executes 3/6/7 steps and 2/3/4 LLM calls at K = 3/6/7, DBOS 1/1/1 steps and 1/0/1 LLM calls, identical in all 5 rounds. The overhead median was checked by hand from the raw times.

**Rejected:** No rounding of the numbers (values are kept as computed). No new measurement run; the summary is computed from the existing T05 raw files. Writing these numbers into `REPORT.md` is T11 and needs the team's OK (AGENTS.md Tier 2).


# AI-LOG 12 - 15/12/2026
**Asked for:** Task T05: `npm run measure` that runs the chaos test at least 5 times and writes raw logs to `results/`. Chosen with the author (Thế Vinh): 5 full rounds, each round runs both engines once with no crash and once per kill point [3, 6, 7], instead of the 5-run plan in `Feedback-and-answers.md` (2 normal runs, then one run each at Steps 3, 6, 7), because that plan gives only 2 overhead samples and 1 sample per kill point, so no spread can be reported. The new plan still contains every run of the old one.

**Tools used:** Claude Code (Opus 5.5), Node.js 22.22.1, Docker (Postgres 16)

**Changed:** Added `src/scripts/measure.js` and the `measure` npm script. It runs `npm run db:reset` (skipped when `DBOS_SYSTEM_DATABASE_URL` is set), then 5 rounds x 4 scenarios x 2 engines = 40 runs through `runChaos()`, and writes `meta.json` (Node, DBOS SDK, OS, CPU, kill points) and `run_1.json` ... `run_5.json` into a new folder `results/<timestamp>/`, so earlier results are never overwritten. Ran it once in full (7 min 45 s): `results/2026-12-15T02-25-41-985Z/`. All 40 runs finished; no absolute paths in the files.

**Rejected:** Median/spread computation (that is T06). Deleting or overwriting older `results/` folders (AGENTS.md Tier 3). The run used a temporary Postgres on port 5455 through `DBOS_SYSTEM_DATABASE_URL` because port 5432 is taken on the author's machine, so the Docker reset path of `measure` was not exercised in this run.


# AI-LOG 11 - 15/12/2026
**Asked for:** Task T04: a chaos script that kills the process mid-run and counts the re-executed steps and LLM calls, following the metric definitions in `AGENTS.md` and the fixed kill points [3, 6, 7] agreed in `Feedback-and-answers.md`.

**Tools used:** Claude Code (Opus 5.5), Node.js 22.22.1, Docker (Postgres 16)

**Changed:** Added `src/scripts/chaos.js` (spawns `src/baseline/run.js` or `src/change/run.js`, SIGKILLs it on the stdout line `Starting Step K`, restarts it with the same workflow ID, and returns the steps started before/after plus re-executed steps and LLM calls; `killAt = null` is a normal run). Added `src/scripts/chaos.test.js` (3 unit tests for the counting) and the npm scripts `chaos` and `test`. Checked by running both engines at K = 3, 6, 7 and once without a crash: baseline re-executed K steps (2, 3, 4 LLM calls), DBOS re-executed 1 step (1, 0, 1 LLM calls), 750 tokens in every finished run.

**Rejected:** No change to the workflow logic, mocks or delays in `src/baseline` or `src/change`. Writing to `results/`, repeating 5 times and computing median/spread were left out on purpose: those are T05 and T06. Timing numbers from these manual checks are not metrics and must not go in the report. Port 5432 was taken on the author's machine, so the check used a temporary Postgres on port 5455 via `DBOS_SYSTEM_DATABASE_URL`; the repository files were not changed for that.


# AI-LOG 10 - 01/12/2026
**Asked for:** “ok đẩy lên nhánh main giúp tôi”

**Scope:** Publish the T10 documentation, checklist updates, and session logs to `origin/main` as requested.

# AI-LOG 9 - 01/12/2026
**Asked for:** “ok làm tiếp task 10 giúp tôi”

**Tools used:** Codex, official DBOS, npm, Node.js and PostgreSQL sources, the npm registry, and the locally installed DBOS SDK.

**Completed:** Verified versions, release dates, checkpoint persistence, and local recovery. Added `docs/fact-check.md` with report-ready text and references, marked the fact-check complete, and created a dated handoff context. The report-ready material is in the fact-check document because AGENTS.md requires prior permission to edit `REPORT.md`.

# AI-LOG 8 - 01/12/2026
**Asked for:** “hiện tại còn làm gì vạy”

**Completed:** Rechecked the task checklist, role assignments, npm scripts, and submission files. Summarized the pending work and the dependencies for Quang Vinh's tasks.

# AI-LOG 7 - 01/12/2026
**Asked for:** “hãy đọc dự án và giải thích giúp tôi dự án đang làm gì rồi”

**Tools used:** Codex, repository files, Git, and Node.js.

**Completed:** Read the workflow implementations, configuration, task logs, and submission files. Ran the Baseline on Node.js 24.18.0 and observed all 10 steps complete with 750 mock tokens. Confirmed that the current checkout has no measurement command or raw results. The DBOS crash recovery example is from the prior manual test recorded in the project logs.

# AI-LOG 6 - 17/11/2026
**Asked for:** First task in role-tasks.md (Thế Vinh): review whether the stack decisions in `AGENTS.md` fit the project and whether `AGENTS.md` has problems against the Seminar requirements.

**Tools used:** Claude Code (Opus 5.5), reading the repository files and the Seminar brief

**Changed:** `AGENTS.md`: runtime set to plain JavaScript ESM (the repo has no TypeScript, so the `npm run build` command was removed); added fresh-clone prerequisites (`npm ci`, Docker) and the `db:*` commands; `npm run measure` must reset the database itself; added exact definitions for kill point, re-executed steps, re-executed LLM calls and checkpointing overhead; log order fixed to "newest at the top"; chaos script path set to `src/scripts/measure.js`. `context-for-agents.md`: removed SQLite (DBOS for TypeScript needs Postgres).

**Rejected:** No code, mock delay or workflow logic was changed. The rule "never push directly to `main`" was kept, although every commit so far went straight to `main`; the team must decide whether to follow it or drop it.


# AI-LOG 5 - 17/11/2026
**Asked for:** Explain the difference between the Change and the Baseline and the 10 steps; list remaining work; then use the compose file's port (5432) and finish the remaining T03 items.

**Tools used:** Claude Code (Sonnet 5.5), Node.js 22.22.3 and 24.18.0, Docker

**Changed:** Set the default DB URL in `src/change/run.js` and the compose comment to port 5432 (this supersedes the port 5455 mentioned in AI-LOG 4). Added `src/baseline/run.js` and the `start:baseline` script. Corrected the Database line in `AGENTS.md` (Postgres only). Added `tasks/contexts/context-17-11-26.md` and updated the process log. Re-verified on port 5432: normal run of both versions, and kill-at-Step-6 then resume of the durable version on Node 22.22.3.

**Rejected:** No baseline logic was changed. Timing values from these single manual runs are not metrics and must not be used in the report.


# AI-LOG 4 - 17/11/2026
**Asked for:** Implement Task T03: convert the baseline 10-step agent into a DBOS durable workflow with a reproducible local database. Before that, read the repo and explain "durable workflow" and "DBOS".

**Tools used:** Claude Code (Sonnet 5.5), official DBOS docs (docs.dbos.dev), Node.js, Docker

**Changed:** Added `src/change/agent.js` (same 10 steps, mocks, prompts and delays as the baseline, each step wrapped in `DBOS.runStep`), `src/change/run.js` (entry point with fixed workflow ID), `docker-compose.yml` (Postgres 16 on host port 5455), `.gitignore`, the `@dbos-inc/dbos-sdk` dependency and the `start:durable` / `db:*` npm scripts. Verified manually: a normal run completes 10 steps (750 tokens); a run killed with SIGKILL at the start of Step 6 resumed after restart, skipped Steps 1-5 and re-executed only Step 6. All 10 checkpoints appear in `dbos.operation_outputs`.

**Rejected:** SQLite as the DBOS database. The AGENTS.md stack lists "SQLite or Dockerized PostgreSQL", but the DBOS TypeScript docs state that DBOS requires Postgres, so Docker Postgres was used. Default ports 5432/5433 were already taken on the author's machine, so port 5455 was chosen. `src/baseline/agent.js` was deliberately NOT refactored; the mock functions are duplicated in `src/change/agent.js` and must be kept in sync by hand.


# AI-LOG 3 - 17/11/2026
**Asked for:** Create `context-16-11-26.md` so another AI can quickly understand the project constraints, workflow, current Task 02 status, and next steps.

**Tools used::** GitHub Copilot, workspace file tools

**Changed:** Added `context-16-11-26.md` with project rules, Task 02 implementation details, validation status, and handoff steps.

**Rejected:** No code or measurement logic was changed.


# AI-LOG 2 - 00:05 - 17/11/2026
**Asked for:** 

Implement Task T02 by creating a plain Node.js ESM baseline agent with exactly 10 sequential mock-only workflow steps, start/end logging, state tracking, and execution metrics.

**Tools used::** GitHub Copilot, workspace file tools, Node.js validation

**Changed:** Added `src/baseline/agent.js` and enabled ESM with `"type": "module"` in `package.json`.

**Rejected:** Real LLM SDKs and network APIs; no external dependencies were added.


# AI-LOG 1 - 23:00 - 16/11/2026

**Asked for:** I asked AI for creating checklist.md which includes all the tasks should done for the Seminar A5; also, creating the role-tasks.md for delivering tasks for each members (3 members)

**Tools used::** Gemini 3.1 pro - medium

**Kept:** Two files of tasks: tasks\checklist.md and awad-seminar-a5-dbos\tasks\role-tasks.md

**Changed:** Nothing changed

**Rejected:** No
