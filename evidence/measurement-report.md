# Measurement report — First Verdict Radar

Model: ridge logistic (IRLS, λ = 24, intercept unpenalized, 40 iterations) over
11 standardized continuous features plus train-only target encodings
(category k=10, name word-token k=20, name trigram k=20, listing era k=10,
listing quarter k=15, chain-set k=10; leave-one-out inside the training fold,
log-odds form) and one-hot category indicators. Calibration: intercept shift
chosen by Brier grid search on 5-fold out-of-fold logits — the search selected
a shift of **0.00**, so the shipped odds are the raw fitted probabilities.
λ = 24 was settled by the gate v1.6 grind below; the round-4 ship ran λ = 6.

Label: a protocol counts as launched when the snapshot records a token for it
(gecko_id or symbol present — the two positive sets are identical on this
snapshot: 416 positives of 758).

Banned as features (leak / mcap-adjacent): gecko_id, token symbol, market cap,
has-mcap. None is read by the odds model.

## Gate v1.6 odds grind — how λ = 24 was chosen

Selection protocol, fixed before any locked number was read
(`tools/grind-odds.ts`, reproducible from the frozen snapshot):

- **WF-selection score:** pooled AUC on inner expanding-window folds whose
  test windows are 2022 and 2023 — both strictly inside the locked
  walk-forward's training era, so no locked WF test row (2024 onward) is ever
  scored for selection. Rank614 universe.
- **Blind-guard score:** for every locked repetition, 5-fold CV by
  fnv1a(slug) % 5 inside that repetition's TRAIN rows only (rank614); the
  locked test rows are never touched for selection.
- **Eligibility:** blind-guard no worse than the shipped config's guard
  − 0.003, AND WF-selection better than the shipped config's by more than
  +0.002. Among eligible candidates the highest WF-selection wins.

The shipped round-4 config (λ = 6) scored wfSel 0.6744, guard 0.8641.
**Winner: ridge 24** — wfSel **0.6819**, guard **0.8670** — the only eligible
candidate. Locked numbers, measured once per candidate on the locked blind
(A) and walk-forward protocols, both universes:

| Candidate | WF-sel | Guard | Blind 614 | WF 614 | Blind 758 | WF 758 | Eligible |
| --- | --- | --- | --- | --- | --- | --- | --- |
| shipped λ6: full encodings, LOO, log-odds | 0.6744 | 0.8641 | 0.8456 | 0.7267 | 0.7802 | 0.6603 | — |
| ridge 1 | 0.6433 | 0.8555 | 0.8396 | 0.7120 | 0.7777 | 0.6516 | no |
| ridge 2 | 0.6483 | 0.8594 | 0.8425 | 0.7174 | 0.7789 | 0.6546 | no |
| ridge 3 | 0.6475 | 0.8614 | 0.8435 | 0.7210 | 0.7794 | 0.6564 | no |
| ridge 12 | 0.6546 | 0.8664 | 0.8474 | 0.7283 | 0.7807 | 0.6638 | no |
| **ridge 24** | **0.6819** | **0.8670** | **0.8486** | **0.7272** | **0.7806** | **0.6663** | **yes** |
| category encoding + indicators, λ6 | 0.6042 | 0.8515 | 0.8394 | 0.7128 | 0.7718 | 0.6620 | no |
| category encoding only, λ6 | 0.6092 | 0.8535 | 0.8382 | 0.7165 | 0.7643 | 0.6636 | no |
| no encodings + indicators, λ6 | 0.6176 | 0.8359 | 0.8252 | 0.7122 | 0.7688 | 0.6528 | no |
| continuous base only, λ6 | 0.6168 | 0.8121 | 0.7988 | 0.7073 | 0.7275 | 0.6261 | no |
| drop era + quarter encodings, λ6 | 0.6109 | 0.8649 | 0.8448 | 0.7226 | 0.7817 | 0.6779 | no |
| drop name + trigram encodings, λ6 | 0.6752 | 0.8529 | 0.8380 | 0.7123 | 0.7708 | 0.6526 | no |
| drop chain-set encoding, λ6 | 0.6735 | 0.8648 | 0.8468 | 0.7323 | 0.7815 | 0.6593 | no |
| recency half-life 3y, λ6 | 0.6521 | 0.8655 | 0.8460 | 0.7288 | 0.7791 | 0.6626 | no |
| recency half-life 1.5y, λ6 | 0.6416 | 0.8656 | 0.8453 | 0.7253 | 0.7766 | 0.6643 | no |
| drop era + quarter encodings, λ3 | 0.6244 | 0.8622 | 0.8436 | 0.7193 | 0.7825 | 0.6732 | no |

**Selection-bias disclosure:** 16 candidates were tried; selection used only
the nested/train-CV scores above, never the locked numbers. The locked gain
from the switch is small and is reported as-is: blind rank614 0.8456 →
**0.8486**, WF rank614 0.7267 → **0.7272** (all758 0.7802 → 0.7806,
0.6603 → 0.6663). Two candidates beat the winner on a locked number alone
and were NOT taken: drop chain-set encoding has the highest locked WF
(0.7323) but its WF-selection (0.6735) does not clear shipped + 0.002 —
switching to it would be test-split peeking. Ridge 12 has locked WF 0.7283
but WF-selection 0.6546, below shipped. A post-hoc re-run of the harness
from the new λ = 24 baseline (every non-λ candidate then runs at λ = 24)
selects nothing further and is not a selection round.

## Locked blind protocol (A)

Frozen split file `evidence/blind-splits.json`
(sha256 239e8efe44042fd6ffa59a32aa68d010060f8dad48e6dbfeda8f4772f7b35a4e):
repeated stratified 60/40 splits ×10, seeds 20261210–20261219, stratified by
label × listing era, group-aware on versioned name families.

### rank614 (gate universe: 416 live + 198 ranked)

- Mean AUC **0.8486** ± 0.0136 SD — bar 0.83 → **PASS**
- Per-repetition AUC: 0.8339, 0.8511, 0.8500, 0.8288, 0.8432, 0.8450, 0.8471,
  0.8761, 0.8463, 0.8644 (min 0.8288, max 0.8761)
- Mean Brier 0.1451

### all758 (transparency)

- Mean AUC 0.7806 ± 0.0146, min 0.7654, max 0.8162, mean Brier 0.1892
- Per-repetition AUC: 0.7746, 0.7853, 0.7737, 0.7884, 0.7654, 0.7827, 0.7689,
  0.7804, 0.7706, 0.8162

## Locked walk-forward protocol

Expanding window with the frozen boundaries (train ≤ 2023-12-31 → test 2024;
train ≤ 2024-12-31 → test 2025-01-11..13; train ≤ 2025-01-13 → test ≥
2025-01-23, 10-day embargo). Protocols without a recorded listing date (96 of
614; 113 of 758) sit out the walk-forward.

### rank614

- Pooled AUC **0.7272** — bar 0.70 → **PASS**; pooled Brier 0.2659; n = 369
- WF1 (test 2024): AUC 0.5365, n = 109
- WF2 (test 2025-01-11..13): n = 1 — no AUC (a single test case cannot be ranked)
- WF3 (test from 2025-01-23): AUC 0.7155, n = 259

### all758

- Pooled AUC 0.6663, Brier 0.2647, n = 469
- WF1: 0.5775 (n = 150) · WF2: n/a (n = 1) · WF3: 0.6873 (n = 318)

## Label-shuffle placebo (rank614)

The blind protocol re-run with the training labels destroyed: for each of
the 10 locked repetitions, the (symbol, gecko_id) pairs of the training rows
were permuted among themselves (seeded mulberry32, seed = rep seed + 7919;
the label count is preserved exactly), the full shipped pipeline — design,
target encodings, ridge fit — was rebuilt on the shuffled labels, and the
result scored against the test rows' true labels.

- Per-repetition AUC: 0.454, 0.522, 0.471, 0.584, 0.551, 0.499, 0.544, 0.453,
  0.553, 0.428
- Mean AUC **0.5061** ± 0.0525 — at chance (0.50), against 0.8486 on the true
  labels. The pipeline finds no signal in shuffled labels; the blind score
  is not a leak artifact. The cover's Token Odds panel prints this result.

## Worst block

- Worst blind repetition across both universes: 0.7654
- Worst walk-forward fold: 0.5365 (WF1 — the earliest fold, where the court
  knows least)

## Candidate registry (selection on the record)

The dashboard's Model & validation tab (card F) lists every design family
the build measured, shipped or not — the six round-4 families plus the
gate v1.6 grind families. The shipped design is the one whose numbers appear
on the cover: full encodings, leave-one-out, log-odds form, ridge 24
(blind all758 0.7806, blind rank614 0.8486).

## Value model

OLS log-linear fit on the 128 priced peers (live, market cap > 0):
log10 value = 3.1593 + 0.5042·log10 TVL + 0.1554·log10(1+chains) − 0.0348·age
+ 0.0000·7d growth (struck — see the grind below) + category offset (shrunk
n/(n+16), capped ±0.75). Residual σ = 0.8685 log10. Quotes sit at P25;
calibration factor = clamp of the held-out median ratio to [0.5, 1] = 1.0000.
Two sealed half-split held-out tests: median miss 3.635× and 3.956×.

Term-removal test, computed on the pooled held-out predictions of both
halves (one aggregation for the reference and for every row): the full
model's pooled median miss is 3.812×. Refitting with one term struck:
log10 TVL 4.312× (×1.13 of full), log10 chains 3.766× (×0.99), age 3.817×
(×1.00), category offset 3.705× (×0.97). The 7d-growth term has no removal
row: the shipped fit never carries it — the gate v1.6 grind struck it
before fitting, and the dashboard's Model tab says so next to the table.

### Gate v1.6 value grind — how the growth term was struck

Selection protocol, fixed in advance (`tools/grind-value.ts`): 5-fold
cross-validation over the 128 priced peers (folds by fnv1a(slug) % 5, the
same assignment the calibration uses); pooled median miss of the out-of-fold
predictions. The winner is the lowest CV miss; the shipped configuration
stands unless a candidate's CV miss is strictly lower. Every candidate is
also reported on the sealed half-split pooled miss and on a time-split miss
(fit on peers listed up to 2023-12-31, scored on peers listed later; 44
train / 51 test) — the value model's walk-forward evidence.

| Candidate | CV miss (selection) | Half-split pooled | Half 1 | Half 2 | Time-split miss |
| --- | --- | --- | --- | --- | --- |
| shipped: all terms, shrink 8, cap ±0.75 | 3.947× | 4.179× | 4.226× | 4.102× | 4.150× |
| drop 7d growth | 4.035× | 3.560× | 3.533× | 4.085× | 3.365× |
| drop age | 3.883× | 4.549× | 4.705× | 4.087× | 3.757× |
| drop age + 7d growth | 4.013× | 3.539× | 3.369× | 4.106× | 3.404× |
| drop log10 chains | 4.137× | 4.069× | 4.258× | 3.761× | 3.429× |
| drop 7d growth + log10 chains | 4.144× | 3.536× | 3.575× | 3.497× | 3.323× |
| shrink 16 | 3.889× | 4.452× | 4.454× | 4.227× | 3.891× |
| shrink 4 | 3.941× | 3.989× | 4.005× | 3.972× | 4.080× |
| offset cap ±0.50 | 3.947× | 4.179× | 4.226× | 4.102× | 4.150× |
| **drop 7d growth, shrink 16** | **3.781×** | **3.812×** | **3.635×** | **3.956×** | **3.007×** |

**CV winner: drop 7d growth with offset shrink 16 (3.781× vs shipped
3.947×)** — and the sealed half-split (3.812× vs 4.179×) and time-split
(3.007× vs 4.150×) protocols corroborate it; all three agree. Note the
tension the table keeps visible: dropping growth alone has the best
half-split (3.560×) but a worse CV (4.035×) than shipped, so the
combination with shrink 16 — not growth alone — is what ships.

**Selection-bias disclosure:** 10 candidates were tried; selection used the
CV score only. A post-hoc re-run of the harness from the new baseline
finds one further CV improvement — dropping age as well (CV 3.743×) — which
was NOT adopted: its half-split (4.453×) and time-split (3.939×) are both
worse than the shipped configuration's (3.812× / 3.007×), and the grind was
a single locked round — re-selecting on the same folds would compound
selection bias.

Case derivation: every board row's case file (§1) carries the model's own
term-by-term waterfall for that case — each term with the actual input the
protocol fed it and its exact log10 contribution, summing to the row's P25
quote. For the #1 case (Steakhouse Financial): baseline +3.1593, TVL +4.7597
($2,753,981,495), chains +0.1677 (11 chains), age −0.0517 (1.5 years),
7d growth +0.0000 (struck by the grind), category offset +0.0537 (Risk
Curators), P25 quote −0.5858, calibration +0.0000 → log10 7.5027 →
$31,822,995, × odds 0.24329 = $7,742,059 EV. (Terms are shown at 4 dp; the
total is the model's own logP25.)

## Expected value (EV) — the board's ranking key

Since gate v1.6 the board ranks by **EV = launch odds × P25 launch-value
quote**, strictly descending:

- **Launch-value quote:** the value model's P25 — the 25th percentile of the
  peer-fitted log-linear launch value (fit on the 128 priced peers): what the
  protocol's token would be worth at launch, quoted conservatively.
- **Launch odds:** this entry's own calibrated ridge-logistic probability
  that a protocol records a token — the frozen snapshot's launch label —
  fitted on the sealed snapshot and measured under the locked blind (A) and
  walk-forward protocols above. No external or rival figure enters either
  factor; both are re-derived from the snapshot and the model code in this
  repository on every run.
- **Horizon:** the odds are the snapshot's calibrated launch probability;
  the farm plan underwrites them over a 12-week horizon on a $10,000 capital
  base (below).

`board.json`'s `implied_value_usd` field carries the row's EV in whole
dollars (the field name is the kit's schema; its content is EV).

Top 5 by EV:

| Rank | Protocol | EV | Odds | P25 quote | TVL |
| --- | --- | --- | --- | --- | --- |
| 1 | Steakhouse Financial | $7,742,059 | 24.33% | $31,822,995 | $2,753,981,495 |
| 2 | Veda | $6,204,223 | 35.23% | $17,613,067 | $1,563,415,482 |
| 3 | Defi Saver Asset Management | $5,179,472 | 74.35% | $6,966,613 | $276,366,296 |
| 4 | Polymarket International | $4,789,761 | 60.52% | $7,914,802 | $320,193,439 |
| 5 | USDD | $4,585,221 | 38.12% | $12,027,066 | $1,055,793,606 |

Median EV $524,126; EV pool (sum of all 198 EVs) $179,121,459.

## Farm economics — gate v1.6 re-base, gate v1.6.1 bars

The farm plan's basis since gate v1.6: **$10,000 of working capital per
case, a 12-week horizon, and a T-bill carry charge at 4.00% annualised**
(capital × 4.00% × weeks/52). The fee schedule is unchanged from the first
build (setup $9 + $6 per extra chain + $10 bridge fee where a bridge is
needed; weekly $0.90 + $0.20 per extra chain; hours priced the same way).
For one case: share = capital ÷ TVL; expected reward = odds × share × P25
quote; net = reward − cash cost − carry; the verdict reads net dollars per
hour of upkeep. The plan cap shortlist commits capital + cash cost per case.

Verdict bars since gate v1.6.1 (Yua seq 9681): **Farm now at $25 net per
hour or better, Marginal at $0 or better** — a case that does not lose money
is Marginal. Shipped counts at the default plan: **14 Farm now / 120
Marginal / 64 Skip**. Best net per hour on the board: MetalX Swap, $61.28.

For the #1 case (Steakhouse Financial) at the default plan: capital
$10,000; share 0.0004% of a $2,753,981,495 TVL; reward base $115.55;
expected reward $28.11; cash cost $103.80; T-bill carry $92.31; net
−$168.00 (−$3.74/hour) → **Skip**. Break-even odds 169.71% — above 100%,
so no feasible launch odds break even on this case; the reward covers
0.14× cost and carry. The board ranks by EV and the farm plan prices a
fixed $10,000 position: the two can and do diverge, and the case file
prints both.

### Farm-bar sensitivity — the bar change on the record

Gate v1.6.1 moved the bars from Farm ≥ $30/hr, Marginal ≥ $8/hr to Farm ≥
$25/hr, Marginal ≥ $0/hr. The sensitivity below is recomputed from the
frozen snapshot and the deposited model code; Yua's seq 9681 figures are
quoted as reported, side by side, so the bar change stays transparent
rather than hidden.

| Basis | Bars | Recomputed Farm / Marginal / Skip | Yua seq 9681, as reported |
| --- | --- | --- | --- |
| Old basis: $5,000 capital, 12 weeks, no T-bill carry | $30 / $8 | 2 / 46 / 150 | 11 / 29 / 158 |
| Re-base + carry: $10,000, 12 weeks, T-bill carry | $30 / $8 | 10 / 59 / 129 | Marginal 4 (Marginal only reported) |
| Re-base + carry: $10,000, 12 weeks, T-bill carry | $25 / $0 | 14 / 120 / 64 | 11 / 14 / 173 |

**The recomputation does not match Yua's rows.** The recomputed counts
were grid-checked across capital ($1,000–$20,000), horizon (8–52 weeks)
and carry on/off, on both the round-4 model and the gate v1.6 model, and
also under the pre-v1.6 share-capped farm definition — no variant
reproduces Yua's figures. The board ships the recomputed counts; Yua's
rows stay visible above, quoted as reported, so the discrepancy is on the
record rather than hidden. The cover's farm panel prints the compact form
of this table, and the Model tab carries it in full.

## Determinism

Two full runs of `main.ts` produce byte-identical `board.json`
(sha256 11b06fa7e9d48588e87caa547b576d7e646aa5991eee9e02e5d3b711f1e39466)
and byte-identical `dossier.json`
(sha256 85508d7af47e82f3435a4395265674429e4a918006b99e2002f574609ae81ebb).
Board.json is 341,214 B; dossier.json is 1,186,712 B (cap 1,572,864 B);
the dossier text is 64,551 B of the 65,536 B cap, with no file cut.

## Round-5 addendum (frame fixes; presentation only)

After the round-4 H9 duel (FAIL: 5/7 vs Yuko, 4/4 vs First Bell), a
presentation-only round fixed the three defects the ballots named — the
§9 farm plan cropped at frame 2's bottom edge, the one-peer §6 exhibit,
and flat small type — without touching the model, the data payload or
any number. `board.json` is unchanged (sha256 11b06fa7… above). The
rebuilt dossier.json is 1,219,726 B (sha256
d08583ce01478b2b96bcffddd95837bd4b854978849ca70838a162dc2076590d),
byte-identical across two runs; its text is 65,502 B of the 65,536 B
cap, no file cut. Details: `VALIDATION.md`, round-5 note.

## Round-6 addendum (legibility; presentation only)

After the round-5 H9 duel (Set 1 PASS 7/10 + 8/10 vs Yuko; Set 2 FAIL
7/10 + 4/10 vs First Bell), a presentation-only legibility round
answered the one deficit all four ballots still named — readability and
visual polish — and Judge 2's Set-2 farm-plan call, which turned on the
opponent's reward-vs-cost bars being immediately legible against
economics in small print. §7 gained scaled reward-vs-cost bars and a
one-line decision rule; the capture styles raised type across all three
frames (cover panels 12.1px, board table 13px, case text 12px, model
tables 12.6px) and grouped the cover into ruled bands. The space came
from trimming redundant prose and dashboard comments, never proof.
`board.json` is unchanged (sha256 11b06fa7… above). The rebuilt
dossier.json is 1,258,707 B (sha256
d051ab07905eaf135bfa70c4b65b8e14e4d069cc5b9fa81236ef97dca1d0b666),
byte-identical across two runs; its text is 65,314 B of the 65,536 B
cap, no file cut. Details: `VALIDATION.md`, round-6 note.

## Round-8 addendum (frame fixes; presentation only)

After the round-7 H9 duel (Set 1 PASS 7/10 + 7/10 vs Yuko; Set 2 FAIL
6/10 + 7/10 vs First Bell — farm-plan tangibility, cover first impression
and readability the deciding losses), a presentation-only round answered
those three axes without touching the model, the data payload or any
number. §7 gained a campaign strip derived arithmetically from the filed
cost model (operator time 44.9 hrs = 15.5 setup + 2.45×12 wk; pool share
0.00036% = $10,000 ÷ $2,753,981,495 TVL; weekly upkeep 2.45 hrs + $2.90
fees; cadence Wk 1 setup · Wks 2–11 repeat + log · Wk 12 close, extend
≤14d only if net/hr > $0), the cover gained a top-5 EV strip and a gold
"EV = odds × P25 quote" formula headline, and the dense-exhibit type
floors rose to 11.5px. `board.json` is unchanged (sha256 11b06fa7…
above). The rebuilt dossier.json is 1,252,437 B (sha256
61365cad14273197b1fe64449b0a92da628afeb0932ebbab3e5aff48f39428c5),
byte-identical across two runs; its text is 65,488 B of the 65,536 B cap
(headroom 48 B), no file cut. Details: `VALIDATION.md`, round-8 note.

## Round-9 addendum (frame fixes; presentation only)

After the round-8 H9 duel regressed (Set 1 5/10 + 7/10 vs Yuko; Set 2
6/10 + 5/10 vs First Bell — farm-plan 4-for-4 and the Set 1 cover won,
but evidence/proof visibility flipped to 0-for-4, readability and polish
0-for-4, Set 2 cover lost both), a presentation-only round put the proof
on the cover. Panels 03/04 are now VALUE EVIDENCE and ODDS EVIDENCE
tables (label + 15.5px gold figure + note, hairline rows): sealed-half
miss 3.63× / 3.96×, 128 priced peers · σ 0.869, P25 quote ×0.26 (calib
×1.000), struck term 7d growth; blind AUC 0.8486 (Brier 0.1451, PASS
≥0.83), walk-forward 0.7272 (Brier 0.2659, PASS ≥0.70), placebo 0.5061
± 0.0525, all758 0.7806 / 0.6663 — copied from the payload exactly as
frame 3 prints them, no number recomputed or re-rounded. Panels 02/05
take the same row structure; the integrity strip trades its duplicated
held-out line for the method line (10 seeded reps · rank614 gate, all758
transparency) under a softened green; panel widths rebalance toward the
evidence tables and cover paddings trim 1–2px to fund the taller panel
row (frame 1 pager closes at y=896, 20 rows). Farm tangibility, top-5
strip and formula headline untouched. `board.json` is unchanged (sha256
11b06fa7… above). The rebuilt dossier.json is 1,263,632 B (sha256
a1af204156a81a1d20c40f9cf13eb26bf7cde7cc6a80e9a173a15474dce1301b),
byte-identical across two runs; its text is 65,487 B of the 65,536 B cap
(headroom 49 B), no file cut. Details: `VALIDATION.md`, round-9 note.

## Round-10 addendum (frame fixes; presentation only)

After the round-9 H9 duel (Set 1 6/10 + 7/10 vs Yuko — FAIL by one
axis on one judge; Set 2 7/10 + 7/10 vs First Bell — first Set 2 pass;
overall preference 4-for-4, evidence recovered to 3-for-4, readability
and polish 0-for-4), a presentation-only round made the cover evidence
read as directly placed tables. Panel 02 becomes VARIANTS TRIED · 18
(registry blind AUCs: no encodings 0.7988, category only 0.8382, full
· ridge 6 0.8456, full · ridge 24 0.8486 SHIPPED — copied from the
payload exactly); evidence rows rise to 17px figures with 12.5px
labels and 11.5px notes in wider panels; the snapshot block drops its
duplicated Ranked / EV-pool rows; the farm panel prints its plan
basis ($10,000 · 12 wk · T-bill carry 4.00%); board type rises,
funded by padding trims. Frame 1 pager closes at y=891 with 20 rows.
`board.json` is unchanged (sha256 11b06fa7… above). The rebuilt
dossier.json is 1,283,264 B (sha256
fc4d5a40440e0db9994a3156766ab614d13526cd2de464362512fd3fe0616cea),
byte-identical across two runs; its text is 65,460 B of the 65,536 B
cap (headroom 76 B), no file cut. Details: `VALIDATION.md`, round-10
note.

## Round-11 addendum (frame fixes; presentation only)

After the round-10 H9 duel (Set 1 7/10 + 8/10 vs Yuko — PASS, strongest
yet; Set 2 7/10 + 5/10 vs First Bell — FAIL; readability/polish 0-for-4
again), a presentation-only round answers the two named Set 2 gaps.
(1) Farm step specificity: the nine §9 steps and the §7 cadence now name
the concrete operator action for the case's category (for the #1 Risk
Curators case: flagship curated-vault deposit, second tranche in a
different strategy with APY + exit queue noted, weekly share-price/APY/
balance log, rewards claimed only when they beat gas, +24h re-verify,
token-announcement reprice trigger, close/extend rule) with the filed
amounts and triggers ($10,000 capital, cash budget, T-bill carry, net,
extend ≤14d only if net/hr > $0) — no generic "core action" remains.
Wording only, dashboard-side; every number is the filed plan's.
(2) Value term-removal depth: panel 03 and frame-3 card C now present
two distinct held-out tests of the full model — sealed halves pooled
3.81× (3.63× / 3.96×) and time-split 3.01× (fit ≤2023), CV 3.78×
corroborating — with the per-term removal table labelled as the sealed-
halves test (log10 TVL 4.31× ×1.13 · log10 chains 3.77× ×0.99 · age
3.82× ×1.00 · category offset 3.71× ×0.97), figures copied from the
shipped row above and the payload exactly. (3) Readability/polish:
board, panel, detail and model type rise again with more air, funded by
copy trims and source compaction (nested shot-mode CSS, grouped
declarations, helper extraction); the cover top region declutters
(shorter tagline, single-line evidence rows). Frames close inside
900px: frame 1 pager y=892 with 20 rows, frame 2 §9 complete (bottom
y=896), frame 3 cards bottom y=890. `board.json` is byte-identical
(sha256 11b06fa7…); dashboard source 64,557 B, dossier text 64,826 B of
the 65,536 B cap (headroom 710 B, no file cut); dossier.json 1,290,350 B
(sha256 c2ae773c…), byte-identical across two builds. Feature test
34/34 (check 34 is step specificity + two-test term-removal); kit check
at baseline (5 passed / 1 failed transcripts_present / 15 skipped / 5
at submission). Details: `VALIDATION.md`, round-11 note.

## Round-12 addendum (presentation only; dark cohesion + cover calm)

After the round-11 H9 duel (Set 1 7/10 + 8/10 vs Yuko — PASS again;
Set 2 7/10 + 5/10 vs First Bell — FAIL again; combined 27 a fourth
time; every substance axis 4-for-4, readability/polish 0-for-4, cover
lost both Set 2 ballots to First Bell's dark, high-contrast,
immediately legible opening), a presentation-first round spends
density margin on calm. (1) One cohesive dark navy/gold theme across
all three frames — the cream board, toolbar, detail and model
surfaces become dark cards matching the cover; verdict pills
differentiate by colour (Farm green · Marginal amber · Skip rose),
watchlist pills go gold-outline, net/hour is sign-coloured, the
active filter chip and tab underline go gold. (2) Cover declutter:
eyebrow cut, capture title 30px, KPI figures 22px (accent EV 28px),
formula coefficients muted behind the 17px gold EV headline,
accounting legend tail cut, evidence figures 17.6px gold. (3) Board
type rises (names/EV/rank 15.5px, table 14.4px) funded by pinning
inherited 1.5 line-heights and by copy trims, never by proof; model
card D gains median-range / resamples / top-case rows (figures
already printed on the cover) so it no longer ends half-empty.
Frames close inside 900px: frame 1 pager y=892 with 20 rows, frame 2
§9 complete (bottom y=893), frame 3 cards bottom y=888, per-term
table in frame. `board.json` is byte-identical (sha256 11b06fa7…);
dashboard source 65,108 B, dossier text 65,377 B of the 65,536 B cap
(headroom 159 B, no file cut); dossier.json 1,288,124 B (sha256
ee04b030…), byte-identical across two builds. Feature test 34/34,
0 console errors; kit check at baseline (5 passed / 1 failed
transcripts_present / 15 skipped / 5 at submission). Details:
`VALIDATION.md`, round-12 note.
