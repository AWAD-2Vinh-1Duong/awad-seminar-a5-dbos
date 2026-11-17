import { DBOS } from "@dbos-inc/dbos-sdk";
import { runDurableWorkflow } from "./agent.js";

// Postgres from docker-compose.yml (host port 5432). Override with the env var.
const DEFAULT_DB_URL =
  "postgresql://postgres:dbos@localhost:5432/awad_a5_dbos_sys";

// Fixed so a restarted process can find and resume the interrupted workflow.
// Pass a different ID (arg 1 or WORKFLOW_ID) to start a brand-new run.
const workflowID = process.argv[2] ?? process.env.WORKFLOW_ID ?? "agent-run-1";

// Same request payload as the baseline experiment.
const requestData = { topic: "customer-feedback-analysis", chunks: 3 };

DBOS.setConfig({
  name: "awad-a5-dbos",
  // Pinned: DBOS only recovers workflows that belong to the same application
  // version, and the default version is derived from the source code.
  applicationVersion: "1.0.0",
  systemDatabaseUrl: process.env.DBOS_SYSTEM_DATABASE_URL ?? DEFAULT_DB_URL,
});

// launch() also recovers any PENDING workflows left behind by a crashed process.
await DBOS.launch();

try {
  console.log(`Durable workflow ID: ${workflowID}`);
  const result = await runDurableWorkflow(requestData, workflowID);
  console.log(
    JSON.stringify({
      workflowID,
      totalExecutionTimeMs: result.totalExecutionTimeMs,
      totalTokensUsed: result.totalTokensUsed,
    }),
  );
} finally {
  await DBOS.shutdown();
}
