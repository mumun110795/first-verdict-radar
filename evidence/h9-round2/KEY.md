# H9 ROUND 2 ANONYMIZATION KEY — SEALED

This file is the key that maps the anonymized X/Y labels in the round-2 raw
ballots (`judge-1-raw.md`, `judge-2-raw.md`) to the real dashboards. It was
sealed before judging and opened only when compiling `ballots.md`.

## Frame sources

- CANDIDATE — "First Verdict Radar" (this package), REVISED frames after the
  round-1 frame revision (commit `2d16cfe`): `screenshots/01-board.jpg`,
  `screenshots/02-case-detail.jpg`, `screenshots/03-farm-now-filter.jpg`
  (frame 3 is now the Model & validation view with full per-term tables).
- YUKO — Yuko Ono's Evidence Court baseline: public repo
  `mgigin/evidence-court-radar` @ commit `16b1bab`, `screenshots/01-evidence-board.png`
  (233,586 B), `screenshots/02-protocol-detail.png` (161,443 B),
  `screenshots/03-farm-filtered.png` (198,069 B) — images only, fetched fresh
  from the public repo for round 2; byte sizes identical to round 1. No code
  or text files of that repo were read.
- BELL — the Lead's frozen "First Bell Radar":
  `~/workspace/makefun/first-bell-radar-build/screenshots/board.png`,
  `detail.png`, `filtered.png`

All frames were re-encoded to uniform PNG with neutral file names before being
shown to the judges, so neither file names nor formats could leak identity.
Neither judge was told the round-1 scores or which dashboard was the candidate.

## Assignment

| Judge   | Set 1 (vs Yuko) | Set 2 (vs First Bell) |
|---------|-----------------|-----------------------|
| Judge 1 | X = CANDIDATE, Y = YUKO | X = CANDIDATE, Y = BELL |
| Judge 2 | X = YUKO, Y = CANDIDATE | X = BELL, Y = CANDIDATE |

The X/Y assignment is flipped between Judge 1 and Judge 2 in both sets.
