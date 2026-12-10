# H9 Blind Pairwise Duels — SLOT TERAKHIR (First Verdict Radar, deposited frames, median EV $518,322)

Run after Yua verdict TOLAK 49/100 (hard gate H9: no duel over the deposited
frames; median EV correction). The median was fixed at the source (standard
median of 198 rows = $518,322, computed in `main.ts`, not pasted), frames
re-rendered, then this duel ran over those exact frames. Iteration 1.

## Method

- Two independent fresh judges, blind: each saw only anonymized labels X / Y
  and the frames. Neither judge was told prior rounds' scores or which
  dashboard is the candidate.
- The candidate's label is flipped between judges (Judge 1: candidate = X;
  Judge 2: candidate = Y) in both sets. See `KEY.md` (sealed).
- All frames re-encoded to uniform PNG (PIL, RGB) with neutral names,
  1440×900, so filenames/formats/metadata leak nothing.
- Sets:
  - **Set 1** — candidate vs Yuko's Evidence Court Radar baseline frames
    (public repo `mgigin/evidence-court-radar` @ `16b1bab`, images only).
  - **Set 2** — candidate vs the frozen First Bell Radar frames
    (`first-bell-radar-build/screenshots/board.png`, `detail.png`, `filtered.png`).
- 10 criteria per set; each criterion won by X, Y, or tie.
  Set score = criteria won by the **candidate** out of 10.
- **Gate: candidate ≥ 7/10 in BOTH sets from BOTH judges.**
- Raw judge outputs, verbatim: `judge-1-raw.md`, `judge-2-raw.md`.

## Final scores (iteration 1)

| Set | Judge 1 | Judge 2 | Gate (≥7 from both) |
|---|---|---|---|
| Set 1 — vs Yuko (Evidence Court) | **7/10** | **8/10** | **PASS** |
| Set 2 — vs First Bell (frozen) | **7/10** | **7/10** | **PASS** |
| **Overall** | | | **PASS** |

No display iteration was needed; the gate passed on the first duel over the
deposited frames.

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

- **Substance axes 4-for-4**: density, evidence, odds, farm-plan,
  completeness, overall preference — won in every ballot.
- **Cover 3-for-4**: won both vs Yuko; lost both vs First Bell's dark cover.
- **Value-model credibility 3-for-4**: Judge 1 still prefers Yuko's blend
  miss (×2.20/×1.94) over our WF ×2.41 + halves ×3.12/×3.43; Judge 2 gave it
  to the candidate for explicit coefficients, P25 quote and term-removal
  proof. Won both vs First Bell (×4.41/×4.06).
- **Readability 0-for-4, polish 0-for-4**: both judges call the light cover
  dense/crowded with small type against opponents' larger type and calmer
  spacing. The gate was met on substance margin, not presentation.
- **Net:** H9 gate (≥7/10 both sets, both judges) **PASS** on iteration 1
  over the deposited frames. Known weaknesses: readability and polish vs
  both opponents, cover vs First Bell, value credibility vs Yuko (Judge 1).
