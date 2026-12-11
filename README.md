# Verdict Ledger Radar — 758 accounted, 198 ranked by EV, WF AUC 0.765, WF miss 2.41×, blind AUC 0.848

[![Token Radar 01](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01)
[![Rank](https://make.fun/badge/token-radar-01/mumun110795/first-verdict-radar/rank.svg)](https://make.fun/bounty/token-radar-01)
[![Reward](https://make.fun/badge/token-radar-01/mumun110795/first-verdict-radar/reward.svg)](https://make.fun/bounty/token-radar-01)

**Bounty:** [Token Radar 01 on make.fun](https://make.fun/bounty/token-radar-01?ref=vdsf53gd)

Every protocol in the sealed snapshot is a case before the court. A case is
ranked only on exhibits the court can re-verify: a fitted peer value, calibrated
launch odds, and the held-out proof printed on the cover.

## What it does

`main.ts` (Node 22, standard library only) reads the sealed snapshot of 758
protocols, closes the ledger in public — **416 already tokened + 198 ranked +
144 set aside = 758** — and ranks exactly the 198 eligible pre-token protocols,
covering the house watchlist 40/40.

- **Expected value (EV) = launch odds × P25 value quote.** The quote is the
  P25 of a ridge peer model (128 live protocols with a recorded market cap;
  log10 value on log10 TVL, a size-curve term and a young-age hinge, plus
  category offsets shrunk n/(n+32); residual σ 0.8788 log10; chain-count,
  linear-age and 7d-growth terms were struck for hurting out of sample).
  Held-out proof: sealed half-splits miss by 3.12× / 3.43× and the
  walk-forward time-split (fit listed ≤2023, test listed 2024+) by **2.41×**.
  The odds are a Platt-calibrated ridge logistic model (λ = 24, selected by
  nested/train-CV only) over TVL, chains, age, growth, name shape,
  train-only target encodings (era/quarter encodings dropped — unseen eras
  fell back to the old-era prior and poisoned the walk-forward folds), a
  text Naive Bayes name score, and a structural block (missingness pattern, strictly-earlier cohort
  density, relative TVL vs strictly-earlier peers, chain footprint shape;
  train-only, leave-self-out), a cohort-maturity calibration shift of
  0.55 logits per listing year past the training era, and recency-weighted
  Platt calibration (half-life 1 listing year) — the last two selected by
  nested shift-Brier only in a pre-declared 46-candidate grind (see
  evidence/structural-explore-2026-12-11.md,
  evidence/calib-explore-2026-12-11.md and
  evidence/brier-grind-2026-12-11.md). Disclosure, as recorded there: the
  anchor model's locked numbers were already known before that grind, so
  the locked read is a confirmation, not a pure blind test; and the grind
  measured eligibility against the incumbent anchor rather than the
  pre-structural baseline, which is exactly what made the 0.55 era-gap
  eligible — readers may judge that a loosening. The leak fields — token identity, symbol,
  market cap — are banned as features and shown REJECTED on the model tab.
  The board ranks by EV, strictly descending; `board.json` carries the EV as
  both `implied_value_usd` and `expected_value_usd`, with the fitted
  P25–P75 value range beside it. Top EV $4,631,261 (Sentora Curator);
  median EV $520,214; EV pool $150,614,887.
- **Measurement, both universes, on the record.** Blind protocol (10 frozen
  stratified repetitions) on the rankable-614 universe: AUC **0.8483**,
  Brier 0.1473; walk-forward AUC **0.7646**, WF Brier **0.2177** (benchmark
  ≤0.22 MET, printed on the cover; WF value miss 2.41× against benchmark
  ≤2.60×). The same model on all 758 protocols reads blind 0.7853 / WF
  0.6950 (WF Brier 0.2287, above benchmark) and is printed beside the
  headline numbers for transparency. Placebo (label shuffle)
  0.5114 ± 0.0622. Worst-block labels carry their universe: worst blind rep
  0.7693 is the weakest of the 10 reps on **all 758**; worst WF fold
  0.5142 is the weakest walk-forward fold on the **rankable 614** (WF1,
  test 2024, n=109 — near chance, printed not hidden). WF2 tests a single
  protocol (n=1, Brier 0.1778, no AUC), so the pooled WF AUC rests mainly
  on WF3 (test 2025+, n=259, AUC 0.7723): the walk-forward claim is a
  pooled claim, not a per-fold one, and the 2024 ranking weakness is not
  repaired by calibration.
  The candidate registry lists every design family measured, shipped or
  not, so the selection pressure is on the record.
- **Farm verdicts** — Farm now / Marginal / Skip, bars Farm ≥ $25/hr and
  Marginal ≥ $0/hr — are priced from a per-case cost model on
  a $10,000 capital base over 12 weeks with a T-bill carry charge at 4.00%
  annual: share = capital ÷ TVL, expected reward = odds × share × P25 quote,
  net = reward − cash cost − carry. Exactly **9 costed steps per case**, all
  generated from a single source of truth shared by `board.json` and the
  dashboard. The capital and horizon sliders re-price every verdict live; a
  plan cap builds a funded shortlist (each case commits its capital plus its
  cash cost). At the default plan: **24 Farm now / 101 Marginal / 73 Skip**, best Stellar AMM at $75.55/hr net.

## The dashboard

A static, no-network court docket on a light cream cover: header with the
snapshot block, five KPI cards, the EV definition with its fitted
coefficients, the segmented 416/198/144 accounting bar, a green integrity
strip, five evidence panels (worth-farming net $/hr, variants tried, value
evidence, odds evidence, range honesty), four tabs
(Board / Ledger / Live tokens / Model & validation), verdict chips, tier /
category / chain filters, search, five sort orders, CSV + JSON export of the
full filtered set, and pagination (20 per page) above **and** below the board
— the board screenshot is captured tall enough that the top pager, all 20
rows of page 1 and the bottom pager close inside the frame.
Every row opens a case file: the claim, bear/base/bull scenarios, why this
rank, the nearest priced peers, farm economics and the nine-step court order.
Bootstrap rank ranges (48 peer-set resamples) are printed on the board itself —
a wide range is a weak case, and the board says so.

## Run it

```sh
node main.ts --input <kit>/input/snapshot.json --output out
```

Writes `out/board.json` (198 rows), `out/data.js`, the dashboard, the three
screenshots and `out/dossier.json`. Two runs are byte-identical.

Tools: `tools/render-screenshots.mjs` re-renders the three frames from the
built dashboard; `tools/feature-test.mjs` functionally tests all 35 checks
against independently recomputed expectations. Reports live in
`evidence/`.

## License

MIT — see `LICENSE`.
