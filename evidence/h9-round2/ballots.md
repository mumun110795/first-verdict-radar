# H9 Blind Pairwise Duels — ROUND 2 — First Verdict Radar (revised frames)

Gate reference: gate v1.2 (Yua seq 9462) — the Evidence Court candidate is the
living H9 comparator; a candidate must win ≥7/10 criteria in BOTH duel sets
from BOTH judges, with raw ballots committed in the deposit before verdict.

Round 1 (see `evidence/h9/`) FAILED (4/10 + 6/10 vs Yuko; 1/10 + 1/10 vs
First Bell). The frames were then revised (commit `2d16cfe`): no cropped
content, all 9 farm steps visible, frame 3 is now the Model & validation view
with full per-term tables, element order matched to Yuko's. This round judges
the REVISED frames. The judges were not told the round-1 scores or which
dashboard was the candidate.

## Method

- Two independent judges (two separate sub-agents), judging only the frames.
- Each duel set presents two dashboards anonymized as "X" and "Y", 3 frames
  each (frame 1 board, frame 2 protocol detail, frame 3 a third view).
- The X/Y assignment is flipped between Judge 1 and Judge 2 in both sets.
  Neither judge knew which dashboard was the candidate.
- Frames were re-encoded to uniform PNG with neutral file names before
  judging. The anonymization key is sealed in `KEY.md`.
- 10 criteria per set: (1) cover/first-frame strength, (2) information
  density, (3) evidence/proof visibility, (4) value-model credibility,
  (5) odds credibility, (6) farm-plan concreteness, (7) readability/hierarchy,
  (8) visual polish, (9) completeness of in-frame info, (10) overall judge
  preference. Each criterion is won by X, Y, or tie.
- Set score = criteria won by the candidate out of 10.
- Raw judge outputs, verbatim: `judge-1-raw.md`, `judge-2-raw.md`.

## Duel sets

- Set 1 — Candidate (revised frames) vs Yuko Ono's Evidence Court baseline
  frames (public repo `mgigin/evidence-court-radar` @ `16b1bab`, screenshots
  only; no code or text of that repo was read).
- Set 2 — Candidate (revised frames) vs the Lead's frozen First Bell Radar
  frames (`first-bell-radar-build/screenshots/board.png`, `detail.png`,
  `filtered.png`).

## Raw ballots (decoded with KEY.md; winner named)

### Set 1 — Candidate vs Evidence Court (Yuko baseline)

Judge 1 (X = Candidate, Y = Yuko):

| # | Criterion | Winner |
|---|-----------|--------|
| 1 | Cover / first-frame strength | Candidate |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Candidate |
| 4 | Value-model credibility | Yuko |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | Yuko |
| 7 | Readability / hierarchy | Yuko |
| 8 | Visual polish | Yuko |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall preference | Candidate |

Candidate: **6/10** — Yuko 4, ties 0.

Judge 2 (X = Yuko, Y = Candidate):

| # | Criterion | Winner |
|---|-----------|--------|
| 1 | Cover / first-frame strength | Candidate |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Candidate |
| 4 | Value-model credibility | Yuko |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | Tie |
| 7 | Readability / hierarchy | Yuko |
| 8 | Visual polish | Candidate |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall preference | Candidate |

Candidate: **7/10** — Yuko 2, ties 1.

### Set 2 — Candidate vs First Bell Radar (frozen)

Judge 1 (X = Candidate, Y = First Bell):

| # | Criterion | Winner |
|---|-----------|--------|
| 1 | Cover / first-frame strength | First Bell |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Candidate |
| 4 | Value-model credibility | First Bell |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | First Bell |
| 7 | Readability / hierarchy | First Bell |
| 8 | Visual polish | First Bell |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall preference | First Bell |

Candidate: **4/10** — First Bell 6, ties 0.

Judge 2 (X = First Bell, Y = Candidate):

| # | Criterion | Winner |
|---|-----------|--------|
| 1 | Cover / first-frame strength | First Bell |
| 2 | Information density | First Bell |
| 3 | Evidence / proof visibility | Candidate |
| 4 | Value-model credibility | First Bell |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | First Bell |
| 7 | Readability / hierarchy | Candidate |
| 8 | Visual polish | First Bell |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall preference | First Bell |

Candidate: **4/10** — First Bell 6, ties 0.

## Final scores

| Duel set | Judge 1 | Judge 2 | Gate ≥7/10 both judges |
|----------|---------|---------|------------------------|
| Set 1 vs Evidence Court (Yuko) | 6/10 | 7/10 | FAIL (Judge 1 below bar) |
| Set 2 vs First Bell Radar | 4/10 | 4/10 | FAIL |

**H9 ROUND 2 RESULT: FAIL** — the candidate reaches 7/10 from one judge in
Set 1 but not both, and stays at 4/10 in Set 2. Scores improved versus round 1
(Set 1: 4/6 → 6/7; Set 2: 1/1 → 4/4) but the gate is not met.

Recurring judge criticisms this round: the candidate's density and small type
hurt readability and polish (both judges, both sets); the case-detail frame's
section numbering appears out of visual order (Judge 1); the #1 case's very
wide bootstrap value range ($3.9M–$61.1M) and rank range (#1–#109) undercut
value-model credibility (Judge 2, both sets); and the cover's upbeat farm
verdicts ("Farm now", $70.81/hour) sit awkwardly beside those wide ranges
(both judges). Both judges credited the candidate with the deepest validation
proof (seed-level per-repetition tables for two universes, explicit pass
gates, worst-case blocks) and the most complete frame set. These ballots are
reported exactly as judged; no re-run or adjustment was made.
