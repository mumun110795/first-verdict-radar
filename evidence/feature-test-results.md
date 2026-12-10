# Feature test results — shipped dashboard (slot-terakhir revision)

Run: `node tools/feature-test.mjs` against the built dashboard in `out/`
(headless Chromium), every expectation recomputed independently from
`window.FVR` — the page is never trusted to grade itself. Result:
**35/35 PASS, 0 console errors** on the dashboard as deposited (light
cover, benchmark comparison strip, check 35). Raw output of the run:

```text
PASS feature 1: Four tabs switch views — tabs=board,ledger,comps,model; ledger view toggled=true
PASS feature 2: Verdict chips filter with live counts — chips="All 198 | Farm now 23 | Marginal 110 | Skip 65"; Farm-now filter shows 23, expected 23
PASS feature 3: Tier filter — Tier 1 shows 5, independently computed 5
PASS feature 4: Plan cap shortlist — panel says "01WORTH FARMING — NET $/HR23 Farm now · 110 Marginal · 65 Skip#58 MetalX Swap$75.9/hrnet $1,093 · 14.4 hrs#60 Katana DEX$72.47/hrnet $1,044 …"; independent plan: 3 cases, $30059 of $35000
PASS feature 5: Capital slider recomputes verdicts live — at $25,000 capital chips="All 198 | Farm now 67 | Marginal 76 | Skip 55"; expected Farm now 67, Skip 55
PASS feature 6: Search filters by name/slug — query "doppl" shows 1, expected 1
PASS feature 7: Category filter — category "Risk Curators" shows 34, expected 34
PASS feature 8: Chain filter — chain "Ethereum" shows 98, expected 98
PASS feature 9: Sort by value / odds / rank + P25-P75 range column — value sort leads with $7,530,137 (max $7,530,137); odds sort leads with 87.8% (max 87.8%)
PASS feature 10: Reset restores defaults — after reset: 198 cases match, capital label $10,000, weeks label 12 wk
PASS feature 11: Export CSV + JSON (full set) — CSV lines=199 (header + 198), JSON rows=198
PASS feature 12: Pagination works top and bottom, in sync — top="Rows 21–40 of 198 · Page 2 of 10", bottom="Rows 21–40 of 198 · Page 2 of 10", first rank on page 2 = 21, back="Rows 1–20 of 198 · Page 1 of 10"
PASS feature 13: Five summary panels above the board — 01WORTH FARMING — NET $/HR | 02VARIANTS TRIED · 18 | 03VALUE EVIDENCE | 04ODDS EVIDENCE | 05RANGE HONESTY
PASS feature 14: Protocol accounting (416 + 198 + 144 = 758) — Already tokened 416Ranked on this board 198Set aside 144560 never reached the board · 158 ranked off-watchlist…
PASS feature 15: Integrity strip — Ledger 416 + 198 + 144 = 758Watchlist 40/40Recomputed 198/198 sealedTwo runs byte-identicalMethod: blind ×10 reps + walk-forward folds, printed for both univers…
PASS feature 16: Protocol detail frame with the 9-step plan — detail opened with 9 steps=true; back to board=true
PASS feature 17: Horizon slider recomputes verdicts live — at 16 wk chips="All 198 | Farm now 12 | Marginal 97 | Skip 89"; expected Farm now 12, Skip 89
PASS feature 18: Sort by TVL / net per hour — TVL sort leads with $2,757,585,593 (max $2,757,585,593); net/hr sort leads with $75.9 (max $75.9)
PASS feature 19: No header view buttons; tabs row is the only view switcher — header buttons=0; data-goto elements=0; tabs=4; snapshot="Snapshot date2026-11-14Protocols758 accountedRanked TVL$20,707,499,265"; tab→model visible=true; tab→board visible=true
PASS feature 20: Ledger class filter + search — ranked="198 protocols shown of 758."; live="416 protocols shown of 758."; search="5 protocols shown of 758." (expected 5)
PASS feature 21: Comps tab (128 peers) + 5 KPI cards + EV-definition strip — comps rows=128 (data 128); KPI cards=5; formula="EV definitionEV = launch odd  × P25 value quote · log10 launch value = 3.61 + 0.…"
PASS feature 22: Detail sections §1–§9 in visual order — section numbers in DOM order: 1,2,3,4,5,6,7,8,9; titles: §1THE CLAIM | §2WHY THIS RANK | §3SCENARIO COURT — BASE | §4SCENARIO COURT — BEAR | §5SCENARIO COURT — BULL | §6THE EXHIBITS — NEAREST PRICED PEERS | §7FARM ECONOMICS AT THE DEFAULT PLAN | §8RANGE HONESTY FOR THIS CASE | §9COURT ORDER — THE NINE-STEP FARM PLAN
PASS feature 23: Case §1 term-by-term waterfall reconciles — rows=9 (7 terms + P50 subtotal + P25 total); sum of term logs=7.4631 vs logP25=7.4632; 10^logP25 within 1% of fitted_p25=true; §1 prints P50 $113,760,308, P25 $29,055,526, EV $7,530,137
PASS feature 24: Case §7 plan derivation (reward / cost / carry / break-even) — §7 shows reward $27.34, cost $103.8, carry $92.31, break-even odds 185.88%; payload plan agrees (breakEvenOdds=185.88%, rewardBase=$106, carry=$92.31)
PASS feature 25: Cover placebo (labels shuffled, refit) — panel 04 prints placebo AUC 0.5057 ± 0.0526 over 10 reps; real-label blind=0.8492; chance=0.50
PASS feature 26: Worth-farming panel (top net/hr) + sensitivity on the cover — panel: "01WORTH FARMING — NET $/HR23 Farm now · 110 Marginal · 65 Skip#58 MetalX Swap$75.9/hrnet $1,093 · 14.4 hrs#60 Katana DEX$72.47/hrnet $1,044 · 14.4 hrs#56 Stellar AMM$72.08/hrnet $1,038 · 14.4 hrsPlan basis: $10,000 · 12 wk · carry 4.00% · bars ≥$25/$0/hrSensitivity $5k→4/52/142 · $30/$8→18/54/126 · shipped→23/110/65.…"; top worth MetalX Swap $75.9/hr · Katana DEX $72.47/hr · Stellar AMM $72.08/hr; sensitivity rows: 4/52/142 · 18/54/126 · 23/110/65
PASS feature 27: Case §6 exhibits: ≥3 priced peers with fitted value + miss — exhibit rows=4; expected peers Api3 (fitted $5,227,826, miss 6.70×) · Babylon Protocol (fitted $80,298,406, miss 1.65×) · Polygon Bridge (fitted $91,826,068, miss 9.82×) · MEXC (fitted $117,887,075, miss 1.10×)
PASS feature 28: Case §7 reward-vs-cost bars + decision rule — bars="Expected reward$27.34 | Cash cost$103.8 | T-bill carry$92.31"; widths=[26,100,89] (expected [26,100,89] on the shared max $103.8); rule states $-3.76/hr → Skip, break-even 185.88%
PASS feature 29: Case §8 bootstrap range bars (rank span + P25 quote span with filed-P25 tick) — bars="Rank#1–#3 | P25 quote$20.9M–$35.1M"; geometry=[[0,1.5],[53.2,36]] (expected [[0,1.5],[53.2,36]] on the #1..#198 rank track); filed-P25 tick at 74%
PASS feature 30: Case §7 campaign tangibility (operator hours + pool share + cadence + exit, derived) — operator 44.9 hrs = 15.5 setup + 2.45×12; pool share 0.00036% = $10,000 ÷ $2,753,981,495 TVL; cadence Wk 1 setup + first vault deposit · Wks 2–11 weekly vault deposit + log · Wk 12 close, extend ≤14d only if net/hr > $0
PASS feature 31: Board top-5 by EV + formula headline — board top5="1Steakhouse Financialsteakhouse-financial · Risk Curators★ WATCHLIST$2,753,981,495$7,530,137$29.1M – $445.4M25.9%#1–#3$-3.76Skip | 2Sentora Curatorsentora-curator · Risk CuratorsRANKED$2,757,585,593$5,973,386$35.9M – $550.5M16.6%#2–#7$-4.91Skip | 3USDDusdd · CDP★ WATCHLIST$1,055,793,606$4,606,939$12.6M – $193.5M36.5%#3–#6$-4.16Skip | 4Polymarket Internationalpolymarket-international · Prediction MarketRANKED$320,193,439$4,200,246$7M – $106.9M60.2%#2–#10$1.32Marginal | 5Defi Saver Asset Managementdefi-saver-asset-management · CDP ManagerRANKED$276,366,296$3,810,813$5.4M – $82.5M70.8%#2–#11$0.02Marginal"; formula headline="EV = launch odds × P25 value quote"
PASS feature 32: Cover evidence panels (WF miss + WF Brier printed, no internal gate language) — value="03VALUE EVIDENCEWF value miss2.41×fit ≤2023, test 2024+ · n=51Halves miss3.12× / 3.43×sealed half-splitsPriced peers128σ 0.879Struck termschains · age · growthhurt out of sample"; odds="04ODDS EVIDENCEBlind AUC0.8492Brier 0.1453 · ×10 repsWF AUC0.7290WF Brier 0.2441Placebo0.5057± 0.0526 · shuffled labelsAll-758 blind/WF0.7910 / 0.6705transparency"; method in integrity strip=true
PASS feature 33: Cover variants table + farm plan basis + top-5 pool share — variants="02VARIANTS TRIED · 18No encodings0.7988Category only0.8382Ridge 60.8469Ridge 240.8492SHIPPED"; registry n=18, shipped blind614=0.8492; top-5 pool share recomputed 15.9% of pool
PASS feature 34: Farm step specificity (concrete actions, filed amounts) + two-test term-removal — steps=9, no generic core action=true, vault actions + $10,000 capital / cash $104 / carry $92 / net $-168.77; card C halves pooled 3.31×, walk-forward 2.41×, per-term log10 TVL 4.05× · size curve 3.51× · young-age hinge 3.52× · category offset 3.48×
PASS feature 35: Benchmark comparison strip (WF miss + WF Brier vs benchmarks, EV pool printed) — strip="BENCHMARKSset before the grindWF value miss2.41×benchmark ≤2.60×METWF odds Brier0.2441benchmark ≤0.22 · blind 0.1453NOT METBoard rankingby EVpool $164,066,787 · median $518,322PRINTED"; median recomputed $518,322 from ranks 99/100
console errors during the whole run: 0
feature test: 35/35 features pass
```
