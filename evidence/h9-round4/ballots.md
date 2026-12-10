# H9 Blind Pairwise Duels — ROUND 4 (First Verdict Radar, frames @ 5857664)

Fresh run on the Gate v1.6/v1.6.1 revision frames (EV ranking, odds ridge λ24,
value model with 7d-growth struck, farm re-based to $10,000 / 12 weeks /
T-bill carry, v1.6.1 verdict bars).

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
| Set 1 — vs Yuko (Evidence Court) | **5/10** | **7/10** | FAIL |
| Set 2 — vs First Bell (frozen) | **4/10** | **4/10** | FAIL |
| **Overall** | | | **FAIL** |

Progression vs earlier rounds (context, not shown to judges): Round 1 — 4/10, 6/10
vs Yuko; 1/10, 1/10 vs First Bell. Round 2 — 6/10, 7/10 vs Yuko; 4/10, 4/10 vs
First Bell. Round 3 — 7/10, 7/10 vs Yuko (set passed); 6/10, 4/10 vs First Bell.
Round 4 regresses: Set 1 drops back below the gate on Judge 1 (7→5), and Set 2
stays at 4/10 from both judges (Judge 1 also 6→4).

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
| 6 | Farm-plan concreteness | Yuko |
| 7 | Readability / hierarchy | Yuko |
| 8 | Visual polish | Yuko |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | Candidate |

**Tally: Candidate 5 — Yuko 5 — Ties 0 → candidate score 5/10.**

### Set 2 — vs First Bell (X = candidate, Y = First Bell)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | First Bell |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Candidate |
| 4 | Value-model credibility | First Bell |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | First Bell |
| 7 | Readability / hierarchy | First Bell |
| 8 | Visual polish | First Bell |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | First Bell |

**Tally: Candidate 4 — First Bell 6 — Ties 0 → candidate score 4/10.**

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
| 6 | Farm-plan concreteness | Yuko |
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
| 4 | Value-model credibility | First Bell |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | First Bell |
| 7 | Readability / hierarchy | First Bell |
| 8 | Visual polish | First Bell |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | First Bell |

**Tally: Candidate 4 — First Bell 6 — Ties 0 → candidate score 4/10.**

---

## Cross-judge axis pattern

- **Set 2 is now perfectly consistent across judges:** both gave the candidate
  exactly the same four axes — information density, evidence/proof visibility,
  odds credibility, completeness — and First Bell the same six — cover,
  value-model credibility, farm-plan concreteness, readability, visual polish,
  overall preference.
- **Set 1 splits on the credibility axes:** Judge 2 gave the candidate both
  value-model and odds credibility (citing the full term-by-term case build and
  the placebo + pass-bar framing); Judge 1 gave both to Yuko (citing her P91
  candor, the placebo-struck value terms, and her five-model odds comparison
  table). Both judges gave farm-plan, readability and polish to Yuko.
- **The cropped farm plan is the round's most damaging defect.** All four
  ballots gave farm-plan concreteness to the opponent, and both judges in both
  sets named the same cause unprompted: the candidate's nine-step plan (§9) is
  truncated at the bottom edge of frame 2, so several steps cannot be read.
  In round 3 the plan was fully visible; the revision's frame 2 overflows.
- **New criticism — one-peer exhibits:** both judges noted the case frame's
  exhibits panel shows only one priced peer (Api3), weakening the peer-fit
  story in-frame (Judge 1 in both sets; Judge 2 in Set 2's value-credibility
  reasoning).
- **Round-3 criticisms, revisited:** the identical per-term miss values are
  gone (judges now cite distinct term-removal figures, full model 3.81×) and
  the term-by-term waterfall is present and praised in both sets — but in
  Set 2 First Bell's *visual bar* waterfall still won value-model credibility
  from both judges. Readability and visual polish remain lost in all four
  ballots (dense small cream type). Evidence/proof visibility — the deepest
  proof sitting in frame 3 — was won by the candidate in all four ballots
  this round.
