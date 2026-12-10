# Judge 2 — Raw Ballot (Blind Pairwise)

## Set 1

**Design X — what the frames show.** Frame 1 ("Evidence Court Radar," snapshot 2026-11-14) opens with five stat cards — 198 ranked board, 416 live-token separated, 144 set aside, $851.45M expected value pool, farm verdicts 15/48/135 — and a green integrity strip ("198/198 ranked recomputed · watchlist 40/40 · ledger 198+416+144=758 · board checksum c017d18"). Below sit two evidence tables: "Value evidence" (Huber ln(mcap) ~ ln(TVL) blend, blind miss ×2.20, walk-forward ×1.94, P91 miss ×4.65, with a placebo note) and "Odds evidence" (five models with blind AUC, Brier, WF AUC, WF Brier; ensemble and era-namesem both 0.846 blind AUC), plus a top-5 ranked board (Defi Saver Asset Management #1, $23.05M gross × 71% odds = $16.37M expected) and a "Best farm panel" listing five protocols at $31/h net. Frame 2 is the Defi Saver case: the $23.05M × 71% = $16.37M headline, gross value / token odds / uncertainty columns (bootstrap P25–P75 $14.11M–$19.83M, rank range 1–2), only three nearest priced peers (Huma 0.036, Solstice 0.044, Convex Finance 0.321 mcap/TVL), and an 8-step farm plan with a SKIP verdict (base EV $21 on a $5,000 ticket, net $-8/hour after $30 cost) — but the lower half of the frame is empty beige space. Frame 3 repeats the stat cards and integrity strip, expands the farm panel to six rows, adds a "Farm sensitivity court" table (drop share 2.5%, eligibility 30%, $50M dilution floor each empty the panel), and shows a FARM-only filtered board with just the first 4 of 15 protocols visible (Flux Finance #19 through Current #48).

**Design Y — what the frames show.** Frame 1 ("First Verdict Radar") is far denser: header stats (758 accounted, 198 ranked, ranked TVL $20,707,499,265, EV pool $179,121,459), six stat cards including top EV $7,742,059 (Steakhouse Financial) and median EV $524,126, a printed EV formula strip (log10 launch value = 3.16 + 0.50·log10 TVL + 0.16·log10(1+chains) − 0.03·age + category offset, P25 quote ×0.26, calibration ×1.00), a ledger line ("416 + 198 + 144 = 758 · two runs byte-identical · held-out proof: blind 0.8486 · walk-forward 0.7272"), five numbered panels covering farm panel, board reading, value model, token odds (blind 0.8486 ± 0.0136 PASS ≥ 0.83, WF 0.7272 PASS ≥ 0.70, placebo AUC 0.5061) and range honesty (worst blind repetition 0.7654), then filter controls with capital $10,000 and horizon 12 wk sliders, and a full 20-row board with exact TVL, EV, odds, rank range, net/hour and verdict per row. Frame 2 is the Steakhouse Financial case (#1) with nine numbered sections: the claim (24.3% odds, rank #1–#3, bootstrap range $23,123,247–$39,722,255), a term-by-term log10 build to the $31,822,995 P25 quote and $7,742,059 EV, base/bear/bull scenarios ($7,742,059 / $4,258,132 / $155,163,824), four priced-peer exhibits with fitted values and misses, farm economics at the default plan ($10,000 committed, $103.8 cash cost, $92.31 T-bill carry, net −$167.99, −$3.74/hour, break-even odds 169.71%), and a nine-step farm plan — the frame is filled edge to edge. Frame 3 is a full "Model & validation" page: two 10-repetition blind AUC/Brier tables with seeds (rank614 mean AUC 0.8486; all-758 mean 0.7806), walk-forward fold tables for both universes with a "BOTH PASS" gate line, the value-model formula with the struck 7d-growth term explained, a term-removal table, and a "worst block" range-honesty panel.

### Criterion-by-criterion

**1. Cover / first-frame strength — Winner: Y**
Y's cover delivers the actual product: a 20-row ranked board with verdicts, the EV formula, ledger closure, and five proof panels all on frame 1. X's cover is attractive but shows only a top-5 board and a top-5 farm list, so the board itself feels like a summary rather than the deliverable.

**2. Information density — Winner: Y**
Y packs substantially more visible data into every frame — 20 board rows versus 5, nine case sections versus two, and full repetition-level validation tables. X's frame 2 leaves roughly the bottom half of the screenshot empty, which directly lowers its density.

**3. Evidence / proof visibility — Winner: Y**
X prints a checksum and compact blind/WF miss and AUC tables on its cover, which is good. Y goes further: byte-identical reruns, explicit PASS thresholds, a placebo test (AUC 0.5061 vs real labels 0.8486), and frame 3 showing all 10 seeded repetitions and every walk-forward fold for two universes.

**4. Value-model credibility — Winner: Y**
X describes a Huber size-curve blend and honestly discloses the untrimmed P91 miss (×4.65). Y prints the full fitted formula, the 128-peer fit, residual σ 0.869, held-out median misses of 3.63×/3.96×, a term-removal table, and a term-by-term build of the case value — more of the model is auditable from the frames.

**5. Odds credibility — Winner: Y**
X's odds table comparing five models (blind/WF AUC and Brier) is genuinely strong. Y edges it by attaching uncertainty and gates to its headline numbers — blind 0.8486 ± 0.0136 against a stated 0.83 bar, WF 0.7272 against 0.70, the worst repetition (0.7654) printed rather than hidden, and a shuffled-label placebo near 0.50.

**6. Farm-plan concreteness — Winner: Y**
X's 8-step plan is concrete ($5,000 ticket, ~$4 gas, timed steps, SKIP at net $-8/hour) and its sensitivity court is a plus. Y's nine-step court order is at least as operational (12-week $10,000 commitment, $104 full cash budget, 2.45 h and $3/week upkeep, 24-hour re-verification) and is backed by a fully derived economics block including T-bill carry and an impossible 169.71% break-even odds.

**7. Readability / hierarchy — Winner: X**
X uses larger type, generous spacing, and a clear card hierarchy; every panel can be read at a glance. Y's text is very small and tightly packed across all three frames, so extracting any single number takes effort despite the clear numbering.

**8. Visual polish — Winner: X**
X's navy/gold/cream palette, consistent rounded cards, and verdict badges look finished and calm. Y is tidy and consistent too, but its cramped tables and dense micro-type make it look more like a spreadsheet dump than a polished dashboard.

**9. Completeness of in-frame info — Winner: Y**
Y leaves almost nothing off-screen: full board page, complete case with scenarios, peers, economics and plan, and complete validation tables. X truncates repeatedly — top-5 board, only 3 peers, a filtered board showing 4 of 15 rows, and a half-empty case frame.

**10. Overall judge preference — Winner: Y**
Y is harder to read, but as a screenshot-only evidence submission it proves more: the model, odds, ranges, farm economics, and validation are all visible and checkable in-frame. X is the prettier, calmer design, yet its empty space and truncated lists leave the judge trusting summaries instead of inspecting proof.

Tally: X 2 — Y 8 — Ties 0

## Set 2

**Design X — what the frames show.** Frame 1 ("First Bell Radar," dark navy theme, sealed DefiLlama snapshot as of 2026-11-14) opens with a segmented accounting bar (416 already tokened / 198 ranked / 144 set aside; watchlist 40/40; "two runs, one identical board.json"), six stat cards (198 ranked, 40/40 watchlist, top implied value $30.12M for Steakhouse Financial, median $1.75M, 5 FARM verdicts, odds model AUC 0.8055), the implied-value formula (log10 implied value = 3.024 + 0.503·log10 TVL + 0.189·log10(1+chains) − 0.050·age − 1.751·7d growth + category offset, quoted at P25 ×0.27, calibration ×1.000), and five numbered panels: farm verdict economics (5 FARM · 13 THIN · 180 SKIP, $10,000 / 12 weeks, FARM = net clears $20/hour), board reading, a value-model term table with two held-out tests per term (full model 4.41×/4.06× median miss, term-removed columns), token odds (blind AUC 0.8055, Brier 0.1795; walk-forward 0.7389, Brier 0.2539, 469 predictions), and range honesty (median range width 34 ranks, widest Nucleus #87–#168). The board below shows only the top 5 rows, all SKIP, with implied value, rank-range bars, launch odds and net $/h. Frame 2 is the Steakhouse Financial case (#1, SKIP): a full term-by-term derivation table (log10 and multiplier per term, ending at 7.478 log10 = $30,118,996), a "Farm campaign, costed" panel with reward-vs-cost bars (expected reward $15 vs campaign cost $594, 0.018% pool share, 22.8 hours, net −$579, −$25/h, break-even "not within the 12 weeks"), and a six-step plan with setup time, gas budget and an exit rule citing break-even at week 477. Frame 3 repeats frame 1's entire header, stat cards, formula and five panels almost verbatim, with only the bottom changed: a FARM-filtered board showing all 5 FARM rows (Origami Finance #36 at $32/h through Kava Mint #166 at $27/h).

**Design Y — what the frames show.** Frame 1 ("First Verdict Radar") shows header stats (758 accounted, 198 ranked, ranked TVL $20,707,499,265, EV pool $179,121,459), six stat cards including top EV $7,742,059 (Steakhouse Financial) and median EV $524,126, a printed EV formula strip (log10 launch value = 3.16 + 0.50·log10 TVL + 0.16·log10(1+chains) − 0.03·age + category offset, P25 quote ×0.26, calibration ×1.00, EV = odds × P25 quote), a ledger line ("416 + 198 + 144 = 758 · two runs byte-identical · held-out proof: blind 0.8486 · walk-forward 0.7272"), five numbered panels (farm panel with 14 Farm now / 120 Marginal / 64 Skip, board reading, value model fit on 128 priced peers with held-out median miss 3.63×/3.96×, token odds with blind 0.8486 PASS ≥ 0.83 and placebo AUC 0.5061, range honesty with worst blind repetition 0.7654), capital/horizon sliders ($10,000, 12 wk), and a full 20-row board with exact TVL, EV, odds, rank range, net/hour and verdicts. Frame 2 is the Steakhouse case (#1) in nine numbered sections: the claim (24.3% odds, rank #1–#3, bootstrap range $23,123,247–$39,722,255), a term-by-term log10 build to the $31,822,995 P25 quote, base/bear/bull scenarios ($7,742,059 / $4,258,132 / $155,163,824), four priced-peer exhibits with fitted values and misses (7.22×, 1.62×, 9.43×, 1.16×), farm economics ($10,000 committed, $103.8 cash cost, $92.31 T-bill carry, expected reward $28.11, net −$167.99, −$3.74/hour, break-even odds 169.71%), range honesty, and a nine-step farm plan — the frame is completely filled. Frame 3 is a dedicated "Model & validation" page: two 10-repetition seeded blind AUC/Brier tables (rank614 mean 0.8486; all-758 mean 0.7806), walk-forward folds for both universes with a "BOTH PASS" gate line, the value-model formula with the 7d-growth term struck before fitting and explained, a term-removal table (misses 3.71×–4.31×, vs-full-model ratios 0.97–1.13), and a worst-block honesty panel (worst blind repetition 0.7654, worst WF fold 0.5365).

### Criterion-by-criterion

**1. Cover / first-frame strength — Winner: X**
X's first frame lands harder as a cover: the gold-on-navy title, the segmented 416/198/144 accounting bar, the printed formula, and five self-contained proof panels with the board directly beneath. Y's cover carries more rows, but it reads as an undifferentiated wall of small text rather than a framed first impression.

**2. Information density — Winner: Y**
Y fits more distinct information per frame — 20 board rows against X's 5, nine case sections, and two full validation universes. X's frame 3 spends most of its area re-printing frame 1's header and panels, so its unique content per screenshot is lower.

**3. Evidence / proof visibility — Winner: Y**
X shows real proof on the cover (two held-out tests per term, AUC/Brier for blind and walk-forward, determinism claim). Y shows more of the underlying record: all 10 seeded repetitions for two universes, every walk-forward fold including the n/a fold, gate thresholds, and a placebo test — the proof is inspectable rather than summarized.

**4. Value-model credibility — Winner: Tie**
Both print a full log10 formula, a P25 conservative quote, calibration ×1.000, and term-removal tests, and both build the case value term by term. X's two-test (A/B) removal columns and multiplier bars are excellent; Y counters with residual σ 0.869, a struck growth term justified by refits, and slightly better held-out misses (3.63×/3.96× vs 4.41×/4.06×) — neither clearly out-proves the other in-frame.

**5. Odds credibility — Winner: Y**
X reports blind AUC 0.8055 (with SD and range in the panel text) and walk-forward 0.7389 on 469 predictions, with Brier scores for both. Y reports a higher blind AUC (0.8486) against a stated pass bar, full repetition tables behind it, and a shuffled-label placebo at 0.5061 — the placebo and per-repetition visibility make its odds claim harder to fake and easier to check.

**6. Farm-plan concreteness — Winner: X**
X's case frame makes the campaign economics unmissable: reward $15 versus cost $594 as visual bars, 0.018% pool share, 22.8 hours, net −$579 at −$25/h, break-even explicitly "not within the 12 weeks" (week 477 in the exit rule), and steps carrying setup hours, approval dollars and a weekly gas budget. Y's plan has more steps and a fuller cost derivation, but its economics are buried in small print; X's costing is both concrete and immediately legible.

**7. Readability / hierarchy — Winner: X**
X's larger type, dark panels with gold headings, rank badges and range bars create a clear reading order in every frame. Y's micro-type and tightly stacked tables force the judge to hunt for numbers, even though its section numbering helps.

**8. Visual polish — Winner: X**
X looks like a finished product: consistent dark theme, gold accents, segmented bars, and clean verdict pills across all three frames. Y is neat but visually flat and crowded, closer to a printed spreadsheet than a designed dashboard.

**9. Completeness of in-frame info — Winner: Y**
Y's three frames are three distinct, complete views — board, case, validation — with nothing repeated and nothing visibly cut off. X shows only 5 board rows in frames 1 and 3, and frame 3 duplicates frame 1's header, stats, formula and all five panels, leaving the set feeling like two-and-a-half frames of unique content.

**10. Overall judge preference — Winner: X**
Y wins on raw depth, but X still puts substantial, checkable proof on every frame — formula, term-removal tests, AUC/Brier, rank ranges, and a fully costed campaign — in a form a screenshot judge can actually absorb, with the strongest single case frame of the set. Y's extra completeness is real, yet its cramped presentation and X's duplicated third frame roughly cancel out, and X's clarity and farm costing tip the preference.

Tally: X 5 — Y 4 — Ties 1
