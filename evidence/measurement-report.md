# Measurement report — First Verdict Radar

Model: ridge logistic (IRLS, λ = 6, intercept unpenalized, 40 iterations) over
11 standardized continuous features plus train-only target encodings
(category k=10, name word-token k=20, name trigram k=20, listing era k=10,
listing quarter k=15, chain-set k=10; leave-one-out inside the training fold,
log-odds form) and one-hot category indicators. Calibration: intercept shift
chosen by Brier grid search on 5-fold out-of-fold logits — the search selected
a shift of **0.00**, so the shipped odds are the raw fitted probabilities.

Label: a protocol counts as launched when the snapshot records a token for it
(gecko_id or symbol present — the two positive sets are identical on this
snapshot: 416 positives of 758).

Banned as features (leak / mcap-adjacent): gecko_id, token symbol, market cap,
has-mcap. None is read by the odds model.

## Locked blind protocol (A)

Frozen split file `evidence/blind-splits.json`
(sha256 239e8efe44042fd6ffa59a32aa68d010060f8dad48e6dbfeda8f4772f7b35a4e):
repeated stratified 60/40 splits ×10, seeds 20261210–20261219, stratified by
label × listing era, group-aware on versioned name families.

### rank614 (gate universe: 416 live + 198 ranked)

- Mean AUC **0.8456** ± 0.0149 SD — bar 0.83 → **PASS**
- Per-repetition AUC: 0.8233, 0.8519, 0.8521, 0.8254, 0.8456, 0.8427, 0.8399,
  0.8722, 0.8417, 0.8617 (min 0.8233, max 0.8722)
- Mean Brier 0.1466

### all758 (transparency)

- Mean AUC 0.7802 ± 0.0167, min 0.7644, max 0.8198, mean Brier 0.1896
- Per-repetition AUC: 0.7724, 0.7881, 0.7722, 0.7915, 0.7648, 0.7802, 0.7680,
  0.7809, 0.7644, 0.8198

## Locked walk-forward protocol

Expanding window with the frozen boundaries (train ≤ 2023-12-31 → test 2024;
train ≤ 2024-12-31 → test 2025-01-11..13; train ≤ 2025-01-13 → test ≥
2025-01-23, 10-day embargo). Protocols without a recorded listing date (96 of
614; 113 of 758) sit out the walk-forward.

### rank614

- Pooled AUC **0.7267** — bar 0.70 → **PASS**; pooled Brier 0.2484; n = 369
- WF1 (test 2024): AUC 0.5325, n = 109
- WF2 (test 2025-01-11..13): n = 1 — no AUC (a single test case cannot be ranked)
- WF3 (test from 2025-01-23): AUC 0.7091, n = 259

### all758

- Pooled AUC 0.6603, Brier 0.2757, n = 469
- WF1: 0.5680 (n = 150) · WF2: n/a (n = 1) · WF3: 0.6796 (n = 318)

## Label-shuffle placebo (rank614)

The blind protocol re-run with the training labels destroyed: for each of
the 10 locked repetitions, the (symbol, gecko_id) pairs of the training rows
were permuted among themselves (seeded mulberry32, seed = rep seed + 7919;
the label count is preserved exactly), the full shipped pipeline — design,
target encodings, ridge fit — was rebuilt on the shuffled labels, and the
result scored against the test rows' true labels.

- Per-repetition AUC: 0.457, 0.518, 0.474, 0.566, 0.527, 0.478, 0.535, 0.436,
  0.566, 0.401
- Mean AUC **0.4957** ± 0.0554 — at chance (0.50), against 0.8456 on the true
  labels. The pipeline finds no signal in shuffled labels; the blind score
  is not a leak artifact. The cover's Token Odds panel prints this result.

## Worst block

- Worst blind repetition across both universes: 0.7644
- Worst walk-forward fold: 0.5325 (WF1 — the earliest fold, where the court
  knows least)

## Candidate registry (selection on the record)

| Design family | Blind all758 | Blind rank614 | State |
| --- | --- | --- | --- |
| Continuous base only, no target encodings, ridge 6 | 0.7275 | 0.7988 | measured |
| Base + category encoding only, ridge 6 | 0.7643 | 0.8382 | measured |
| Full encodings, plain rate form (no LOO, no log-odds) | 0.7744 | 0.8309 | measured |
| Full encodings with LOO, ridge 3 | 0.7794 | 0.8435 | measured |
| Full encodings with LOO, ridge 12 | 0.7807 | 0.8474 | measured |
| Full encodings, LOO, log-odds form, ridge 6 | 0.7802 | 0.8456 | **SHIPPED** |

## Value model

OLS log-linear fit on the 128 priced peers (live, market cap > 0):
log10 value = 3.0050 + 0.5064·log10 TVL + 0.1965·log10(1+chains) − 0.0543·age
− 1.7899·7d growth + category offset (shrunk n/(n+8), capped ±0.75).
Residual σ = 0.8351 log10. Quotes sit at P25; calibration factor = clamp of the
held-out median ratio to [0.5, 1] = 1.0000. Two sealed half-split held-out
tests: median miss 4.226× and 4.102×.

Term-removal test, computed on the pooled held-out predictions of both
halves (one aggregation for the reference and for every row): the full
model's pooled median miss is 4.179×. Refitting with one term struck:
log10 TVL 4.290× (×1.03 of full), log10 chains 4.069× (×0.97), age 4.549×
(×1.09), 7d growth 3.560× (×0.85 — striking it improves the held-out miss;
the shipped model keeps it, and the table on the Model & validation tab
prints the ×0.85 openly), category offset 4.449× (×1.06).

Case derivation: every board row's case file (§1) carries the model's own
term-by-term waterfall for that case — each term with the actual input the
protocol fed it and its exact log10 contribution, summing to the row's P25
quote. For the #1 case (Anemoy Capital): baseline +3.005, TVL +3.771
($27,927,845), chains +0.118 (3 chains), age −0.105 (1.9 years), 7d growth
+1.302 (−72.7%), category offset +0.083 (RWA), P25 quote −0.563,
calibration +0.000 → log10 7.6101 → $40,751,885, × odds 0.37632 =
$15,335,726, the board's implied value.

## Determinism

Two full runs of `main.ts` produce byte-identical `board.json`
(sha256 eed389e40c818fad65ad71ee3022259799f9b5712e79d768e1cab74f35ff79d7)
and byte-identical `dossier.json`
(sha256 80d5bf15d443764e6b095cdc7c554d514b9fde1531d1c7656c51e6576e5868a8).
