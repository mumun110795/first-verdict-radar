# H9 Blind Pairwise Duels — ROUND 8 (First Verdict Radar, frames @ ccce785)

Fresh run on the round-8 frame fixes (cover top-5 EV strip + formula headline,
§7 campaign tangibility — operator hours, pool share, weekly upkeep, cadence,
exit rule — and 11.5px dense-exhibit floors; model and every number unchanged).

## Method

- Two independent judges (two separate sub-agents, neither judged round 7),
  blind: each saw only anonymized labels X / Y and the frames. Neither judge
  was told prior rounds' scores, the round-8 changes, or which dashboard is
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
| Set 1 — vs Yuko (Evidence Court) | **5/10** | **7/10** | FAIL |
| Set 2 — vs First Bell (frozen) | **6/10** | **5/10** | FAIL |
| **Overall** | | | **FAIL** |

Progression vs earlier rounds (context, not shown to judges): Round 3 — 7/10,
7/10 vs Yuko (set passed); 6/10, 4/10 vs First Bell. Round 4 — 5/10, 7/10 vs
Yuko; 4/10, 4/10 vs First Bell. Round 5 — 7/10, 8/10 vs Yuko (set passed,
best margin); 7/10, 4/10 vs First Bell. Round 6 — 6/10, 7/10 vs Yuko;
6/10, 6/10 vs First Bell. Round 7 — 7/10, 7/10 vs Yuko (set passed);
6/10, 7/10 vs First Bell (strongest combined). **Round 8 regresses on the
score line: 5/10, 7/10 vs Yuko; 6/10, 5/10 vs First Bell** — neither set
passes, and the combined total (23) is below round 7's (27) and round 5's (26).

---

## Judge 1 ballots (candidate = X in both sets)

### Set 1 — vs Yuko (X = candidate, Y = Yuko)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | Candidate |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Yuko |
| 4 | Value-model credibility | Yuko |
| 5 | Odds credibility | Tie |
| 6 | Farm-plan concreteness | Candidate |
| 7 | Readability / hierarchy | Yuko |
| 8 | Visual polish | Yuko |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | Candidate |

**Tally: Candidate 5 — Yuko 4 — Ties 1 → candidate score 5/10.**

### Set 2 — vs First Bell (X = candidate, Y = First Bell)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | First Bell |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Tie |
| 4 | Value-model credibility | Candidate |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | Candidate |
| 7 | Readability / hierarchy | First Bell |
| 8 | Visual polish | First Bell |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | Candidate |

**Tally: Candidate 6 — First Bell 3 — Ties 1 → candidate score 6/10.**

---

## Judge 2 ballots (candidate = Y in both sets)

### Set 1 — vs Yuko (X = Yuko, Y = candidate)

| # | Criterion | Winner |
|---|---|---|
| 1 | Cover / first-frame strength | Candidate |
| 2 | Information density | Candidate |
| 3 | Evidence / proof visibility | Yuko |
| 4 | Value-model credibility | Candidate |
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
| 3 | Evidence / proof visibility | First Bell |
| 4 | Value-model credibility | Candidate |
| 5 | Odds credibility | Candidate |
| 6 | Farm-plan concreteness | Candidate |
| 7 | Readability / hierarchy | First Bell |
| 8 | Visual polish | First Bell |
| 9 | Completeness of in-frame info | Candidate |
| 10 | Overall judge preference | First Bell |

**Tally: Candidate 5 — First Bell 5 — Ties 0 → candidate score 5/10.**

---

## Cross-judge axis pattern

- **Farm-plan concreteness is now 4-for-4.** The round-8 tangibility work
  landed: both judges in both sets cite the 44.9 operator hours, pool share,
  weekly upkeep, cadence, and break-even derivation, and both explicitly rank
  it above First Bell's $594 / 22.8-hour campaign that decided round 7's
  Set 2. Density and completeness are also 4-for-4.
- **Evidence/proof visibility flipped to 0-for-4** (lost both Set 1 ballots,
  tied one Set 2, lost the other) after being 4-for-4 in round 7. Both judges
  make the same point independently: the opponents put their evidence tables
  ON the cover in readable panels, while the candidate's deepest proof is
  "compressed into small cover text or deferred to frame 3" (Judge 2) and
  "requires reaching frame 3" (Judge 1). The proof exists; its placement and
  type size on frame 1 are what lost.
- **Readability and polish remain 0-for-4.** Every ballot: opponents have
  larger type, calmer hierarchy, cleaner spacing; the candidate is "very
  small text within an extremely dense layout" (Judge 1), "rewards close
  inspection more than immediate comprehension" (Judge 2). The 11.5px floors
  did not flip either axis.
- **Cover splits by opponent:** won both Set 1 ballots (top-5 strip + 20 rows
  + formula beat Yuko's top-five-only cover), lost both Set 2 ballots (First
  Bell's accounting strip, six headline cards, and legible rows still make
  the stronger first impression; the candidate cover is "visually busier and
  harder to absorb at first glance").
- **Value credibility 3-for-4, odds 3 wins + 1 tie.** Judge 2 awards value
  credibility to the candidate even in Set 1 (calculation chain exposure);
  Judge 1 still gives it to Yuko's ×2.20 blend miss. Overall preference is
  3-for-4, lost only in Judge 2's Set 2, where First Bell "communicates
  nearly as much evidence with markedly better cover impact, hierarchy, and
  polish."
- **Net:** the substance axes the round-8 fixes targeted (farm tangibility,
  cover top-5) improved or held, but the presentation block — evidence
  placement on the cover, readability, polish, and the Set 2 cover — now
  costs more axes than the substance wins, and both sets fall short of 7
  from at least one judge.
