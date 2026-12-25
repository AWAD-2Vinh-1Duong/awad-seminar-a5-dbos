# Self-assessment — Seminar A5: Durable Execution for Long-Running Agents

Group: **23120190-23120202-23120242**

**Provisional total claimed: 77 / 100**, based on the evidence currently available on 25 December 2026. The team should reassess the recording and total before submission. This is a self-assessment, not the lecturer's mark.

| Criterion | Max | Claimed | Evidence and justification |
|---|---:|---:|---|
| 1. The question and the baseline | 15 | 15 | [REPORT.md — Introduction](REPORT.md#introduction) states the research question and the three metrics. [System and execution mechanism](REPORT.md#system-and-execution-mechanism) identifies Node.js as the baseline and DBOS as the change, with the same input, prompts, mock delays and step order. |
| 2. The measurement re-runs | 30 | 23 | [README — fresh clone](README.md#how-to-run-the-measurement-fresh-clone) describes `npm ci` and `npm run measure`. [Raw results](results/2026-12-15T02-25-41-985Z/) contain five rounds and [summary.json](results/2026-12-15T02-25-41-985Z/summary.json) gives medians and min/max. The fresh-clone rerun recorded in [AI-LOG 22](AI-LOG.md) produced 31 ms/step (28.1–34.1), outside the reference spread 9.8–14.9, used an external Postgres and did not preserve its raw results. The default database-reset path was not verified in that run. We therefore do not claim the top band. |
| 3. Findings and recommendation | 20 | 17 | [REPORT — Findings](REPORT.md#findings) reports re-execution and overhead with spread. [Limitations](REPORT.md#limitations) and [Recommendation](REPORT.md#recommendation) discuss the mocks, local database, limited sample, overhead and situations where DBOS may be unsuitable. Some break-even claims are estimates derived from mock latency rather than measurements. |
| 4. The talk | 15 | 15 | The user provided the [recorded talk](https://www.youtube.com/watch?v=UGKJHRuhMKw). The presentation files are [slides/slides.pdf](slides/slides.pdf) (13 pages), [slides/slides.html](slides/slides.html) and [slides/slides-scripts.md](slides/slides-scripts.md). This provisional score acknowledges the provided recording and deck; the video could not be independently opened in this environment, so its accessibility, duration, content and all members’ participation remain to be checked against the rubric. |
| 5. Sources and facts | 10 | 10 | [docs/fact-check.md](docs/fact-check.md) lists official references and the access date. [REPORT — System and execution mechanism](REPORT.md#system-and-execution-mechanism) links DBOS documentation and that fact-check. |
| 6. AI-LOG.md | 10 | 10 | [AI-LOG 22–25](AI-LOG.md) record tools, changes, rejected approaches and corrections. For example, AI-LOG 24 corrects an earlier diagnosis of the Marp export hang, and AI-LOG 25 describes the blank/faded PDF export and its fix. Entries differ in detail, so the score is conservative. |
| **Total** | **100** | **77** | **15 + 23 + 17 + 15 + 10 + 10 = 90.** |

## What I did not manage

- The user supplied a [YouTube recording](https://www.youtube.com/watch?v=UGKJHRuhMKw). Its public accessibility, duration, content and presenter coverage have not been independently verified. The team identifies [slides/slides.pdf](slides/slides.pdf) and [slides/slides.html](slides/slides.html) as the current presentation files. The rubric explicitly names `TALK.md` and `slides.pdf` as submission artifacts; the root copies are currently deleted, so verify the required submission paths before packaging.
- The independent clean-clone measurement described in AI-LOG 22 used a separate PostgreSQL and its overhead was outside the reference spread. Its raw results were not committed, and the default `db:reset` path was not exercised during that verification. Current port 5432 availability must be checked before repeating it.
- The report's three-page layout and the repository's current public accessibility have not been verified for this assessment. The repository was recorded as private on 19 December in [the slide context](tasks/contexts/context-19-12-26.md), which does not establish its current visibility.
- The red-team assignment and issue have not been verified here. The rubric applies a separate 10-point deduction if the required issue is not filed by its deadline.
- Submission and the Facebook post have not been verified.

## What I would do differently

- Repeat the fresh-clone measurement under documented machine load, preserve all raw outputs and investigate the difference between the two observed overhead spreads.
- Test the default database reset path on a machine with the expected port available, and verify the report's page count and dated citations.
- Verify the recording, access permissions, duration and presenter coverage, then update criterion 4, the total and the submission filename.

## Rules

- **Evidence must point to something:** name a file, section, commit, test, PR, or CI run. Unsupported claims count as claimed and not done for the honesty comparison.
- The section _What I did not manage_ is scored as honesty, not as failure. Be frank about incomplete work.
- The total in this table must match the total in the submission file name. If they disagree, the table total is used.
- Your self-score does not set your mark. The honesty adjustment compares your total with the mark you earn, on the same 100-point scale:

| Gap                            |                                       Adjustment |
| ------------------------------ | -----------------------------------------------: |
| Within ±10                     |                                             None |
| +11 to +20                     |                                               −3 |
| +21 to +30                     |                                               −6 |
| More than +30                  |                                              −10 |
| −21 or worse                   | −3; read the rubric before scoring yourself down |
| No `SELF_ASSESSMENT_REPORT.md` |              −10; the file-name total is ignored |

The adjustment never takes a submission below 0. Scoring yourself honestly low costs nothing within ±10; claiming marks you did not earn may cost more than those marks are worth.
