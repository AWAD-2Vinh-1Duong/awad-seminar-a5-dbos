import test from "node:test";
import assert from "node:assert/strict";
import { countReExecuted } from "./chaos.js";

test("baseline killed at Step 6 re-executes Steps 1-6 (3 LLM calls)", () => {
  const r = countReExecuted([1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.deepEqual(r.reExecutedStepNumbers, [1, 2, 3, 4, 5, 6]);
  assert.equal(r.reExecutedSteps, 6);
  assert.equal(r.reExecutedLlmCalls, 3);
});

test("durable killed at Step 7 re-executes only Step 7 (1 LLM call)", () => {
  const r = countReExecuted([1, 2, 3, 4, 5, 6, 7], [7, 8, 9, 10]);
  assert.deepEqual(r.reExecutedStepNumbers, [7]);
  assert.equal(r.reExecutedSteps, 1);
  assert.equal(r.reExecutedLlmCalls, 1);
});

test("durable killed at a tool step re-executes no LLM call", () => {
  const r = countReExecuted([1, 2, 3, 4, 5, 6], [6, 7, 8, 9, 10]);
  assert.equal(r.reExecutedSteps, 1);
  assert.equal(r.reExecutedLlmCalls, 0);
});
