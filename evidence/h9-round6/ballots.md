# H9 Blind Pairwise Duels — ROUND 6 (First Verdict Radar, frames @ 2460509)

Fresh run on the round-6 legibility-fix frames (presentation-only revision:
global capture type-size increases, §7 farm reward-vs-cost bars on one shared
scale + one-line decision rule, cover grouping; model and every number
unchanged).

## Method

- Two independent judges (two separate sub-agents, neither judged round 5),
  blind: each saw only anonymized labels X / Y and the frames. Neither judge
  was told prior rounds' scores, the round-6 changes, or which dashboard is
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
| Set 1 — vs Yuko (Evidence Court) | **6/10** | **7/10** | FAIL |
| Set 2 — vs First Bell (frozen) | **6/10** | **6/10** | FAIL |
| **Overall** | | | **FAIL** |

Progression vs earlier rounds (context, not shown to judges): Round 3 — 7/10,
7/10 vs Yuko (set passed); 6/10, 4/10 vs First Bell. Round 4 — 5/10, 7/10 vs
Yuko; 4/10, 4/10 vs First Bell. Round 5 — 7/10, 8/10 vs Yuko (set passed,
best margin); 7/10, 4/10 vs First Bell. Round 6 regresses Set 1 back below
the gate (6/10, 7/10) while Set 2 converges to a consistent 6/10 from both
judges — no judge now scores the candidate below 6, but none in Set 2 reaches 7.

---

## Judge 1 ballots (candidate = X in both sets)

### Set 1 — vs Yuko (X = candidate, Y = Yuko)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | Candidate |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Candidate |
| 4 | Value-model credibility | Yuko |
| 5 | Odds credibility | Yuko |
| 6 | Farm-plan concreteness | Candidate |
| 7 | Readability / hierarchy | Yuko |
| 8 | Visual polish | Yuko |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | Candidate |

**Tally: Candidate 6 — Yuko 4 — Ties 0 → candidate score 6/10.**

### Set 2 — vs First Bell (X = candidate, Y = First Bell)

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
| 10 | Overall judge preference | First Bell |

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
| 10 | Overall judge preference | First Bell |

**Tally: Candidate 6 — First Bell 4 — Ties 0 → candidate score 6/10.**

---

## Cross-judge axis pattern

- **Set 2 is now perfectly consistent — and capped at 6.** Both judges award
  the candidate the identical six axes (density, evidence, value credibility,
  odds credibility, farm-plan, completeness) and First Bell the identical four
  (cover, readability, polish, overall). The round-6 farm bars + decision rule
  landed: farm-plan concreteness, split in round 5 (win/tie/loss pattern),
  is now won in **all four ballots** across both sets. What remains against
  First Bell is purely presentational: its dark cover, larger typography and
  visual system win cover/readability/polish unanimously, and both judges
  convert that into the overall preference despite awarding the candidate
  every technical-evidence axis. Judge 2: "As a judged visual product, X's
  cover, hierarchy, and polish outweigh Y's additional density." Judge 1:
  "Y's clarity and presentation narrowly outweigh X's additional detail."
- **Set 1 slips back below the gate on judge variance over two axes.** Both
  judges give the candidate cover, density, evidence, farm-plan, completeness
  and overall; both give Yuko value-model credibility (her blend miss ×2.20 /
  ×1.94 vs the candidate's ×3.63 / ×3.96), readability and polish. The split
  is odds credibility: Judge 1 awards it to Yuko's five-model comparison table
  (core → ensemble progression), Judge 2 to the candidate's placebo
  demonstration. That single axis is the difference between 6 and 7.
- **Readability and visual polish are lost in all four ballots again** — the
  round-6 global type-size increases did not flip either axis against either
  opponent. Both judges in both sets still describe the candidate as dense
  small text / crowded panels versus Yuko's airier cards and First Bell's
  dark, spacious design. The legibility gap narrowed enough to lift the
  Set-2 floor (4→6) but not to win the axes themselves.
- **Value-model credibility vs Yuko is now the other consistent loss**
  (0-for-2 in Set 1, both judges citing her ×2.20 blend miss). Against First
  Bell the candidate wins it 2-for-2. The candidate's proof depth (seeded
  repetitions, folds, placebo, two universes) wins evidence visibility
  4-for-4, and completeness 4-for-4.
