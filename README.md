# Seminar A5: Durable Execution with DBOS

A measurement study. A 10-step AI agent (all LLM and tool calls are mocked, no API key, zero cost) runs twice:

- **Baseline:** plain Node.js. If the process is killed, the workflow starts again from Step 1.
- **Change:** the same workflow on [DBOS](https://github.com/dbos-inc/dbos-transact-ts) with PostgreSQL. Every step is checkpointed, so a restarted process resumes where it died.

The experiment kills both engines with `SIGKILL` at the same step and measures (1) the checkpointing overhead in ms/step, (2) how many steps are re-executed, (3) how many LLM calls are re-executed. See [AGENTS.md](AGENTS.md) section 3 for the exact metric definitions and [docs/architecture.md](docs/architecture.md) for the design.

## Prerequisites

| Tool | Version | Check |
|---|---|---|
| Node.js | 22 LTS (22.x; `package.json` allows `>=20`) | `node -v` |
| Docker with Compose | any recent version, daemon running | `docker compose version` |
| Free TCP port | **5432** on `127.0.0.1` (see [Troubleshooting](#troubleshooting)) | `ss -ltn \| grep 5432` |

No account, API key or network access to an LLM is needed. Internet is only used by `npm ci` and by Docker to pull `postgres:16-alpine` the first time.

## How to run the measurement (fresh clone)

```bash
git clone <repository-url>
cd awad-seminar-a5-dbos
npm ci
npm run measure
```

That is all. `npm ci` installs the versions pinned in `package-lock.json` (DBOS SDK 5.5.0). `npm run measure` resets the database itself (`npm run db:reset`: it removes and recreates the Postgres 16 container), so you do not need to start Docker services by hand.

What `npm run measure` does:

1. Recreates the Postgres container (host port 5432).
2. Runs **5 rounds**. Each round runs both engines (baseline, durable) for 4 scenarios: no crash, killed at Step 3, killed at Step 6, killed at Step 7. That is 40 runs.
3. In a crash scenario the process is killed when its log prints `Starting Step K`, then restarted with the same command (the durable run reuses the same workflow ID).
4. Writes the raw data to a new folder `results/<timestamp>/` (`meta.json`, `run_1.json` ... `run_5.json`, each containing the raw stdout of every run). Older folders are never overwritten.
5. Computes the statistics, writes `results/<timestamp>/summary.json` and prints a table with the median and the spread (min/max) over the 5 rounds.

Expect about **8 minutes**. Do not use the machine heavily meanwhile, because the timings are what is being measured.

### What you should see

The table printed at the end has three groups of numbers:

- **Checkpointing overhead (ms/step):** (DBOS total time - baseline total time) / 10 from the no-crash runs, per round. Reference run (`results/2026-12-15T02-25-41-985Z/summary.json`): median 13.3, min 9.8, max 14.9. A second run from a fresh clone on the same machine, with other containers running, gave median 31 (min 28.1, max 34.1). The overhead depends strongly on the machine and its load, but DBOS should always be a little slower than the baseline (about 9.0 s total for the baseline, 9.1-9.4 s for DBOS).
- **Re-executed steps:** the baseline re-executes exactly K steps when killed at Step K (3, 6, 7). DBOS re-executes exactly 1 step (the step that was running when the process died).
- **Re-executed LLM calls:** the same count limited to the LLM steps (1, 3, 5, 7, 9). Baseline: 2, 3, 4. DBOS: 1, 0, 1.

The re-execution counts are deterministic (identical in all 5 rounds); only the timings vary between machines.

## Other commands

| Command | Purpose |
|---|---|
| `npm run measure` | Full measurement described above |
| `npm run analyze [results/<timestamp>]` | Recompute `summary.json` and the table from existing raw files (default: newest folder) |
| `npm run chaos -- <baseline\|durable> <K>` | One chaos run: kill at Step K (1-10), restart, print the counts |
| `npm run start:baseline` | Run the plain Node.js workflow once |
| `npm run start:durable [workflowID]` | Run, or resume, the DBOS workflow (default ID `agent-run-1`) |
| `npm run db:up` / `db:down` / `db:reset` | Start / remove / recreate the Postgres container |
| `npm test` | Unit tests of the chaos counting and the statistics |

`start:durable` and `chaos` with `durable` need Postgres running (`npm run db:up`).

## Troubleshooting

**Port 5432 is already in use.** `db:reset` fails if another Postgres already listens on 5432 (check with `ss -ltn | grep 5432` or `docker ps`). Either stop that service, or use your own Postgres on another port: start any empty Postgres 16, then set `DBOS_SYSTEM_DATABASE_URL` and run `npm run measure`. When this variable is set, `measure` skips the Docker reset and uses your database:

```bash
docker run -d --name a5-pg -e POSTGRES_PASSWORD=dbos -p 127.0.0.1:5455:5432 postgres:16-alpine
export DBOS_SYSTEM_DATABASE_URL=postgresql://postgres:dbos@localhost:5455/awad_a5_dbos_sys
npm run measure
docker rm -f a5-pg   # clean up afterwards
```

Every run uses a fresh workflow ID, so results do not depend on leftover data in that database.

**Docker daemon not running / permission denied.** Start Docker, or add your user to the `docker` group, then retry.

**Different numbers from the reference run.** Timings depend on the CPU and the load of the machine. Compare the shape of the result (baseline re-executes K steps, DBOS re-executes 1), not the absolute milliseconds.

## Rules of the experiment

- The mocked LLM and tool latencies (1500 ms and 300 ms) and the 10-step logic are identical in `src/baseline/` and `src/change/`. The only difference is the execution engine.
- Raw logs in `results/` contain relative paths only. All numbers in `REPORT.md` must be traceable to `results/`.
- Contributors and AI agents: read [AGENTS.md](AGENTS.md) first.

## Repository layout

```
awad-seminar-a5-dbos/
├── README.md                 # this file
├── REPORT.md                 # main report
├── AI-LOG.md                 # AI usage log (newest entry first)
├── SELF_ASSESSMENT_REPORT.md # rubric self-assessment
├── TALK.md                   # link to the presentation video
├── slides.pdf                # slides
├── slides/                   # slide script (slides-scripts.md) and slide sources
├── AGENTS.md                 # rules for coding agents and metric definitions
├── package.json              # npm scripts, including "measure"
├── package-lock.json         # pins the DBOS version (use npm ci)
├── docker-compose.yml        # Postgres 16 for DBOS (host port 5432)
├── results/                  # raw data of each measurement
│   └── <timestamp>/          # meta.json, run_1.json ... run_5.json, summary.json
├── src/
│   ├── baseline/             # plain Node.js 10-step agent (control)
│   ├── change/               # the same agent as a DBOS durable workflow
│   └── scripts/              # chaos.js (kill + count), measure.js, analyze.js, tests
├── docs/
│   ├── architecture.md       # how the workflow and recovery work
│   └── fact-check.md         # verified versions, dates and references
└── tasks/                    # internal task management
    ├── checklist.md
    ├── role-tasks.md
    ├── contexts/             # per-day context notes
    └── logs/                 # process logs of each member
```
