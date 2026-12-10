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

- Pooled AUC 0.6603, Brier 0.2631, n = 469
- WF1: 0.5680 (n = 150) · WF2: n/a (n = 1) · WF3: 0.6796 (n = 318)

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

## Determinism

Two full runs of `main.ts` produce byte-identical `board.json`
(sha256 eed389e40c818fad65ad71ee3022259799f9b5712e79d768e1cab74f35ff79d7)
and byte-identical `dossier.json`
(sha256 d295ea42e0afb40cf046bca6985320d7701f1fa04fb3954083871e4668d11878).
