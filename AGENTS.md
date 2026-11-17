# AGENTS.md — Rules for coding agents on Seminar A5 (DBOS Durable Execution)
- Read README.md (awad-seminar-a5-dbos\README.md) first, each AI's prompt must be logged into "awad-seminar-a5-dbos\AI-LOG.md". Each task completed must be log into the author's process-log file in "awad-seminar-a5-dbos\tasks\logs"
- Read the process-log files (of each member) in "awad-seminar-a5-dbos\tasks\logs" to update the context of the tasks or read lately context files in "awad-seminar-a5-dbos\tasks\contexts". Told the user to create/update the context file in the day that they do the tasks.
Read this carefully before writing any code or tests for this repository. This project is an academic measurement study comparing a plain Node.js workflow (Baseline) against a DBOS Durable Workflow (Change).

## 1. Stack

- **Runtime:** Node.js 22 LTS, ESM, TypeScript/JavaScript.
- **Baseline (The control):** Plain Node.js script executing a 10-step AI Agent workflow.
- **Change (The variable):** DBOS (Database OS) framework providing durable execution.
- **Database (for DBOS):** Dockerized PostgreSQL 16 via `docker-compose.yml` on host port 5432 (`npm run db:up`). SQLite is NOT an option: DBOS for TypeScript requires Postgres. Must be reproducible on any reviewer's machine.
- **LLM API:** Strictly MOCKED. The agent simulates LLM latency and token counts but never calls OpenAI/Anthropic/Gemini APIs to maintain zero cost.

## 2. Commands

The system must be reproducible from a fresh clone using exactly one measurement command. 

- `npm run measure`: The core script that runs the chaos test at least 5 times and outputs raw logs to the `results/` folder.
- `npm run build`: Compiles TypeScript.
- `npm run start:baseline`: Runs the plain Node.js workflow.
- `npm run start:durable`: Runs the DBOS durable workflow.

## 3. Conventions

- **Measurement Principle:** The Baseline and the Change MUST be identical in workflow logic, step count, and mock data. The ONLY difference allowed is the execution engine (Plain Node.js vs DBOS).
- **Metric Output:** The `measure` script must output clearly: (1) Median checkpointing overhead in ms/step, (2) Re-executed steps count, (3) Re-executed LLM calls count.
- **Commits:** Conventional Commits `<type>(<scope>): <summary>`, ≤ 72 chars, imperative, no final period. 
  - Types: `feat fix test ci docs chore log`. 
  - Scopes: `baseline durable chaos metrics report`. 
  - Never use generic messages like "update code" or "fix bug".
- **Logs:** Newest entries in `AI-LOG.md` and `/tasks/logs/*.md` always go at the top or bottom depending on the established format.
- **Verify before claiming:** Do not hallucinate file existence. Open a file before saying it exists or works.

## 4. Never (Strict Prohibitions)

- **Never** call a real LLM API (OpenAI, Gemini, Claude). Always use the mock functions. We are measuring execution architecture, not model quality.
- **Never** fabricate, alter, or round metric numbers to make the results look better. All numbers in `REPORT.md` must be mathematically traceable to the raw logs in `results/`.
- **Never** expose absolute paths (e.g., `C:/Users/...`) in `results/` logs; use relative paths so Red-team reviewers don't get confused.
- **Never** change the core logic of the 10-step agent workflow in the Baseline without making the exact same change in the DBOS workflow.
- **Never** push directly to `main`. Use pull requests and feature branches (`feat/baseline`, `feat/durable`, `test/chaos`).

## 5. Permissions

Tier 3 overrides Tiers 1 and 2.

- **Tier 1, run freely:** read and search files; run `npm run measure`, linter, and type checks.
- **Tier 2, ask first:** writing or modifying `REPORT.md`, changing the logic inside the Chaos script (`measure.js`), opening a pull request, or changing the LLM mock latency parameters.
- **Tier 3, never (a human does it):** deleting the `results/` folder without backup; fabricating an `AI-LOG.md` entry about an error that didn't happen; merging into `main`.