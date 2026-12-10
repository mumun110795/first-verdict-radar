# Feature test results — 16 mandatory features + 6 parity extensions + 3 round-4 exhibits + 1 gate v1.6.1 check + 1 round-5 exhibit + 1 round-6 exhibit + 1 round-7 exhibit + 2 round-8 exhibits + 1 round-9 exhibit + 1 round-10 exhibit + 1 round-11 exhibit

Run: `node tools/feature-test.mjs` against the built dashboard in `out/`,
headless Chromium, every expectation recomputed independently from
`window.FVR`. Result: **34/34 PASS, 0 console errors.** Checks 17–22 are the
round-3 Evidence-Court parity extensions: every control on Yuko's dashboard
is exercised, not just present in markup. Checks 23–25 are the round-4
exhibits: the §1 term-by-term waterfall, the §7 plan derivation and the
cover placebo. Check 26 is the gate v1.6.1 farm-bar sensitivity on the cover.
Check 27 is the round-5 §6 peer exhibit: at least three priced peers with
fitted value + miss, recomputed from the priced-comp payload (the exhibit's
composition rule changed in round 5, so the check was added with it).
Check 28 is the round-6 §7 farm exhibit: the reward / cost / carry kv rows
became scaled bars on one shared scale plus the gate's decision rule, so
the check verifies the bars' labels, figures and widths and the rule's
verdict line against an independent recomputation. Check 29 is the round-7
§8 range bars. Checks 30–31 are the round-8 exhibits: §7 campaign
tangibility (operator hours, pool share, cadence, exit — each recomputed
from the filed cost model) and the cover top-5 EV strip with the formula
headline. Check 26's expected wording was updated for the shortened cover
labels ("Bars v1.6.1: …", "Sensitivity Yua vs ours"); the figures checked
are unchanged. Check 32 is the round-9 cover evidence panels: panels 03/04
became VALUE EVIDENCE / ODDS EVIDENCE tables after the round-8 duel flipped
evidence visibility to 0-for-4, so the check verifies both tables' figures
(held-out miss, peers/σ, blind/WF AUC + Brier, PASS gates, all758) and the
integrity strip's method line against the payload. Panel titles in check
13's evidence changed with the rename; no figure checked anywhere changed.
Check 33 is the round-10 cover variants table: panel 02 BOARD READING
became VARIANTS TRIED · 18 after the round-9 duel's deciding loss
(evidence placement vs Yuko's variant tables), so the check verifies
the four registry blind AUCs, the SHIPPED mark, the farm plan-basis
line and the top-5 pool share against the payload. Check 34 is the
round-11 farm-step specificity + two-test term-removal exhibit: §9 steps
name the concrete category actions with filed amounts/triggers (no
generic "core action"), verified against the payload plan; card C's
two held-out tests (sealed halves pooled + time-split, CV corroborating)
are verified against the shipped row of `measurement-report.md`, and the
per-term removal misses against the payload. Checks 24, 30 and 32 had
their expected wording updated for the round-11 declutter (derivation
labels, vault-deposit cadence, halves/time-split panel rows); the
figures checked are unchanged.

| # | Feature | Evidence |
| --- | --- | --- |
| 1 | Four tabs (Board / Ledger / Live tokens / Model & validation) | tabs=board,ledger,comps,model; ledger view toggles correctly |
| 2 | Verdict chips with live counts | All 198 · Farm now 14 · Marginal 120 · Skip 64; Farm-now filter shows 14 = independent count |
| 3 | Tier filter | Tier 1 shows 5 = independent count (TVL ≥ $1B) |
| 4 | Plan cap | Cap $35,000 → panel reports the same shortlist as the independent greedy plan: 3 cases, $30,059 of $35,000 committed |
| 5 | Capital slider recomputes live | Capital $25,000 → chips Farm now 62 / Marginal 83 / Skip 53 = independent recompute |
| 6 | Search | Query "curva" from a live row's name shows 1 = independently computed match count |
| 7 | Category filter | Risk Curators shows 34 = independent count |
| 8 | Chain filter | Ethereum shows 98 = independent count |
| 9 | List + sort | Value sort leads with $7,742,059 (the board max); odds sort leads with 83.9% (the board max) |
| 10 | Reset | After filter + slider changes, reset restores 198 matches, capital label $10,000 and weeks label 12 wk |
| 11 | Export CSV + JSON | CSV downloads 199 lines (header + 198 rows); JSON downloads 198 rows |
| 12 | Pagination 20/page, top AND bottom, in sync | Top and bottom both read "Rows 21–40 of 198 · Page 2 of 10" after Next on top; Previous on bottom returns to page 1 |
| 13 | Five panels above the board | 01 FARM PANEL · 02 VARIANTS TRIED · 18 · 03 VALUE EVIDENCE · 04 ODDS EVIDENCE · 05 RANGE HONESTY |
| 14 | Protocol accounting | 416 already tokened / 198 ranked / 144 set aside; 560 never reached the board; 158 ranked not on the watchlist |
| 15 | Integrity strip | "Ledger 416 + 198 + 144 = 758 · Watchlist 40/40 · Recomputed 198/198, sealed snapshot · Two runs byte-identical · Method: 10 seeded reps · rank614 gate, all758 transparency" |
| 16 | Protocol detail frame (frame 2) | Row click opens the case file with the §9 court order holding exactly 9 steps; back button returns to the board |
| 17 | Horizon slider recomputes live (parity) | 16 wk → chips Farm now 10 / Skip 82 = independent recompute at 16 weeks; label reads "16 wk" |
| 18 | Sort by TVL / net per hour (parity) | TVL sort leads with $2,757,585,593 (board max); net/hr sort leads with $61.28 (board max, MetalX Swap) |
| 19 | No header view buttons — tabs row is the only view switcher (CEO fix) | Header contains 0 buttons and 0 `data-goto` elements; the header's right side is the plain-text snapshot block ("758 accounted · Ranked TVL $20,707,499,265"; duplicated Ranked / EV-pool rows dropped in round 10); the 4 tabs switch views (tab → Model & validation, tab → Board verified). The duplicated gold header pills were removed on the CEO's order — Yuko's Evidence Court has one view switcher |
| 20 | Ledger class filter + search (parity) | Ranked shows 198 of 758; live-token class shows 416 of 758; search narrows to 5 = independently computed count |
| 21 | Comps tab + KPI cards + formula strip (parity) | Comps tab renders all 128 priced peers; 6 KPI cards on the cover; formula strip printed ("Expected-value (EV) formula … EV = odds × P25 quote — the board ranks by EV") |
| 22 | Detail §1–§9 in visual order (parity) | Section numbers in DOM order: 1,2,3,4,5,6,7,8,9 |
| 23 | Case §1 term-by-term waterfall (round 4) | 10 rows (8 terms + P50 subtotal + P25 total); the term logs sum to logP25 (7.5029 vs 7.5027 at 4 dp) and 10^logP25 lands within 1% of fitted_p25; §1 prints P50 $122,614,316, P25 $31,822,995, EV $7,742,059 for Steakhouse Financial |
| 24 | Case §7 plan derivation (round 4, gate v1.6 basis) | §7 shows reward $28.11, cost $103.80, carry $92.31 and break-even odds 169.71% with the arithmetic; the payload plan agrees (breakEvenOdds 169.71%, rewardBase $115.55, carry $92.31, capital $10,000) |
| 25 | Cover placebo — labels shuffled, refit (round 4) | Panel 04 (ODDS EVIDENCE) prints placebo AUC 0.5061 ± 0.0525, shuffled labels (chance 0.50) against the real-label blind 0.8486; the 10 seeded reps are stated in the integrity strip |
| 26 | Farm-bar sensitivity on the cover (gate v1.6.1) | Farm panel prints the bars (Farm ≥ $25/hr, Marginal ≥ $0/hr) and the sensitivity — old $5k basis 11/29/158 vs 2/46/150 · $30/$8 Marginal 4 vs 59 · $25/$0 11/14/173 vs 14/120/64 (Yua seq 9681 vs recomputed from the payload) |
| 27 | Case §6 exhibits: ≥3 priced peers with fitted value + miss (round 5) | Exhibit shows 4 rows — Api3 (same category; fitted $4,851,022, miss 7.22×) · Babylon Protocol ($78,965,772, 1.62×) · Polygon Bridge ($95,600,631, 9.43×) · MEXC ($149,735,901, 1.16×) — each name, fitted value and miss recomputed independently from the priced-comp payload; the #1 case's category holds only one priced peer, so the old per-case list showed Api3 alone |
| 28 | Case §7 reward-vs-cost bars + decision rule (round 6) | Three bars on one shared scale (max = cash cost $103.80): Expected reward $28.11 at 27% width · Cash cost $103.80 at 100% · T-bill carry $92.31 at 89% — labels, figures and widths all match the independent recomputation; the decision-rule line states the gate bars (Farm now ≥ $25/hr, Marginal ≥ $0/hr) and the case's own line: $−3.74/hr → Skip, break-even odds 169.71% |
| 29 | Case §8 bootstrap range bars (round 7) | Rank span #1–#3 drawn at left 0% / width 1.5% on the #1..#198 track; P25 quote span $23.1M–$39.7M at left 52% / width 37.3% with the filed-P25 tick at 71.5% — geometry recomputed independently from the payload's rank/value ranges |
| 30 | Case §7 campaign tangibility (round 8) | Operator time 44.9 hrs = 15.5 setup + 2.45×12 wk; pool share 0.00036% = $10,000 ÷ $2,753,981,495 TVL; weekly upkeep 2.45 hrs + $2.90 fees; cadence Wk 1 setup + first vault deposit · Wks 2–11 weekly vault deposit + log · Wk 12 close (round-11 wording); exit extend ≤14d only if net/hr > $0 — all recomputed independently from the filed cost model, no new inputs |
| 31 | Cover top-5 EV strip + formula headline (round 8) | Strip shows #1 Steakhouse Financial $7,742,059 Skip · #2 Veda $6,204,223 Skip · #3 Defi Saver Asset Management $5,179,472 Marginal · #4 Polymarket International $4,789,761 Marginal · #5 USDD $4,585,221 Skip (full names, EV and verdict recomputed from the payload); formula row carries the gold headline "EV = odds × P25 quote" |
| 32 | Cover evidence panels (round 9) | Panel 03 VALUE EVIDENCE prints halves miss 3.63× / 3.96×, time-split miss 3.01× (round-11 two-test row), priced peers 128 · σ 0.869, struck term 7d growth; panel 04 ODDS EVIDENCE prints blind AUC 0.8486 (Brier 0.1451, PASS ≥0.83), walk-forward 0.7272 (Brier 0.2659, PASS ≥0.70), placebo 0.5061 ± 0.0525, all758 0.7806 / 0.6663; integrity strip carries the method line (10 seeded reps · rank614 gate, all758 transparency) — every figure recomputed independently from the payload |
| 33 | Cover variants table + farm plan basis (round 10) | Panel 02 VARIANTS TRIED · 18 prints registry blind AUCs — no encodings 0.7988, category only 0.8382, Ridge 6 0.8456, Ridge 24 0.8486 SHIPPED; farm panel prints plan basis $10,000 capital · 12 wk horizon · T-bill carry 4.00%; top-5 label carries 15.9% of pool — every figure recomputed independently from the payload |
| 34 | Farm step specificity + two-test term-removal (round 11) | §9 shows 9 steps with no generic "core action": curated-vault deposit, second tranche with APY + exit queue, weekly share-price/APY/balance log, +24h re-verify, $10,000 capital / cash budget $104 / $92 T-bill carry / net $-167.99 (−$3.74/hr), extend ≤14d only if net/hr > $0 — all recomputed from the payload plan. Card C: two held-out tests, halves pooled 3.81× (3.63× / 3.96×) · time-split 3.01× · CV 3.78×, verified against the shipped row of measurement-report.md (3.812× / 3.007× / 3.781×); per-term removal (sealed halves) log10 TVL 4.31× ×1.13 · log10 chains 3.77× ×0.99 · age 3.82× ×1.00 · category offset 3.71× ×0.97, recomputed from the payload |

Board arithmetic (verified outside the browser): 198 rows; EVs strictly
decreasing; 0 nulls; every row carries exactly 9 farm steps of 20–600
characters; the board slug set equals the canonical 198 exactly; watchlist
coverage 40/40; ledger 416 + 198 + 144 = 758.
