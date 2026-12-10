# Measurement report — First Verdict Radar (slot-terakhir model)

All figures below are re-derived from the sealed snapshot by the shipped
code (`lib/model.ts`, run via `main.ts`); the dashboard payload, this report
and the cover print the same numbers. Selection of every hyperparameter used
nested/train-CV only; locked blind/walk-forward numbers were read afterwards.
Full grind record: `evidence/model-grind-slot-terakhir.md`.

## Value model

Ridge λ3 on 128 priced peers: log10 launch value = 3.61 + 0.43·log10 TVL
+ 0.05·(log10 TVL − 7.5)² + 0.25·young-age hinge + category offset
(shrunk n/(n+32)) → P25 quote (×0.26), calibration ×1.00, residual σ 0.8788.
Chain-count, linear-age and 7d-growth terms were struck: each hurt
out of sample in both held-out tests.

- Walk-forward time-split (fit listed ≤2023, test listed 2024+, n=51):
  median miss **2.412×** — benchmark ≤2.60× **met**.
- Expanding walk-forward: 2.388×. Sealed half-splits: 3.12× / 3.43×
  (pooled 3.315×), printed on the cover beside the WF figure.
- Term ablation (half-split pooled): full 3.312×; without logTVL 4.050×;
  without size-curve 3.507×; without young hinge 3.522×; without category
  offset 3.481× — every kept term passes both held-out tests.

## Odds model

Platt-calibrated ridge logistic (λ = 24) over standardized continuous
features plus train-only target encodings (name word-token k=5, name trigram
k=5, first-chain, category, era, quarter, chain-set; leave-one-out inside
the training fold). Calibration scale+shift from 5-fold out-of-fold logits
inside each training fold. Leak fields (token identity, symbol, market cap)
are banned as features.

- Blind protocol, rankable universe (10 frozen stratified repetitions):
  AUC **0.8492**, Brier **0.1453**.
- Walk-forward, rankable universe: AUC **0.7290**, WF Brier **0.2441** —
  benchmark WF Brier ≤0.22 **not met**, stated on the cover. ~45 variants
  were tried; the walk-forward AUC ceiling of this feature family is ≈0.73
  (best 0.7312), driven by the era prevalence shift (2024 fold prevalence
  0.706, 2025+ fold 0.436).
- All-758 transparency universe: blind 0.7910, walk-forward 0.6705.
- Placebo (shuffled train labels, refit): AUC 0.5057 ± 0.0526, at chance.

## Board

EV = launch odds × P25 value quote; board ranked by EV, strictly
descending; `implied_value_usd` == `expected_value_usd` on all 198 rows,
fitted P25–P75 range beside each row, 9 farm steps per case.

| Rank | Protocol | EV |
| --- | --- | --- |
| 1 | Steakhouse Financial | $7,530,137 |
| 2 | Sentora Curator | $5,973,386 |
| 3 | USDD | $4,606,939 |
| 4 | Polymarket International | $4,200,246 |
| 5 | Defi Saver Asset Management | $3,810,813 |

Median EV **$518,322** (standard median: mean of ranks 99/100,
$518,283 and $518,360). EV pool **$164,066,787**.

## Farm verdicts

$10,000 capital, 12-week horizon, T-bill carry 4.00% annual; bars
Farm ≥ $25/hr, Marginal ≥ $0/hr: **23 Farm now / 110 Marginal / 65 Skip**,
best MetalX Swap $75.90/hr net. Sensitivity (Farm/Marginal/Skip,
recomputed from this board): $5k no-carry bars $30/$8 → 4/52/142;
$10k + carry bars $30/$8 → 18/54/126; shipped $10k + carry bars $25/$0 →
23/110/65.

## Ledger

416 already tokened + 198 ranked + 144 set aside = 758; watchlist 40/40;
two runs byte-identical.
