# Seminar A5 Vietnamese Visual Template (md-slides custom look)

Custom look for the md-slides skill (`templates/visual/README.md`, "Adding Custom Looks"). Base: `default-en.md` (Vietnamese is Latin script, so the Noto Sans stack works). Used by [slides.md](slides.md).

**Flavor:** `audience: general` (lecturers and classmates; some code and logs) · `style: visual` · `language: vi` (API names, commands and technical terms stay in English) · `length: standard` (10 slides).

```yaml
---
marp: true
theme: default
paginate: true
size: 16:9
style: |
  section {
    font-family: 'Noto Sans', 'Helvetica Neue', sans-serif;
  }
  section.small-table table { font-size: 0.85em; }
  /* Seminar additions */
  # colors and layout helpers: see the style block of slides.md
---
```

The first lines of the frontmatter are copied from `default-en.md` unchanged. The seminar additions come after them:

| Purpose | Value |
|---|---|
| Baseline | dark grey `#3d3d3d` (`.base`) |
| DBOS | blue `#1f6feb` (`.dbos`) |
| Crash point | red `#d1242f` with a label (`.crash`) |
| Code / terminal | JetBrains Mono; dark terminal blocks (`.term`) built from real log lines |
| Layout helpers | `.row` / `.step` (timelines), `.cols`, `.card`, `.kpi`, `.big` (headline numbers) |

## Rules

- `<!-- _class: lead -->` only on the title slide (title `#`, subtitle `##`, then team and date).
- Other per-slide classes are allowed (`roomy` on slide 9, `small-table` for wide tables).
- Narration goes in speaker notes (`<!-- ... -->`); the last slide ends with content, not a comment.
- Every number on a slide must come from `results/2026-12-15T02-25-41-985Z/` (AGENTS.md).

## Gotchas

- Build: `npx @marp-team/marp-cli@4.5.1 --no-stdin slides/slides.md -o slides/slides.pdf --allow-local-files --html`, then copy it to the root `slides.pdf`. Without `--no-stdin` Marp waits for standard input when it is not run from a terminal (for example by an agent) and looks hung. Marp needs Chrome; set `CHROME_PATH` if it is not found.
- Pass `--html` (the deck uses inline HTML) and `--allow-local-files` (local SVG/PNG assets).
- Check every page with `pdftoppm -png -r 60` before sharing; slides 4 and 6 are the densest.
