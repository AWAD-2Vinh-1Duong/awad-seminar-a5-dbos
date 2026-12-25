# Self-assessment — Seminar A5: Durable Execution for Long-Running Agents

Group: **23120190-23120202-23120242**

**Total claimed: 90 / 100.** This is the team’s self-assessment, not the lecturer’s mark.

| Criterion | Max | Claimed | Evidence and justification |
|---|---:|---:|---|
| 1. The question and the baseline | 15 | 15 | [REPORT.md — Introduction](REPORT.md#introduction) states the research question and the three metrics. [System and execution mechanism](REPORT.md#system-and-execution-mechanism) identifies Node.js as the baseline and DBOS as the change, with the same input, prompts, mock delays and step order. |
| 2. The measurement re-runs | 30 | 23 | [README — fresh clone](README.md#how-to-run-the-measurement-fresh-clone) describes `npm ci` and `npm run measure`. [Raw results](results/2026-12-15T02-25-41-985Z/) contain five rounds and [summary.json](results/2026-12-15T02-25-41-985Z/summary.json) gives medians and min/max. The fresh-clone rerun recorded in [AI-LOG 22](AI-LOG.md) produced 31 ms/step (28.1–34.1), outside the reference spread 9.8–14.9, used an external Postgres and did not preserve its raw results. The default database-reset path was not verified in that run. We therefore do not claim the top band. |
| 3. Findings and recommendation | 20 | 17 | [REPORT — Findings](REPORT.md#findings) reports re-execution and overhead with spread. [Limitations](REPORT.md#limitations) and [Recommendation](REPORT.md#recommendation) discuss the mocks, local database, limited sample, overhead and situations where DBOS may be unsuitable. Some break-even claims are estimates derived from mock latency rather than measurements. |
| 4. The talk | 15 | 15 | The [recorded talk](https://www.youtube.com/watch?v=UGKJHRuhMKw) is supported by [slides/slides.pdf](slides/slides.pdf) (13 pages), [slides/slides.html](slides/slides.html) and [slides/slides-scripts.md](slides/slides-scripts.md). |
| 5. Sources and facts | 10 | 10 | [docs/fact-check.md](docs/fact-check.md) lists official references and the access date. [REPORT — System and execution mechanism](REPORT.md#system-and-execution-mechanism) links DBOS documentation and that fact-check. |
| 6. AI-LOG.md | 10 | 10 | [AI-LOG 22–25](AI-LOG.md) record tools, changes, rejected approaches and corrections. For example, AI-LOG 24 corrects an earlier diagnosis of the Marp export hang, and AI-LOG 25 describes the blank/faded PDF export and its fix. |
| **Total** | **100** | **90** | **15 + 23 + 17 + 15 + 10 + 10 = 90.** |

## What I did not manage

- The independent clean-clone measurement described in AI-LOG 22 used a separate PostgreSQL and its overhead was outside the reference spread. Its raw results were not committed, and the default `db:reset` path was not exercised during that verification. Current port 5432 availability must be checked before repeating it.
- The report's three-page layout and the repository's current public accessibility have not been verified for this assessment. The repository was recorded as private on 19 December in [the slide context](tasks/contexts/context-19-12-26.md), which does not establish its current visibility.
- The red-team assignment and issue have not been verified here. The rubric applies a separate 10-point deduction if the required issue is not filed by its deadline.
- Submission and the Facebook post have not been verified.

## What I would do differently

- Repeat the fresh-clone measurement under documented machine load, preserve all raw outputs and investigate the difference between the two observed overhead spreads.
- Test the default database reset path on a machine with the expected port available, and verify the report's page count.
