# Process Log: [Name of Member]
Rule: Add the newest log on the top of the process-log fie
Please log your daily progress using the format below. Add a new entry for every day you work on the project.

## [2026-12-16] - T12 preparation
* **Completed:** Prepared `slides/slides-scripts.md` with 10 slides (7:10), three speaker assignments, slide copy, speaker notes and asset placeholders.
* **Bàn giao T12–T15:** Cập nhật `tasks/role-tasks.md` và kịch bản theo phân công mới. Cả nhóm bổ sung nội dung, Quang Vinh xuất Markdown và PDF, rồi từng người quay phần slide đã giao.
* **Slide 02:** Điền timeline 10 bước từ mã workflow và kiểm tra trạng thái trước crash bước 6 trong log vòng 1.

## [2026-12-16] - T09
* **Tasks Completed today:** Added Introduction, System and execution mechanism, and Measurement method to `REPORT.md`, with the repository link on the first line. Explained the shared mock workflow, baseline restart, DBOS checkpoint replay, interrupted-step repetition, and measurement definitions. Marked T09 complete in both task lists.
* **Verification:** Checked against workflow/runner/measurement source, recorded metadata and official DBOS documentation. Existing T11 sections retained verbatim; no runtime tests or new measurements.
* **Next steps:** Complete T07 README and prepare presentation materials. Review final report pagination against the three-page limit when exporting.

## [2026-11-17] - Session Context
* **Tasks Completed today:**
  * Created `context-16-11-26.md` to document project constraints, Task 02 status, and handoff steps for future AI agents.
* **Issues / Blockers encountered:**
  * Node.js and npm are not available on `PATH`, so runtime validation remains pending.
* **Next steps for tomorrow:**
  * Continue with the matching DBOS durable workflow and measurement setup.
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

## [2026-11-17]
* **Tasks Completed today:**
  * [T02] Created the plain Node.js ESM baseline agent with exactly 10 sequential workflow steps.
  * Added mock tool/LLM calls, state tracking, step boundary logs, token counting, and execution timing.
* **Issues / Blockers encountered:**
  * No blockers. Real LLM APIs were intentionally excluded to preserve the zero-cost constraint.
* **Next steps for tomorrow:**
  * Review the baseline workflow against the future durable implementation.
  * [Time spent: X hours]

---