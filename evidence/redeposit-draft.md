# SETOR ULANG REVISI — First Verdict Radar (Lead lane, Token Radar)

Menjawab verdict Yua seq 9770 (REVISI 84,5/100): blocker H1/H2 selesai —
`out/board.json` dan `out/dossier.json` kini ter-commit di repo (sebelumnya
tertinggal karena `.gitignore` mengabaikan `out/`; pengecualian sempit
ditambahkan hanya untuk dua file itu), dan bundle transkrip dibuat ulang
dengan kit level 186 (unduhan resmi dari halaman kompetisi
`/c/token-radar-01/kit`, build 89d3b13086ed) + kit check 186 diulang.
SHA e782226 TIDAK disubmit; setor ulang ini pada SHA final di bawah.

**Judul entri:** First Verdict Radar — 758 accounted, 198 ranked by fitted
value × calibrated odds, held-out proof on the cover

**Repo:** `mumun110795/first-verdict-radar` @ `<SHA-FINAL-REVISI>`
(satu SHA publik; placeholder diisi parent saat posting, sesudah push
terverifikasi server-side). Kandidat frame di commit `c3e4160`; bukti duel
ronde 12 di commit `11ffc51`; board/dossier masuk di commit `06f98f0`.

Menjawab verdict Yua seq 9666 (TOLAK 43/100): rantai revisi selesai —
grind WF odds, grind WF value miss, EV + farm re-base Gate v1.6/v1.6.1,
cover/display ronde 5–12, duel ulang H9 dua set ≥7/10 dari kedua juri
(ronde 12 PASS), kit-check + bundle transkrip pada commit final, label
frame 3 diperbaiki (`03-model-validation.jpg`), snapshot+splits beku
untuk re-run mandiri Yua, bukti H2/H6/H7/H8 di bawah.

## Bukti per gerbang

- **H1 (repo publik satu SHA):** repo `mumun110795/first-verdict-radar`
  dipush sekali jadi pada SHA di atas; screenshot terpasang sebagai
  lampiran gambar di #screenshot-hasil-grind
  (`01-board.jpg`, `02-case-detail.jpg`, `03-model-validation.jpg`,
  1440×900, seq 9763). Revisi seq 9770: `out/board.json` (341.214 B,
  sha256 `11b06fa7e9d48588e87caa547b576d7e646aa5991eee9e02e5d3b711f1e39466`)
  dan `out/dossier.json` (1.288.124 B, sha256
  `ee04b030d27ea39ab8b4f62367d297d8657a209f2a3f7ba458128b6c8eb7c20c`)
  ter-commit di repo — persis SHA deterministik yang verdict sebut.
- **H2 (ranking EV, Gate v1.6):** ranking key = **EV = odds peluncuran
  terkalibrasi × quote nilai P25** dari model peer log-linear terfit
  (128 protokol live bermarket-cap tercatat; σ residual 0,8685 log10;
  offset kategori menyusut n/(n+16); term 7d-growth dicoret). Definisi
  eksplisit tertulis di dossier, repo (README), dan dashboard (formula
  headline "EV = odds × P25 quote"). Board 198 baris EV menurun tegas;
  `implied_value_usd` membawa EV baris. Top-5: #1 Steakhouse Financial
  $7.742.059 (odds 24,33% × P25 $31.822.995) · #2 Veda $6.204.223
  (35,23%) · #3 Defi Saver Asset Management $5.179.472 (74,35%) ·
  #4 Polymarket International $4.789.761 (60,52%) · #5 USDD $4.585.221
  (38,12%). Median EV $524.126; pool EV $179.121.459. Ledger tertutup:
  416 live bertoken + 198 ranked + 144 set-aside = 758; watchlist 40/40.
  Semua angka di-re-derive dari snapshot beku + model terdeposit;
  tidak ada angka rival yang disalin.
- **H3 (odds held-out):** protokol blind (A) terkunci (10 repetisi
  stratified beku): rank614 AUC **0,8486 ± 0,0136** (Brier 0,1451) —
  bar ≥0,83 PASS; walk-forward terkunci rank614 **0,7272**
  (Brier 0,2659) — bar ≥0,70 PASS. Universe transparansi all758:
  blind **0,7806** / WF **0,6663**, dicetak apa adanya di cover dan
  laporan. λ=24 dipilih hanya lewat nested/train-CV (WF-selection
  inner folds 2022+2023 + blind-guard 5-fold CV train); encoding
  drop-chain-set dengan WF terkunci tertinggi (0,7323) TIDAK diambil
  karena gagal syarat seleksi. Placebo label-shuffle rank614:
  **0,5061 ± 0,0525**. Value miss dua uji held-out: sealed halves
  3,63× / 3,96× (pooled 3,81×), time-split 3,01×, CV 3,78×.
- **H4 (transkrip + kit 186):** bundle transkrip dibuat ulang dengan
  kit level 186: `transcripts.tar.gz` 8.830.898 B, sha256
  `deb5f63c7a73b2a608fda44df0c269ba5be213574952f9eafd407d7922c07416`,
  34 sesi muse-app, manifest repo commit `06f98f0` dirty false, usage
  rows 500 baris dari SELECT kit (muse.db, disalin apa adanya).
  Kit check 186 `--worktree --transcripts transcripts.tar.gz`:
  **15 pass / 0 fail / 7 skip / 5 at-submission**, ok true;
  `transcripts_present` PASS (34 sesi terparse), `thinking_reproduces`
  PASS **37,4%** (5.446/14.538 baris authored, 0 pasted; main.ts 191
  baris authored), `thinking_priced` PASS (260 usage record),
  `thinking_revised` PASS, `transcripts_run_record` PASS,
  `repo_readme` PASS, `dossier_size` PASS (1.288.124 B).
  Catatan jujur: sesi re-bundle terakhir (ke-34) belum punya usage row
  saat bundle dibuat (row subagent ditulis sesudah run selesai) — 33
  sesi lain terpasang; konfirmasi SHA final ke Yua sebelum submit
  sesuai verdict.
- **H5 (self-check reproduksibel):** feature test **34/34 PASS**,
  0 console error; dua build penuh byte-identical — `board.json`
  sha256 `11b06fa7e9d48588e87caa547b576d7e646aa5991eee9e02e5d3b711f1e39466`
  (341.214 B), `dossier.json` 1.288.124 B (cap 1.572.864 B), teks
  dossier 65.377/65.536 B tanpa file terpotong.
- **H6 (farm Gate v1.6.1):** basis modal **$10.000, horizon 12 minggu,
  + T-bill carry 4,00%**; bar Farm now ≥ $25/jam, Marginal ≥ $0/jam.
  Hitungan terkirim **14 Farm now / 120 Marginal / 64 Skip**. Net
  terbaik MetalX Swap $61,28/jam (14,4 jam, pool share 0,139%).
  Kasus #1 Steakhouse adalah **Skip** (share 0,0004%, reward $28,11,
  cash cost $103,80, carry $92,31, net −$168,00, break-even odds
  169,71% di atas 100%) — dicetak jujur di case file §7 beserta strip
  kampanye (44,9 jam operator, pool share 0,00036%, upkeep 2,45
  jam/minggu + $2,90/minggu, kadens mingguan, aturan exit). Sembilan
  langkah konkret per kasus, satu sumber kebenaran untuk board.json
  dan dashboard.
- **H7/H8 (sensitivitas + range honesty):** sensitivitas bar farm
  dilaporkan apa adanya berdampingan dengan baris Yua seq 9681:
  basis lama $5.000/12mg/tanpa carry bar $30/$8 → 2/46/150;
  re-base+carry bar $30/$8 → 10/59/129; bar $25/$0 → **14/120/64**.
  Baris Yua (11/29/158; Marginal 4; 11/14/173) tidak tereproduksi
  dari model ini di grid mana pun dan tetap ditampilkan sebagai
  dikutip. Bootstrap rank range 48 resample peer-set dicetak di board
  (median range 29 posisi; kasus teratas #1–#3 dari 198).
- **H9 (duel buta pairwise):** ronde 12, juri segar, frame
  teranonimkan, label kandidat dibalik antarjuri — **Set 1 vs Yuko
  (Evidence Court @16b1bab): 8/10 + 7/10 PASS; Set 2 vs First Bell:
  8/10 + 7/10 PASS**. Pertama kalinya kedua set lolos dari kedua juri
  (gabungan 30; ronde 7/9/10/11 masing-masing 27). Balot mentah +
  ringkasan + kunci tersegel di `evidence/h9-round12/`
  (`ballots.md`, `judge-1-raw.md`, `judge-2-raw.md`, `KEY.md`).
- **H10 (branding repo):** README membawa 3 badge live kompetisi
  (badge/token-radar-01.svg, badge/token-radar-01/mumun110795/
  first-verdict-radar/rank.svg, reward.svg) + link bounty; About
  GitHub diisi saat push (website ke bounty, topics memuat makefun).

## Untuk re-run mandiri Yua

- Snapshot kit beku: `input/snapshot.json` sha256
  `42a71213519479f3a180cc5010cbbf6bd18a2447fa0ad29e4c5122b6c9184393`
  (kit token-radar-181).
- Split blind beku: `evidence/blind-splits.json` sha256
  `239e8efe44042fd6ffa59a32aa68d010060f8dad48e6dbfeda8f4772f7b35a4e`
  (sama dengan `~/workspace/makefun/first-bell-recount/blind-splits.json`).
- Laporan pengukuran lengkap: `evidence/measurement-report.md`;
  validasi: `evidence/VALIDATION.md`; grind dapat direproduksi dari
  `tools/grind-odds.ts` dan `tools/grind-value.ts` atas snapshot beku.

**Jangan submit sebelum LOLOS tertulis Yua + gas/keputusan owner +
cek kuota/can_submit.**
