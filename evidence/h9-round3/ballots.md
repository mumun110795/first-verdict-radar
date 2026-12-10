# H9 Blind Pairwise Duels — ROUND 3 (First Verdict Radar, frames @ 9a3f8df)

Fresh run. (A cancelled earlier round-3 attempt, judged on pre-fix frames with the
since-removed duplicated header pills, was discarded in full; none of its output is
used or mixed in here.)

## Method

- Two independent judges (two separate sub-agents), blind: each saw only anonymized
  labels X / Y and the frames. Neither judge was told prior rounds' scores or which
  dashboard is the candidate.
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
| Set 2 — vs First Bell (frozen) | **6/10** | **4/10** | FAIL |
| **Overall** | | | **FAIL** |

Progression vs earlier rounds (context, not shown to judges): Round 1 — 4/10, 6/10
vs Yuko; 1/10, 1/10 vs First Bell. Round 2 — 6/10, 7/10 vs Yuko; 4/10, 4/10 vs
First Bell. Round 3 clears the Yuko set from both judges for the first time, but
First Bell still wins Set 2 from both judges.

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
| 4 | Value-model credibility | First Bell |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | First Bell |
| 7 | Readability / hierarchy | Candidate |
| 8 | Visual polish | First Bell |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | Candidate |

**Tally: Candidate 6 — First Bell 4 — Ties 0 → candidate score 6/10.**

## Judge 2 ballots (candidate = Y in both sets)

### Set 1 — vs Yuko (X = Yuko, Y = candidate)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | Candidate |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Candidate |
| 4 | Value-model credibility | Yuko |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | Tie |
| 7 | Readability / hierarchy | Yuko |
| 8 | Visual polish | Candidate |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | Candidate |

**Tally: Candidate 7 — Yuko 2 — Ties 1 → candidate score 7/10.**

### Set 2 — vs First Bell (X = First Bell, Y = candidate)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | First Bell |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | First Bell |
| 4 | Value-model credibility | First Bell |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | First Bell |
| 7 | Readability / hierarchy | Candidate |
| 8 | Visual polish | First Bell |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | First Bell |

**Tally: Candidate 4 — First Bell 6 — Ties 0 → candidate score 4/10.**

---

## Judges' main criticisms of the candidate (round 3)

**Where the candidate now wins (both judges, both sets where applicable):**
- Deepest proof in the field: frame 3's seed-level validation — 10 blind repetitions
  with seeds for two universes (rank614 gate 0.8456 ± 0.0149 PASS ≥ 0.83; all-758
  transparency 0.7802), walk-forward folds, worst results foregrounded (worst blind
  rep 0.7644, worst WF fold 0.5325). Odds credibility won in 3 of 4 ballots.
- Completeness: full 20-row board, Base/Bear/Bull scenario courts, peers with
  absolute TVL/market cap, range honesty — completeness and information density won
  in all 4 ballots.

**Where the candidate still loses:**
- **Value-model credibility — lost in all 4 ballots.** Yuko's placebo disclosure
  ("only the size curve survives both tests") and per-term miss spread read as more
  adversarial; the candidate's term-removal table shows an identical 4.16× "Miss,
  full" for every term, which reads less discriminating (Judge 1). Against First
  Bell, its per-term derivation waterfall for the #1 case (summing to $30,118,996,
  every term with its actual input) is the strongest single value exhibit — the
  candidate shows a fitted value and P25 quote but never decomposes its own #1 case
  term-by-term (Judge 2).
- **Farm-plan concreteness vs First Bell — lost in both Set-2 ballots.** First
  Bell's campaign is costed to the dollar ($594 all-in vs $15 expected reward,
  break-even week 477, verdict SKIP). The candidate's nine steps stay generic
  ("complete the protocol's core action once with a small amount"), never name the
  actual product surface or per-route costs, state no position size, and rest on a
  $31.4 cash cost against a $1,128.96 expected reward, which reads ungrounded.
- **Cover strength & visual polish vs First Bell — lost in both Set-2 ballots.**
  First Bell's dark navy/gold cover, rank medals, rank-range bars and the
  $15-vs-$594 reward/cost bar pair hit harder and look more finished; the candidate
  is clean but plainer, and its proof is deepest only on frame 3 while First Bell
  prints proof on the cover itself (Judge 2, evidence visibility in Set 2).
- **Readability vs Yuko — lost in both Set-1 ballots.** Yuko's larger type and
  whitespace scan faster; the candidate's 20-row cover and dense panels demand close
  reading. (Polish vs Yuko split: Judge 1 to Yuko, Judge 2 to the candidate.)
