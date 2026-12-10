# H9 Blind Pairwise Duels — ROUND 12 (First Verdict Radar, frames @ c3e4160)

Fresh run on the round-12 frame fixes (presentation-first: cohesive dark
navy/gold theme across all three frames, cover declutter, bigger board/panel
type, calmer hierarchy; model and every number unchanged).

## Method

- Two independent fresh judges, blind: each saw only anonymized labels X / Y
  and the frames. Neither judge was told prior rounds' scores, the round-12
  changes, or which dashboard is the candidate.
- The candidate's label is flipped between judges (Judge 1: candidate = X;
  Judge 2: candidate = Y) in both sets. See `KEY.md` (sealed).
- All frames re-encoded to uniform PNG (PIL, RGB) with neutral names,
  1440×900, so filenames/formats/metadata leak nothing. Captions verified
  before dispatch; no caption errors this round.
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
| Set 1 — vs Yuko (Evidence Court) | **8/10** | **7/10** | **PASS** |
| Set 2 — vs First Bell (frozen) | **8/10** | **7/10** | **PASS** |
| **Overall** | | | **PASS** |

Progression vs earlier rounds (context, not shown to judges): Round 3 — 7, 7
vs Yuko (pass); 6, 4 vs First Bell. Round 4 — 5, 7; 4, 4. Round 5 — 7, 8
(pass); 7, 4. Round 6 — 6, 7; 6, 6. Round 7 — 7, 7 (pass); 6, 7 (combined
27). Round 8 — 5, 7; 6, 5 (regression, 23). Round 9 — 6, 7 vs Yuko; 7, 7 vs
First Bell (pass; combined 27). Round 10 — 7, 8 vs Yuko (pass); 7, 5 vs
First Bell (combined 27). Round 11 — 7, 8 vs Yuko (pass); 7, 5 vs First
Bell (combined 27). **Round 12 — 8, 7 vs Yuko (pass); 8, 7 vs First Bell
(pass) — combined 30, the first round in which BOTH sets pass from BOTH
judges. The H9 gate is met.**

---

## Judge 1 ballots (candidate = X in both sets)

### Set 1 — vs Yuko (X = candidate, Y = Yuko)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | Candidate |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Candidate |
| 4 | Value-model credibility | Yuko |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | Candidate |
| 7 | Readability / hierarchy | Yuko |
| 8 | Visual polish | Candidate |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | Candidate |

**Tally: Candidate 8 — Yuko 2 — Ties 0 → candidate score 8/10.**

### Set 2 — vs First Bell (X = candidate, Y = First Bell)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | Candidate |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Candidate |
| 4 | Value-model credibility | Candidate |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | Candidate |
| 7 | Readability / hierarchy | First Bell |
| 8 | Visual polish | First Bell |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | Candidate |

**Tally: Candidate 8 — First Bell 2 — Ties 0 → candidate score 8/10.**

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

- **Both sets pass from both judges for the first time** (8+7 and 8+7,
  combined 30 vs the repeated 27 of rounds 7/9/10/11). The round-12
  presentation pass — cohesive dark theme, cover declutter, bigger type —
  supplied the margin: Judge 1 gave the candidate the Set 2 cover (lost in
  both Set 2 ballots in round 11) and, in Set 1, the first visual-polish
  ballot the candidate has won in this duel series ("more consistently
  designed dashboard system across all three frames, while Y's detail frame
  contains large areas of unused space").
- **Substance axes all 4-for-4 again**: density, evidence, odds, farm-plan,
  completeness — and now **overall preference 4-for-4** as well (3-for-4 in
  rounds 10–11; Judge 2's Set 2 overall flipped back: "Y wins narrowly
  through stronger odds evidence, greater completeness, and better use of
  all three frames").
- **Cover 3-for-4** (won both vs Yuko; split vs First Bell — Judge 1:
  top-five + formula + evidence panels + 20 rows vs five board rows;
  Judge 2 still prefers First Bell's "clear visual hierarchy").
- **Value-model credibility 2-for-4**, split by opponent as before: lost
  both vs Yuko (her ×2.20/×1.94 blend miss vs our ×3.63–×3.96 halves —
  structural), won both vs First Bell (our ×3.01–3.63 vs their ×4.06–4.41).
- **Readability remains 0-for-4** and polish 1-for-4: both judges still
  call the candidate dense/cramped against the opponents' larger type and
  calmer spacing ("dense dark layout", "tightly packed dark interface",
  "visibly crowded"). The gate was met by widening the substance margin,
  not by winning presentation outright.
- **Net:** H9 gate (≥7/10 both sets, both judges) **PASS** at frames
  `c3e4160`. Remaining known weaknesses for any future polish: readability
  vs both opponents, polish vs First Bell, value credibility vs Yuko.
