# H9 Blind Pairwise Duels — ROUND 11 (First Verdict Radar, frames @ c748e75)

Fresh run on the round-11 frame fixes (concrete category-action farm steps
with filed triggers/amounts, no generic "core action"; two-test value
evidence on cover panel 03 and frame-3 Card C — sealed halves 3.63×/3.96×,
time-split 3.01×, CV 3.78×, per-term removal table labelled; type/air
raised; model and every number unchanged).

## Method

- Two independent fresh judges, blind: each saw only anonymized labels X / Y
  and the frames. Neither judge was told prior rounds' scores, the round-11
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
| Set 1 — vs Yuko (Evidence Court) | **7/10** | **8/10** | **PASS** |
| Set 2 — vs First Bell (frozen) | **7/10** | **5/10** | FAIL |
| **Overall** | | | **FAIL** |

Progression vs earlier rounds (context, not shown to judges): Round 3 — 7, 7
vs Yuko (pass); 6, 4 vs First Bell. Round 4 — 5, 7; 4, 4. Round 5 — 7, 8
(pass); 7, 4. Round 6 — 6, 7; 6, 6. Round 7 — 7, 7 (pass); 6, 7 (combined
27). Round 8 — 5, 7; 6, 5 (regression, 23). Round 9 — 6, 7 vs Yuko; 7, 7 vs
First Bell (pass; combined 27). Round 10 — 7, 8 vs Yuko (pass); 7, 5 vs
First Bell (combined 27). **Round 11 — 7, 8 vs Yuko (pass); 7, 5 vs First
Bell — combined 27 for the fourth time, with scores identical to round 10.
Set 1 passes for the second straight round; Set 2 fails on Judge 2's 5/10
for the second straight round.**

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

- **Set 1 passes 7 + 8 again**, matching round 10's strongest Set 1 result.
  Density, evidence, odds, farm-plan, and completeness are **4-for-4** —
  farm-plan improved from 3-for-4 in round 10: the concrete category-action
  steps flipped Judge 1's Set 2 farm ballot (round 10: First Bell's
  vault-route specificity beat our "generic repetitions of the protocol's
  'core action'"; round 11 Judge 1: "nine steps supported by itemized
  setup, chain, upkeep, fee, carry, reward, and break-even arithmetic").
- **Value-model credibility still splits 2-for-4**, but the split moved:
  Judge 1 now awards it to the candidate in Set 2, explicitly citing the
  two-test exhibit ("lower held-out misses—3.63×/3.96× in halves and 3.01×
  time-split—and discloses that the 7-day growth term was struck"), while
  Judge 2 still gives Set 2 value to First Bell ("full-model and
  term-removed miss factors across two held-out tests for every major
  term"). Vs Yuko it splits as in round 10 (Judge 1: her ×2.20 blend miss,
  structural; Judge 2: candidate on construction exposure).
- **Cover splits by opponent, 2-for-4**: won both ballots vs Yuko (top-5 +
  formula + five evidence panels + 20 rows vs top-five-only), lost both vs
  First Bell ("dark, high-contrast cover… stronger immediate impression
  than X's crowded opening" / "immediately legible"). In round 10 Judge 1
  gave us the Set 2 cover; that flipped back.
- **Set 2 failed on Judge 2's 5/10 again**: First Bell took cover, value,
  readability, polish, and overall ("Y is more exhaustive, but X combines
  strong value-model evidence and costed farm verdicts with materially
  better screenshot legibility and presentation"). Overall preference
  3-for-4.
- **Readability and polish remain 0-for-4**, as in every round: "extremely
  cramped tables and small text" / "dense tables" vs both opponents' larger
  type and calmer hierarchy, despite the round-11 type/air increases.
- **Net:** combined 27 for the fourth time (R7, R9, R10, R11), scores
  identical to round 10, never both sets at once. Substance axes (density,
  evidence, odds, farm, completeness) are now all consistently won 4-for-4;
  the gate is decided by the presentation block vs First Bell (cover calm,
  readability, polish — all lost in both Set 2 ballots) plus judge-pool
  variance on value/overall in Set 2. With readability + polish always
  lost, Set 2 needs 7 of the other 8; Judge 2's ballot shows the exact
  failure mode — cover + value + overall all going to First Bell at once.
