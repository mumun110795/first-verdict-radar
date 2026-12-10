# Judge 2 — Raw Ballot (Blind Pairwise)

## Set 1

Design X — Frame 1 (cover/board) is "Evidence Court Radar" on a light cream background: five KPI cards (198 ranked board, 416 live-token separated, 144 set aside, $851.45M expected value pool, farm verdicts 15/48/135), a green integrity strip ("198/198 ranked recomputed · watchlist 40/40 · ledger 198+416+144=758 · board checksum c017d18"), a "Value evidence" table (blend blind miss ×2.20, walk-forward ×1.94, P91 ×4.65) and an "Odds evidence" table (ensemble blind AUC 0.846, Brier 0.160, WF AUC 0.710), a ranked top-5 board (Defi Saver Asset Management $16.37M expected at 71% odds, Veda, Polymarket International, USDD, Steakhouse Financial), and a "Best farm panel" table at $31/h. Frame 2 is a case detail for Defi Saver Asset Management: a dark banner "$23.05M gross × 71% odds = $16.37M expected", gross/odds/uncertainty columns (bootstrap P25–P75 $14.11M–$19.83M, rank range 1–2 over 400 resamples), three nearest priced peers with mcap/TVL, and an 8-step farm plan with a SKIP verdict (base EV $21 on a $5,000 ticket, net $-8/hour after $30 cost over 1.2 hours). Frame 3 repeats the KPI/integrity header over an expanded farm panel (six protocols at $30–31/h), a "Farm sensitivity court" table (drop share 2.5%, eligibility 30%, or a $50M dilution floor each empties the panel), and a filtered FARM-only board showing global ranks 19, 20, 33, 48.

Design Y — Frame 1 (cover/board) is "First Verdict Radar" on the same cream/navy palette but far denser: header stats (758 accounted, 198 ranked, ranked TVL $20,707,499,265, EV pool $179,121,459), six KPI cards including top EV $7,742,059 (Steakhouse Financial) and median EV $524,126, the full EV formula printed in a strip ("log10 launch value = 3.16 + 0.50·log10 TVL + 0.16·log10(1+chains) − 0.03·age + category offset → P25 quote (×0.26), calibration ×1.00"), five numbered summary boxes (01 Farm panel, 02 Board reading, 03 Value model, 04 Token odds with blind 0.8486 / walk-forward 0.7272, 05 Range honesty), capital ($10,000) and horizon (12 wk) sliders, and a full 20-row ranked board with TVL, EV, odds, rank range, net/hour and verdict per row. Frame 2 is the Steakhouse Financial case (#1): a term-by-term log10 build (peer baseline +3.159, TVL +4.760, chains +0.168, age −0.052, fitted value $122,614,316, P25 quote $31,822,995, × 24.3% odds → EV $7,742,059), "Why this rank" bullets, Base/Bear/Bull scenario boxes ($7,742,059 / $4,258,132 / $155,163,824), one nearest peer (Api3), fully derived farm economics ($10,000 capital, $103.8 cash cost, $92.31 T-bill carry, net −$167.99, −$3.74/h, break-even 169.71% odds), range honesty, and a nine-step farm plan whose lower steps are cropped at the bottom edge of the frame. Frame 3 is a dedicated "Model & validation" page: two side-by-side measurement universes (Rank614 gate universe and All758 transparency) each with 10 seeded blind repetitions (seeds 20261210–20261219, AUC and Brier per rep, mean blind AUC 0.8486 ± 0.0136 vs 0.7806 ± 0.0146), walk-forward fold tables, the fitted value-model equation with residual σ 0.869 and a term-removal table (full model median miss 3.81×), and a "worst block" range-honesty panel (worst blind repetition 0.7654, worst WF fold 0.5365).

### Criterion-by-criterion

**1. Cover / first-frame strength — Winner: Y**
Y's cover does more work in one glance: the actual formula is printed, the sliders show the plan is live ($10,000, 12 wk), and a judge sees 20 ranked rows with verdicts instead of only a top 5. X's cover is handsome and its evidence tables are a strong opener, but its board is truncated to five names, so the first frame proves method better than it shows the ranking itself.

**2. Information density — Winner: Y**
Y packs a 20-row board, five numbered evidence boxes, a formula strip, a ledger breakdown (416 + 198 + 144 = 758 with set-aside examples), and filter controls into frame 1 alone. X's frame 1 is information-rich for its size, but its top-5 board and two summary tables carry noticeably fewer numbers per frame across all three frames.

**3. Evidence / proof visibility — Winner: Y**
X puts real proof on the cover (blind vs walk-forward miss, AUC/Brier by model), which is commendable. Y goes further where it counts: frame 3 shows all 10 seeded repetitions individually for two universes, walk-forward folds with test N, and an explicit worst block (0.7654 / 0.5365) rather than only averages. That per-repetition, worst-case-visible proof is harder to fake and easier to re-verify from the screenshot.

**4. Value-model credibility — Winner: Y**
Y shows the complete priced build for its #1 case: each log10 term, the fitted $122,614,316, the conservative P25 haircut to $31,822,995, calibration ×1.000, and EV as odds × P25 quote, plus σ 0.869 and held-out median misses of 3.63× / 3.96× in frame 3. X explains its Huber blend clearly and honestly discloses the untrimmed P91 miss (×4.65), but no single case's full arithmetic chain is printed, so the fitted values are less checkable in-frame.

**5. Odds credibility — Winner: Y**
Both designs report blind and walk-forward AUC/Brier and admit walk-forward is weaker. Y adds the decisive credibility markers: blind 0.8486 ± 0.0136 against a stated PASS bar ≥0.83, walk-forward 0.7272 against ≥0.70, and a placebo test (shuffled labels AUC 0.5061 ± 0.0525 vs real 0.8486). X's ensemble table (blind 0.846 / WF 0.710–0.728) is solid but has no placebo or pass-bar framing visible.

**6. Farm-plan concreteness — Winner: X**
X's case frame gives a complete, fully visible 8-step plan with per-step times and gas ("fund gas first, about $4 gas, 10 minutes", "about $4 gas and 12 minutes per repeat"), tied to a $5,000 ticket, $30 all-in cost and 1.2 active hours, and frame 3 stress-tests the whole panel. Y's farm economics derivation is more elaborate ($103.8 cost build-up, T-bill carry, break-even odds), but its actual nine-step plan is cut off at the bottom of frame 2, so the actionable steps are not fully in-frame.

**7. Readability / hierarchy — Winner: X**
X uses larger type, generous white space, and one clear story per frame: KPIs, evidence, board, farm. A judge can parse frame 1 in seconds and frame 2's dark "$23.05M gross × 71% odds = $16.37M expected" banner lands immediately. Y's hierarchy is logical (numbered boxes, §1–§9 case sections) but the type is small and the frames are wall-to-wall text, so key numbers take real effort to find.

**8. Visual polish — Winner: X**
X's cream, navy and gold system with rounded cards, consistent pill verdicts (SKIP / WATCHLIST) and clean tables looks finished and calm across all three frames. Y shares the palette and is tidy, but its density, thin rules and cramped board rows make it look more like a dense report than a polished dashboard, and the cropped plan in frame 2 is a visible blemish.

**9. Completeness of in-frame info — Winner: Y**
Y leaves almost nothing behind a click: 20 board rows, Base/Bear/Bull scenarios for the top case, full validation tables, and worst-case ranges are all in the three frames. X is complete on farm sensitivity but shows only a top 5 (cover) and top 4 of the filtered board (frame 3), and its case frame lists only three peers with no scenario spread beyond P25–P75.

**10. Overall judge preference — Winner: Y**
As a screenshot-only judge I reward the design whose claims I can audit from the frames, and that is Y: formula, term-by-term case arithmetic, seeded validation and placebo proof are all printed. X is the more pleasant and readable product and wins the farm-plan execution, but its proof stays at summary level where Y shows the receipts.

Tally: X 3 — Y 7 — Ties 0

## Set 2

Design X — Frame 1 (cover/board) is "First Bell Radar" in a dark navy theme with gold accents: the tagline states protocols are "fitted from the sealed DefiLlama snapshot, priced with two held-out tests per term, and costed as real farm campaigns", header accounting (758 accounted, 416 already tokened, 198 ranked, 144 set aside, watchlist 40/40, deterministic two-runs-identical note) with a segmented 416/198/144 bar, six KPI cards (198 ranked, 40/40 watchlist, top implied value $30.12M for Steakhouse Financial, median $1.75M, 5 FARM / 13 THIN / 180 SKIP, odds model AUC 0.8055), the implied-value formula strip ("log10 implied value = 3.024 + 0.503 log10 TVL + 0.189 log10(1+chains) − 0.050 age − 1.751 7d growth (clipped) + category offset → quoted at P25 ×0.27, calibration ×1.000"), five numbered boxes (01 Farm, 02 Board reading, 03 Value model with a term-removal table showing full-model tests A 4.41× / B 4.06×, 04 Token odds with blind AUC 0.8055 / Brier 0.1795 and walk-forward 0.7389 / 0.2539, 05 Range honesty with median range width 34 ranks), and the top 5 board rows with TVL, 7d %, implied value, rank range bars, launch odds and net $/h. Frame 2 is the Steakhouse Financial #1 case: a term-by-term derivation table with horizontal bars, log10 and multiplier per term (TVL +4.747 / ×55847.02, conservative quote −0.562 / ×0.27, implied value 7.478 log10 = $30,118,996), a costed farm campaign panel (expected reward $15 vs campaign cost $594, share 0.018%, 22.8 hours, net −$579, −$25/h, break-even "not within the 12 weeks"), and a complete 6-step plan ending in an explicit exit rule. Frame 3 is the same cover header, KPI cards, formula and five boxes repeated, with the board filtered to the 5 FARM rows (ranks #36 Origami Finance, #65 Manta CeDeFi, #67 GMX Solana, #71 XRPL DEX, #166 Kava Mint, with net $27–74/h).

Design Y — Frame 1 (cover/board) is "First Verdict Radar" on a light cream background: header stats (758 accounted, 198 ranked, ranked TVL $20,707,499,265, EV pool $179,121,459), six KPI cards including top EV $7,742,059 (Steakhouse Financial) and median EV $524,126, the EV formula strip ("log10 launch value = 3.16 + 0.50·log10 TVL + 0.16·log10(1+chains) − 0.03·age + category offset → P25 quote (×0.26), calibration ×1.00; EV = odds × P25 quote"), five numbered summary boxes (farm panel, board reading, value model with held-out miss 3.63× / 3.96×, token odds blind 0.8486 / walk-forward 0.7272, range honesty), capital and horizon sliders, and a full 20-row board with EV, odds, rank range, net/hour and verdict. Frame 2 is the Steakhouse Financial case (#1): term-by-term log10 build to a fitted $122,614,316 and P25 quote $31,822,995 (× 24.3% odds → EV $7,742,059), Base/Bear/Bull scenarios ($7,742,059 / $4,258,132 / $155,163,824), one nearest peer (Api3), derived farm economics ($10,000 capital, $103.8 cost, $92.31 T-bill carry, net −$167.99, break-even 169.71% odds), and a nine-step farm plan cropped at the bottom edge. Frame 3 is a "Model & validation" page with two measurement universes, 10 seeded blind repetitions each (mean AUC 0.8486 ± 0.0136 and 0.7806 ± 0.0146), walk-forward folds, the value-model equation (σ 0.869, term-removal table, full model 3.81×) and a worst-block honesty panel (worst repetition 0.7654, worst fold 0.5365).

### Criterion-by-criterion

**1. Cover / first-frame strength — Winner: X**
X's dark cover is the stronger first frame: the segmented accounting bar, gold KPI cards, printed formula and five numbered boxes (farm verdicts, value model, token odds, range honesty) present the whole thesis at a glance, with the top-5 board directly underneath. Y's cover carries more rows, but its pale, dense layout reads as a spreadsheet continuation rather than a cover; X's frame is the one that stops a scrolling judge.

**2. Information density — Winner: Y**
Y's frame 1 alone holds 20 complete board rows plus five evidence boxes and a formula strip, and its three frames together contain plainly more numbers, tables and derivations. X is dense for a top-5 board — its boxes carry a real term-removal table and odds table — but frame 3 repeats the cover's header and boxes, so its total distinct information is lower.

**3. Evidence / proof visibility — Winner: Y**
X prints genuine proof on its cover: two held-out tests per term (A 4.41× / B 4.06×), term-removed comparisons, blind and walk-forward AUC/Brier, and 160 bootstrap refits behind its rank ranges. Y's frame 3 still out-proves it, with every seeded repetition listed for two universes, walk-forward folds with test N, gate bars (blind ≥0.83, WF ≥0.70, both PASS) and the worst repetition and fold called out explicitly.

**4. Value-model credibility — Winner: X**
X's case frame is the clearest value derivation in either design: every term gets a bar, a log10 contribution and a multiplier, ending at 7.478 log10 = $30,118,996, with the P25 ×0.27 conservative quote and calibration ×1.000 shown as their own rows, and the cover backs it with per-term removal tests on two held-out halves. Y's term table is also explicit, but its fitted $122,614,316 rests on a single visible peer (Api3) in the exhibits box, which weakens the peer-fit story in-frame. X's one soft spot — the large −1.751 coefficient on clipped 7d growth in the formula — is at least printed openly and covered by its removal tests.

**5. Odds credibility — Winner: Y**
Y reports the stronger and better-gated odds evidence: blind AUC 0.8486 ± 0.0136 (PASS ≥0.83), walk-forward 0.7272 (PASS ≥0.70), and a placebo refit at 0.5061 showing the signal is not chance, all repeated per-seed in frame 3. X's odds are honestly reported (blind 0.8055, SD 0.0136, range 0.7858–0.8258; walk-forward 0.7389) but the headline AUC is lower and no placebo or pass threshold is visible.

**6. Farm-plan concreteness — Winner: X**
X's plan is complete and brutal in-frame: reward $15 against $594 cost, 0.018% pool share, 22.8 hours, net −$579 at −$25/h, break-even explicitly "not within the 12 weeks", followed by six numbered steps with amounts ($10.0K, $48/week gas, $594 all-in) and a week-12 exit rule. Y derives its costs carefully too, but its nine-step plan is physically cropped in frame 2, so several steps cannot be read at all — a concrete plan the judge cannot see loses to one fully on the page.

**7. Readability / hierarchy — Winner: X**
X's dark theme uses size and colour hierarchy well: gold headline numbers ($30.12M, $30,118,996), red/green verdict and 7d % coding, rank-range bars instead of raw text, and a case frame split into derivation / campaign / plan blocks that scan top to bottom. Y's information is well-sectioned but set in uniformly small type with long prose lines, so the eye has to work much harder to find the equivalent numbers.

**8. Visual polish — Winner: X**
X looks like a finished product: consistent navy panels, gold accents, segmented bars, pill verdicts and bar visualisations for both value terms and rank ranges, coherent across all three frames. Y is neat and consistent in its own style, but visually flat — mostly text tables on cream — and the cropped bottom of frame 2 breaks the finish.

**9. Completeness of in-frame info — Winner: Y**
Y shows more of the system inside three frames: 20 board rows, three scenarios for the top case, and an entire validation page. X's frame 3 is the weak point — it repeats the cover's KPI cards, formula and five boxes verbatim and adds only the 5-row FARM filter, so a third of its screenshot budget carries almost no new information beyond Origami Finance through Kava Mint.

**10. Overall judge preference — Winner: X**
Judging only the screenshots, X wins my preference: its value derivation and farm costing are fully visible and checkable, its odds and term-removal proof are printed on the cover rather than promised elsewhere, and it is far easier to read and remember. Y has the deeper validation appendix and the stronger odds numbers, but its density, small type and cropped plan cost it more, in a screenshot contest, than X's thinner third frame costs X.

Tally: X 6 — Y 4 — Ties 0
