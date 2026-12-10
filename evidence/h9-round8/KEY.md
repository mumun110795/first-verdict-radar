# H9 Round 8 — Sealed Anonymization Key

**SEALED.** This key was fixed before judging began and was not disclosed to either judge. The judges saw only the labels X and Y and the re-encoded frames.

## Assignment

| Judge | Set 1 — X | Set 1 — Y | Set 2 — X | Set 2 — Y |
|---|---|---|---|---|
| Judge 1 | **Candidate** (First Verdict Radar) | Yuko — Evidence Court Radar | **Candidate** (First Verdict Radar) | First Bell Radar (frozen) |
| Judge 2 | Yuko — Evidence Court Radar | **Candidate** (First Verdict Radar) | First Bell Radar (frozen) | **Candidate** (First Verdict Radar) |

The candidate's label is flipped between Judge 1 (candidate = X) and Judge 2 (candidate = Y) in both sets. Both judges are fresh agents who did not judge round 7 and were shown no prior ballots, scores, or fix notes.

## Source frames

- **Candidate — First Verdict Radar** @ commit `ccce785` (round-8 frame fixes):
  `screenshots/01-board.jpg`, `screenshots/02-case-detail.jpg`, `screenshots/03-model-validation.jpg`
- **Yuko — Evidence Court Radar** baseline @ `16b1bab`, fetched images-only from the public repo `mgigin/evidence-court-radar`:
  `screenshots/01-evidence-board.png`, `screenshots/02-protocol-detail.png`, `screenshots/03-farm-filtered.png`
- **First Bell Radar** (frozen build):
  `~/workspace/makefun/first-bell-radar-build/screenshots/board.png`, `detail.png`, `filtered.png`

## Neutralization

Every frame was re-encoded with PIL (`convert('RGB')` → PNG) and renamed to neutral labels (`X1–X3`, `Y1–Y3` per set, per judge), so original filenames, formats (JPG vs PNG), and metadata leak nothing. All frames are 1440×900.

Frame order within each design: 1 = board/cover, 2 = case detail, 3 = model/validation (candidate, Yuko) resp. filtered board (First Bell).

One caption typo in Judge 2's dispatch (Set 1 X frame 3 captioned as Set 2) was corrected by a follow-up message before the ballot was returned; image order was unambiguous and unchanged.
