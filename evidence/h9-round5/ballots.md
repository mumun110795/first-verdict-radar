# H9 Blind Pairwise Duels — ROUND 5 (First Verdict Radar, frames @ 21432d1)

Fresh run on the round-5 frame-fix frames (presentation-only revision on top of
the Gate v1.6/v1.6.1 model: §9 farm plan fully in-frame, 4-peer §6 exhibits,
waterfall bars, larger cover type; model and every number unchanged).

## Method

- Two independent judges (two separate sub-agents, neither judged round 4),
  blind: each saw only anonymized labels X / Y and the frames. Neither judge
  was told prior rounds' scores, the round-5 changes, or which dashboard is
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
| Set 1 — vs Yuko (Evidence Court) | **7/10** | **8/10** | PASS |
| Set 2 — vs First Bell (frozen) | **7/10** | **4/10** | FAIL |
| **Overall** | | | **FAIL** |

Progression vs earlier rounds (context, not shown to judges): Round 1 — 4/10, 6/10
vs Yuko; 1/10, 1/10 vs First Bell. Round 2 — 6/10, 7/10 vs Yuko; 4/10, 4/10 vs
First Bell. Round 3 — 7/10, 7/10 vs Yuko (set passed); 6/10, 4/10 vs First Bell.
Round 4 — 5/10, 7/10 vs Yuko; 4/10, 4/10 vs First Bell. Round 5 recovers Set 1
(7/10, 8/10 — the set's best result yet) and splits Set 2 for the first time:
Judge 1 moves 4→7, Judge 2 holds at 4.

---

## Judge 1 ballots (candidate = X in both sets)

### Set 1 — vs Yuko (X = candidate, Y = Yuko)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | Candidate |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Candidate |
| 4 | Value-model credibility | Candidate |
| 5 | Odds credibility | Yuko |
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
| 6 | Farm-plan concreteness | Tie |
| 7 | Readability / hierarchy | First Bell |
| 8 | Visual polish | First Bell |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | Candidate |

**Tally: Candidate 7 — First Bell 2 — Ties 1 → candidate score 7/10.**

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
| 4 | Value-model credibility | Tie |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | First Bell |
| 7 | Readability / hierarchy | First Bell |
| 8 | Visual polish | First Bell |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | First Bell |

**Tally: Candidate 4 — First Bell 5 — Ties 1 → candidate score 4/10.**

---

## Cross-judge axis pattern

- **Set 1 passes for the second time, with its best margin yet (7 + 8).** The
  candidate sweeps cover, density, evidence, value credibility, farm-plan and
  completeness from both judges; Yuko keeps only readability and visual polish
  from both, plus odds credibility from Judge 1 (her five-model comparison
  table). Judge 2 gave the candidate odds credibility too — the stated pass
  bars, worst-repetition disclosure and placebo outweighed the missing
  model-comparison table for that judge.
- **Set 2 splits for the first time.** Judge 1 flipped cover, value credibility
  and overall preference to the candidate versus round 4 (4→7): the fuller
  board, the 4-peer exhibits with fitted values, and the derived economics
  outweighed First Bell's presentation. Judge 2 held at 4: First Bell keeps
  cover, farm-plan, readability, polish and overall — its case-frame costing
  (reward-vs-cost bars, week-477 exit rule) is "both concrete and immediately
  legible," while the candidate's economics are "buried in small print."
- **Round-4's decisive defects are fixed and the judges confirm it unprompted.**
  The §9 nine-step plan is now fully visible: farm-plan concreteness went from
  0-for-4 in round 4 to candidate wins in 3 of 4 ballots (plus one tie). The
  one-peer exhibit is gone: both judges in both sets describe the four priced
  peers with fitted values and miss multiples, and value-model credibility —
  lost in 3 of 4 ballots in round 4 — is now won in 3 of 4 (plus one tie).
- **The persistent deficit is unchanged: readability and visual polish are
  lost in all four ballots**, to Yuko's airier cards in Set 1 and to First
  Bell's dark navy/gold design in Set 2. Both Set-2 judges name the same
  mechanism: the candidate's proof is deeper but rendered in micro-type, so a
  screenshot judge absorbs less of it per glance; Judge 2's overall call in
  Set 2 turns on exactly that legibility gap plus First Bell's visual
  farm-cost bars.
