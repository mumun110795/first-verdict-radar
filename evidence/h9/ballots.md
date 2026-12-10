# H9 Blind Pairwise Duels — First Verdict Radar

Gate reference: gate v1.2 (Yua seq 9462) — the Evidence Court candidate is the
living H9 comparator; a candidate must win ≥7/10 criteria in BOTH duel sets
from BOTH judges, with raw ballots committed in the deposit before verdict.

## Method

- Two independent judges (two separate sub-agents), judging only the frames.
- Each duel set presents two dashboards anonymized as "X" and "Y", 3 frames
  each (frame 1 board, frame 2 protocol detail, frame 3 filtered/farm view).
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

- Set 1 — Candidate vs Yuko Ono's Evidence Court baseline frames
  (public repo `mgigin/evidence-court-radar` @ `16b1bab`, screenshots only;
  no code or text of that repo was read).
- Set 2 — Candidate vs the Lead's frozen First Bell Radar frames
  (`first-bell-radar-build/screenshots/board.png`, `detail.png`, `filtered.png`).

## Raw ballots (decoded with KEY.md; winner named)

### Set 1 — Candidate vs Evidence Court (Yuko baseline)

Judge 1 (X = Candidate, Y = Yuko):

| # | Criterion | Winner |
|---|-----------|--------|
| 1 | Cover / first-frame strength | Candidate |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Yuko |
| 4 | Value-model credibility | Candidate |
| 5 | Odds credibility | Yuko |
| 6 | Farm-plan concreteness | Yuko |
| 7 | Readability / hierarchy | Yuko |
| 8 | Visual polish | Yuko |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall preference | Yuko |

Candidate: **4/10** — Yuko 6, ties 0.

Judge 2 (X = Yuko, Y = Candidate):

| # | Criterion | Winner |
|---|-----------|--------|
| 1 | Cover / first-frame strength | Candidate |
| 2 | Information density | Yuko |
| 3 | Evidence / proof visibility | Yuko |
| 4 | Value-model credibility | Candidate |
| 5 | Odds credibility | Yuko |
| 6 | Farm-plan concreteness | Yuko |
| 7 | Readability / hierarchy | Candidate |
| 8 | Visual polish | Candidate |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall preference | Candidate |

Candidate: **6/10** — Yuko 4, ties 0.

### Set 2 — Candidate vs First Bell Radar (frozen)

Judge 1 (X = Candidate, Y = First Bell):

| # | Criterion | Winner |
|---|-----------|--------|
| 1 | Cover / first-frame strength | First Bell |
| 2 | Information density | First Bell |
| 3 | Evidence / proof visibility | First Bell |
| 4 | Value-model credibility | First Bell |
| 5 | Odds credibility | First Bell |
| 6 | Farm-plan concreteness | First Bell |
| 7 | Readability / hierarchy | Candidate |
| 8 | Visual polish | First Bell |
| 9 | Completeness of in-frame info | First Bell |
| 10 | Overall preference | First Bell |

Candidate: **1/10** — First Bell 9, ties 0.

Judge 2 (X = First Bell, Y = Candidate):

| # | Criterion | Winner |
|---|-----------|--------|
| 1 | Cover / first-frame strength | First Bell |
| 2 | Information density | First Bell |
| 3 | Evidence / proof visibility | First Bell |
| 4 | Value-model credibility | First Bell |
| 5 | Odds credibility | First Bell |
| 6 | Farm-plan concreteness | First Bell |
| 7 | Readability / hierarchy | Candidate |
| 8 | Visual polish | First Bell |
| 9 | Completeness of in-frame info | First Bell |
| 10 | Overall preference | First Bell |

Candidate: **1/10** — First Bell 9, ties 0.

## Final scores

| Duel set | Judge 1 | Judge 2 | Gate ≥7/10 both judges |
|----------|---------|---------|------------------------|
| Set 1 vs Evidence Court (Yuko) | 4/10 | 6/10 | FAIL |
| Set 2 vs First Bell Radar | 1/10 | 1/10 | FAIL |

**H9 RESULT: FAIL** — the candidate does not reach 7/10 in either set.
Recurring judge notes: the candidate's frames read as cropped mid-content
(board cut off mid-row; the nine-step farm plan in the detail view is cut off
after step 2; frame 3 largely repeats frame 1 with a filter toggled), and its
odds/evidence are shown as summary PASS figures where both opponents print
full per-term tables. These ballots are reported exactly as judged; no
re-run or adjustment was made.
