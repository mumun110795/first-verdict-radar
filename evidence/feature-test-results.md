# Feature test — rerun 2026-12-11 display revision (H9 clean duel FAIL Set 2)

Atas out final sesudah build→render→build (dossier hash gambar = screenshots repo). Display saja: angka tetap farm 24/101/73, blind614 0.8483, WF614 0.7646, WF Brier 0.2177 benchmark MET, WF miss 2.41×, EV pool $150,614,887.

PASS feature 1: Four tabs switch views — tabs=board,ledger,comps,model; ledger view toggled=true
PASS feature 2: Verdict chips filter with live counts — chips="All 198 | Farm now 24 | Marginal 101 | Skip 73"; Farm-now filter shows 24, expected 24
PASS feature 3: Tier filter — Tier 1 shows 5, independently computed 5
PASS feature 4: Plan cap shortlist — panel says "01WORTH FARMING — NET $/HR24 Farm now · 101 Marginal · 73 Skip#49 Stellar AMM$75.55/hrnet $1,088 · 14.4 hrs#58 Katana DEX$70.47/hrnet $1,015…"; independent plan: 3 cases, $30059 of $35000
PASS feature 5: Capital slider recomputes verdicts live — at $25,000 capital chips="All 198 | Farm now 62 | Marginal 72 | Skip 64"; expected Farm now 62, Skip 64
PASS feature 6: Search filters by name/slug — query "infin" shows 1, expected 1
PASS feature 7: Category filter — category "Risk Curators" shows 34, expected 34
PASS feature 8: Chain filter — chain "Ethereum" shows 98, expected 98
PASS feature 9: Sort by value / odds / rank + P25-P75 range column — value sort leads with $4,631,261 (max $4,631,261); odds sort leads with 86.8% (max 86.8%)
PASS feature 10: Reset restores defaults — after reset: 198 cases match, capital label $10,000, weeks label 12 wk
PASS feature 11: Export CSV + JSON (full set) — CSV lines=199 (header + 198), JSON rows=198
PASS feature 12: Pagination works top and bottom, in sync — top="Rows 21–40 of 198 · Page 2 of 10", bottom="Rows 21–40 of 198 · Page 2 of 10", first rank on page 2 = 21, back="Rows 1–20 of 198 · Page 1 of 10"
PASS feature 13: Five summary panels above the board — 01WORTH FARMING — NET $/HR | 02VARIANTS TRIED · 19 | 03VALUE EVIDENCE | 04ODDS EVIDENCE | 05RANGE HONESTY
PASS feature 14: Protocol accounting (416 + 198 + 144 = 758) — Already tokened 416Ranked on this board 198Set aside 144560 never reached the board · 158 ranked off-watchlist…
PASS feature 15: Integrity strip — Ledger 416 + 198 + 144 = 758Watchlist 40/40Recomputed 198/198 sealedTwo runs byte-identicalMethod: blind ×10 reps + walk-forward folds, both universes…
PASS feature 16: Protocol detail frame with the 9-step plan — detail opened with 9 steps=true; back to board=true
PASS feature 17: Horizon slider recomputes verdicts live — at 16 wk chips="All 198 | Farm now 13 | Marginal 92 | Skip 93"; expected Farm now 13, Skip 93
PASS feature 18: Sort by TVL / net per hour — TVL sort leads with $2,757,585,593 (max $2,757,585,593); net/hr sort leads with $75.55 (max $75.55)
PASS feature 19: No header view buttons; tabs row is the only view switcher — header buttons=0; data-goto elements=0; tabs=4; snapshot="Snapshot date2026-11-14Protocols758 accountedRanked TVL$20,707,499,265"; tab→model visible=true; tab→board visible=true
PASS feature 20: Ledger class filter + search — ranked="198 protocols shown of 758."; live="416 protocols shown of 758."; search="5 protocols shown of 758." (expected 5)
PASS feature 21: Comps tab (128 peers) + 5 KPI cards + EV-definition strip — comps rows=128 (data 128); KPI cards=5; formula="EV definitionEV = launch odd  × P25 value quote · log10 launch value = 3.61 + 0.…"
PASS feature 22: Detail sections §1–§9 in visual order — section numbers in DOM order: 1,2,3,4,5,6,7,8,9; titles: §1THE CLAIM | §2WHY THIS RANK | §3SCENARIO COURT — BASE | §4SCENARIO COURT — BEAR | §5SCENARIO COURT — BULL | §6THE EXHIBITS — NEAREST PRICED PEERS | §7FARM ECONOMICS AT THE DEFAULT PLAN | §8RANGE HONESTY FOR THIS CASE | §9COURT ORDER — THE NINE-STEP FARM PLAN
PASS feature 23: Case §1 term-by-term waterfall reconciles — rows=9 (7 terms + P50 subtotal + P25 total); sum of term logs=7.5551 vs logP25=7.5552; 10^logP25 within 1% of fitted_p25=true; §1 prints P50 $140,601,505, P25 $35,911,038, EV $4,631,261
PASS feature 24: Case §7 plan derivation (reward / cost / carry / break-even) — §7 shows reward $16.79, cost $45, carry $92.31, break-even odds 105.44%; payload plan agrees (breakEvenOdds=105.44%, rewardBase=$130, carry=$92.31)
PASS feature 25: Cover placebo (labels shuffled, refit) — panel 04 prints placebo AUC 0.5114 ± 0.0622 over 10 reps; real-label blind=0.8483; chance=0.50
PASS feature 26: Worth-farming panel (top net/hr) + sensitivity on the cover — panel: "01WORTH FARMING — NET $/HR24 Farm now · 101 Marginal · 73 Skip#49 Stellar AMM$75.55/hrnet $1,088 · 14.4 hrs#58 Katana DEX$70.47/hrnet $1,015 · 14.4 hrs#63 MetalX Swap$67.7/hrnet $975 · 14.4 hrsPlan basis: $10,000 · 12 wk · carry 4.00% · bars ≥$25 / ≥$0 per hrSensitivity: $5k→5/48/145 · $10k $30/$8→17/50/131 · shipped→2…"; top worth Stellar AMM $75.55/hr · Katana DEX $70.47/hr · MetalX Swap $67.7/hr; sensitivity rows: 5/48/145 · 17/50/131 · 24/101/73
PASS feature 27: Case §6 exhibits: ≥3 priced peers with fitted value + miss — exhibit rows=4; expected peers Api3 (fitted $5,227,826, miss 6.70×) · Babylon Protocol (fitted $80,298,406, miss 1.65×) · Polygon Bridge (fitted $91,826,068, miss 9.82×) · MEXC (fitted $117,887,075, miss 1.10×)
PASS feature 28: Case §7 reward-vs-cost bars + decision rule — bars="Expected reward$16.79 | Cash cost$45 | T-bill carry$92.31"; widths=[18,49,100] (expected [18,49,100] on the shared max $92.31); rule states $-5.12/hr → Skip, break-even 105.44%
PASS feature 29: Case §8 bootstrap range bars (rank span + P25 quote span with filed-P25 tick) — bars="Rank#1–#11 | P25 quote$22.1M–$43.8M"; geometry=[[0,5.6],[45.1,44.2]] (expected [[0,5.6],[45.1,44.2]] on the #1..#198 rank track); filed-P25 tick at 73.2%
PASS feature 30: Case §7 campaign tangibility (operator hours + pool share + cadence + exit, derived) — operator 23.5 hrs = 6.8 setup + 1.40×12; pool share 0.00036% = $10,000 ÷ $2,757,585,593 TVL; cadence Wk 1 setup + first mint + repay · Wks 2–11 weekly mint + repay + log · Wk 12 close, extend ≤14d only if net/hr > $0
PASS feature 31: Board top-5 by EV + formula headline — board top5="1Sentora Curatorsentora-curator · Risk CuratorsRANKED$2,757,585,593$4,631,261$35.9M – $550.5M12.9%#1–#11$-5.12Skip | 2Vedaveda · Onchain Capital Allocator★ WATCHLIST$1,563,415,482$4,577,513$15.1M – $231.3M30.3%#1–#5$-3.6Skip | 3USDDusdd · CDP★ WATCHLIST$1,055,793,606$3,545,928$12.6M – $193.5M28.1%#2–#10$-4.65Skip | 4Steakhouse Financialsteakhouse-financial · Risk Curators★ WATCHLIST$2,753,981,495$3,217,992$29.1M – $445.4M11.1%#4–#20$-4.11Skip | 5Tori Financetori-finance · Basis Trading★ WATCHLIST$77,392,441$2,920,757$8.2M – $125.1M35.8%#1–#33$18.42Marginal"; formula headline="EV = launch odds × P25 value quote"
PASS feature 32: Cover evidence panels (WF miss + WF Brier printed, no internal gate language) — value="03VALUE EVIDENCEWF value miss2.41×fit ≤2023, test 2024+ · n=51 · benchmark ≤2.60× METHalves miss3.12× / 3.43×sealed half-splitsPriced peers128σ 0.879Top-10 band×2.08–×2.81Aura benchmark"; odds="04ODDS EVIDENCEBlind AUC0.8483Brier 0.1473 · ×10 repsWF AUC0.7646WF Brier 0.2177 · benchmark ≤0.22 METPlacebo0.5114± 0.0622 · shuffled labelsTop-10 Brier0.168–0.227Aura benchmark"; method in integrity strip=true
PASS feature 33: Cover variants table + farm plan basis + top-5 pool share — variants="02VARIANTS TRIED · 19No encodings0.7988Category only0.8382Ridge 60.8469Shipped design0.8483SHIPPED"; registry n=19, shipped blind614=0.8483; top-5 pool share recomputed 12.5% of pool
PASS feature 34: Farm step specificity (concrete actions, filed amounts) + two-test term-removal — steps=9, no generic core action=true, vault actions + $10,000 capital / cash $45 / carry $92 / net $-120.51; card C halves pooled 3.31×, walk-forward 2.41×, per-term log10 TVL 4.05× · size curve 3.51× · young-age hinge 3.52× · category offset 3.48×
PASS feature 35: Benchmark line in model validation (WF miss + WF Brier vs benchmarks, EV pool printed) — model view includes benchmark line; median recomputed $520,214 from ranks 99/100
console errors during the whole run: 0
feature test: 35/35 features pass
