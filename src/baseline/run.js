import { runBaselineWorkflow } from "./agent.js";

// Same request payload as the durable runner (src/change/run.js).
const requestData = { topic: "customer-feedback-analysis", chunks: 3 };

const result = await runBaselineWorkflow(requestData);

console.log(
  JSON.stringify({
    totalExecutionTimeMs: result.totalExecutionTimeMs,
    totalTokensUsed: result.totalTokensUsed,
  }),
);
