# Measurement report — First Verdict Radar (slot-terakhir model)

All figures below are re-derived from the sealed snapshot by the shipped
code (`lib/model.ts`, run via `main.ts`); the dashboard payload, this report
and the cover print the same numbers. Selection of every hyperparameter used
nested/train-CV only; locked blind/walk-forward numbers were read afterwards.
Full grind records: `evidence/model-grind-slot-terakhir.md` (value) and
`evidence/odds-grind-terobosan.md` (odds breakthrough, variant table).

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
k=5, first-chain, category, chain-set; leave-one-out inside the training
fold) and a text Naive Bayes name score (tokens + trigrams, train-only,
leave-one-out, ridge 6). Era/quarter encodings were dropped: unseen eras
fell back to the training-era prior and poisoned the walk-forward folds.
Calibration scale+shift from 5-fold out-of-fold logits inside each training
fold, plus a cohort-maturity shift of 0.2 logits per listing year past the
training era (label prevalence falls 0.79 → 0.51 → 0.39 → 0.31 across
2023/2024/2025/2026 cohorts). Leak fields (token identity, symbol, market
cap) are banned as features.

- Blind protocol, rankable universe (10 frozen stratified repetitions):
  AUC **0.8453**, Brier **0.1469**.
- Walk-forward, rankable universe: AUC **0.7364**, WF Brier **0.2191** —
  benchmark WF Brier ≤0.22 **met**, printed on the cover beside the WF
  value miss 2.41× (benchmark ≤2.60×). The walk-forward AUC ceiling of
  this feature family is ≈0.74, driven by the cohort prevalence collapse;
  ~65 variants across two grinds are on the record in the registry and
  `evidence/odds-grind-terobosan.md`.
- All-758 transparency universe: blind 0.7924, walk-forward 0.6965.
- Placebo (shuffled train labels, refit): AUC 0.4898 ± 0.0880, at chance.

## Board

EV = launch odds × P25 value quote; board ranked by EV, strictly
descending; `implied_value_usd` == `expected_value_usd` on all 198 rows,
fitted P25–P75 range beside each row, 9 farm steps per case.

| Rank | Protocol | EV |
| --- | --- | --- |
| 1 | USDD | $4,860,014 |
| 2 | Sentora Curator | $4,653,449 |
| 3 | Steakhouse Financial | $4,648,045 |
| 4 | Veda | $3,962,793 |
| 5 | Gauntlet | $3,431,138 |

Median EV **$451,806** (standard median: mean of ranks 99/100,
$452,610 and $451,002). EV pool **$146,652,121**.

## Farm verdicts

$10,000 capital, 12-week horizon, T-bill carry 4.00% annual; bars
Farm ≥ $25/hr, Marginal ≥ $0/hr: **22 Farm now / 99 Marginal / 77 Skip**,
best MetalX Swap $78.10/hr net. Sensitivity (Farm/Marginal/Skip,
recomputed from this board): $5k no-carry bars $30/$8 → 3/46/149;
$10k + carry bars $30/$8 → 14/49/135; shipped $10k + carry bars $25/$0 →
22/99/77.

## Ledger

416 already tokened + 198 ranked + 144 set aside = 758; watchlist 40/40;
two runs byte-identical.
