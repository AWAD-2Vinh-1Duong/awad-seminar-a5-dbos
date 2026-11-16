const TOOL_DELAY_MS = 300;
const LLM_DELAY_MS = 1500;

const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

/**
 * Simulates a fast database or internal service call without making a network request.
 * @param {string} toolName
 * @returns {Promise<{toolName: string, data: object}>}
 */
async function mockToolCall(toolName) {
  await wait(TOOL_DELAY_MS);

  return {
    toolName,
    data: {
      source: "mock-feedback-database",
      toolName,
      retrievedAt: new Date().toISOString(),
    },
  };
}

/**
 * Simulates a slow, expensive LLM request without calling a real provider.
 * @param {string} prompt
 * @returns {Promise<{text: string, tokensUsed: number}>}
 */
async function mockLlmCall(prompt) {
  await wait(LLM_DELAY_MS);

  return {
    text: `[Mock LLM response] Processed prompt: ${prompt}`,
    tokensUsed: 150,
  };
}

const logStepStart = (stepNumber, description) => {
  console.log(`Starting Step ${stepNumber}: ${description}`);
};

const logStepEnd = (stepNumber) => {
  console.log(`Completed Step ${stepNumber}`);
};

/**
 * Runs the non-durable baseline workflow from start to finish.
 * The state object is intentionally kept in memory so a process restart
 * re-executes the workflow from Step 1, matching the experiment's control.
 *
 * @param {object} requestData
 * @returns {Promise<{state: object, totalExecutionTimeMs: number, totalTokensUsed: number}>}
 */
export async function runBaselineWorkflow(requestData) {
  const startedAt = Date.now();
  const state = {
    requestData,
    feedbackChunks: [],
    summaries: [],
    userPreferences: null,
    finalReport: null,
  };
  let totalTokensUsed = 0;

  logStepStart(1, "Analyze request and create an execution plan");
  const plan = await mockLlmCall(
    `Create a 10-step execution plan for analyzing customer feedback: ${JSON.stringify(requestData)}`,
  );
  state.executionPlan = plan.text;
  totalTokensUsed += plan.tokensUsed;
  logStepEnd(1);

  logStepStart(2, "Fetch feedback chunk 1 from DB");
  const feedbackChunk1 = await mockToolCall("fetch-feedback-chunk-1");
  state.feedbackChunks.push(feedbackChunk1.data);
  logStepEnd(2);

  logStepStart(3, "Summarize chunk 1");
  const summary1 = await mockLlmCall(
    `Summarize customer feedback chunk 1: ${JSON.stringify(feedbackChunk1.data)}`,
  );
  state.summaries.push(summary1.text);
  totalTokensUsed += summary1.tokensUsed;
  logStepEnd(3);

  logStepStart(4, "Fetch feedback chunk 2 from DB");
  const feedbackChunk2 = await mockToolCall("fetch-feedback-chunk-2");
  state.feedbackChunks.push(feedbackChunk2.data);
  logStepEnd(4);

  logStepStart(5, "Summarize chunk 2");
  const summary2 = await mockLlmCall(
    `Summarize customer feedback chunk 2: ${JSON.stringify(feedbackChunk2.data)}`,
  );
  state.summaries.push(summary2.text);
  totalTokensUsed += summary2.tokensUsed;
  logStepEnd(5);

  logStepStart(6, "Fetch feedback chunk 3 from DB");
  const feedbackChunk3 = await mockToolCall("fetch-feedback-chunk-3");
  state.feedbackChunks.push(feedbackChunk3.data);
  logStepEnd(6);

  logStepStart(7, "Summarize chunk 3");
  const summary3 = await mockLlmCall(
    `Summarize customer feedback chunk 3: ${JSON.stringify(feedbackChunk3.data)}`,
  );
  state.summaries.push(summary3.text);
  totalTokensUsed += summary3.tokensUsed;
  logStepEnd(7);

  logStepStart(8, "Fetch user configuration/preferences");
  const preferences = await mockToolCall("fetch-user-preferences");
  state.userPreferences = preferences.data;
  logStepEnd(8);

  logStepStart(9, "Synthesize the final comprehensive report");
  const report = await mockLlmCall(
    `Synthesize a comprehensive customer feedback report from these summaries and preferences: ${JSON.stringify({
      summaries: state.summaries,
      userPreferences: state.userPreferences,
    })}`,
  );
  state.finalReport = report.text;
  totalTokensUsed += report.tokensUsed;
  logStepEnd(9);

  logStepStart(10, "Save the final report to the database");
  const savedReport = await mockToolCall("save-final-report");
  state.savedReport = {
    ...savedReport.data,
    report: state.finalReport,
  };
  logStepEnd(10);

  return {
    state,
    totalExecutionTimeMs: Date.now() - startedAt,
    totalTokensUsed,
  };
}