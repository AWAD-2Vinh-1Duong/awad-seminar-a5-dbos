import test from "node:test";
import assert from "node:assert/strict";
import { median, summarize } from "./analyze.js";

test("median of odd and even counts", () => {
  assert.equal(median([3, 1, 2]), 2);
  assert.equal(median([4, 1, 3, 2]), 2.5);
});

const normal = (round, engine, ms) => ({ round, engine, killAt: null, summary: { totalExecutionTimeMs: ms } });
const killed = (round, engine, killAt, steps, llm) => ({ round, engine, killAt, reExecutedSteps: steps, reExecutedLlmCalls: llm });

test("overhead is paired by round and divided by 10 steps", () => {
  const s = summarize([
    normal(1, "baseline", 9000), normal(1, "durable", 9100), // 10 ms/step
    normal(2, "baseline", 9050), normal(2, "durable", 9250), // 20 ms/step
    normal(3, "baseline", 9000), normal(3, "durable", 9150), // 15 ms/step
    killed(1, "baseline", 6, 6, 3), killed(1, "durable", 6, 1, 0),
    killed(2, "baseline", 6, 6, 3), killed(2, "durable", 6, 2, 0),
  ]);
  assert.deepEqual(
    [s.checkpointOverheadMsPerStep.median, s.checkpointOverheadMsPerStep.min, s.checkpointOverheadMsPerStep.max],
    [15, 10, 20],
  );
  assert.equal(s.reExecution.baseline[6].steps.median, 6);
  assert.deepEqual([s.reExecution.durable[6].steps.min, s.reExecution.durable[6].steps.max], [1, 2]);
  assert.equal(s.reExecution.durable[6].llmCalls.max, 0);
});
