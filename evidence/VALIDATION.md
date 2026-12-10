# Validation summary — First Verdict Radar

- **Gate (rank614):** blind (A) 0.8486 ± 0.0136 ≥ 0.83 **PASS**; walk-forward
  pooled 0.7272 ≥ 0.70 **PASS**. Full numbers: `measurement-report.md`.
- **Transparency (all758):** blind 0.7806 ± 0.0146; walk-forward 0.6663.
- **Features:** 31/31 checks functionally tested in a headless browser
  against independent recomputation — the 16 mandatory gate features plus 6
  Evidence-Court parity extensions (horizon slider, TVL/net-per-hour sorts,
  single tabs view switcher with no header buttons, ledger filter + search,
  comps tab, §1–§9 order) plus 3 round-4 exhibits (§1 term-by-term value
  waterfall, §7 plan derivation, cover placebo) plus 1 gate v1.6.1 check
  (farm-bar sensitivity on the cover) plus 1 round-5 exhibit (§6 priced
  peers with fitted value + miss) plus 1 round-6 exhibit (§7 reward-vs-cost
  bars + decision rule) plus 1 round-7 exhibit (§8 bootstrap range bars) plus 2 round-8
  exhibits (§7 campaign tangibility, cover top-5 EV strip)
  — `feature-test-results.md`.
  The duplicated gold header pills were removed on the CEO's order: the
  header's right side is the plain-text snapshot block, and the tabs row
  below the panels is the only view switcher, exactly as on Yuko's
  Evidence Court.
- **Gate v1.6 exhibits (model revision; every headline number frozen):**
  the odds model is ridge 24, chosen by nested/train-CV only (inner WF
  0.6819 vs 0.6744, train-CV guard 0.8670 vs 0.8641); the value model drops
  the 7d-growth term with offset shrink 16 (CV miss 3.781× vs 3.947×,
  half-split pooled 3.812×, time-split 3.007×); the board ranks by EV =
  odds × P25 quote; the farm plan is re-based to $10,000 capital, 12 weeks,
  + T-bill carry at 4.00%, with gate v1.6.1 bars Farm ≥ $25/hr, Marginal ≥
  $0/hr. Each case file's §1 decomposes its own EV term by term from the
  shipped fit (for #1 Steakhouse Financial the eight terms sum to the
  $31,822,995 P25 quote, × 24.33% odds = $7,742,059 EV); §7 prints the
  default plan's reward / cost / carry / break-even with the arithmetic
  shown ($28.11 expected reward, $103.80 cost, $92.31 carry, break-even at
  169.71% odds — above 100%, so no feasible odds break even); the value
  model's term-removal table reports the true per-term pooled held-out
  misses against a like-for-like pooled full-model reference of 3.812×
  (log10 TVL ×1.13, chains ×0.99, age ×1.00, offset ×0.97; the 7d-growth
  term was struck before fitting and has no row); and the cover's Token Odds
  panel prints the label-shuffle placebo: AUC 0.5061 ± 0.0525 over the 10
  locked repetitions, at chance, against 0.8486 on the true labels.
- **Board:** 198 rows = the canonical eligible set exactly; watchlist 40/40;
  strictly decreasing EVs; 0 nulls; 9 farm steps per row from one
  generator shared by `board.json` and the dashboard.
- **Farm verdicts at default settings (gate v1.6.1 bars):** 14 Farm now /
  120 Marginal / 64 Skip.
- **Top of the board by EV:** #1 Steakhouse Financial $7,742,059 · #2 Veda
  $6,204,223 · #3 Defi Saver Asset Management $5,179,472 · #4 Polymarket
  International $4,789,761 · #5 USDD $4,585,221. Median EV $524,126; EV pool
  $179,121,459.
- **Determinism:** two full runs byte-identical `board.json` and
  `dossier.json` (sha256 in `measurement-report.md`).
- **Round-5 frame fixes (presentation only; model and numbers frozen):**
  the round-4 H9 duel failed on three presentation defects, all fixed in
  the capture styles and the §6 exhibit composition. (1) §9's nine steps
  were cropped at frame 2's bottom edge; the case capture now widens §1
  and §7 (fewer wrapped lines) and tightens spacing, so the §9 card closes
  at y=895 of 900 with all nine steps readable. (2) §6 showed one priced
  peer (Api3 — the #1 case's category holds only one); the exhibit now
  leads with the same-category peer and adds the nearest priced peers by
  TVL, each with the model's fitted value and its miss on that peer (4
  rows for the #1 case). (3) Readability: larger KPI and panel type on
  the cover, a bold odds × P25 = EV equation line in §3, and horizontal
  bars on the §1 waterfall terms. `board.json` is byte-identical to the
  revision's (sha256 11b06fa7…); every number above is unchanged.
- **Round-6 legibility fixes (presentation only; model and numbers
  frozen):** the round-5 H9 duel passed Set 1 (7/10 + 8/10 vs Yuko) but
  failed Set 2 on one judge (7/10 + 4/10 vs First Bell); both judges in
  both sets still took readability and visual polish, and Judge 2's Set-2
  farm-plan and overall calls turned on First Bell's reward-vs-cost bars
  being "concrete and immediately legible" against economics "buried in
  small print". Round 6 answers exactly that. (1) §7 now carries
  horizontal reward-vs-cost bars on one shared scale — expected reward
  $28.11 (gold, 27% of the scale) against cash cost $103.80 (ink, 100%)
  and T-bill carry $92.31 (grey, 89%) for the #1 case, every bar labelled
  with its figure — followed by the decision rule in one line (Farm now
  ≥ $25/hr net · Marginal ≥ $0/hr · below → Skip; this case nets
  $−3.74/hr → Skip; break-even odds 169.71%, above 100%, so no feasible
  launch odds break even). The bars replace the three kv rows they
  duplicate; the §7 derivation paragraphs below them are unchanged, and
  the model's own exit rule stays where it always was, in §9 step 9.
  (2) A global legibility pass on the capture styles: cover panel text
  11.5px → 12.1px, board table 12.3px → 13px with looser leading, KPI
  values 17px → 19px (the top-EV anchor at 21px in gold), case text
  11.6px → 12px, the §1 waterfall 10.5px → 11px, the
  §6 peer table 11.8px → 12.2px, model tables 12px → 12.6px and model
  card text 12.3px → 12.8px; the §9 steps, which a specificity accident
  had left to the card rule, get their own capture rule at 11.3px. (3) Cover grouping: deeper panel and KPI
  borders with a soft shadow, and the formula band ruled in gold on the
  left, so the cover reads as bands rather than a wall of text. The
  space is funded by trims of redundancy, not proof: the accounting
  legend drops its "(e.g. …)" example lists (the counts stay; the ledger
  tab carries the per-protocol reasons), the board-reading panel drops
  its first-case line (the same figure is the cover's accent KPI), the
  Token Odds panel drops its "full tables: frame 3" pointer, §7 drops
  its range recap (printed in §1 and §8, as the line itself said) and
  its slider hint, and dashboard comments were pruned so the dossier
  text keeps every file whole. All three frames still close inside
  900px: frame 1 ends on its pager (y=895), frame 2's §9 card ends at
  y=887, frame 3's grid ends at y=873. `board.json` is byte-identical
  to the revision's (sha256 11b06fa7…); every number above is unchanged.
- **Screenshots:** 01-board.jpg 256,770 B · 02-case-detail.jpg 241,350 B ·
  03-model-validation.jpg 171,341 B — all 1440×900, ≤ 512 KiB, rendered from
  the real dashboard with 0 console errors. Frame 1 shows 20 rows per page
  with the filter toolbar above the table and closes on its pager;
  frame 2 shows the §1 waterfall with bars, the §7 derivation and all
  nine farm steps inside the frame; frame 3 closes on its card boundary
  with the corrected per-term table.
  Frame 3 was renamed from 03-farm-now-filter.jpg to
  03-model-validation.jpg (verdict fix: the file is the Model & validation
  view); the historical H9 ballot keys still name the old file and were left
  untouched.
- **Sizes:** board.json 341,214 B (sha256 11b06fa7…); dossier.json 1,252,437 B
  (sha256 61365cad…; cap 1,572,864 B); dashboard source 65,219 B (dossier
  text 65,488 B of the 65,536 B cap, headroom 48 B, no file cut).
- **Tail honesty:** the weakest case carries a $3,852 EV (Shift DeFi) — that
  is the peer fit's honest output for the smallest, worst-offset protocols,
  printed as-is rather than floored. No row sits under $1,000 EV.

- **Round-8 frame fixes (presentation only; model and numbers frozen):**
  the round-7 H9 duel passed Set 1 (7/10 + 7/10 vs Yuko) and failed Set 2
  by one axis on one judge (6/10 + 7/10 vs First Bell); overall preference
  won 4-for-4, but farm-plan tangibility, cover first impression and
  readability still lost. Round 8 answers exactly those. (1) §7 gains a
  campaign strip derived only from the filed cost model: operator time
  44.9 hrs (15.5 setup + 2.45×12 wk), pool share 0.00036% ($10,000 ÷
  $2,753,981,495 TVL), weekly upkeep 2.45 hrs + $2.90 fees, and a cadence
  line (Wk 1 setup + first core action · Wks 2–11 repeat core action + log
  · Wk 12 close · Exit: extend ≤14d only if net/hr > $0), labelled
  "Derived from the filed cost model"; the cover farm panel's best case
  likewise prints MetalX Swap $61.28/hr · 14.4 hrs · pool share 0.139%.
  The exact reward/cost/carry/break-even derivation and decision rule are
  unchanged. (2) The cover gains a legible top-5 EV strip (rank, full name,
  EV, odds, verdict chip) under the KPI band, and "EV = odds × P25 quote"
  is set as a gold headline inside the formula row. (3) Dense-exhibit type
  floors rise to 11.5px (waterfall, §9 steps, §7 derivation, sensitivity
  fine print), funded by panel-copy trims and CSS consolidation, never by
  proof. All three frames close inside 900px: frame 1 ends on its pager
  with 20 rows, frame 2's §9 shows all nine steps, frame 3 closes on its
  card boundary. `board.json` is byte-identical (sha256 11b06fa7…); every
  number above is unchanged.

- **Round-9 frame fixes (presentation only; model and numbers frozen):**
  the round-8 H9 duel regressed (Set 1 5/10 + 7/10 vs Yuko, Set 2 6/10 +
  5/10 vs First Bell) even though farm-plan went 4-for-4 and the Set 1
  cover won both ballots: evidence/proof visibility flipped to 0-for-4
  because both opponents put evidence tables ON the cover in readable
  panels while our proof was compressed into small cover text or deferred
  to frame 3; readability and polish stayed 0-for-4 and the Set 2 cover
  read as visually busier. Round 9 answers exactly that. (1) Panels 03/04
  become VALUE EVIDENCE and ODDS EVIDENCE tables on the cover: label +
  15.5px gold figure + note rows with hairline rules — sealed-half miss
  3.63× / 3.96×, 128 priced peers · σ 0.869, P25 quote ×0.26 (calib
  ×1.000), struck term 7d growth; blind AUC 0.8486 (Brier 0.1451, PASS
  ≥0.83), walk-forward 0.7272 (Brier 0.2659, PASS ≥0.70), placebo 0.5061
  ± 0.0525 shuffled labels, all758 0.7806 / 0.6663 transparency — every
  figure copied from the payload exactly as frame 3 prints it. Panels
  02/05 take the same row structure (top-5 EV share, median EV, watchlist
  top 20; worst rep/fold, median range, resamples) so the five panels
  read as one system. (2) The integrity strip drops its duplicated
  held-out line for the method line ("10 seeded reps · rank614 gate,
  all758 transparency") and its green is softened; panel widths rebalance
  toward the evidence tables and strip/KPI/top-5 paddings trim 1–2px to
  fund the taller panel row. Farm tangibility, the top-5 strip and the
  formula headline are untouched. All three frames close inside 900px:
  frame 1 ends on its pager (y=896) with 20 rows, frame 2's §9 shows all
  nine steps, frame 3 closes on its card boundary. `board.json` is
  byte-identical (sha256 11b06fa7…); dashboard source 65,218 B, dossier
  text 65,487 B of the 65,536 B cap (headroom 49 B, no file cut);
  dossier.json 1,263,632 B (sha256 a1af2041…), byte-identical across two
  builds. Feature test 32/32 (check 32 is the cover evidence panels);
  kit check at baseline (5 passed / 1 failed transcripts_present / 15
  skipped / 5 at submission).

- **Round-10 frame fixes (presentation only; model and numbers frozen):**
  the round-9 H9 duel passed Set 2 for the first time (7/10 + 7/10 vs
  First Bell) and failed Set 1 by one axis on one judge (6/10 + 7/10 vs
  Yuko); the deciding loss was Judge 1's Set 1 evidence visibility —
  Yuko's cover tables (several model variants) read as more directly
  placed than our denser panels — with readability/polish 0-for-4 and the
  Set 2 cover lost both ballots as visually busier. Round 10 answers
  exactly that. (1) Panel 02 BOARD READING (whose median-EV row
  duplicated a KPI card) becomes **VARIANTS TRIED · 18**: a cover table
  of registry blind AUCs — no encodings 0.7988, category only 0.8382,
  full · ridge 6 0.8456, full · ridge 24 0.8486 SHIPPED — copied from
  the payload registry exactly, so selection pressure sits on the cover
  beside panels 03/04; the top-5 EV-pool share (15.9%) moves into the
  top-5 strip label, and the farm panel gains its plan-basis line
  ($10,000 capital · 12 wk horizon · T-bill carry 4.00%, live with the
  sliders). (2) Evidence rows get air: 17px gold figures (was 15.5),
  12.5px labels, 11.5px notes, wider evidence panels, 10px panel gaps;
  the snapshot block drops its duplicated Ranked / EV-pool rows. (3)
  Board type rises (names 13.6px, slugs/notes 11.5px, header 11px),
  funded by band/KPI/top-5/accounting/toolbar padding trims, never by
  proof. All three frames close inside 900px: frame 1 ends on its
  pager (y=891) with 20 rows, frame 2's §9 shows all nine steps,
  frame 3 closes on its card boundary. `board.json` is byte-identical
  (sha256 11b06fa7…); dashboard source 65,191 B, dossier text 65,460 B
  of the 65,536 B cap (headroom 76 B, no file cut); dossier.json
  1,283,264 B (sha256 fc4d5a40…), byte-identical across two builds.
  Feature test 33/33 (check 33 is the variants table + farm plan
  basis); kit check at baseline (5 passed / 1 failed
  transcripts_present / 15 skipped / 5 at submission).

- **Round-11 note (presentation only; model and board frozen).** After
  the round-10 duel (Set 1 PASS 7+8 vs Yuko, Set 2 FAIL 7+5 vs First
  Bell; farm lost on vault-route specificity — our steps "remain generic
  repetitions of the protocol's 'core action'"; value credibility lost
  to First Bell's two-test term-removal depth; readability/polish
  0-for-4), three fixes. (1) §9 steps + §7 cadence rewritten
  dashboard-side to name the concrete category action per step
  (curated-vault deposit / second tranche / weekly share-price log for
  the #1 Risk Curators case; an 11-group category action map covers the
  board) with filed amounts/triggers; no "core action" text remains.
  The payload's own `farm_steps` are unchanged (`board.json`
  byte-identical), so the dashboard wording is more concrete than the
  exported steps while every figure is the filed plan's. (2) Panel 03
  gains a time-split miss row (3.01×, full model) beside halves miss
  3.63× / 3.96×; card C states two held-out tests (halves pooled 3.81×,
  time-split 3.01×, CV 3.78×) and labels the per-term table as the
  sealed-halves removal test — figures copied from the measurement
  report's shipped row and the payload, verified by feature check 34.
  (3) Type rises across board/panels/detail/model with more air, funded
  by copy trims + source compaction (dashboard 65,191 → 64,557 B);
  cover declutters (shorter tagline, single-line evidence rows).
  Frames close in 900px (pager y=892, §9 bottom y=896, model bottom
  y=890; 20 rows + pager, §9 complete, per-term table in frame).
  Dossier text 64,826 B of 65,536 B (headroom 710 B, no file cut);
  dossier.json 1,290,350 B (sha256 c2ae773c…), byte-identical across
  two builds; feature test 34/34, 0 console errors; kit check baseline
  5/1/15/5.

- **Round-12 note (presentation only; model and board frozen).** After
  the round-11 duel (Set 1 PASS 7+8 vs Yuko again; Set 2 FAIL 7+5 vs
  First Bell again; combined 27 a fourth time; readability/polish
  0-for-4, cover lost both Set 2 ballots — First Bell's "dark,
  high-contrast cover… stronger immediate impression than X's crowded
  opening"), a presentation-first round spends density margin on calm.
  (1) One cohesive dark navy/gold theme across all three frames: the
  cream board/detail/model surfaces become dark cards matching the
  cover, with gold table headers, differentiated verdict pills (Farm
  green · Marginal amber · Skip rose), gold-outline watchlist pills,
  sign-coloured net/hour, dark toolbar controls with a gold active
  chip, and a gold-underline active tab. (2) Cover declutter: the
  eyebrow line is cut, the title rises to 30px in the capture styles,
  KPI figures rise (22px, accent EV 28px), the formula coefficients
  mute behind the 17px gold "EV = odds × P25 quote" headline, the
  accounting legend drops its set-aside tail, and panel evidence
  figures sit at 17.6px gold. (3) Board legibility: names/EV/rank
  15.5px, table 14.4px, verdict chips 12.5px, funded by line-height
  discipline (inherited 1.5 line-heights pinned across KPI subs, tabs,
  chips, pills, kv, farm/range bars) and copy trims, never by proof.
  Frames 2–3 get the same dark calm pass; model card D gains three
  range rows (median range 29 places · 48 resamples · top case #1–#3,
  figures already on the cover) so it no longer ends half-empty.
  Frames close inside 900px (frame 1 pager y=892 with 20 rows, frame 2
  §9 complete, bottom y=893, frame 3 cards bottom y=888; per-term
  table in frame). `board.json` is byte-identical (sha256 11b06fa7…);
  dashboard source 65,108 B, dossier text 65,377 B of the 65,536 B cap
  (headroom 159 B, no file cut); dossier.json 1,288,124 B (sha256
  ee04b030…), byte-identical across two builds; feature test 34/34,
  0 console errors; kit check baseline 5/1/15/5.
