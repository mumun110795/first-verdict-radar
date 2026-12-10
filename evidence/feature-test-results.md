# Feature test results — 16 mandatory features + 6 parity extensions + 3 round-4 exhibits

Run: `node tools/feature-test.mjs` against the built dashboard in `out/`,
headless Chromium, every expectation recomputed independently from
`window.FVR`. Result: **25/25 PASS, 0 console errors.** Checks 17–22 are the
round-3 Evidence-Court parity extensions: every control on Yuko's dashboard
is exercised, not just present in markup. Checks 23–25 are the round-4
exhibits: the §1 term-by-term waterfall, the §7 plan derivation and the
cover placebo.

| # | Feature | Evidence |
| --- | --- | --- |
| 1 | Four tabs (Board / Ledger / Live tokens / Model & validation) | tabs=board,ledger,comps,model; ledger view toggles correctly |
| 2 | Verdict chips with live counts | All 198 · Farm now 86 · Marginal 80 · Skip 32; Farm-now filter shows 86 = independent count |
| 3 | Tier filter | Tier 1 shows 5 = independent count (TVL ≥ $1B) |
| 4 | Plan cap | Cap $500 → panel reports the same shortlist as the independent greedy plan: 26 cases, $490 of $500 spent |
| 5 | Sliders recompute live | Farmer share 0.50% → chips Farm now 132 / Marginal 50 / Skip 16 = independent recompute |
| 6 | Search | Query from a live row's name shows exactly the independently computed match count |
| 7 | Category filter | RWA shows 16 = independent count |
| 8 | Chain filter | Ethereum shows 98 = independent count |
| 9 | List + sort | Value sort leads with $15,335,726 (the board max); odds sort leads with 86.2% (the board max) |
| 10 | Reset | After filter + slider changes, reset restores 198 matches and the 0.10% default share |
| 11 | Export CSV + JSON | CSV downloads 199 lines (header + 198 rows); JSON downloads 198 rows |
| 12 | Pagination 20/page, top AND bottom, in sync | Top and bottom both read "Rows 21–40 of 198 · Page 2 of 10" after Next on top; Previous on bottom returns to page 1 |
| 13 | Five panels above the board | 01 FARM PANEL · 02 BOARD READING · 03 VALUE MODEL · 04 TOKEN ODDS · 05 RANGE HONESTY |
| 14 | Protocol accounting | 416 already tokened / 198 ranked / 144 set aside; 560 never reached the board; 158 ranked not on the watchlist |
| 15 | Integrity strip | "Ledger closed: 416 + 198 + 144 = 758 · Watchlist 40/40 · Board recomputed 198/198 · Two runs byte-identical · blind 0.8456 / WF 0.7267" |
| 16 | Protocol detail frame (frame 2) | Row click opens the case file with the §9 court order holding exactly 9 steps; back button returns to the board |
| 17 | Horizon slider recomputes live (parity) | 16 wk → chips Farm now 51 / Skip 66 = independent recompute at 16 weeks; label reads "16 wk" |
| 18 | Sort by TVL / net per hour (parity) | TVL sort leads with $2,757,585,593 (board max); net/hr sort leads with $172.3 (board max) |
| 19 | No header view buttons — tabs row is the only view switcher (CEO fix) | Header contains 0 buttons and 0 `data-goto` elements; the header's right side is the plain-text snapshot block ("758 accounted · 198 cases · Ranked TVL $20,707,499,265 · EV pool $189,143,113"); the 4 tabs switch views (tab → Model & validation, tab → Board verified). The duplicated gold header pills were removed on the CEO's order — Yuko's Evidence Court has one view switcher |
| 20 | Ledger class filter + search (parity) | Ranked shows 198 of 758; live-token class shows 416 of 758; search narrows to the independently computed count |
| 21 | Comps tab + KPI cards + formula strip (parity) | Comps tab renders all 128 priced peers; 6 KPI cards on the cover; formula strip printed |
| 22 | Detail §1–§9 in visual order (parity) | Section numbers in DOM order: 1,2,3,4,5,6,7,8,9 |
| 23 | Case §1 term-by-term waterfall (round 4) | 10 rows (8 terms + P50 subtotal + P25 total); the term logs sum to logP25 (7.6102 vs 7.6101 at 4 dp) and 10^logP25 lands within 1% of fitted_p25; §1 prints P50 $149,087,232, P25 $40,751,885, implied $15,335,726 for Anemoy Capital |
| 24 | Case §7 plan derivation (round 4) | §7 shows reward $1,128.96, cost $31.40 and break-even odds 1.05% with the arithmetic; the payload plan agrees (breakEvenOdds 1.05%, capped share $3,000) |
| 25 | Cover placebo — labels shuffled, refit (round 4) | Panel 04 prints placebo AUC 0.4957 ± 0.0554 over 10 reps (chance 0.50) against the real-label blind 0.8456 |

Board arithmetic (verified outside the browser): 198 rows; implied values
strictly decreasing; 0 nulls; every row carries exactly 9 farm steps of
20–600 characters; the board slug set equals the canonical 198 exactly;
watchlist coverage 40/40; ledger 416 + 198 + 144 = 758.
