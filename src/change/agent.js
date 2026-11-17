import { DBOS } from "@dbos-inc/dbos-sdk";

// IMPORTANT: the constants, mock functions, prompts, step order and step
// descriptions below are copied verbatim from src/baseline/agent.js.
// The only intended difference is the execution engine: every mock call is
// wrapped in DBOS.runStep() and the whole flow is a registered DBOS workflow.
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

// A step is the unit DBOS checkpoints. Logging lives INSIDE the step so that a
// step whose result is replayed from the database prints nothing: the logs then
// show exactly which steps were really (re-)executed after a crash.
const llmStep = (stepNumber, description, prompt) =>
  DBOS.runStep(
    async () => {
      logStepStart(stepNumber, description);
      const result = await mockLlmCall(prompt);
      logStepEnd(stepNumber);
      return result;
    },
    { name: `step-${stepNumber}-llm` },
  );

const toolStep = (stepNumber, description, toolName) =>
  DBOS.runStep(
    async () => {
      logStepStart(stepNumber, description);
      const result = await mockToolCall(toolName);
      logStepEnd(stepNumber);
      return result;
    },
    { name: `step-${stepNumber}-tool` },
  );

/**
 * The same 10-step workflow as the baseline, as a DBOS durable workflow.
 * The workflow body must stay deterministic: clocks and randomness live inside
 * steps (see mockToolCall), and timing is measured by the caller, not here.
 *
 * @param {object} requestData
 * @returns {Promise<{state: object, totalTokensUsed: number}>}
 */
async function agentWorkflow(requestData) {
  const state = {
    requestData,
    feedbackChunks: [],
    summaries: [],
    userPreferences: null,
    finalReport: null,
  };
  let totalTokensUsed = 0;

  const plan = await llmStep(
    1,
    "Analyze request and create an execution plan",
    `Create a 10-step execution plan for analyzing customer feedback: ${JSON.stringify(requestData)}`,
  );
  state.executionPlan = plan.text;
  totalTokensUsed += plan.tokensUsed;

  const feedbackChunk1 = await toolStep(
    2,
    "Fetch feedback chunk 1 from DB",
    "fetch-feedback-chunk-1",
  );
  state.feedbackChunks.push(feedbackChunk1.data);

  const summary1 = await llmStep(
    3,
    "Summarize chunk 1",
    `Summarize customer feedback chunk 1: ${JSON.stringify(feedbackChunk1.data)}`,
  );
  state.summaries.push(summary1.text);
  totalTokensUsed += summary1.tokensUsed;

  const feedbackChunk2 = await toolStep(
    4,
    "Fetch feedback chunk 2 from DB",
    "fetch-feedback-chunk-2",
  );
  state.feedbackChunks.push(feedbackChunk2.data);

  const summary2 = await llmStep(
    5,
    "Summarize chunk 2",
    `Summarize customer feedback chunk 2: ${JSON.stringify(feedbackChunk2.data)}`,
  );
  state.summaries.push(summary2.text);
  totalTokensUsed += summary2.tokensUsed;

  const feedbackChunk3 = await toolStep(
    6,
    "Fetch feedback chunk 3 from DB",
    "fetch-feedback-chunk-3",
  );
  state.feedbackChunks.push(feedbackChunk3.data);

  const summary3 = await llmStep(
    7,
    "Summarize chunk 3",
    `Summarize customer feedback chunk 3: ${JSON.stringify(feedbackChunk3.data)}`,
  );
  state.summaries.push(summary3.text);
  totalTokensUsed += summary3.tokensUsed;

  const preferences = await toolStep(
    8,
    "Fetch user configuration/preferences",
    "fetch-user-preferences",
  );
  state.userPreferences = preferences.data;

  const report = await llmStep(
    9,
    "Synthesize the final comprehensive report",
    `Synthesize a comprehensive customer feedback report from these summaries and preferences: ${JSON.stringify({
      summaries: state.summaries,
      userPreferences: state.userPreferences,
    })}`,
  );
  state.finalReport = report.text;
  totalTokensUsed += report.tokensUsed;

  const savedReport = await toolStep(
    10,
    "Save the final report to the database",
    "save-final-report",
  );
  state.savedReport = {
    ...savedReport.data,
    report: state.finalReport,
  };

  return { state, totalTokensUsed };
}

// Registered at module load; must happen before DBOS.launch().
export const durableAgentWorkflow = DBOS.registerWorkflow(agentWorkflow, {
  name: "durableAgentWorkflow",
});

/**
 * Starts (or resumes) the durable workflow under a fixed workflow ID.
 * The ID is the idempotency key: re-running with the same ID after a crash
 * resumes the existing workflow instead of starting a new one.
 *
 * @param {object} requestData
 * @param {string} workflowID
 * @returns {Promise<{state: object, totalExecutionTimeMs: number, totalTokensUsed: number}>}
 */
export async function runDurableWorkflow(requestData, workflowID) {
  const startedAt = Date.now();
  const handle = await DBOS.startWorkflow(durableAgentWorkflow, { workflowID })(
    requestData,
  );
  const { state, totalTokensUsed } = await handle.getResult();

  return {
    state,
    totalExecutionTimeMs: Date.now() - startedAt,
    totalTokensUsed,
  };
}
