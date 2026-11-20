# Project Context: Seminar A5 - Durable Execution for Long-Running Agents (DBOS)

## 1. Project Overview
This repository contains an academic measurement study for the CSC13114 Advanced Web Application Development course (HCMUS). 
The project tackles **Topic A5: Durable execution for long-running agents**. We are evaluating how a backend framework with durable execution capabilities (specifically **DBOS**) handles unexpected process crashes compared to a standard Node.js environment.

## 2. The Research Question
Our experiment is designed to answer this exact question:
> *"When a 10-step agent workflow is killed mid-run, how many steps and LLM calls are re-executed with DBOS durable workflows compared with a plain Node.js script that restarts from scratch, and how much checkpointing overhead (ms per step) does DBOS add?"*

## 3. System Architecture & Core Rules
- **The Baseline (Control):** A plain Node.js script running a 10-step AI Agent workflow. If it gets killed at step 6, restarting it means running from step 1 again.
- **The Change (Variable):** The exact same 10-step workflow, but wrapped in **DBOS Durable Workflows** backed by a local Postgres database (Docker; DBOS for TypeScript does not support SQLite). If killed at step 6, it should resume exactly at step 6.
- **Zero-Cost Constraint:** Real LLM APIs (OpenAI/Gemini) are **STRICTLY MOCKED**. The agent simulates LLM logic, token counting, and latency. This ensures the study costs $0 and can be re-run by anyone without needing an API key.
- **Chaos Engineering:** We intentionally inject a `process.exit(1)` mid-run to simulate a server crash or timeout.
- **Reproducibility:** A Red-team reviewer must be able to clone this repo and run `npm run measure` to reproduce all logs and statistics automatically.

## 4. Measurement Targets
The `npm run measure` command must execute the chaos scenario at least 5 times and extract:
1. **Median Checkpointing Overhead:** How many milliseconds (ms) per step DBOS adds to the workflow when running normally.
2. **Re-executed Steps:** The count of standard steps wasted due to the crash (Baseline vs DBOS).
3. **Re-executed LLM Calls:** The count of expensive LLM steps wasted due to the crash (Baseline vs DBOS).
Results must report the **median** and the **spread** (min/max), never just the best run.

## 5. Team Roles & Responsibilities
The project is divided among three developers. AI agents assisting in this repository must recognize these domains:
*   **Duong (AI & Baseline Engine):** Responsible for designing the 10-step AI Agent workflow, building the mock LLM system, coding the Baseline Node.js script, writing the core `REPORT.md`, and maintaining the `AI-LOG.md`.
*   **Quang Vinh (Durable Execution & Ops):** Responsible for integrating the DBOS framework, ensuring the local database environment is perfectly reproducible, writing the step-by-step `README.md`, and conducting fact-checks for official citations.
*   **The Vinh (Chaos & Metrics):** Responsible for the chaos injection script, the `npm run measure` automation, extracting median/spread metrics from raw logs into the `results/` folder, and writing the Findings/Recommendation section of the report.

## 6. Key Deliverables
Before the deadline, this repository must contain:
- `README.md`: Step-by-step instructions to run the measure command.
- `REPORT.md`: A 3-page academic report with methodology, numbers, and recommendations.
- `AI-LOG.md`: A strict log of all AI usage, changes, and rejected AI suggestions.
- `results/`: A folder containing the raw logs of the 5+ measurement runs.
- `TALK.md` & `slides.pdf`: Presentation materials.
- `SELF_ASSESSMENT_REPORT.md`: The team's grading rubric self-evaluation.

**AI INSTRUCTION:** When generating code or documentation, always refer to this context to ensure you are aligned with the zero-cost constraint, the academic measurement goal, and the specific roles of the team members.