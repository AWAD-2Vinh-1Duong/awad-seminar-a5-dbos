// T05: `npm run measure`. Runs ROUNDS rounds; each round runs both engines once
// with no crash (overhead metric) and once per kill point (re-execution metric).
// Raw results go to results/<timestamp>/run_<n>.json, then analyze.js (T06)
// prints median/spread and writes summary.json.
import { execSync } from "node:child_process";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import os from "node:os";
import { runChaos } from "./chaos.js";
import { analyzeDir, printSummary } from "./analyze.js";

const ROUNDS = 5;
const KILL_POINTS = [3, 6, 7]; // fixed list agreed in tasks/logs/duong/Feedback-and-answers.md
const ENGINES = ["baseline", "durable"];

// Bring-your-own Postgres (e.g. port 5432 already taken): set DBOS_SYSTEM_DATABASE_URL
// and the Docker reset is skipped. Every run uses a fresh workflow ID either way.
if (process.env.DBOS_SYSTEM_DATABASE_URL) {
  console.log("DBOS_SYSTEM_DATABASE_URL is set: using that Postgres, skipping db:reset");
} else {
  console.log("Resetting Postgres (npm run db:reset)...");
  execSync("npm run db:reset", { stdio: "inherit" });
}

const startedAt = new Date().toISOString();
// Relative folder name only (AGENTS.md: no absolute paths in results/). A new
// folder per measurement, so earlier results are never overwritten.
const outDir = `results/${startedAt.replace(/[:.]/g, "-")}`;
mkdirSync(outDir, { recursive: true });

const dbosVersion = JSON.parse(
  readFileSync("node_modules/@dbos-inc/dbos-sdk/package.json", "utf8"),
).version;
writeFileSync(
  `${outDir}/meta.json`,
  JSON.stringify(
    {
      startedAt,
      rounds: ROUNDS,
      killPoints: KILL_POINTS,
      engines: ENGINES,
      node: process.version,
      dbosSdk: dbosVersion,
      platform: `${os.platform()} ${os.release()} ${os.arch()}`,
      cpu: os.cpus()[0]?.model ?? "unknown",
      cpuCount: os.cpus().length,
    },
    null,
    2,
  ) + "\n",
);

const scenarios = [null, ...KILL_POINTS];
for (let round = 1; round <= ROUNDS; round++) {
  const runs = [];
  for (const killAt of scenarios) {
    // Engines alternate inside each scenario so slow drift hits both equally.
    for (const engine of ENGINES) {
      const label = `round ${round}/${ROUNDS} ${engine} ${killAt === null ? "no crash" : `kill at Step ${killAt}`}`;
      process.stdout.write(`${label} ... `);
      const result = await runChaos(engine, killAt);
      runs.push({ round, ...result });
      console.log(
        killAt === null
          ? `${result.summary.totalExecutionTimeMs} ms`
          : `re-executed ${result.reExecutedSteps} steps, ${result.reExecutedLlmCalls} LLM calls`,
      );
    }
  }
  writeFileSync(`${outDir}/run_${round}.json`, JSON.stringify({ round, runs }, null, 2) + "\n");
}

console.log(`\nRaw results written to ${outDir}/ (meta.json, run_1.json ... run_${ROUNDS}.json)`);
printSummary(analyzeDir(outDir));
