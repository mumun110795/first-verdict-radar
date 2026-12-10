# H9 Blind Pairwise Duels — ROUND 10 (First Verdict Radar, frames @ bc5dc17)

Fresh run on the round-10 frame fixes (VARIANTS TRIED · 18 table on the
cover with the shipped ridge-24 variant marked; evidence rows airier with
17px figures; snapshot block decluttered; farm plan-basis line; board/panel
type raised; model and every number unchanged).

## Method

- Two independent fresh judges, blind: each saw only anonymized labels X / Y
  and the frames. Neither judge was told prior rounds' scores, the round-10
  changes, or which dashboard is the candidate.
- The candidate's label is flipped between judges (Judge 1: candidate = X;
  Judge 2: candidate = Y) in both sets. See `KEY.md` (sealed).
- All frames re-encoded to uniform PNG (PIL, RGB) with neutral names
  (`X1–X3`, `Y1–Y3`), 1440×900, so filenames/formats/metadata leak nothing.
  Captions verified before dispatch; no caption errors this round.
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
| Set 1 — vs Yuko (Evidence Court) | **7/10** | **8/10** | **PASS** |
| Set 2 — vs First Bell (frozen) | **7/10** | **5/10** | FAIL |
| **Overall** | | | **FAIL** |

Progression vs earlier rounds (context, not shown to judges): Round 3 — 7, 7
vs Yuko (pass); 6, 4 vs First Bell. Round 4 — 5, 7; 4, 4. Round 5 — 7, 8
(pass); 7, 4. Round 6 — 6, 7; 6, 6. Round 7 — 7, 7 (pass); 6, 7 (combined
27). Round 8 — 5, 7; 6, 5 (regression, 23). Round 9 — 6, 7 vs Yuko; 7, 7 vs
First Bell (pass; combined 27). **Round 10 — 7, 8 vs Yuko (pass); 7, 5 vs
First Bell — combined 27 again, but the failing set flipped: Set 1 now
passes with the best Set 1 ballot yet (8), while Set 2 fails on Judge 2's
5/10.**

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
| 8 | Visual polish | Yuko |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | Candidate |

**Tally: Candidate 7 — Yuko 3 — Ties 0 → candidate score 7/10.**

### Set 2 — vs First Bell (X = candidate, Y = First Bell)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | Candidate |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Candidate |
| 4 | Value-model credibility | Candidate |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | First Bell |
| 7 | Readability / hierarchy | First Bell |
| 8 | Visual polish | First Bell |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | Candidate |

**Tally: Candidate 7 — First Bell 3 — Ties 0 → candidate score 7/10.**

---

## Judge 2 ballots (candidate = Y in both sets)

### Set 1 — vs Yuko (X = Yuko, Y = candidate)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | Candidate |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Candidate |
| 4 | Value-model credibility | Candidate |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | Candidate |
| 7 | Readability / hierarchy | Yuko |
| 8 | Visual polish | Yuko |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | Candidate |

**Tally: Candidate 8 — Yuko 2 — Ties 0 → candidate score 8/10.**

### Set 2 — vs First Bell (X = First Bell, Y = candidate)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | First Bell |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Candidate |
| 4 | Value-model credibility | First Bell |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | Candidate |
| 7 | Readability / hierarchy | First Bell |
| 8 | Visual polish | First Bell |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | First Bell |

**Tally: Candidate 5 — First Bell 5 — Ties 0 → candidate score 5/10.**

---

## Cross-judge axis pattern

- **Set 1 passes 7 + 8 — the strongest Set 1 result yet.** The round-10
  variants table flipped the deciding evidence axis: evidence/proof
  visibility is now **4-for-4** across both sets and judges (Judge 1 Set 1
  cites "variants tried… ten seeded blind repetitions, walk-forward folds,
  a placebo result"; Judge 2 Set 1 cites "variants tried, a placebo result,
  range-honesty figures, seeded validation repetitions"). Density, odds
  credibility, and completeness are also 4-for-4.
- **Value-model credibility split 2-for-4:** lost Judge 1 Set 1 to Yuko's
  ×2.20/×1.94 blend miss (structural), but Judge 2 awarded it to the
  candidate even vs Yuko ("exposes more of the model's construction and
  weaknesses"); in Set 2 it split the other way (Judge 1 candidate,
  Judge 2 First Bell on two-test term-removal depth).
- **Set 2 failed on Judge 2's 5/10** after passing 7 + 7 in round 9. Judge 2
  gave First Bell cover, value credibility, readability, polish, and —
  critically — overall preference ("presenting the ranking, derivation, and
  farm decision much more legibly… the narrow overall edge"), breaking the
  4-for-4 overall streak from round 9. Farm-plan split in Set 2: Judge 1
  preferred First Bell's vault-route specificity over our "generic
  repetitions of the protocol's 'core action'"; Judge 2 preferred ours.
- **Readability and polish remain 0-for-4**, as in every round: "small text
  and tightly packed tables" / "much of it is in very small type" vs both
  opponents' larger type and calmer hierarchy. Cover splits by judge in
  Set 2 (Judge 1 candidate — 20 rows + EV ranking; Judge 2 First Bell —
  "more visually congested").
- **Net:** combined 27 for the third time (R7, R9, R10) but never both sets
  at once — R7/R9 failed Set 1 or Set 2 by one axis on one judge, R10 fails
  Set 2 by two axes on Judge 2. Substance axes (density, evidence, odds,
  completeness) are now consistently won; the presentation block
  (readability, polish, cover-vs-First-Bell calm) plus judge-pool variance
  on value/farm/overall decides the gate.
