# Validation summary — First Verdict Radar (slot-terakhir model)

- **Blind (rankable universe, 10 frozen reps):** AUC 0.8492, Brier 0.1453.
- **Walk-forward (rankable):** AUC 0.7290, WF Brier 0.2441 — benchmark
  WF Brier ≤0.22 not met; ceiling of this feature family ≈0.73 WF AUC
  (~45 variants tried, selection nested/train-CV only).
- **Transparency (all 758):** blind 0.7910; walk-forward 0.6705.
- **Placebo:** shuffled-label refit AUC 0.5057 ± 0.0526, at chance.
- **Value:** WF time-split median miss 2.412× (benchmark ≤2.60× met);
  sealed half-splits 3.12× / 3.43×; every kept term passes both held-out
  tests (ablation in `measurement-report.md`).
- **Board:** ranked by EV = odds × P25 quote; top Steakhouse Financial
  $7,530,137; median EV $518,322; EV pool $164,066,787;
  `implied_value_usd` == `expected_value_usd` 198/198, P25–P75 per row.
- **Farm:** $10,000 / 12 wk / +4.00% carry, bars $25/$0 per hr →
  23 Farm now / 110 Marginal / 65 Skip, best MetalX Swap $75.90/hr.
- **Ledger:** 416 + 198 + 144 = 758, watchlist 40/40, deterministic
  (two runs byte-identical).
- **Feature test:** 35/35 PASS on the shipped dashboard
  (`evidence/feature-test-results.md`, raw run output included).
- **Kit check 186:** full output committed at `evidence/kit-check.txt`.
