# Feature-parity audit — First Verdict Radar vs Yuko's Evidence Court (round 3)

Method: every feature/control visible on Yuko's Evidence Court baseline
frames (@16b1bab) plus the 16-item gate list was enumerated, then exercised
live in headless Chromium by `tools/feature-test.mjs` (checks 1–22), with
every expectation recomputed independently from the shipped data. Result:
**22/22 PASS, 0 console errors.**

| Yuko Evidence Court feature | First Verdict Radar | Exercised by |
| --- | --- | --- |
| Header band + nav pills to the 4 views | Present, pills jump views | test 19 |
| 6 KPI cards | Present (198 / 40-40 / top / median / EV pool / 86) | test 21 |
| Implied-value formula strip | Present | test 21 |
| Protocol accounting (segmented bar + legend) | Present, 416 + 198 + 144 = 758 | test 14 |
| Integrity strip | Present | test 15 |
| 5 summary panels above the board | Present (Farm / Board Reading / Value Model / Token Odds / Range Honesty) | test 13 |
| 4 tabs (Board / Ledger / Comps / Model) | Present, all switch | test 1 |
| Verdict quick chips with live counts | Present (All 198 · Farm now 86 · Marginal 80 · Skip 32) | test 2 |
| Tier filter | Present | test 3 |
| Chain filter | Present | test 8 |
| Category filter | Present | test 7 |
| Plan cap → funded shortlist | Present | test 4 |
| Farmer-share slider, live recompute | Present | test 5 |
| Horizon slider, live recompute | Present | test 17 |
| Search by name/slug | Present | test 6 |
| Sortable list (rank / value / odds / TVL / net per hour) | Present, all five orders | tests 9, 18 |
| Reset | Present | test 10 |
| Export CSV + JSON, full filtered set | Present (199 CSV lines / 198 JSON rows) | test 11 |
| Pagination 20/page, top AND bottom, in sync | Present ("Rows 1–20 of 198 · Page 1 of 10") | test 12 |
| Separate STATUS column | Present (WATCHLIST pill / RANKED / IN PLAN tag) | frame 1 |
| Protocol detail frame (9 sections, 9-step plan) | Present, §1–§9 in visual order | tests 16, 22 |
| Ledger tab with class filter + search + pagination | Present (198 ranked / 416 live of 758) | test 20 |
| Priced-comps tab (full peer set) | Present, 128 rows | test 21 |
| Model & validation view with per-rep / per-fold / per-term tables | Present, both universes | frame 3 |

Gaps found and fixed in round 3:

1. Model-view card letters ran C, D, A, F in visual order — relabelled to
   visual order A–F (A rank614 measurement, B all758, C value model,
   D range honesty, E token odds, F candidate registry).
2. The feature test previously exercised only 16 gate items; extended to 22
   so every parity control above is actually driven, not just present.
3. Detail-frame § numbering (fixed in the same round): cards reordered so
   §1–§9 follow the visual order exactly.
