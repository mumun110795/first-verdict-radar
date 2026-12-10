# Judge 1 — Raw Ballot (Blind Pairwise)

## Set 1

**Design X — what the frames show.** Frame 1 ("First Verdict Radar") is a cream, print-dense cover: header stats (198 ranked of 758 accounted, EV pool $179,121,459, top EV $7,742,059 for Steakhouse Financial), the full EV formula printed in a strip (log10 launch value = 3.16 + 0.50·log10 TVL + 0.16·log10(1+chains) − 0.03·age + category offset, P25 quote ×0.26, calibration ×1.00), a ledger bar (416 already tokened + 198 ranked + 144 set aside = 758), five numbered reading panels (farm panel, board reading, value model, token odds, range honesty), working-looking filters/sliders (capital $10,000, horizon 12 wk), and a 20-row board with TVL, expected value, odds, rank range, net/hour and Skip/Marginal verdicts. Frame 2 is the Steakhouse Financial case: a term-by-term log10 build of the claim (peer baseline +3.159, TVL +4.760, down to the P25 quote $31,822,995 × 24.3% odds = EV $7,742,059), Base/Bear/Bull scenario boxes ($7,742,059 / $4,258,132 / $155,163,824), a farm-economics panel deriving reward $28.11, cost $103.8, T-bill carry $92.31 and a 169.71% break-even odds, and a nine-step farm plan that is cut off at the bottom edge of the frame; its exhibits panel shows only one priced peer (Api3). Frame 3 is a full Model & validation tab: 10 seeded blind repetitions for two universes (rank614 mean AUC 0.8486, Brier 0.1451; all758 mean AUC 0.7806), walk-forward folds (pooled 0.7272 / 0.6663), the fitted value formula, and a term-removal table.

**Design Y — what the frames show.** Frame 1 ("Evidence Court Radar") is a lighter, airier cover: five stat cards (198 ranked, 416 live-token separated, 144 set aside, EV pool $851.45M gross, farm verdicts 15/48/135), a green integrity strip (198/198 recomputed, watchlist 40/40, ledger 198+416+144=758, board checksum c017d18), a "Value evidence" table (blend blind miss ×2.20, walk-forward ×1.94, P91 miss ×4.65, plus a note that a placebo struck the value terms), an "Odds evidence" table comparing five models (core blind AUC 0.760 up to era-namesem 0.846, WF 0.728), a top-5 ranked board only, and a "Best farm panel" showing $31/h names. Frame 2 is the Defi Saver Asset Management case: a bold equation banner ($23.05M gross × 71% odds = $16.37M expected), gross value / odds / uncertainty (bootstrap P25–P75 $14.11M–$19.83M, rank range 1–2 over 400 resamples), only three nearest peers with a single mcap/TVL column, and a fully visible 8-step farm plan with per-step times and gas (base-case EV $21 on a $5,000 ticket, net $−8/hour, verdict SKIP) — but the lower half of the frame is empty beige space. Frame 3 shows the farm panel again (duplicated from frame 1), a farm sensitivity court (drop share 2.5%, eligibility 30% or a $50M dilution floor each empty the panel), and a filtered FARM-only board showing the first 4 rows.

### Criterion-by-criterion

**1. Cover / first-frame strength — Winner: X**
X's cover lands the whole pitch in one frame: the EV formula is printed verbatim, the ledger closes (416 + 198 + 144 = 758), and a real 20-row ranked board sits below the five reading panels. Y's cover is cleaner but stops at a top-5 board, so a judge seeing only frame 1 gets far less of the actual ranking from Y.

**2. Information density — Winner: X**
X packs a 20-row board, five summary panels, filters and sliders into frame 1, a full term-by-term derivation plus three scenarios into frame 2, and two complete validation tables into frame 3. Y leaves roughly the bottom half of frame 2 empty and repeats the farm panel in frames 1 and 3, so its total information per screenshot is markedly lower.

**3. Evidence / proof visibility — Winner: X**
X prints raw proof: frame 3 lists all 10 blind repetitions with individual seeds (20261210–20261219), AUC and Brier for two universes, plus walk-forward folds with test N per fold, and frame 1 states "two runs byte-identical" and "board recomputed 198/198." Y's checksum c017d18 and recomputation strip are good, but its evidence is presented as summary tables rather than the underlying repetition-level rows.

**4. Value-model credibility — Winner: Y**
Y discloses the uncomfortable numbers: the blend's P91 miss is ×4.65 and it states the untrimmed miss is shown in the P91 column, and it admits a placebo test struck the value terms so "only the size curve survives both tests." X's fit (128 priced peers, residual σ 0.869 log10, held-out median miss 3.63×/3.96×) is solid, but Y's willingness to print its worst tail and a failed-term result reads as more candid.

**5. Odds credibility — Winner: Y**
Y shows a model-selection table — core, peer-logistic, peer-gbm, ensemble and era-namesem — each with blind AUC, Brier, walk-forward AUC and WF Brier, so the chosen odds model is visibly the winner of a comparison (era-namesem 0.846 / 0.728) rather than an assertion. X reports one model's blind 0.8486 and walk-forward 0.7272 plus a placebo AUC of 0.5061, which is strong, but no competing-model comparison is visible.

**6. Farm-plan concreteness — Winner: Y**
Y's frame 2 plan is complete in-frame: 8 numbered steps with concrete timings and costs ("fund gas first, about $4 gas, 10 minutes," "about $4 gas and 12 minutes per repeat," hold a full month, exit checks), tied to a $5,000 ticket, $30 all-in cost and a $−8/hour SKIP verdict, and frame 3 adds sensitivity scenarios. X's farm economics are more elaborately derived, but its actual nine-step plan (§9) is truncated at the bottom edge of frame 2, so the steps themselves cannot be fully read.

**7. Readability / hierarchy — Winner: Y**
Y uses larger type, generous white space, clear card headings ("Value evidence," "Odds evidence," "Best farm panel") and a single bold equation banner in the case frame, so the eye lands on the headline numbers first. X's frames are uniformly small, dense cream text with many competing panels; the hierarchy exists (numbered panels 01–05) but requires close reading at screenshot scale.

**8. Visual polish — Winner: Y**
Y's rounded cards, consistent gold/navy header, pill navigation and clean tables look like a finished product, and the dark equation banner in frame 2 is a polished focal element. X is tidy and consistent but visually flat and crowded, with cramped table rows and a dated spreadsheet feel by comparison.

**9. Completeness of in-frame info — Winner: X**
Across its three frames X shows the full top-20 board, base/bear/bull scenarios, per-case bootstrap ranges, complete repetition and fold tables, and a term-removal analysis — very little is promised-but-elsewhere. Y omits most of the board (top 5, then 4 filtered rows), shows only three peers with one ratio column in the case frame, and wastes frame space on a duplicated farm panel and an empty half-frame.

**10. Overall judge preference — Winner: X**
As a screenshot-only judge, I reward the entry that proves the most per frame: X's covers, case derivation with scenarios, and raw validation tables form a complete, self-verifying dossier despite the cramped presentation. Y is the nicer object and more candid in places, but its thin board, three-peer case and duplicated/empty frame space leave too much of the bounty deliverable unseen.

Tally: X 5 — Y 5 — Ties 0

## Set 2

**Design X — what the frames show.** Frame 1 ("First Verdict Radar") is a cream, print-dense cover: header stats (198 ranked of 758 accounted, EV pool $179,121,459, top EV $7,742,059 for Steakhouse Financial), the full EV formula printed in a strip (log10 launch value = 3.16 + 0.50·log10 TVL + 0.16·log10(1+chains) − 0.03·age + category offset, P25 quote ×0.26, calibration ×1.00), a ledger bar (416 already tokened + 198 ranked + 144 set aside = 758), five numbered reading panels (farm panel, board reading, value model, token odds, range honesty), filters/sliders (capital $10,000, horizon 12 wk), and a 20-row board with TVL, expected value, odds, rank range, net/hour and Skip/Marginal verdicts. Frame 2 is the Steakhouse Financial case: a term-by-term log10 build (fitted value $122,614,316, P25 quote $31,822,995 × 24.3% odds = EV $7,742,059), Base/Bear/Bull scenarios ($7,742,059 / $4,258,132 / $155,163,824), farm economics deriving reward $28.11, cost $103.8, T-bill carry $92.31 and 169.71% break-even odds, a nine-step farm plan cut off at the frame's bottom edge, and an exhibits panel showing only one priced peer (Api3). Frame 3 is a full Model & validation tab: 10 seeded blind repetitions for two universes (rank614 mean AUC 0.8486; all758 mean AUC 0.7806), walk-forward folds (pooled 0.7272 / 0.6663), the fitted value formula with a struck 7d-growth term, and a term-removal table.

**Design Y — what the frames show.** Frame 1 ("First Bell Radar") is a dark navy cover with gold accents: a segmented accounting bar (416 already tokened / 198 ranked / 144 set aside, watchlist 40/40, "deterministic: two runs, one identical board.json"), six stat cards (198 ranked, top implied value $30.12M Steakhouse Financial, median $1.75M, 5 FARM verdicts, odds model AUC 0.8055), the implied-value formula strip (log10 = 3.024 + 0.503·log10 TVL + 0.189·log10(1+chains) − 0.050·age − 1.751·7d growth + category offset, P25 ×0.27, calibration ×1.000), five panels including a value-model table with two held-out tests per term (full model 4.41×/4.06× median miss, term-removed columns) and a token-odds panel (blind AUC 0.8055, Brier 0.1795; walk-forward 0.7389, Brier 0.2539, 469 predictions), and the top 5 board rows with implied value, rank-range bars, launch odds of only 1–9% and SKIP verdicts. Frame 2 is the Steakhouse case on the same dark theme: a visual term-by-term derivation with horizontal bars and multipliers (TVL ×55847.02, baseline ×1056.82, conservative quote ×0.27) summing to $30,118,996 at 6.8% odds, a costed farm campaign panel (expected reward $15 vs campaign cost $594, net −$579, −$25/h, break-even "not within the 12 weeks"), and a complete 6-step plan with an explicit exit rule (break-even needs week 477, verdict SKIP). Frame 3 repeats the cover's header and five panels, then shows the filtered FARM 5 board — Origami Finance, Manta CeDeFi, GMX Solana, XRPL DEX, Kava Mint at global ranks #36–#166 with net $27–$74/h and green FARM verdicts.

### Criterion-by-criterion

**1. Cover / first-frame strength — Winner: Y**
Y's dark cover is the stronger first impression: the gold-on-navy title, segmented 416/198/144 accounting bar, a $30.12M top-value card and an AUC 0.8055 card, plus full value-model and odds tables already on the cover, make frame 1 feel like a complete verdict sheet. X's cover carries more board rows, but its dense cream layout takes longer to register any single headline.

**2. Information density — Winner: X**
X fits a 20-row board with TVL, EV, odds, rank range and net/hour into frame 1, three scenarios plus a full derivation into frame 2, and two complete validation universes into frame 3. Y is dense in its panels but shows only 5 board rows on the cover and spends much of frame 3 re-printing the cover's header and panels.

**3. Evidence / proof visibility — Winner: X**
X's frame 3 prints the raw repetition-level proof — 10 seeds with individual blind AUC/Brier for both the rank614 and all758 universes, walk-forward folds with test N, and the gate lines (blind 0.8486 vs bar 0.83, WF 0.7272 vs bar 0.70, both PASS). Y summarises its repetitions as a mean with SD and range (0.8055 ± 0.0136, range 0.7858–0.8258) and states determinism, but the per-repetition rows are not visible.

**4. Value-model credibility — Winner: Y**
Y tests every term twice: the cover table gives full-model median miss on test A (4.41×) and test B (4.06×) alongside term-removed results for TVL, category offset, chain count, age and 7-day growth, and frame 2 rebuilds the #1 case with visible bars and multipliers that sum to the quoted $30,118,996. X's derivation is equally explicit, but Y's two-independent-held-out-tests-per-term presentation, including the honest ~4× miss, is the more convincing credibility display.

**5. Odds credibility — Winner: X**
X backs its odds with a placebo control printed on the cover — shuffled train labels refit to AUC 0.5061 ± 0.0525 against the real labels' 0.8486 — plus explicit pass bars for both blind (≥0.83) and walk-forward (≥0.70) tests. Y reports respectable blind 0.8055 and walk-forward 0.7389 figures with Brier scores and a defined target, but no placebo/null check is visible in its frames.

**6. Farm-plan concreteness — Winner: Y**
Y's frame 2 plan is fully in-frame and costed end to end: 6 steps covering the $10.0K deposit route, $48/week gas budget across 8 chain routes, $594 all-in cost, weekly logging, and a hard exit rule (no token by week 12 → withdraw; break-even at week 477), next to a reward-vs-cost panel ($15 vs $594). X's nine-step plan is cut off mid-way at the bottom of frame 2, so several steps cannot be judged at all.

**7. Readability / hierarchy — Winner: Y**
Y's hierarchy is immediate: large gold numerals for the headline value ($30,118,996), labelled stat cards, bar visualisations for rank ranges and derivation terms, and high-contrast verdict pills (SKIP red, FARM green). X's small, uniform cream type forces the reader to hunt for the key numbers among many similarly-weighted panels and table rows.

**8. Visual polish — Winner: Y**
The dark navy theme with gold accents, segmented accounting bar, rounded cards and consistent icon-like rank badges (#1, #2, #3) is cohesive and premium across all three frames. X is neat but flat and crowded, and its case frame's truncated bottom row visibly breaks the finish.

**9. Completeness of in-frame info — Winner: X**
X leaves less off-screen: a 20-row board, base/bear/bull scenarios for the case, the worst-fold honesty block (worst blind repetition 0.7654, worst WF fold 0.5365), and complete fold tables. Y's case frame has no scenario range, its cover board stops at 5 rows, and frame 3 duplicates the cover panels instead of adding new evidence, so more of Y must be taken on trust.

**10. Overall judge preference — Winner: Y**
Y combines a striking, legible cover with the best case frame in the set — a visual derivation, an honestly brutal costed campaign ($15 reward vs $594 cost) and a complete plan with an exit rule — while still printing its formula, term tests and odds scores on the cover. X proves more in raw volume, but as screenshots Y communicates its verdict faster and more convincingly, which is what a screenshot-judged bounty rewards.

Tally: X 4 — Y 6 — Ties 0
