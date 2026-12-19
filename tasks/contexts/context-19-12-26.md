# Context 19-12-2026 (Thế Vinh)

## Slide phase (T12–T16), plan from Dương
- Deadlines: script review 17/12, `slides/slides.pdf` + `slides.md` by Quang Vinh 18/12, each member records own part 20/12 (upload to team Drive), Thế Vinh merges one video + description 21/12, Dương posts on Facebook 22/12.
- Thế Vinh: slides 07–10 (~2:30), T15 recording, video merge, T16.

## Done today (branch `docs/slide-assets`)
- `slides/assets/s08-overhead-by-round.svg|png`: per-round overhead dots + median line, values read from `results/2026-12-15T02-25-41-985Z/summary.json`.
- `slides/assets/s10-repo-qr.svg|png`: QR to https://github.com/AWAD-2Vinh-1Duong/awad-seminar-a5-dbos, decoded back and verified.
- `slides/slides-scripts.md`: S08 and S10 placeholders now point to these files.

## Open issues
- Repo visibility is PRIVATE (checked with `gh repo view`). The QR and the slide 10 link fail for viewers until it is public.
- `slides.pdf` from Quang Vinh not in the repo as of 19/12.

## Update (Quang Vinh): T12 deck (branch `docs/slides`, based on `docs/slide-assets` + `main`)
- `slides/slides.md` is a Marp deck (10 slides, 16:9). Narration is in the speaker notes (HTML comments). `slides/slides.pdf` and the root `slides.pdf` are the same 10-page export.
- Rebuild: `npx @marp-team/marp-cli@4.5.1 --no-stdin slides/slides.md -o slides/slides.pdf --allow-local-files --html`, then `cp slides/slides.pdf slides.pdf`. `--no-stdin` is required when an agent runs it (Marp otherwise waits for stdin). Fonts: Noto Sans, JetBrains Mono.
- New asset `slides/assets/s04-checkpoint-lanes.svg`. S06 shows excerpts of `logs.afterRestart` (round 1, K = 6) and real `npm run analyze` output; S04/S06 placeholders in `slides-scripts.md` are filled.
- md-slides skill: downloaded from https://github.com/zl190/md-slides (commit e5d3f55, no license) into `slides/slide-making_skills/md-slides/.claude/` (the path in `role-tasks.md`), git-ignored, local only. Teammates who want it must clone it themselves. The deck follows it: `default-en` visual template frontmatter first, `_class: lead` only on the title slide, title pattern `#`/`##`/date, last slide ends with content, built with `marp ... --allow-local-files`, checked with `pdftoppm`. Seminar look and flavor in `slides/visual-template-seminar-vi.md`.
- Open: team review of the PDF, then tick T12. Repo still private (QR).
