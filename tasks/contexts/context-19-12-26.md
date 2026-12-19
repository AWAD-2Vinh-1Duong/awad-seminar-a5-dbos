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

## Update 2 (Quang Vinh): deck rebuilt with frontend-slides
- Surveyed slide skills on GitHub (gh search, sorted by stars): zarazhangrui/frontend-slides (~34.8k stars, MIT, HTML decks), anthropics/skills pptx (official, PPTX), minorun365/minorun-marp-skill (~436 stars, newest 12/12/2026, Japanese Marp rules). The author chose frontend-slides, low density / speaker-led, then style A "Swiss Modern" from three previews (Swiss Modern preset, Neo-Grid Bold template, custom dark "write-ahead log").
- Current deck: `slides/slides.html` (single file, Archivo + Nunito + JetBrains Mono from Google Fonts, all with the Vietnamese subset; 13 slides at 1920x1080; narration in the HTML comment at the top of each `<section>`; arrow keys / Space / wheel / swipe; press E to edit text, Ctrl+S downloads the edited file). Slide → presenter: 1–4 Dương (script 01–03), 5–9 Quang Vinh (04–06), 10–13 Thế Vinh (07–10).
- PDF: `bash slides/slide-making_skills/frontend-slides/scripts/export-pdf.sh slides/slides.html slides/slides.pdf` (needs internet for Playwright + Google Fonts), then `cp slides/slides.pdf slides.pdf`. The script ends with `xdg-open` on the PDF, which can block a non-interactive shell; that is harmless. The deck exposes `window.presentation.goToSlide()` and turns off animations when `navigator.webdriver` is set, otherwise the export captures half-faded slides.
- The skill is copied (git-ignored) to `slides/slide-making_skills/frontend-slides/`.
- `slides/slides.md` (Marp) and `slides/visual-template-seminar-vi.md`, the previous md-slides version, were deleted on 19/12 at the author's request (they are still in git history, commit 834bb8e). The Update section above describes that removed version. `role-tasks.md` still names `slides.md`; the deck source is now `slides/slides.html`.
- Every number checked against `summary.json` / `meta.json` / `run_1.json`; all 13 PDF pages checked as images.
