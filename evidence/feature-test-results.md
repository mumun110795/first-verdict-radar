# Feature test results — shipped dashboard (odds breakthrough model)

Run: `node tools/feature-test.mjs` against the built dashboard in `out/`
(headless Chromium), every expectation recomputed independently from
`window.FVR` — the page is never trusted to grade itself. Result:
**35/35 PASS, 0 console errors** on the odds-breakthrough dashboard
(WF Brier 0.2191 benchmark MET printed on cover panel 04, WF value
miss 2.41× benchmark MET on panel 03; checks 32 and 35). Raw output:

```
PASS feature 1: Four tabs switch views — tabs=board,ledger,comps,model; ledger view toggled=true
PASS feature 2: Verdict chips filter with live counts — chips="All 198 | Farm now 22 | Marginal 99 | Skip 77"; Farm-now filter shows 22, expected 22
PASS feature 3: Tier filter — Tier 1 shows 5, independently computed 5
PASS feature 4: Plan cap shortlist — panel says "01WORTH FARMING — NET $/HR22 Farm now · 99 Marginal · 77 Skip#52 MetalX Swap$78.1/hrnet $1,125 · 14.4 hrs#47 Stellar AMM$77.65/hrnet $1,118 …"; independent plan: 3 cases, $30059 of $35000
PASS feature 5: Capital slider recomputes verdicts live — at $25,000 capital chips="All 198 | Farm now 59 | Marginal 69 | Skip 70"; expected Farm now 59, Skip 70
PASS feature 6: Search filters by name/slug — query "curre" shows 1, expected 1
PASS feature 7: Category filter — category "CDP" shows 9, expected 9
PASS feature 8: Chain filter — chain "Ethereum" shows 98, expected 98
PASS feature 9: Sort by value / odds / rank + P25-P75 range column — value sort leads with $4,860,014 (max $4,860,014); odds sort leads with 85.4% (max 85.4%)
PASS feature 10: Reset restores defaults — after reset: 198 cases match, capital label $10,000, weeks label 12 wk
PASS feature 11: Export CSV + JSON (full set) — CSV lines=199 (header + 198), JSON rows=198
PASS feature 12: Pagination works top and bottom, in sync — top="Rows 21–40 of 198 · Page 2 of 10", bottom="Rows 21–40 of 198 · Page 2 of 10", first rank on page 2 = 21, back="Rows 1–20 of 198 · Page 1 of 10"
PASS feature 13: Five summary panels above the board — 01WORTH FARMING — NET $/HR | 02VARIANTS TRIED · 19 | 03VALUE EVIDENCE | 04ODDS EVIDENCE | 05RANGE HONESTY
PASS feature 14: Protocol accounting (416 + 198 + 144 = 758) — Already tokened 416Ranked on this board 198Set aside 144560 never reached the board · 158 ranked off-watchlist…
PASS feature 15: Integrity strip — Ledger 416 + 198 + 144 = 758Watchlist 40/40Recomputed 198/198 sealedTwo runs byte-identicalMethod: blind ×10 reps + walk-forward folds, printed for both univers…
PASS feature 16: Protocol detail frame with the 9-step plan — detail opened with 9 steps=true; back to board=true
PASS feature 17: Horizon slider recomputes verdicts live — at 16 wk chips="All 198 | Farm now 10 | Marginal 96 | Skip 92"; expected Farm now 10, Skip 92
PASS feature 18: Sort by TVL / net per hour — TVL sort leads with $2,757,585,593 (max $2,757,585,593); net/hr sort leads with $78.1 (max $78.1)
PASS feature 19: No header view buttons; tabs row is the only view switcher — header buttons=0; data-goto elements=0; tabs=4; snapshot="Snapshot date2026-11-14Protocols758 accountedRanked TVL$20,707,499,265"; tab→model visible=true; tab→board visible=true
PASS feature 20: Ledger class filter + search — ranked="198 protocols shown of 758."; live="416 protocols shown of 758."; search="5 protocols shown of 758." (expected 5)
PASS feature 21: Comps tab (128 peers) + 5 KPI cards + EV-definition strip — comps rows=128 (data 128); KPI cards=5; formula="EV definitionEV = launch odd  × P25 value quote · log10 launch value = 3.61 + 0.…"
PASS feature 22: Detail sections §1–§9 in visual order — section numbers in DOM order: 1,2,3,4,5,6,7,8,9; titles: §1THE CLAIM | §2WHY THIS RANK | §3SCENARIO COURT — BASE | §4SCENARIO COURT — BEAR | §5SCENARIO COURT — BULL | §6THE EXHIBITS — NEAREST PRICED PEERS | §7FARM ECONOMICS AT THE DEFAULT PLAN | §8RANGE HONESTY FOR THIS CASE | §9COURT ORDER — THE NINE-STEP FARM PLAN
PASS feature 23: Case §1 term-by-term waterfall reconciles — rows=9 (7 terms + P50 subtotal + P25 total); sum of term logs=7.1011 vs logP25=7.1012; 10^logP25 within 1% of fitted_p25=true; §1 prints P50 $49,422,275, P25 $12,622,946, EV $4,860,014
PASS feature 24: Case §7 plan derivation (reward / cost / carry / break-even) — §7 shows reward $46.03, cost $36.6, carry $92.31, break-even odds 107.82%; payload plan agrees (breakEvenOdds=107.82%, rewardBase=$120, carry=$92.31)
PASS feature 25: Cover placebo (labels shuffled, refit) — panel 04 prints placebo AUC 0.4898 ± 0.0880 over 10 reps; real-label blind=0.8453; chance=0.50
PASS feature 26: Worth-farming panel (top net/hr) + sensitivity on the cover — panel: "01WORTH FARMING — NET $/HR22 Farm now · 99 Marginal · 77 Skip#52 MetalX Swap$78.1/hrnet $1,125 · 14.4 hrs#47 Stellar AMM$77.65/hrnet $1,118 · 14.4 hrs#62 Katana DEX$68.25/hrnet $983 · 14.4 hrsPlan basis: $10,000 · 12 wk · carry 4.00% · bars ≥$25 / ≥$0 per hrSensitivity: $5k→3/46/149 · $10k $30/$8→14/49/135 · shipped→22…"; top worth MetalX Swap $78.1/hr · Stellar AMM $77.65/hr · Katana DEX $68.25/hr; sensitivity rows: 3/46/149 · 14/49/135 · 22/99/77
PASS feature 27: Case §6 exhibits: ≥3 priced peers with fitted value + miss — exhibit rows=4; expected peers Reservoir Protocol (fitted $11,094,597, miss 15.22×) · Frankencoin (fitted $8,351,036, miss 1.01×) · Inverse Finance FiRM (fitted $6,390,631, miss 1.05×) · Concrete (fitted $46,853,998, miss 2.23×)
PASS feature 28: Case §7 reward-vs-cost bars + decision rule — bars="Expected reward$46.03 | Cash cost$36.6 | T-bill carry$92.31"; widths=[50,40,100] (expected [50,40,100] on the shared max $92.31); rule states $-4.04/hr → Skip, break-even 107.82%
PASS feature 29: Case §8 bootstrap range bars (rank span + P25 quote span with filed-P25 tick) — bars="Rank#1–#3 | P25 quote$10.6M–$16.1M"; geometry=[[0,1.5],[58.6,30.7]] (expected [[0,1.5],[58.6,30.7]] on the #1..#198 rank track); filed-P25 tick at 70%
PASS feature 30: Case §7 campaign tangibility (operator hours + pool share + cadence + exit, derived) — operator 20.5 hrs = 5.5 setup + 1.25×12; pool share 0.00095% = $10,000 ÷ $1,055,793,606 TVL; cadence Wk 1 setup + first mint + repay · Wks 2–11 weekly mint + repay + log · Wk 12 close, extend ≤14d only if net/hr > $0
PASS feature 31: Board top-5 by EV + formula headline — board top5="1USDDusdd · CDP★ WATCHLIST$1,055,793,606$4,860,014$12.6M – $193.5M38.5%#1–#3$-4.04Skip | 2Sentora Curatorsentora-curator · Risk CuratorsRANKED$2,757,585,593$4,653,449$35.9M – $550.5M13.0%#1–#11$-5.11Skip | 3Steakhouse Financialsteakhouse-financial · Risk Curators★ WATCHLIST$2,753,981,495$4,648,045$29.1M – $445.4M16.0%#2–#8$-3.99Skip | 4Vedaveda · Onchain Capital Allocator★ WATCHLIST$1,563,415,482$3,962,793$15.1M – $231.3M26.3%#2–#9$-3.68Skip | 5Gauntletgauntlet · Risk Curators★ WATCHLIST$1,577,685,462$3,431,138$20.6M – $315.4M16.7%#5–#14$-3.69Skip"; formula headline="EV = launch odds × P25 value quote"
PASS feature 32: Cover evidence panels (WF miss + WF Brier printed, no internal gate language) — value="03VALUE EVIDENCEWF value miss2.41×fit ≤2023, test 2024+ · n=51 · benchmark ≤2.60× METHalves miss3.12× / 3.43×sealed half-splitsPriced peers128σ 0.879Struck termschains · age · growthhurt out of sample"; odds="04ODDS EVIDENCEBlind AUC0.8453Brier 0.1469 · ×10 repsWF AUC0.7364WF Brier 0.2191 · benchmark ≤0.22 METPlacebo0.4898± 0.0880 · shuffled labelsAll-758 blind/WF0.7924 / 0.6965transparency"; method in integrity strip=true
PASS feature 33: Cover variants table + farm plan basis + top-5 pool share — variants="02VARIANTS TRIED · 19No encodings0.7988Category only0.8382Ridge 60.8469Shipped design0.8453SHIPPED"; registry n=19, shipped blind614=0.8453; top-5 pool share recomputed 14.7% of pool
PASS feature 34: Farm step specificity (concrete actions, filed amounts) + two-test term-removal — steps=9, no generic core action=true, vault actions + $10,000 capital / cash $37 / carry $92 / net $-82.88; card C halves pooled 3.31×, walk-forward 2.41×, per-term log10 TVL 4.05× · size curve 3.51× · young-age hinge 3.52× · category offset 3.48×
PASS feature 35: Benchmark line in model validation (WF miss + WF Brier vs benchmarks, EV pool printed) — model view includes benchmark line; median recomputed $451,806 from ranks 99/100
console errors during the whole run: 0
feature test: 35/35 features pass
```
