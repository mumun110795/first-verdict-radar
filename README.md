# First Verdict Radar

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

- **Expected value (EV)** = P25 quote of a fitted log-linear peer model (128 live
  protocols with a recorded market cap; residual σ 0.8685 log10; two sealed
  held-out tests miss by a median 3.635× / 3.956×; the 7d-growth term was
  struck by the gate v1.6 grind and the category offsets are shrunk n/(n+16))
  × **calibrated launch odds** from a ridge logistic model (λ = 24, chosen by
  nested/train-CV only) over TVL, chains, age, growth, name shape and
  train-only target encodings. The leak fields — token identity, symbol,
  market cap — are banned as features and shown REJECTED on the model tab.
  The board ranks by EV, strictly descending; `board.json`'s
  `implied_value_usd` carries the row's EV (the field name is the kit's
  schema). Median EV $524,126; EV pool $179,121,459.
- **Measurement, both universes, on the record.** Locked blind protocol (A)
  (10 frozen stratified repetitions): rank614 AUC **0.8486 ± 0.0136**, locked
  walk-forward **0.7272** — both clear the gate bars (0.83 / 0.70). The same
  model on all758 reads 0.7806 / 0.6663 and is printed for transparency. The
  candidate registry lists every design family measured, shipped or not, and
  the measurement report discloses the full grind tables and the selection
  rules that chose the shipped configurations.
- **Farm verdicts** — Farm now / Marginal / Skip, bars Farm ≥ $25/hr and
  Marginal ≥ $0/hr (gate v1.6.1) — are priced from a per-case cost model on
  a $10,000 capital base over 12 weeks with a T-bill carry charge at 4.00%
  annual: share = capital ÷ TVL, expected reward = odds × share × P25 quote,
  net = reward − cash cost − carry. Exactly **9 costed steps per case**, all
  generated from a single source of truth shared by `board.json` and the
  dashboard. The capital and horizon sliders re-price every verdict live; a
  plan cap builds a funded shortlist (each case commits its capital plus its
  cash cost). At the default plan: 14 Farm now / 120 Marginal / 64 Skip.

## The dashboard

A static, no-network court docket: dark ink header with the snapshot block,
six KPI cards, a green integrity strip, the expected-value (EV) formula with
its fitted coefficients, the segmented 416/198/144 accounting bar, four tabs
(Board / Ledger / Live tokens / Model & validation), verdict chips, tier /
category / chain filters, search, five sort orders, CSV + JSON export of the
full filtered set, and pagination (20 per page) above **and** below the board.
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
built dashboard; `tools/feature-test.mjs` functionally tests all 27 checks
against independently recomputed expectations. Reports live in
`evidence/`.

## License

MIT — see `LICENSE`.
