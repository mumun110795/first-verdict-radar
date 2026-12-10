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

- **Implied value** = P25 quote of a fitted log-linear peer model (128 live
  protocols with a recorded market cap; residual σ 0.835 log10; two sealed
  held-out tests miss by a median 4.23× / 4.10×) × **calibrated launch odds**
  from a ridge logistic model (λ = 6) over TVL, chains, age, growth, name shape
  and train-only target encodings. The leak fields — token identity, symbol,
  market cap — are banned as features and shown REJECTED on the model tab.
- **Measurement, both universes, on the record.** Locked blind protocol (A)
  (10 frozen stratified repetitions): rank614 AUC **0.8456 ± 0.0149**, locked
  walk-forward **0.7267** — both clear the gate bars (0.83 / 0.70). The same
  model on all758 reads 0.7802 / 0.6603 and is printed for transparency. The
  candidate registry lists every design family measured, shipped or not.
- **Farm verdicts** — Farm now / Marginal / Skip — are priced from a per-case
  cost model (hours, fixed and weekly costs, a $3,000 allocation cap) with
  exactly **9 costed steps per case**, all generated from a single source of
  truth shared by `board.json` and the dashboard. The farmer-share and horizon
  sliders re-price every verdict live; a plan cap builds a funded shortlist.

## The dashboard

A static, no-network court docket: dark ink header with the snapshot block,
six KPI cards, a green integrity strip, the implied-value formula with its
fitted coefficients, the segmented 416/198/144 accounting bar, four tabs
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
built dashboard; `tools/feature-test.mjs` functionally tests all 16 mandatory
features against independently recomputed expectations. Reports live in
`evidence/`.

## License

MIT — see `LICENSE`.
