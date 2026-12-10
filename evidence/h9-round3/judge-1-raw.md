# Judge 1 — Raw Ballot (Blind Pairwise)

Judged only on what is visible in the frames. Each set judged independently.

---

## SET 1 — X vs Y

**X frames:** "First Verdict Radar" — light court/docket design. Frame 1: full ranked board (rows 1–20 of 198), implied-value formula printed, five numbered cover panels (Farm Panel / Board Reading / Value Model / Token Odds / Range Honesty). Frame 2: Anemoy Capital case #1 with claim, why-this-rank, Base/Bear/Bull scenario court, priced peers, farm economics, nine-step farm plan. Frame 3: full Model & validation tables.
**Y frames:** "Evidence Court Radar" — light, spacious design. Frame 1: five stat cards, Value evidence and Odds evidence tables, ranked board top 5 only, Best farm panel. Frame 2: Defi Saver Asset Management case with a farm plan whose verdict is SKIP. Frame 3: Best farm panel + Farm sensitivity court + FARM-only filtered board (first 4 rows).

### Criterion-by-criterion

1. **Cover / first-frame strength — Winner: X**
   X's cover is a complete working board: 20 ranked rows with TVL, implied value, odds, rank range, net/hour and verdict per row, the full formula ("log10 launch value = 3.00 + 0.51·log10 TVL + 0.20·log10(1+chains) − 0.05·age − 1.79·7d growth + category offset → P25 quote (×0.27)"), a ledger-closure bar (416 + 198 + 144 = 758) and five summary panels including held-out proof (blind 0.8456, walk-forward 0.7267). Y's cover shows only the top 5 rows and defers the actual board; it reads as a summary page, not the board itself.

2. **Information density — Winner: X**
   X packs far more per frame: 20 board rows vs Y's 5; frame 2 has nine numbered sections (§1–§9) including three scenarios; frame 3 has two full 10-repetition tables plus fold tables. Y's frame 2 leaves roughly the bottom half of the case card empty and its peers table has only three rows with a single ratio column.

3. **Evidence / proof visibility — Winner: X**
   X dedicates frame 3 entirely to proof: 10 blind repetitions with seeds (20261210–20261219), AUC and Brier per rep for both the rank614 gate universe (mean AUC 0.8456 ± 0.0149) and the all-758 transparency universe (0.7802), walk-forward folds, and an explicit gate line ("blind 0.8456 (bar 0.83) · WF 0.7267 (bar 0.70) — BOTH PASS"). Y puts good evidence tables on its cover, but its frame 3 repeats the farm panel instead of deepening the validation — no per-repetition or per-fold proof appears anywhere in Y's frames.

4. **Value-model credibility — Winner: Y**
   Y discloses things a credibility-seeking judge weights heavily: the Huber ln(mcap) ~ ln(TVL) blend construction, per-term blind / walk-forward / P91 miss columns (blend ×2.20 blind, ×1.94 walk-fwd, ×4.65 P91 untrimmed), and an explicit placebo result — "only the size curve survives both tests; category, age, growth and chains do not beat the blend." X's model is fully specified too, but its held-out miss is larger (median 4.23× / 4.10×) and its frame-3 term-removal table shows an identical 4.16× "Miss, full" for every term, which reads less discriminating than Y's per-term spread.

5. **Odds credibility — Winner: X**
   X shows the odds model graded repetition-by-repetition with seeds, Brier scores, walk-forward folds (including the weak WF1 fold at 0.5325, not hidden), a pooled walk-forward AUC of 0.7267 on n=369, and a "Range Honesty — the worst block" panel naming the worst blind repetition (0.7644) and worst fold (0.5325). Y's odds table (core 0.760 up to era-namesem ensemble 0.846 blind / 0.728 walk-forward, with slope-shrunk deployment odds disclosed) is good, but it is summary-level only — no repetitions, seeds, or folds are shown in any frame.

6. **Farm-plan concreteness — Winner: X**
   X's case frame gives a nine-step Court Order with hard numbers throughout: 5.5 setup hours before funds move, a $31 total cash budget over 8 weeks (fees included), weekly upkeep priced at 1.25 hours and $1 of fees, farm economics of 15.5 hours / $31.4 cash cost / $1,128.96 expected reward / $1,097.56 net / $70.81 per hour, and a close-or-extend rule at week 8. Y's eight-step plan is also timed (10/15/35 minutes, ~$4 gas per repeat), but it is built on a $5,000 ticket for a case whose own verdict is SKIP at net −$8/hour, so as a farm plan it concretely argues against farming rather than presenting a fundable plan.

7. **Readability / hierarchy — Winner: Y**
   Y is markedly easier to scan: large serif headlines, generous whitespace, five clean stat cards (198 / 416 / 144 / $851.45M / 15-48-135), and a case frame built around one bold equation bar ("$23.05M gross × 71% odds = $16.37M expected"). X's frames are dense walls of small type — the board, the five cover panels and frame 3's tables all demand close reading.

8. **Visual polish — Winner: Y**
   Y's rounded cards, consistent gold/navy palette, pill navigation (Board / Farm panel / Live-token / Model court) and uncluttered spacing look more finished. X uses the same palette competently but crowds it — cramped filter rows, sliders and a 20-row table on one frame, and frame 3 is two dense tables with little breathing room.

9. **Completeness of in-frame info — Winner: X**
   Across its three frames X shows the board (20 rows with pagination "Rows 1–20 of 198 · Page 1 of 10"), the full case (claim, rank rationale, Base $15,335,726 / Bear $8,434,649 / Bull $277,091,765 scenarios, peers KAIO / Brickken / stUSDT with TVL and market cap, bootstrap range $3,896,516–$61,109,959) and the complete validation. Y's frames omit: any board beyond the top 5, scenario cases for its #1 case, peer TVL/market-cap values (only mcap/TVL ratios 0.036 / 0.044 / 0.321), and any dedicated validation frame.

10. **Overall judge preference — Winner: X**
    Y is prettier and more readable, and its value-model disclosure is excellent, but X is the more complete and more proven dossier: a full board, a fully costed positive farm case with scenarios, and an entire frame of replicable validation with seeds, folds and worst-case blocks printed. On evidence and completeness — the substance of these frames — X wins the set.

### SET 1 TALLY
- **X wins: 7** (criteria 1, 2, 3, 5, 6, 9, 10)
- **Y wins: 3** (criteria 4, 7, 8)
- **Ties: 0**
- Total: 10 ✓

---

## SET 2 — X vs Y

**X frames:** Identical design to Set 1 X — "First Verdict Radar," light theme: full 20-row board + formula + five panels (frame 1), Anemoy Capital case with scenarios, peers, farm economics and nine-step plan (frame 2), full seed-level Model & validation tables (frame 3).
**Y frames:** "First Bell Radar" — dark navy/gold design. Frame 1: ledger bar (758 / 416 / 198 / 144), six stat cards (top implied $30.12M Steakhouse Financial, AUC 0.8055), formula strip, five panels including full value-model term table and token-odds table, board top 5. Frame 2: Steakhouse Financial #1 case with a per-term derivation waterfall and a costed farm campaign (verdict SKIP). Frame 3: repeats frame 1's header, stat cards and five panels, with the board filtered to the 5 FARM rows.

### Criterion-by-criterion

1. **Cover / first-frame strength — Winner: Y**
   Y's cover is the more commanding first frame: a dark, high-contrast board with the ledger bar, a highlighted formula strip, the value-model term table and token-odds results already on the cover (panels 03/04), top implied value $30.12M and an "Odds model AUC 0.8055" card. X's cover is strong and shows more board rows (20 vs 5), but visually and as a one-frame summary of model + odds + board, Y's cover hits harder.

2. **Information density — Winner: X**
   Across the three frames X delivers more unique information: a 20-row board, a nine-section case, and a frame 3 that is entirely new material (two 10-repetition tables, fold tables, term-removal table, worst-block panel). Y is very dense on frame 1, but its frame 3 repeats frame 1's header, stat cards and all five panels verbatim, adding only a 5-row FARM-filtered board — so its total unique density across the dossier is lower.

3. **Evidence / proof visibility — Winner: X**
   X's frame 3 is dedicated proof: per-repetition seeds, blind AUC and Brier for two universes (0.8456 gate / 0.7802 transparency), walk-forward folds with n per fold, and the worst results printed (worst blind rep 0.7644, worst WF fold 0.5325). Y shows only summary-level proof — blind AUC 0.8055 (SD 0.0136, range 0.7858–0.8258), walk-forward 0.7389, and two held-out miss columns per model term — with no repetition- or fold-level table in any frame.

4. **Value-model credibility — Winner: Y**
   Y's frame 2 contains the best single value-model exhibit in either set: a full derivation waterfall for Steakhouse Financial — peer baseline +3.024 (×1056.82), TVL +4.747 (×55847.02), chains +0.204 (×1.60), age −0.075 (×0.84), 7-day growth +0.038 (×1.09), category offset +0.102 (×1.26), conservative P25 quote −0.562 (×0.27), calibration 0.000 (×1.000) — summing to 7.478 log10 = $30,118,996, each term with its actual input ("TVL — $2,753,981,495 at the fitted elasticity", "live on 11 chains", "1.5 years since listing"). Its cover also gives two held-out tests per term (full model 4.41× / 4.06×; term-removed values). X prints its formula and fit statistics but never decomposes one case's value term-by-term this way.

5. **Odds credibility — Winner: X**
   X grades its odds with 10 seeded blind repetitions, Brier scores, three walk-forward folds, pooled WF AUC 0.7267, an explicit pass gate (blind ≥ 0.83, WF ≥ 0.70 — BOTH PASS), and prints its weakest fold (0.5325) in a dedicated worst-block panel. Y reports a respectable blind 0.8055 / walk-forward 0.7389 on 469 predictions and defines its target honestly ("the protocol records a token in the snapshot"), but offers no repetition-level or fold-level evidence to inspect.

6. **Farm-plan concreteness — Winner: Y**
   Y's farm campaign is fully costed and brutally specific: $10,000 of working capital into the flagship curated vault on Base, ~5.3 hours and $18 of approvals for setup, $48/week gas across 8 chain routes, $594 all-in over 12 weeks, expected reward $15 (arithmetic shown: odds 7% × implied value $30.12M × 4% farmer pool × 0.018% share), net −$579 at −$25/hour, break-even at week 477 — hence SKIP, with a week-12 exit rule. X's nine-step plan is concrete on budget ($31 over 8 weeks) but its steps are generic ("complete the protocol's core action once with a small amount") and never name the actual product surface or per-route costs the way Y does.

7. **Readability / hierarchy — Winner: X**
   X's light theme, numbered sections (§1–§9 on the case, A–D on validation) and consistent left-to-right hierarchy stay legible even at high density. Y's frame 2 is very readable, but its frames 1/3 squeeze the value-model and token-odds tables into small low-contrast type inside dark panels, and the repeated header/stat/panel block on frame 3 blurs what is new on that frame.

8. **Visual polish — Winner: Y**
   Y is the more polished visual object: deep navy with gold accents, ranked #1/#2/#3 badge chips, visual rank-range bars in the board, a derivation bar chart in frame 2, and a reward-vs-cost bar pair (tiny green $15 vs long red $594) that communicates the verdict at a glance. X is clean and consistent but plainer — tables and text panels with minimal visual devices.

9. **Completeness of in-frame info — Winner: X**
   X's three frames together contain the full board view, a case with Base/Bear/Bull scenarios ($15,335,726 / $8,434,649 / $277,091,765), named peers with TVL and market cap, farm economics and the complete validation suite. Y's case frame has no scenario spread and no peer table, its board never shows more than 5 rows in any frame, and its frame 3 spends most of its area repeating frame 1 instead of adding the missing validation detail.

10. **Overall judge preference — Winner: X**
    Y wins the cover, the case derivation, the farm costing and the polish — its frame 2 is excellent. But as a three-frame dossier it is undercut by a frame 3 that largely duplicates frame 1 and by summary-only odds proof. X's set is complete and self-verifying in every frame: full board, scenario-costed case, and seed-level validation including its own worst numbers. Judged on all three frames together, X is the stronger submission.

### SET 2 TALLY
- **X wins: 6** (criteria 2, 3, 5, 7, 9, 10)
- **Y wins: 4** (criteria 1, 4, 6, 8)
- **Ties: 0**
- Total: 10 ✓
