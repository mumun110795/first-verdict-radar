# Validation summary — First Verdict Radar (odds breakthrough model)

- **Blind (rankable universe, 10 frozen reps):** AUC 0.8453, Brier 0.1469.
- **Walk-forward (rankable):** AUC 0.7364, WF Brier 0.2191 — benchmark
  WF Brier ≤0.22 **met**. WF AUC ceiling of this feature family ≈0.74
  (~65 variants tried across two grinds, selection nested/train-CV;
  full variant table and selection disclosure in
  `evidence/odds-grind-terobosan.md`).
- **Transparency (all 758):** blind 0.7924; walk-forward 0.6965.
- **Placebo:** shuffled-label refit AUC 0.4898 ± 0.0880, at chance.
- **Value:** WF time-split median miss 2.412× (benchmark ≤2.60× met);
  sealed half-splits 3.12× / 3.43×; every kept term passes both held-out
  tests (ablation in `measurement-report.md`). Both benchmarks are
  printed on the cover (panels 03/04), not only in frame 3.
- **Board:** ranked by EV = odds × P25 quote; top USDD $4,860,014;
  median EV $451,806; EV pool $146,652,121;
  `implied_value_usd` == `expected_value_usd` 198/198, P25–P75 per row.
- **Farm:** $10,000 / 12 wk / +4.00% carry, bars $25/$0 per hr →
  22 Farm now / 99 Marginal / 77 Skip, best MetalX Swap $78.10/hr.
- **Ledger:** 416 + 198 + 144 = 758, watchlist 40/40, deterministic
  (two runs byte-identical).
- **Feature test:** 35/35 PASS on the shipped dashboard
  (`evidence/feature-test-results.md`, raw run output included).
- **Kit check 186:** full output committed at `evidence/kit-check.txt`.
