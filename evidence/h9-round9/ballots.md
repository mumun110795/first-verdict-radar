# H9 Blind Pairwise Duels — ROUND 9 (First Verdict Radar, frames @ eddb74e)

Fresh run on the round-9 frame fixes (VALUE/ODDS EVIDENCE tables on the cover
with 15.5px gold figures, Brier + PASS gates, placebo, all758; panels 02/05
in the same row system; integrity-strip method line; model and every number
unchanged).

## Method

- Two independent fresh judges, blind: each saw only anonymized labels X / Y
  and the frames. Neither judge was told prior rounds' scores, the round-9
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
| Set 1 — vs Yuko (Evidence Court) | **6/10** | **7/10** | FAIL |
| Set 2 — vs First Bell (frozen) | **7/10** | **7/10** | **PASS** |
| **Overall** | | | **FAIL** |

Progression vs earlier rounds (context, not shown to judges): Round 3 — 7, 7
vs Yuko (pass); 6, 4 vs First Bell. Round 4 — 5, 7; 4, 4. Round 5 — 7, 8
(pass); 7, 4. Round 6 — 6, 7; 6, 6. Round 7 — 7, 7 (pass); 6, 7 (strongest
combined, 27). Round 8 — 5, 7; 6, 5 (regression, 23). **Round 9 — 6, 7 vs
Yuko; 7, 7 vs First Bell (pass) — combined 27, tied with round 7 as the
strongest, and the first time Set 2 passes; Set 1 now fails by one axis on
one judge.**

---

## Judge 1 ballots (candidate = X in both sets)

### Set 1 — vs Yuko (X = candidate, Y = Yuko)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | Candidate |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Yuko |
| 4 | Value-model credibility | Yuko |
| 5 | Odds credibility | Candidate |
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

- **Set 2 passes for the first time (7 + 7)** and overall preference is
  **4-for-4** — both judges, both sets, including Judge 1's Set 1 ballot
  that scores the candidate 6. Density, odds credibility, farm-plan, and
  completeness are also 4-for-4.
- **Evidence/proof visibility recovered to 3-for-4** (0-for-4 in round 8):
  won both Set 2 ballots and Judge 2's Set 1; lost only Judge 1's Set 1,
  where Yuko's cover tables (several model variants) still read as more
  directly placed than the candidate's denser panels. The round-9
  evidence-on-cover fix largely landed.
- **The deciding loss is Judge 1 Set 1 evidence** — flip that one axis and
  Set 1 passes 7 + 7. The other Set 1 losses are structural: value-model
  credibility lost both ballots to Yuko's ×2.20 blind / ×1.94 walk-forward
  blend miss vs the candidate's ×3.63/×3.96 sealed-half misses.
- **Readability and polish remain 0-for-4**, as in every round: opponents'
  larger type, whitespace, and calmer hierarchy vs the candidate's "small
  text and tightly packed tables" (Judge 1), "very small and visually
  crowded" (Judge 2). Cover splits by opponent again: won both Set 1
  ballots, lost both Set 2 ballots to First Bell's calmer dark cover.
- **Net:** substance now wins 7 of the 10 axes consistently (density,
  evidence 3/4, odds, farm, completeness, overall, cover vs Yuko); the
  presentation block (readability, polish, cover vs First Bell) plus
  value credibility vs Yuko costs exactly the one axis that keeps Set 1
  below the gate from Judge 1.
