# Validation summary — First Verdict Radar

- **Gate (rank614):** blind (A) 0.8456 ± 0.0149 ≥ 0.83 **PASS**; walk-forward
  pooled 0.7267 ≥ 0.70 **PASS**. Full numbers: `measurement-report.md`.
- **Transparency (all758):** blind 0.7802 ± 0.0167; walk-forward 0.6603.
- **Features:** 22/22 checks functionally tested in a headless browser
  against independent recomputation — the 16 mandatory gate features plus 6
  Evidence-Court parity extensions (horizon slider, TVL/net-per-hour sorts,
  single tabs view switcher with no header buttons, ledger filter + search,
  comps tab, §1–§9 order) — `feature-test-results.md`. The duplicated gold
  header pills were removed on the CEO's order: the header's right side is
  the plain-text snapshot block, and the tabs row below the panels is the
  only view switcher, exactly as on Yuko's Evidence Court.
- **Board:** 198 rows = the canonical eligible set exactly; watchlist 40/40;
  strictly decreasing implied values; 0 nulls; 9 farm steps per row from one
  generator shared by `board.json` and the dashboard.
- **Farm verdicts at default settings:** 86 Farm now / 80 Marginal / 32 Skip.
- **Top of the board:** #1 Anemoy Capital $15,335,726 · #2 BitFi Basis
  $8,528,818 · #3 Defi Saver Asset Management $8,504,942 · #4 b14g $8,149,375 ·
  #5 Steakhouse Financial $7,715,969. Median implied value $432,873; EV pool
  $189,143,113.
- **Determinism:** two full runs byte-identical `board.json` and
  `dossier.json` (sha256 in `measurement-report.md`).
- **Screenshots:** 01-board.jpg 241,079 B · 02-case-detail.jpg 198,387 B ·
  03-farm-now-filter.jpg 166,329 B — all 1440×900, ≤ 512 KiB, rendered from the
  real dashboard with 0 console errors. Frame 1 shows 20 rows per page with
  the filter toolbar above the table and closes on a clean row boundary.
- **Sizes:** board.json 306,411 B; dossier.json 1,187,032 B (sha256 ce39e41d…;
  cap 1,572,864 B); dashboard source 58,779 B (dossier text cap 65,536 B).
- **Tail honesty:** the weakest cases carry tiny fitted quotes (four rows
  under $1,000 implied, the last at $1) — that is the peer fit's honest output
  for the smallest, worst-offset protocols, printed as-is rather than floored.
