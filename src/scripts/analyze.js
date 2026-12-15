// T06: median and spread (min/max) from the raw files written by measure.js.
// Usage: node src/scripts/analyze.js [results/<timestamp>]   (default: newest folder)
// Writes summary.json next to the raw files and prints a table.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const STEPS_PER_WORKFLOW = 10;

export function median(values) {
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

const stats = (values) => ({
  median: median(values),
  min: Math.min(...values),
  max: Math.max(...values),
  n: values.length,
  values,
});

/**
 * runs: the flat list of runChaos() results (each with round, engine, killAt).
 * Overhead per round = (durable no-crash ms - baseline no-crash ms) / 10 steps,
 * paired by round so both engines share the same moment of the machine.
 */
export function summarize(runs) {
  const normal = (engine) =>
    runs.filter((r) => r.engine === engine && r.killAt === null);
  const baselineByRound = new Map(normal("baseline").map((r) => [r.round, r.summary.totalExecutionTimeMs]));

  const overhead = normal("durable")
    .filter((r) => baselineByRound.has(r.round))
    .map((r) => (r.summary.totalExecutionTimeMs - baselineByRound.get(r.round)) / STEPS_PER_WORKFLOW);
  if (overhead.length === 0) throw new Error("No paired no-crash runs found");

  const killPoints = [...new Set(runs.filter((r) => r.killAt !== null).map((r) => r.killAt))].sort((a, b) => a - b);
  const reExecution = {};
  for (const engine of ["baseline", "durable"]) {
    reExecution[engine] = {};
    for (const k of killPoints) {
      const killed = runs.filter((r) => r.engine === engine && r.killAt === k);
      reExecution[engine][k] = {
        steps: stats(killed.map((r) => r.reExecutedSteps)),
        llmCalls: stats(killed.map((r) => r.reExecutedLlmCalls)),
      };
    }
  }

  return {
    checkpointOverheadMsPerStep: stats(overhead),
    totalTimeNoCrashMs: {
      baseline: stats(normal("baseline").map((r) => r.summary.totalExecutionTimeMs)),
      durable: stats(normal("durable").map((r) => r.summary.totalExecutionTimeMs)),
    },
    reExecution,
  };
}

/** Reads results/<dir>/run_*.json, writes summary.json, returns the summary. */
export function analyzeDir(dir) {
  const files = readdirSync(dir).filter((f) => /^run_\d+\.json$/.test(f));
  if (files.length === 0) throw new Error(`No run_*.json files in ${dir}`);
  const runs = files.flatMap((f) => JSON.parse(readFileSync(`${dir}/${f}`, "utf8")).runs);
  const summary = { source: dir, rounds: files.length, ...summarize(runs) };
  writeFileSync(`${dir}/summary.json`, JSON.stringify(summary, null, 2) + "\n");
  return summary;
}

const range = (s) => `${s.median} (min ${s.min}, max ${s.max})`;

export function printSummary(s) {
  console.log(`\nSummary of ${s.source} (${s.rounds} rounds; median, spread min-max)`);
  console.log(`Checkpointing overhead, DBOS vs baseline: ${range(s.checkpointOverheadMsPerStep)} ms/step`);
  console.log(`No-crash total time: baseline ${range(s.totalTimeNoCrashMs.baseline)} ms, DBOS ${range(s.totalTimeNoCrashMs.durable)} ms`);
  console.log("Re-executed after kill    | baseline steps | baseline LLM | DBOS steps | DBOS LLM");
  for (const k of Object.keys(s.reExecution.baseline)) {
    const b = s.reExecution.baseline[k];
    const d = s.reExecution.durable[k];
    console.log(
      `Kill at Step ${k}`.padEnd(26) +
        `| ${range(b.steps)} | ${range(b.llmCalls)} | ${range(d.steps)} | ${range(d.llmCalls)}`,
    );
  }
  console.log(`Written to ${s.source}/summary.json`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  // ISO timestamps sort correctly as strings, so the last folder is the newest.
  const dir = process.argv[2]?.replace(/\/$/, "") ??
    `results/${readdirSync("results").filter((d) => /^\d{4}-/.test(d)).sort().at(-1)}`;
  printSummary(analyzeDir(dir));
}
