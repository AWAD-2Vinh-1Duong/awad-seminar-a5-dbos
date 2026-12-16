Repository: [AWAD-2Vinh-1Duong/awad-seminar-a5-dbos](https://github.com/AWAD-2Vinh-1Duong/awad-seminar-a5-dbos)

# Durable Execution for Long-Running Agents with DBOS

## Introduction

An agent workflow combines model calls and tool operations whose outputs become inputs to later steps. If its process crashes while progress exists only in memory, restarting the program repeats earlier work. For a workflow using paid APIs, this can mean repeated requests as well as additional latency. Persisting step results offers a way to retain progress, but adds storage and coordination overhead.

This study compares a plain Node.js script (Baseline) with the same workflow executed through DBOS (Change). Our research question is: **When a ten-step agent workflow is killed mid-run, how many steps and LLM calls are re-executed with DBOS compared with a plain script that restarts from scratch, and how much checkpointing overhead does DBOS add in milliseconds per step?** All LLM and business tool operations are mocks: no provider API, API key or paid service is used. The experiment measures execution and recovery behaviour, rather than model quality or actual API expenditure.

## System and execution mechanism

The system uses plain JavaScript ESM on Node.js, with PostgreSQL as the DBOS system database. Both engines receive the same customer-feedback request and use identical prompts, mock functions, delays and step order. Five mock LLM steps each wait 1500 ms and return 150 simulated tokens; five mock tool steps each wait 300 ms. Reading feedback and saving a report are simulated operations, separate from the real database writes used for DBOS checkpoints.

| Step | Operation | Type |
|---|---|---|
| 1 | Analyze the request and create a plan | LLM |
| 2, 4, 6 | Fetch feedback chunks 1, 2 and 3, respectively | Tool |
| 3, 5, 7 | Summarize the corresponding feedback chunk | LLM |
| 8 | Fetch user preferences | Tool |
| 9 | Synthesize the final report | LLM |
| 10 | Save the final report | Tool |

**Baseline.** `src/baseline/agent.js` awaits the ten operations sequentially and keeps intermediate results in a local state object. There is no persisted progress. When the process is killed, that state is lost; the restarted runner begins at Step 1.

**DBOS.** `src/change/agent.js` registers the workflow with `DBOS.registerWorkflow` and wraps each mock operation in `DBOS.runStep`. DBOS persists step outcomes in PostgreSQL. During recovery, the workflow body runs again, rebuilding local state from recorded outputs without executing the corresponding completed step callbacks. An interrupted step without a recorded outcome executes again; this gives at-least-once execution for that operation. [DBOS Steps](https://docs.dbos.dev/typescript/tutorials/step-tutorial) and [Workflows](https://docs.dbos.dev/typescript/tutorials/workflow-tutorial) describe these semantics; repository-specific verification is recorded in [the T10 fact-check](docs/fact-check.md).

The durable runner uses the same database, workflow ID and pinned application version (`1.0.0`) after a crash. Its `DBOS.launch()` initiates local recovery of pending workflows, and `DBOS.startWorkflow` identifies the logical run by its ID. A fresh ID is used for each independent measurement scenario. Step logs are inside the callbacks, so replaying a saved output does not print another `Starting Step N` line.

## Measurement method

`npm run measure` runs five rounds, each with both engines under four scenarios: no crash and a crash at K ∈ {3, 6, 7}. The chaos controller sends SIGKILL upon observing `Starting Step K`, then restarts the runner. Re-executed steps are the intersection of step numbers started before the kill and after restart; re-executed LLM calls restrict that intersection to {1, 3, 5, 7, 9}. Thus, at K = 6 the baseline repeats Steps 1–6, while DBOS repeats Step 6. Only Steps 1–5 had completed before this interruption; counting Step 6 records a repeated attempt, not a completed operation or a billed API call.

For each round, checkpointing overhead is `(DBOS no-crash time − Baseline no-crash time) / 10`. Timers surround workflow execution outside the durable workflow body; process startup, database initialization and `DBOS.launch()` are excluded. This is an aggregate execution-engine overhead estimate per step, not an isolated database-write latency. Crash-run timing is not used in this calculation. Raw logs are retained and the analysis reports median and min/max across five samples per condition.

## Findings

All numbers come from `results/2026-12-15T02-25-41-985Z/`. That folder holds the raw logs `run_1.json` to `run_5.json`, and `npm run analyze` produced `summary.json` from them. The metrics are defined in `AGENTS.md` §3.

**Measurement setup:**
- **Rounds:** 5. Each round contains, for both engines, one run with no crash and one run killed at each of K = 3, 6 and 7.
- **Kill method:** SIGKILL is sent when the runner prints `Starting Step K`, then the run is restarted with the same workflow ID.
- **Software:** Node.js v22.22.1, DBOS SDK 5.5.0, PostgreSQL 16 in Docker on the same machine.
- **Machine:** Linux x64, Intel i5-11400H, 12 logical CPUs.
- **Mock step latency:** LLM steps (1, 3, 5, 7, 9) take 1500 ms each; tool steps (2, 4, 6, 8, 10) take 300 ms each.

### 1. Re-executed work after a crash

Each value below is the median across the 5 rounds. In every case min = max, so all 5 rounds produced the same count.

| Kill point K | Baseline steps | DBOS steps | Baseline LLM calls | DBOS LLM calls |
|---|---|---|---|---|
| 3 (LLM step) | 3 | 1 | 2 | 1 |
| 6 (tool step) | 6 | 1 | 3 | 0 |
| 7 (LLM step) | 7 | 1 | 4 | 1 |

- **Baseline:** restarts from Step 1, so it re-executes K steps and every LLM call among Steps 1..K.
- **DBOS:** resumes at Step K. It re-executes only the step that was running when the process died, which is the documented at-least-once behaviour. That step is an LLM call when K is odd and a tool call when K = 6.
- **What the raw logs show:** in every DBOS kill run, the restarted process prints `Starting Step` only for Steps K..10. Steps 1..K−1 are replayed from the checkpoint and are not printed again.

### 2. Checkpointing overhead (no crash)

| Metric | Median | Min | Max | n |
|---|---|---|---|---|
| Baseline total time (ms) | 9028 | 9027 | 9029 | 5 |
| DBOS total time (ms) | 9162 | 9125 | 9178 | 5 |
| **Overhead (ms/step)** | **13.3** | **9.8** | **14.9** | 5 |

- **How the overhead is computed:** each round's DBOS total time minus the same round's baseline total time, divided by 10. The per-round values are 9.8, 13.3, 14.9, 14.6 and 13.3.
- **Variability:** baseline time spreads by only 2 ms. DBOS time spreads by 53 ms, which suggests the extra variance comes from database round-trips rather than from the mock steps.
- **Size:** the overhead is about 1.5% of one run (median ≈ 133 ms over 10 steps out of ≈ 9 s).

### 3. Break-even estimate

- **Saving per crash:** a single crash at K saves the latency of Steps 1..K−1, because the baseline repeats them and DBOS does not. With the mock latencies above, that is 1800 ms at K = 3, 5100 ms at K = 6 and 5400 ms at K = 7.
- **Cost per run:** DBOS pays about 133 ms on every run, crash or not.
- **Break-even crash rate:** DBOS saves wall-clock time once the crash rate exceeds about 7.4% (K = 3), 2.6% (K = 6) or 2.5% (K = 7) of runs.
- **Caveat:** this estimate is derived from mock latencies, not measured. With real LLM calls, which are slower and cost money, the break-even point would be lower.

## Limitations

- **Mock steps.** LLM and tool calls are timers with no network I/O, no variance and no cost. The overhead ratio and the break-even rate would change with real latencies.
- **Local database.** Postgres ran on the same machine over loopback, so 13.3 ms/step is close to a best case. A remote or busy database adds network latency to every checkpoint.
- **Startup time is excluded.** Each runner times only the workflow call. Process start, `DBOS.launch()` and the database connection are outside the timer, so their cost is not part of the overhead.
- **Recovery time is not measured.** The time reported by the restarted DBOS process is not a defined metric in this study, so it is not reported here.
- **Fixed kill points.** K ∈ {3, 6, 7} was chosen in advance and every kill happens at the start of a step. Kills in the middle of a step, or during a checkpoint write, were not tested.
- **Step K is counted for both engines.** Step K had not finished when the process was killed. The work that had completed and was then repeated is therefore K − 1 steps for the baseline and 0 steps for DBOS.
- **Sample size.** There are 5 rounds on one machine with one workflow shape (10 sequential steps). The re-execution counts are deterministic. The overhead depends on the machine.

## Recommendation

**Use DBOS durable workflows when:**
- **Steps are slow or costly to repeat.** LLM calls, paid APIs and long tool runs fit this case. In our runs a crash at K = 7 repeats 1 step instead of 7 and 1 LLM call instead of 4.
- **Crashes are realistic.** Deploys, OOM kills, spot instances and long agent runs all raise the chance that a process dies mid-run. Above a few percent crash rate, the saving outweighs the ~13 ms/step overhead.
- **The team already runs Postgres**, so the system database adds no new infrastructure.

**Do not use it, or think twice, when:**
- **Steps are short and cheap.** If a full restart costs less than about 13 ms × number of steps, checkpointing costs more than it saves.
- **Latency is critical**, for example request/response paths that must answer in a few tens of milliseconds. Every step pays a database write.
- **Steps have side effects that are not idempotent**, such as payments or sending email. DBOS still re-runs the interrupted step, as Step K did in every kill run here. Such steps need their own idempotency key, so durability alone is not a safety guarantee.
- **There is no Postgres to run.** The SDK requires a Postgres system database, which brings its own operations, backup and monitoring work.
- **Crashes are rare and a retry is acceptable.** A plain script with a retry wrapper is simpler to read, test and deploy.
