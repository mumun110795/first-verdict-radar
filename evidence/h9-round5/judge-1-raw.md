# Judge 1 — Raw Ballot (Blind Pairwise)

## Set 1

**Design X — what the frames show.** Frame 1 is the "First Verdict Radar" board: a dark header with snapshot date 2026-11-14, 198 ranked of 758 accounted, EV pool $179,121,459, six KPI boxes (198 ranked, 40/40 watchlist, top EV $7,742,059 for Steakhouse Financial, median EV $524,126, 14 Farm Now verdicts), the printed EV formula (log10 launch value = 3.16 + 0.50·log10 TVL + 0.16·log10(1+chains) − 0.03·age + category offset, P25 quote ×0.26, calibration ×1.00), five numbered panels covering farm panel, board reading, value model, token odds (blind 0.8486, walk-forward 0.7272) and range honesty, and a full ranked table showing rows 1–20 of 198 with TVL, expected value, odds, rank range, net/hour and verdict for each row, plus filter controls and capital/horizon sliders. Frame 2 is the Steakhouse Financial case #1 detail: a term-by-term log10 build of the claim (peer baseline, TVL, chains, age, category offset, P25 quote, calibration) arriving at EV $7,742,059 at 24.3% odds, "why this rank" bullets, Base/Bear/Bull scenario boxes ($7,742,059 / $4,258,132 / $155,163,824), a nearest-priced-peers table (Api3, Babylon Protocol, Polygon Bridge, MEXC with TVL, market cap, fitted value and miss multiples), a fully derived farm-economics panel ($10,000 capital, $103.8 cash cost, $92.31 T-bill carry, net −$167.99, −$3.74/hour, break-even odds 169.71%), and a numbered nine-step farm plan. Frame 3 is the Model & validation tab: two full 10-repetition measurement tables (rank614 gate universe and all-758 transparency) with seeds, blind AUC and Brier per rep, walk-forward fold tables, the value-model equation with term-removal results (full model median miss 3.81×), and a "worst block" range-honesty panel naming the worst repetition 0.7654 and worst fold 0.5365.

**Design Y — what the frames show.** Frame 1 is the "Evidence Court Radar" board: five KPI boxes (198 ranked board, 416 live-token separated, 144 set aside, expected value pool $851.45M, farm verdicts 15/48/135), an integrity line (198/198 recomputed, watchlist 40/40, ledger 198+416+144=758, checksum c017d18), a "Value evidence" table giving blind miss, walk-forward miss and P91 miss for blend, p91, category, age, growth and chains terms, an "Odds evidence" table comparing five models (core, peer-logistic, peer-gbm, ensemble, era-namesem) on blind AUC, Brier, WF AUC and WF Brier, a ranked board showing only the top 5 rows, and a "Best farm panel" listing five protocols all at $31/h net. Frame 2 is the Defi Saver Asset Management case: a headline "$23.05M gross × 71% odds = $16.37M expected," three short columns for gross fitted value, token odds and uncertainty (bootstrap P25–P75 $14.11M–$19.83M, rank range 1–2), a nearest-peers table with only three peers (Huma, Solstice, Convex Finance) showing only an MCAP/TVL ratio and no fitted values, and an 8-step farm plan on the right (base-case EV $21 on a $5,000 ticket, net −$8/hour after $30 cost over 1.2 hours); the bottom half of the left panel and the lower third of the frame are empty beige space. Frame 3 repeats frame 1's header, KPI boxes and integrity line verbatim, then shows the best farm panel again (extended to six rows), a farm sensitivity court table (drop share, eligibility, dilution floor and cost scenarios emptying the panel), and a filtered FARM-only board showing only the first 4 rows.

### Criterion-by-criterion

**1. Cover / first-frame strength — Winner: X**
X's cover is a complete working board: formula, five evidence panels and 20 fully priced ranked rows are visible at once, so the headline claim can be checked immediately. Y's cover is clean but shows only the top 5 rows and devotes most of the frame to summary tables. X makes the stronger, more informative first impression.

**2. Information density — Winner: X**
X packs substantially more visible data into every frame: 20 board rows versus 5, a 9-panel case page, and two full 10-repetition validation tables. Y's case frame is roughly half empty space and its third frame repeats the first frame's header and KPIs. The density gap is large and consistent.

**3. Evidence / proof visibility — Winner: X**
X prints its proof in-frame: per-repetition seeds, AUC and Brier for two universes, walk-forward folds, placebo and range-honesty figures on the cover, and full tables in frame 3. Y shows useful summary tables and a checksum on the cover, but frame 3 contains no validation tables at all and instead repeats cover content. X's evidence is deeper and actually displayed.

**4. Value-model credibility — Winner: X**
X derives its case value term by term in log10 with multipliers, quotes at P25, shows fitted values and miss multiples for four priced peers, and backs the model with a term-removal table in frame 3. Y states a Huber blend and reports miss multiples per term, but its case page shows only three peers with a single MCAP/TVL ratio each and no fitted values. X's value claim is far better substantiated in-frame.

**5. Odds credibility — Winner: Y**
Y's cover dedicates a full table to five competing odds models with blind AUC, Brier, walk-forward AUC and WF Brier side by side (e.g. ensemble 0.846/0.160 blind, 0.710 WF), making the chosen model easy to compare against alternatives. X reports strong headline odds proof (blind 0.8486, WF 0.7272, placebo 0.5061), but the model-to-model comparison is less directly scannable on the cover. On this single criterion Y's presentation is more convincing.

**6. Farm-plan concreteness — Winner: X**
X gives a nine-step plan tied to derived economics: $10,000 capital, $103.8 cash cost broken into setup and weekly fees, 44.9 hours, T-bill carry of $92.31, and a stated break-even of 169.71% odds showing why the verdict is Skip. Y's plan is a sensible 8-step list with gas and time estimates, but its economics are a single line ($21 EV, $30 cost, 1.2 hours) with no derivation. X is markedly more concrete.

**7. Readability / hierarchy — Winner: Y**
Y uses larger type, generous white space, clear section headings and a simple two-column case layout that can be read at a glance. X's text is very small and densely packed across all three frames, requiring close inspection despite its consistent numbering. Y is clearly easier to read.

**8. Visual polish — Winner: Y**
Y's rounded cards, soft shadows, restrained palette and spacious layout look finished and calm. X is orderly and consistent, but its cramped tables, tiny type and dense beige panels feel more utilitarian than polished. Y wins on presentation finish.

**9. Completeness of in-frame info — Winner: X**
Every X frame is full and self-contained: the board shows 20 rows, the case shows derivation, scenarios, peers, economics and plan, and the validation frame shows complete tables. Y's case frame trails off into large empty areas, its peer table is minimal, and its third frame repeats cover material while showing only 4 filtered rows. X leaves far fewer gaps.

**10. Overall judge preference — Winner: X**
X is the design I would trust and reward as a screenshot judge: it proves its numbers in-frame at every level, from cover formula to per-repetition validation. Y is prettier and easier to read, but its thin case page, empty space and duplicated third frame undermine its claims. X wins overall.

Tally: X 7 — Y 3 — Ties 0

## Set 2

**Design X — what the frames show.** Frame 1 is the "First Verdict Radar" board: a dark header with snapshot date 2026-11-14, 198 ranked of 758 accounted, EV pool $179,121,459, six KPI boxes (198 ranked, 40/40 watchlist, top EV $7,742,059 for Steakhouse Financial, median EV $524,126, 14 Farm Now verdicts), the printed EV formula (log10 launch value = 3.16 + 0.50·log10 TVL + 0.16·log10(1+chains) − 0.03·age + category offset, P25 quote ×0.26, calibration ×1.00), five numbered panels covering farm panel, board reading, value model, token odds (blind 0.8486, walk-forward 0.7272) and range honesty, and a full ranked table showing rows 1–20 of 198 with TVL, expected value, odds, rank range, net/hour and verdict, plus filter controls and capital/horizon sliders. Frame 2 is the Steakhouse Financial case #1 detail: a term-by-term log10 build of the claim arriving at EV $7,742,059 at 24.3% odds, "why this rank" bullets, Base/Bear/Bull scenario boxes ($7,742,059 / $4,258,132 / $155,163,824), a nearest-priced-peers table (Api3, Babylon Protocol, Polygon Bridge, MEXC with TVL, market cap, fitted value and miss multiples), a fully derived farm-economics panel ($10,000 capital, $103.8 cash cost, $92.31 T-bill carry, net −$167.99, −$3.74/hour, break-even odds 169.71%), range honesty for the case (ranks #1–#3, values $23,123,247–$39,722,255), and a numbered nine-step farm plan. Frame 3 is the Model & validation tab: two full 10-repetition measurement tables (rank614 gate universe and all-758 transparency) with seeds, blind AUC and Brier per rep, walk-forward fold tables with pooled AUCs (0.7272 and 0.6663), the value-model equation with term-removal results, and a "worst block" panel naming the worst repetition 0.7654 and worst fold 0.5365.

**Design Y — what the frames show.** Frame 1 is the dark-themed "First Bell Radar" board: a navy header ("Sealed snapshot, DefiLlama as of 2026-11-14"), a green ledger strip (758 accounted, 416 already tokened, 198 ranked, 144 set aside, watchlist 40/40, deterministic two runs one identical board.json), six KPI boxes (198 ranked, 40/40 watchlist, top implied value $30.12M for Steakhouse Financial, median $1.75M, 5 FARM / 13 THIN / 180 SKIP verdicts, odds model AUC 0.8055), the printed implied-value formula (log10 = 3.024 + 0.503·log10 TVL + 0.189·log10(1+chains) − 0.050·age − 1.751·7d growth + category offset, quoted at P25 ×0.27, calibration ×1.000), five numbered panels including a value-model table with full-model and term-removed misses on two held-out tests per term and a token-odds table (blind AUC 0.8055, Brier 0.1795; walk-forward 0.7389, Brier 0.2539), and a board table showing only the top 5 rows, all with SKIP verdicts and negative net $/h. Frame 2 is the Steakhouse Financial #1 case: a term-by-term derivation table with log10 contributions and multipliers (TVL ×55847.02, peer baseline ×1056.82, conservative quote ×0.27) summing to an implied launch value of $30,118,996 at 6.8% launch odds, a "farm campaign, costed" panel (expected reward $15 versus campaign cost $594, share 0.018%, 22.8 hours, net −$579, −$25/hour, break-even not within the 12 weeks), and a six-step plan with setup time (5.3 hours, $18 of approvals), weekly gas budget ($48/week, $594 all-in) and an explicit exit rule. Frame 3 repeats frame 1's header, ledger strip, KPI boxes, formula and all five panels verbatim, with only the bottom board changed to the FARM 5 filter, showing Origami Finance (#36), Manta CeDeFi (#65), GMX Solana (#67), XRPL DEX (#71) and Kava Mint (#166) with implied values, rank ranges, launch odds and net $/h of $27–$74, all verdicted FARM.

### Criterion-by-criterion

**1. Cover / first-frame strength — Winner: X**
X's cover shows a complete 20-row priced board beneath its formula and five evidence panels, so the ranking itself is the cover. Y's cover is striking, but its board is cut to 5 rows, all SKIP with negative net $/h, which undersells the product on first view. X's first frame carries more decision-ready content.

**2. Information density — Winner: X**
X is denser in every frame: 20 board rows versus 5, a 9-panel case page, and two complete validation tables in frame 3. Y's case frame is airy and its third frame spends most of its area re-printing frame 1. X delivers far more unique information per screenshot.

**3. Evidence / proof visibility — Winner: X**
X's frame 3 prints all 10 repetitions with seeds, AUC and Brier for two universes, plus walk-forward folds and pooled scores, and its cover already cites placebo and worst-case figures. Y reports only summary statistics (mean AUC 0.8055, SD and range in prose) with no per-repetition table visible in any frame. X's proof is shown; Y's is summarised.

**4. Value-model credibility — Winner: X**
X supports its value claim with a term-by-term build, P25 quoting, four priced peers with fitted values and miss multiples, scenario boxes, and a term-removal test in frame 3. Y's derivation table with multipliers is clear and its two-held-out-tests-per-term table is a genuine strength, but no peer exhibits with fitted values are visible in its case frame. X substantiates value more completely.

**5. Odds credibility — Winner: X**
X prints blind AUC 0.8486 ± 0.0136 and walk-forward 0.7272 with the underlying 10 seeded repetitions visible in frame 3, plus a placebo result (0.5061) on the cover showing the labels carry the signal. Y prints respectable odds proof (blind 0.8055, walk-forward 0.7389, 469 walk-forward predictions), but only as summary numbers. X's odds are more verifiable from the frames.

**6. Farm-plan concreteness — Winner: Tie**
Both plans are unusually concrete. X gives nine steps with a $10,000 commitment, $104 all-in budget, 15.5 setup hours, weekly upkeep priced at 2.45 hours and $3 of fees, and a derived break-even. Y gives six steps with 5.3 hours and $18 of setup approvals, $48/week gas, $594 all-in, a 0.018% pool share and an exit rule tied to a week-477 break-even. Neither is visibly more actionable than the other.

**7. Readability / hierarchy — Winner: Y**
Y's larger type, strong gold-on-navy contrast, clear panel numbering and uncrowded case layout make each number easy to find. X's hierarchy is consistent but its very small, dense text across all three frames demands effort to parse. Y is clearly more readable.

**8. Visual polish — Winner: Y**
Y's dark theme with gold accents, clean KPI cards, bar visualisations in the derivation table and restrained spacing look premium and finished. X is neat and systematic, but its dense beige tables feel comparatively plain. Y wins on visual finish.

**9. Completeness of in-frame info — Winner: X**
X's three frames are each complete and non-overlapping: full board, full case, full validation. Y's third frame duplicates its first frame's header, KPIs, formula and all five panels, changing only the bottom table, and its cover board shows just 5 of 198 rows. X wastes no frame area.

**10. Overall judge preference — Winner: X**
Y is the better-looking and more readable design, and its brutally honest costed campaign ($15 reward versus $594 cost) is memorable. But as a screenshot-only judge I reward verifiable substance: X shows the fuller board, the peer evidence, the derived economics and the complete validation tables. X wins overall.

Tally: X 7 — Y 2 — Ties 1
