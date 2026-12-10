# H9 Blind Pairwise Duels — TEROBOSAN DISPLAY (sesudah verdict TOLAK 49 @769dead)

Basis display dikembalikan ke frame @363df8d yang lolos duel (cover terang
krem, tanpa strip benchmark, tanpa header navy), perbaikan bukti dipertahankan
(kit-check ter-commit, dokumen bukti angka baru, feature test 35/35).

## Method

- Two independent fresh judges per iteration, blind, anonymized X/Y frames
  re-encoded uniform 1440×900 PNG, candidate label flipped between judges
  (Judge 1: candidate = X; Judge 2: candidate = Y). See `KEY.md`.
- Set 1 vs Yuko's Evidence Court Radar (`mgigin/evidence-court-radar`
  @ `16b1bab`); Set 2 vs frozen First Bell Radar frames.
- 10 criteria per set; score = criteria won by candidate /10.
- **Gate: candidate ≥ 7/10 in BOTH sets from BOTH judges.**

## Iteration 1 — benchmark line inside cover VALUE EVIDENCE panel: FAIL

| Set | Judge 1 | Judge 2 | Gate |
|---|---|---|---|
| Set 1 vs Yuko | **6/10** | **7/10** | FAIL |
| Set 2 vs First Bell | **7/10** | **7/10** | PASS |

Judge 1 Set 1 lost cover, value credibility, readability, polish.

## Iteration 2 — benchmark line only in Model & validation frame: PASS

Cover byte-equivalent to the passing @363df8d frame (01-board.jpg 272,788 B);
benchmark line moved to card C of the model view (frame 3).

| Set | Judge 1 | Judge 2 | Gate |
|---|---|---|---|
| Set 1 vs Yuko | **7/10** | **8/10** | PASS |
| Set 2 vs First Bell | **7/10** | **7/10** | PASS |
| **Overall** | | | **PASS** |

Axis pattern iteration 2: substance axes (density, evidence, odds, farm-plan,
completeness, overall preference) won 4-for-4; readability and polish lost
4-for-4; value credibility lost vs Yuko (Judge 1, blend miss ×2.20/×1.94),
won vs First Bell; cover split.

Raw judge outputs verbatim: `judge-1-raw.md`, `judge-2-raw.md`
(iteration 2; iteration 1 tallies above, ballots summarized in KEY.md).
