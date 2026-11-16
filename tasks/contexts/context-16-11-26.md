# Session Context: 2026-11-17

## Project

- Repository: Seminar A5, durable execution for long-running AI agents using DBOS.
- Research question: compare a plain Node.js 10-step workflow with the same workflow implemented as a DBOS durable workflow after a mid-run process crash.
- Runtime target: Node.js 22 LTS with ESM.
- Real LLM APIs are forbidden. All LLM behavior, latency, and token usage must be mocked.

## Rules for Future AI Agents

1. Read `README.md`, `AGENTS.md`, and the process logs before making changes.
2. Record every AI prompt/task in `AI-LOG.md` and record completed work in the appropriate member process log.
3. Keep Baseline and Change identical in workflow steps, mock data, and logic. Only the execution engine may differ.
4. Do not fabricate metrics. Report median and min/max spread from raw files in `results/`.
5. Do not expose absolute paths in measurement logs.
6. Follow Conventional Commits: `<type>(<scope>): <imperative summary>`, at most 72 characters, no final period.
7. Do not push directly to `main`; use an appropriate feature branch before pushing.

## Repository Status

- Current branch: `main`.
- Latest commit: `fe9bcaa feat(baseline): add mock ten-step agent`.
- Task 02 is implemented and committed.
- `package.json` has `"type": "module"`.
- At the time of this session, `node` and `npm` were unavailable on `PATH`, so runtime execution could not be completed. Static checks and language-service validation passed.

## Task 02 Implementation

File: `src/baseline/agent.js`

- Exports `runBaselineWorkflow(requestData)`.
- Uses an in-memory state object and executes exactly 10 sequential steps.
- Steps 1, 3, 5, 7, and 9 use `mockLlmCall()` with a 1500 ms delay and 150 mock tokens each.
- Steps 2, 4, 6, 8, and 10 use `mockToolCall()` with a 300 ms delay.
- Logs `Starting Step N` and `Completed Step N` for every step so a future chaos script can identify boundaries.
- Returns `state`, `totalExecutionTimeMs`, and `totalTokensUsed`.
- The baseline intentionally keeps state in memory; a restart re-executes from Step 1.

## Next Work

1. Ensure Node.js 22 and npm are available, then run the baseline workflow.
2. Implement the matching DBOS durable workflow in `src/change/`.
3. Add chaos and measurement automation in `src/scripts/`.
4. Configure `npm run measure` to run at least five scenarios and write raw logs under `results/`.
5. Update README with reproducible setup and measurement instructions.
6. Derive report metrics from raw logs only.