// T04 chaos script: start one engine, SIGKILL it when it prints "Starting Step K",
// restart it, and count what was executed twice (definitions: AGENTS.md section 3).
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

export const LLM_STEPS = [1, 3, 5, 7, 9];
const RUNNERS = {
  baseline: "src/baseline/run.js",
  durable: "src/change/run.js",
};
const STEP_LINE = /^Starting Step (\d+):/;

/** Steps started both before the kill and after the restart. */
export function countReExecuted(stepsBefore, stepsAfter) {
  const before = new Set(stepsBefore);
  const steps = [...new Set(stepsAfter)].filter((s) => before.has(s)).sort((a, b) => a - b);
  return {
    reExecutedStepNumbers: steps,
    reExecutedSteps: steps.length,
    reExecutedLlmCalls: steps.filter((s) => LLM_STEPS.includes(s)).length,
  };
}

/**
 * Runs the engine once. If killAt is set, SIGKILLs it at "Starting Step <killAt>".
 * Resolves with the stdout lines, the steps started, the exit info and the
 * runner's final JSON line (totalExecutionTimeMs, totalTokensUsed) if it finished.
 */
function runOnce(engine, workflowID, killAt) {
  const args = [RUNNERS[engine]];
  if (engine === "durable") args.push(workflowID);

  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, args, {
      cwd: fileURLToPath(new URL("../..", import.meta.url)),
      stdio: ["ignore", "pipe", "pipe"],
    });
    const lines = [];
    const steps = [];
    let killed = false;
    let buffer = "";
    let stderr = "";

    child.stdout.on("data", (chunk) => {
      buffer += chunk;
      let newline;
      while ((newline = buffer.indexOf("\n")) >= 0) {
        const line = buffer.slice(0, newline);
        buffer = buffer.slice(newline + 1);
        lines.push(line);
        const match = STEP_LINE.exec(line);
        if (!match) continue;
        const step = Number(match[1]);
        steps.push(step);
        if (step === killAt && !killed) {
          killed = true;
          child.kill("SIGKILL");
        }
      }
    });
    child.stderr.on("data", (chunk) => (stderr += chunk));
    child.on("error", reject);
    child.on("close", (code, signal) => {
      if (buffer) lines.push(buffer);
      let summary = null;
      for (const line of lines) {
        if (line.startsWith("{")) {
          try { summary = JSON.parse(line); } catch { /* not the summary line */ }
        }
      }
      resolve({ lines, steps, code, signal, killed, summary, stderr });
    });
  });
}

/**
 * One chaos scenario. killAt = null means a normal run with no crash (used for
 * the overhead metric). Otherwise: run, kill at Step killAt, restart with the
 * same workflow ID, and count re-executed steps and LLM calls.
 */
export async function runChaos(engine, killAt = null, workflowID = `chaos-${engine}-k${killAt ?? 0}-${Date.now()}`) {
  if (!RUNNERS[engine]) throw new Error(`Unknown engine "${engine}" (baseline | durable)`);
  if (killAt !== null && !(Number.isInteger(killAt) && killAt >= 1 && killAt <= 10)) {
    throw new Error(`killAt must be an integer 1-10, got ${killAt}`);
  }

  const first = await runOnce(engine, workflowID, killAt);
  if (killAt === null) {
    if (first.code !== 0) throw new Error(`${engine} run failed (code ${first.code}):\n${first.stderr}`);
    return { engine, killAt, workflowID, stepsRun: first.steps, summary: first.summary, logs: { run: first.lines } };
  }
  if (!first.killed) throw new Error(`${engine} never reached Step ${killAt}:\n${first.stderr}`);

  const second = await runOnce(engine, workflowID, null);
  if (second.code !== 0) throw new Error(`${engine} restart failed (code ${second.code}):\n${second.stderr}`);

  return {
    engine,
    killAt,
    workflowID,
    stepsBeforeKill: first.steps,
    stepsAfterRestart: second.steps,
    ...countReExecuted(first.steps, second.steps),
    summary: second.summary,
    logs: { beforeKill: first.lines, afterRestart: second.lines },
  };
}

// CLI: node src/scripts/chaos.js <baseline|durable> [killAtStep]
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [engine, k] = process.argv.slice(2);
  const result = await runChaos(engine, k === undefined ? null : Number(k));
  const { logs, ...rest } = result;
  console.log(JSON.stringify(rest, null, 2));
}
