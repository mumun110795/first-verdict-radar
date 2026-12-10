# H9 Blind Pairwise Duels — ROUND 7 (First Verdict Radar, frames @ 6d3f1c4)

Fresh run on the round-7 redesign frames (design-level presentation rework:
CEO-approved dark navy/gold hero cover with a 29px anchor figure, number-led
panels, zebra board, and §8 range bars in frame 2; model and every number
unchanged).

## Method

- Two independent judges (two separate sub-agents, neither judged round 6),
  blind: each saw only anonymized labels X / Y and the frames. Neither judge
  was told prior rounds' scores, the round-7 changes, or which dashboard is
  the candidate.
- The candidate's label is flipped between judges (Judge 1: candidate = X;
  Judge 2: candidate = Y) in both sets. See `KEY.md` (sealed).
- All frames re-encoded to uniform PNG (PIL, RGB) with neutral names
  (`X1–X3`, `Y1–Y3`), 1440×900, so filenames/formats/metadata leak nothing.
- Sets:
  - **Set 1** — candidate vs Yuko's Evidence Court Radar baseline frames
    (public repo `mgigin/evidence-court-radar` @ `16b1bab`, images only).
  - **Set 2** — candidate vs the frozen First Bell Radar frames
    (`first-bell-radar-build/screenshots/board.png`, `detail.png`, `filtered.png`).
- 10 criteria per set; each criterion won by X, Y, or tie.
  Set score = criteria won by the **candidate** out of 10.
- **Gate: candidate ≥ 7/10 in BOTH sets from BOTH judges.**
- Raw judge outputs, verbatim: `judge-1-raw.md`, `judge-2-raw.md`.

## Final scores

| Set | Judge 1 | Judge 2 | Gate (≥7 from both) |
|---|---|---|---|
| Set 1 — vs Yuko (Evidence Court) | **7/10** | **7/10** | PASS |
| Set 2 — vs First Bell (frozen) | **6/10** | **7/10** | FAIL |
| **Overall** | | | **FAIL** |

Progression vs earlier rounds (context, not shown to judges): Round 3 — 7/10,
7/10 vs Yuko (set passed); 6/10, 4/10 vs First Bell. Round 4 — 5/10, 7/10 vs
Yuko; 4/10, 4/10 vs First Bell. Round 5 — 7/10, 8/10 vs Yuko (set passed,
best margin); 7/10, 4/10 vs First Bell. Round 6 — 6/10, 7/10 vs Yuko;
6/10, 6/10 vs First Bell. Round 7 restores the Set 1 pass (7/10, 7/10) and
lifts Set 2 to 6/10, 7/10 — the strongest combined result so far, but still
one axis short of the gate because Judge 1 scores Set 2 at 6.

---

## Judge 1 ballots (candidate = X in both sets)

### Set 1 — vs Yuko (X = candidate, Y = Yuko)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | Candidate |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Candidate |
| 4 | Value-model credibility | Yuko |
| 5 | Odds credibility | Tie |
| 6 | Farm-plan concreteness | Candidate |
| 7 | Readability / hierarchy | Yuko |
| 8 | Visual polish | Candidate |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | Candidate |

**Tally: Candidate 7 — Yuko 2 — Ties 1 → candidate score 7/10.**

### Set 2 — vs First Bell (X = candidate, Y = First Bell)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | First Bell |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Candidate |
| 4 | Value-model credibility | Candidate |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | First Bell |
| 7 | Readability / hierarchy | First Bell |
| 8 | Visual polish | First Bell |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | Candidate |

**Tally: Candidate 6 — First Bell 4 — Ties 0 → candidate score 6/10.**

---

## Judge 2 ballots (candidate = Y in both sets)

### Set 1 — vs Yuko (X = Yuko, Y = candidate)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | Candidate |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Candidate |
| 4 | Value-model credibility | Yuko |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | Candidate |
| 7 | Readability / hierarchy | Yuko |
| 8 | Visual polish | Yuko |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | Candidate |

**Tally: Candidate 7 — Yuko 3 — Ties 0 → candidate score 7/10.**

### Set 2 — vs First Bell (X = First Bell, Y = candidate)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | First Bell |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Candidate |
| 4 | Value-model credibility | Candidate |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | Candidate |
| 7 | Readability / hierarchy | First Bell |
| 8 | Visual polish | First Bell |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | Candidate |

**Tally: Candidate 7 — First Bell 3 — Ties 0 → candidate score 7/10.**

---

## Cross-judge axis pattern

- **Set 1 passes again, now at exactly 7 from both judges.** Both judges
  award the candidate cover, density, evidence, farm-plan, completeness, and
  overall; both award Yuko value-model credibility and readability. The two
  remaining axes split in opposite directions: Judge 1 ties odds credibility
  but gives the candidate visual polish, while Judge 2 gives the candidate
  odds credibility but Yuko visual polish. Value credibility remains a
  consistent Set 1 loss because both judges cite Yuko's ×2.20 blind / ×1.94
  walk-forward blend miss.
- **Set 2 is one axis short.** Both judges award the candidate density,
  evidence, value credibility, odds credibility, completeness, and overall;
  both award First Bell cover, readability, and polish. Farm-plan
  concreteness is therefore the deciding split: Judge 2 gives it to the
  candidate's nine steps and exact reward/cost/carry/break-even/exit
  calculations, while Judge 1 prefers First Bell's more tangible campaign
  presentation ($594 cost, 22.8 hours, pool share, weekly actions, and
  week-477 break-even). That single axis separates Judge 1's 6 from Judge 2's
  7 and keeps the overall gate at FAIL.
- **Overall preference flipped decisively.** The candidate wins overall in
  all four round-7 ballots. In round 6 it also won overall in both Set 1
  ballots, but First Bell won overall in both Set 2 ballots; now both Set 2
  judges prefer the candidate overall despite continuing to award First Bell
  cover, readability, and polish.
- **Readability still loses every ballot.** Neither the round-7 hero cover
  nor the number-led redesign flipped readability/hierarchy against either
  opponent: Yuko is still described as larger-type, clearer, and more
  spacious, while First Bell is still easier to scan. Visual polish improves
  only slightly, from 0-for-4 in round 6 to 1-for-4 in round 7 (Judge 1,
  Set 1); it remains lost in the other three ballots.
- **The substance axes remain dominant.** Density, evidence/proof visibility,
  completeness, and overall are won 4-for-4. Farm-plan concreteness is won
  3-for-4, down from 4-for-4 in round 6 because of Judge 1's Set 2 call.
  Odds credibility is won in three ballots and tied in the fourth. The
  judges repeatedly praise the seeded repetitions, walk-forward folds,
  placebo, two measurement universes, worst cases, scenarios, priced-peer
  exhibits, range honesty, and derived farm economics.
