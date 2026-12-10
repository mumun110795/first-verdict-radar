# Blind Pairwise Ballot — Judge 2 (Raw)

Judged ONLY on what is visible in the frames. X and Y are anonymized per set.
Note on the material as presented: in Set 2, the Y frames are visually identical to the Y frames in Set 1 (same "First Verdict Radar" board, Anemoy Capital case, and Model & validation frame). Each set is still judged independently, X against Y within that set.

---

## SET 1

- **X = "Evidence Court Radar"** (light/cream): cover with Value evidence + Odds evidence tables and a top-5 board; case = Defi Saver Asset Management (Board #1); frame 3 = Best farm panel + Farm sensitivity court + FARM-only filtered board.
- **Y = "First Verdict Radar"** (light/cream): cover with a full 20-row board, implied-value formula and five numbered summary boxes; case = Anemoy Capital (Case #1) in nine numbered sections including Base/Bear/Bull scenarios; frame 3 = dedicated Model & validation with per-repetition tables for two universes.

### 1. Cover / first-frame strength — **Winner: Y**
X's cover is strong on proof but shows only a top-5 board and spends roughly half the frame on model tables. Y's cover delivers the actual product: a ranked board of 20 protocols (Anemoy Capital $15,335,726 at 37.6% down to Ember $2,140,901), the full implied-value formula printed in a bar (`log10 launch value = 3.00 + 0.51·log10 TVL + 0.20·log10(1+chains) − 0.05·age − 1.79·7d growth + category offset`), filter pills (All 198 / Farm now 86 / Marginal 80 / Skip 32), farmer-share and horizon sliders, and a closed ledger line (416 + 198 + 144 = 758). As a first frame it answers "what is ranked, by how much, and what do I do" more completely.

### 2. Information density — **Winner: Y**
Y packs measurably more per frame: 20 board rows vs X's 5 on the cover; Y frame 2 has nine numbered sections (§1 Claim through §9 nine-step plan, plus three scenario courts) while X frame 2 leaves a large empty area under its 3-row peer table (Huma 0.036, Solstice 0.044, Convex Finance 0.321); Y frame 3 carries two 10-repetition measurement tables plus fold tables, while X frame 3 repeats the farm panel already shown on X's cover.

### 3. Evidence / proof visibility — **Winner: Y**
X deserves credit for putting proof on the cover (odds table: ensemble Blind AUC 0.846 / Brier 0.160, era-namesem WF AUC 0.728). But across the three frames Y shows more proof, more explicitly: cover boxes 03/04 state held-out median miss 4.23×/4.10×, Blind (A) rank614 0.8456 ± 0.0149 — PASS ≥ 0.83 and walk-forward 0.7267 — PASS ≥ 0.70, and frame 3 prints all 10 repetitions with seeds (20261210–20261219) for both the rank614 gate universe (mean AUC 0.8456, Brier 0.1466) and the all-758 transparency universe (mean AUC 0.7802), plus per-fold walk-forward rows. X has no equivalent per-repetition record anywhere in its three frames — its frame 3 is a farm panel, not a validation record.

### 4. Value-model credibility — **Winner: X**
X's value evidence is the more adversarial presentation: Huber ln(mcap) ~ ln(TVL), a blend defined as the geometric mean of P91 all priced peers and P54 strict peers (mcap ≥ $5M, mcap/TVL ≤ 5), with three tests per term — Blend Blind miss ×2.20, Walk-forward ×1.94, and the untrimmed P91 column disclosing ×4.65 — and an explicit placebo verdict printed on the cover: "only the size curve survives both tests; category, age, growth and chains do not beat the blend." A design that prints its own terms failing a placebo test is more credible than Y's value claim (fit on 128 priced peers, σ 0.835, held-out miss 4.23×/4.10×, quotes at P25), which is honest but never shows a term being struck.

### 5. Odds credibility — **Winner: Y**
Y states its gates and passes them in the open: Blind 0.8456 against a stated bar of 0.83, walk-forward 0.7267 against a bar of 0.70, n=369 for the pooled walk-forward, a second transparency universe reported alongside and "never gated on" (Blind 0.7802, WF 0.6603), and the worst numbers foregrounded — worst blind repetition 0.7644, worst WF fold 0.5325. X's odds table is good (five models with Blind/WF AUC and Brier; era-namesem 0.846/0.728) and admits "Walk-forward is weaker than blind — shown, not hidden," but it states no pass/fail bar, no repetition count, and no sample sizes on the cover, so the claim is less auditable than Y's.

### 6. Farm-plan concreteness — **Winner: tie**
Genuinely close. X frame 2 gives an 8-step plan for Defi Saver with per-step costs and times (fund gas "about $4 gas, 10 minutes"; weekly repeat "about $4 gas and 12 minutes per repeat"), a $5,000 standard ticket, $30 all-in cost, 1.2 active hours, and a costed SKIP verdict at net −$8/hour, plus a sensitivity line (drop share 2.5% or eligibility 30% or a $50M dilution floor empties the panel). Y frame 2 gives a 9-step plan with a $31 total cash budget over 8 weeks, 5.5 setup hours before funds move, weekly upkeep priced at 1.25 hours and $1 of fees, a farm-economics box (15.5 hours, cash cost $31.4, expected reward $1,128.96, net $1,097.56, $70.81/hour) and a quantified exit rule (extend only while net per hour stays above $8). X is more granular per step; Y is more complete on budget, horizon and exit. Neither clearly beats the other.

### 7. Readability / hierarchy — **Winner: X**
X uses larger type, generous white space, and a simple cover hierarchy (five KPI cards — 198 / 416 / 144 / $851.45M / 15/48/135 — then two evidence tables, then board and farm panel) that can be scanned in seconds. Its case frame headline "$23.05M gross × 71% odds = $16.37M expected" is the clearest single line in either design. Y is well structured with its §1–§9 numbering, but its cover board is 20 rows of small type with dense filter rows and sliders, and its case frame crowds nine sections plus three scenario courts into one screen.

### 8. Visual polish — **Winner: Y**
Y looks like the more finished product: consistent dark header with snapshot accounting on the right (Ranked TVL $20,707,499,265; EV Pool $189,143,113), gold-outlined KPI cards, pill verdict badges (Farm now / Marginal) repeated consistently in the board, WATCHLIST star badges, rank-range bars, and Export CSV / Export JSON controls. X is clean and coherent, but plainer — flat cream cards, and its farm panel is duplicated almost verbatim between frame 1 and frame 3, which reads as unfinished reuse.

### 9. Completeness of in-frame info — **Winner: Y**
Y's case frame alone contains what X never shows: Base $15,335,726 / Bear $8,434,649 / Bull $277,091,765 scenario courts, fitted value (P50) $149,087,232 alongside the P25 quote $40,751,885, bootstrap value range $3,896,516–$61,109,959, nearest peers with absolute TVL and market cap (KAIO $34,656,970 / $14,364,555; Brickken; stUSDT), and a dedicated Range Honesty section (ranks #1–#109 across 48 bootstrap resamples). X's case frame gives only three peers as bare mcap/TVL ratios with no absolute values, no bull/bear scenarios, and X's frame 3 adds a sensitivity court but no model-validation record at all.

### 10. Overall judge preference — **Winner: Y**
X wins on value-model honesty and on readability, and its farm discipline (only 15 FARM of 198, top board case costed as SKIP) is admirable. But Y delivers the fuller, more auditable product across all three frames: a complete 20-row board on the cover, a case file with scenarios, peers, economics and range honesty, and a validation frame with per-seed repetitions for two universes including its worst results. On the evidence actually visible, Y is the design I would trust and use.

### SET 1 TALLY
- **X wins: 2** (criteria 4, 7)
- **Y wins: 7** (criteria 1, 2, 3, 5, 8, 9, 10)
- **Ties: 1** (criterion 6)
- Total: 10 ✓

---

## SET 2

- **X = "First Bell Radar"** (dark navy/gold): cover with five numbered model boxes and a top-5 board (all SKIP); case = #1 Steakhouse Financial with a full per-term implied-value derivation and a costed farm campaign; frame 3 = same cover model boxes repeated above the FARM-only board (5 rows).
- **Y = "First Verdict Radar"** (light/cream): as in Set 1 — 20-row board cover, Anemoy Capital nine-section case with Base/Bear/Bull scenarios, dedicated Model & validation frame with per-repetition tables for two universes.

### 1. Cover / first-frame strength — **Winner: X**
X's cover is the stronger first frame: a bold dark "FIRST BELL RADAR" header, a green ledger strip (758 accounted · 416 already tokened · 198 ranked · 144 set aside · Watchlist 40/40 · "Deterministic: two runs, one identical board.json"), the implied-value formula with highlighted coefficients (3.024 + 0.503·log10 TVL … quoted at P25 ×0.27, calibration ×1.000), six KPI cards including Top implied value $30.12M and Odds model AUC 0.8055, and all five explanatory boxes (Farm / Board reading / Value model / Token odds / Range honesty) on the cover itself, above a top-5 board. Y's cover shows more rows (20) but reads as a working table page; X's reads as a verdict.

### 2. Information density — **Winner: Y**
Y still carries more raw information per set: 20 board rows on the cover vs X's 5; a nine-section case frame vs X's derivation + campaign + 6-step plan; and a validation frame with 20 repetition rows, six fold rows and a term table, whereas X frame 3 largely repeats the five model boxes already printed on X frame 1 and adds only the 5-row FARM board (Origami Finance #36 through Kava Mint #166).

### 3. Evidence / proof visibility — **Winner: X**
X prints its proof where the judge cannot miss it — on the cover, and again on frame 3: box 03 gives per-term held-out results for two sealed tests (TVL log10 4.41× Test A / 4.06× Test B, term-removed up to 5.00× for category offset) and box 04 gives Blind (locked split A) AUC 0.8055 / Brier 0.1795 over 758 protocols and 10 repetitions, and walk-forward 0.7389 / 0.2539 over 469 predictions. Y's cover only summarises its proof ("Full per-term tables: frame 3") — the detailed evidence exists, but only on its third frame. On visibility, as distinct from depth, X wins.

### 4. Value-model credibility — **Winner: X**
X frame 2 is the single most credible value exhibit in either set: a complete per-term derivation for Steakhouse Financial — peer baseline +3.024 (×1056.82), TVL +4.747 (×55847.02), chains +0.204 (×1.60), age −0.075 (×0.84), 7-day growth +0.038 (×1.09), category offset +0.102 (×1.26), conservative P25 quote −0.562 (×0.27), calibration 0.000 (×1.000) — summing to 7.478 log10 = $30,118,996, each term with a bar. Combined with the cover's two held-out tests per term and the statement that calibration is "the median held-out actual/predicted ratio capped at 1, so the model can only talk its own numbers down," this is fully reconstructible. Y's case shows a fitted value ($149,087,232) and a P25 quote ($40,751,885) but no per-term derivation for the case itself.

### 5. Odds credibility — **Winner: Y**
Y's odds record is deeper and more adversarial: Blind rank614 0.8456 ± 0.0149 against a printed gate of ≥ 0.83 and walk-forward 0.7267 against ≥ 0.70 — both PASS — with all 10 repetitions and seeds printed in frame 3 for two universes, the transparency universe (Blind 0.7802, WF 0.6603) reported but never gated on, and the worst figures foregrounded (worst blind repetition 0.7644; worst walk-forward fold 0.5325, "the earliest fold, where the court knows least"). X's odds numbers (Blind 0.8055, SD 0.0136, range 0.7858–0.8258; WF 0.7389) are honestly reported with both numbers printed, but no gate bar, no per-repetition table, and no second universe is shown anywhere in its frames.

### 6. Farm-plan concreteness — **Winner: X**
X frame 2 costs its campaign to the dollar: $10,000 of working capital, your share of the farmer pool 0.018%, expected reward $15 against campaign cost $594 (setup + gas, 12 weeks), 22.8 hours of work, net −$579, −$25/hour, break-even "not within the 12 weeks" — and the 6-step plan repeats the arithmetic (step 5: run the model's numbers before adding a dollar; step 6 exit rule: break-even needs week 477, past the 12-week window, verdict SKIP). Y's 9-step plan is well written but its position size is never stated ("Complete the protocol's core action once with a small amount"), and its economics rest on a $31.4 cash cost against a $1,128.96 expected reward — a far less grounded costing than X's fully diluted share math.

### 7. Readability / hierarchy — **Winner: Y**
X's numbered boxes and gold headings are clear, but the dark theme carries long, small, dense paragraphs inside boxes 03–05 and a crowded derivation table; sustained reading is harder work. Y's light background, §1–§9 case numbering, A/B/C/D validation quadrants and tabular repetition data are easier to parse at length, even though its cover board is dense. On balance Y is the more readable set across three frames.

### 8. Visual polish — **Winner: X**
X is the most polished design in either set: a coherent dark-navy/gold/green system, #1/#2/#3 rank medals, green FARM and red SKIP verdict pills, rank-range bars with P25–P75 spreads drawn in the board, derivation bars in the case frame, and a green/red expected-reward vs campaign-cost bar pair ($15 vs $594) that communicates the verdict visually before any text is read. Y is tidy and consistent but comparatively plain, with flat cream cards throughout.

### 9. Completeness of in-frame info — **Winner: Y**
Y shows things X never shows in-frame: a Base/Bear/Bull scenario court for its case ($15,335,726 / $8,434,649 / $277,091,765), nearest peers with absolute TVL and market cap, a 20-row board, and a dedicated validation frame with per-seed repetitions, fold-level walk-forward results and a worst-block honesty section. X's case frame has no peer table and no scenarios, its board is only ever shown 5 rows at a time, and its frame 3 adds no validation information beyond what its cover already printed.

### 10. Overall judge preference — **Winner: X**
This set is close, and Y wins on density, odds depth, readability and completeness. But X wins the criteria that decide trust in a ranking product: the strongest cover, proof printed on the cover itself, a fully reconstructible per-term value derivation for its #1 case, and farm costing honest enough to convict its own top rank — Steakhouse Financial at $30.12M implied value is a SKIP at −$25/hour, and the whole board yields only 5 FARM against 180 SKIP at $10,000 capital, versus Y's 86 "Farm now" verdicts on the cover. Y's validation frame is deeper, but X never asks the judge to take a number on faith anywhere in its three frames. Overall preference: X.

### SET 2 TALLY
- **X wins: 6** (criteria 1, 3, 4, 6, 8, 10)
- **Y wins: 4** (criteria 2, 5, 7, 9)
- **Ties: 0**
- Total: 10 ✓
