# T10 | Technical fact-check and references

Verified on 2026-12-01 against the repository, the installed DBOS SDK, and the official sources below. Reference numbers are provisional for the final report.

## Versions and environment

| Item | Verified claim | Repository evidence |
| --- | --- | --- |
| DBOS SDK | npm published `@dbos-inc/dbos-sdk` **5.5.0** on **2026-11-10 UTC**. Its declared Node.js minimum is **20**. The npm registry integrity value matches the lockfile. [1] | [package.json](../package.json) declares `^5.5.0`, [package-lock.json](../package-lock.json) resolves exactly `5.5.0`, and the installed SDK reports `5.5.0`. A clean `npm ci` uses the lockfile. [2] |
| Node.js | Node.js **22.0.0** was released on **2024-04-24**. **22.11.0** marked the line's transition to LTS on **2024-10-29**. [3], [4] | [AGENTS.md](../AGENTS.md) specifies Node.js 22 LTS for reproducibility. [package.json](../package.json) declares the broader `>=20` compatibility range, enables ESM, and runs the JavaScript entry points directly. |
| PostgreSQL | PostgreSQL **16** was first released on **2023-09-14**. DBOS uses PostgreSQL as its system database. [5], [6] | [docker-compose.yml](../docker-compose.yml) uses `postgres:16-alpine` and publishes port 5432 on the loopback interface. This tag selects the major release line. Record the exact server version for the eventual measurement run. |

## Checkpointing and recovery

| Claim | Evidence |
| --- | --- |
| `DBOS.registerWorkflow` registers the workflow and each `DBOS.runStep` wraps one mock operation. The SDK serializes and stores an operation's outcome in the system database. | [Durable workflow implementation](../src/change/agent.js), DBOS Steps [7], and the source revision published with SDK 5.5.0 [8]. The SDK uses `operation_outputs` for recorded steps and `workflow_status` for execution state under the configured system schema. |
| In this local setup, `DBOS.launch()` initiates recovery of the executor's matching `PENDING` workflows. The process uses the same database and application version across restarts. | [Durable runner](../src/change/run.js) sets `applicationVersion` to `1.0.0`. The SDK's initialization calls `recoverPendingWorkflows` without Conductor, and the recovery query filters by executor and application version. [6], [8], [9] |
| Passing the same `workflowID` to `DBOS.startWorkflow` identifies the same logical execution. A fresh ID identifies an independent run. | [Durable workflow implementation](../src/change/agent.js) starts the workflow with the selected ID, then awaits `handle.getResult()`. DBOS documents the ID as an idempotency key. [10] |
| Recovery can replay the workflow body using recorded step outputs. A step interrupted before its outcome is durably recorded may execute again. | DBOS Workflows [10] and SDK source [8]. In this repo, `Completed Step N` is printed inside the callback before the SDK records the output. The log line alone does not establish that the checkpoint is durable. |

## Text for the report

> The experiment targets Node.js 22 LTS and uses DBOS SDK 5.5.0, resolved by the npm lockfile, with PostgreSQL 16 as the DBOS system database [1]–[6]. The durable implementation registers the same ten-step workflow as the plain Node.js baseline and wraps each mock operation in `DBOS.runStep` [7]. On restart, DBOS launches recovery for pending workflows associated with the local executor and application version. Reusing the workflow ID identifies the original logical execution [8]–[10]. During recovery, DBOS reuses recorded step results. An operation interrupted before its result is persisted can run again [8], [10].

The [T03 process log](../tasks/logs/quang-vinh-process-log.md) records a manual interruption at Step 6. T10 verified documentation and source. The automated measurements and their raw logs will supply the report's results.

## References

[1] npm, “Registry metadata for `@dbos-inc/dbos-sdk`,” entry 5.5.0, Nov. 10, 2026. [Online]. Available at <https://registry.npmjs.org/@dbos-inc%2fdbos-sdk>.

[2] npm, “npm-ci,” npm Docs. [Online]. Available at <https://docs.npmjs.com/cli/v11/commands/npm-ci/>.

[3] Node.js, “Node.js 22.0.0 (Current),” Apr. 24, 2024. [Online]. Available at <https://nodejs.org/en/blog/release/v22.0.0>.

[4] Node.js, “Node.js 22.11.0 (LTS),” Oct. 29, 2024. [Online]. Available at <https://nodejs.org/en/blog/release/v22.11.0>.

[5] PostgreSQL Global Development Group, “Release 16,” Sept. 14, 2023. [Online]. Available at <https://www.postgresql.org/docs/16/release-16.html>.

[6] DBOS, Inc., “Configuration,” DBOS TypeScript Docs. [Online]. Available at <https://docs.dbos.dev/typescript/reference/configuration>.

[7] DBOS, Inc., “Steps,” DBOS TypeScript Docs. [Online]. Available at <https://docs.dbos.dev/typescript/tutorials/step-tutorial>.

[8] DBOS, Inc., “DBOS Transact TypeScript source,” commit `70449427899a08d6e211bfb77947ce32e954f6ef`, identified by the SDK 5.5.0 npm metadata. [Online]. Available at <https://github.com/dbos-inc/dbos-transact-ts/tree/70449427899a08d6e211bfb77947ce32e954f6ef>.

[9] DBOS, Inc., “Workflow Recovery,” DBOS Docs. [Online]. Available at <https://docs.dbos.dev/production/workflow-recovery>.

[10] DBOS, Inc., “Workflows,” DBOS TypeScript Docs. [Online]. Available at <https://docs.dbos.dev/typescript/tutorials/workflow-tutorial>.

All online sources were accessed on Dec. 1, 2026.
