# Lead pivot model — hasil (scratch, 11 Dec 2026)
Protokol di PROTOCOL.md sebelum locked (+ Amendment 1 sebelum locked, sesudah
peek seleksi — dihitung). Repo tidak diedit (@e725be4; 2 file untracked evidence
sudah ada sebelumnya), tidak submit/posting. Baseline tereproduksi persis:
blind614 0.8453/0.1469, WF614 0.7364/0.2191, worst WF 0.5020, placebo 0.4898±0.0880.
Total varian diuji seleksi: 27 (23 awal + 4 amendment).

## Seleksi nested (innerWF2022/2023 + guard blind reps0-2 + shift-stress)
Baseline: innerAUC 0.6308 (2022:0.5273, 2023:0.7344), shift 0.4132,
guardAUC 0.8823, guardBrier 0.1310.
Eligible rule: inner>=base-0.002, guard>=base-0.003, shift/guardBrier<=base+0.005,
dan (inner>base+0.003 atau inner>=base & guard>base+0.003).

Grid awal 23 varian: 0 eligible — SEMUA kalah temporal.
- FULL+decay strictly-earlier (D365/D1095/Dboth): inner 0.6259/0.6229/0.6173,
  guard 0.8790/0.8797/0.8789. Decay kausal membantu fold2022 (0.5273->0.5576)
  tapi merusak fold2023 (0.7344->0.6942).
- FULL+REL: inner 0.6092, guard 0.8901 (+0.0078, guardBrier 0.1265) —
  menang blind, kalah temporal = TOLAK sesuai resep.
- FULL+INT 0.5653/0.8803; FULL+REL+INT 0.6103/0.8860; FULL+D365+REL+INT 0.6050/0.8851.
- LEAN bare 0.6131/0.8636 (buang nameTE/triTE/NB/catHot mahal di guard -0.0187,
  inner 2023 justru 0.7656 tapi 2022 runtuh 0.4606); LEAN+REL 0.5969/0.8782;
  LEAN+FAM 0.5941/0.8817; LEAN+D365+REL+INT 0.5913/0.8735; LEAN6+... 0.5981/0.8779.
  Identitas/decay/relasional di basis lean TIDAK menutup kehilangan nameTE+NB.
- Ensemble logit-avg + intercept recal OOF (3 varian): inner 0.6026-0.6090,
  guard 0.8809-0.8887, shift memburuk 0.4283-0.4556. Semua kalah temporal.

Amendment 1 (decay "live-rate" dibaca as-of: ref=snapshot, semua sibling train
kecuali self, tanpa strictly-earlier): FULL+D365A inner 0.6530 (2022:0.5939,
2023:0.7121) guard 0.8805 shift 0.4125 ELIGIBLE; FULL+D1095A inner 0.6415
(0.6000/0.6830) guard 0.8795 ELIGIBLE; LEAN+D365A inner 0.6431 guard 0.8586
gagal guard (best-ineligible); ENS+D365A inner 0.6233 gagal.
Catatan: kenaikan inner decay-asof seluruhnya dari fold2022 (train ~14 baris);
fold2023 tetap di bawah baseline. Sinyal rapuh.

## Locked (dibaca sekali: baseline + 2 eligible + best-ineligible)
| Kandidat | blind614 AUC/Brier | WF614 AUC/Brier | worst WF | blind worst rep |
|---|---|---|---|---|
| baseline FULL | 0.8453/0.1469 | 0.7364/0.2191 | 0.5020 | 0.8229 |
| FULL+D365A (eligible) | 0.8438/0.1474 | 0.7207/0.2494 | 0.4899 | 0.8250 |
| FULL+D1095A (eligible) | 0.8438/0.1479 | 0.7332/0.2294 | 0.5170 | 0.8203 |
| LEAN+D365A (ineligible) | 0.8287/0.1546 | 0.7034/0.2546 | 0.5373 | 0.8052 |

WF folds: baseline WF1(2024,n109,pos.706) 0.5020/0.2430, WF2 n1 Brier0.1087,
WF3(2025+,n259,pos.436) 0.7356/0.2095. D365A: WF1 0.4899/0.2427, WF3 0.7274/0.2530
(Brier WF3 meledak +0.0435). D1095A: WF1 0.5170/0.2418, WF3 0.7238/0.2247.
LEAN+D365A: WF1 0.5373/0.2386, WF3 0.6920/0.2621.

Placebo blind614: baseline 0.4898±0.0880; FULL+D365A 0.4764±0.0760 — runtuh ke
chance, tidak ada leak terdeteksi.
Board odds (fit 758, 198 ranked): baseline min0.0002 p10 0.0303 p25 0.0866
median0.1633 p75 0.3170 p90 0.5018 max0.8543 mean0.2201; floor <0.01:8, <0.02:13,
<0.05:30, >0.95:0. FULL+D365A nyaris identik: median0.1649 mean0.2203 max0.8549;
floor <0.01:8, <0.02:15, <0.05:29. Tidak ada board-collapse; odds floor sama.

## Kesimpulan
- Pivot GAGAL mencapai target material H3 (WF->0.78+, Brier<=0.22, blind>=0.83):
  tidak ada kandidat yang di locked mengalahkan baseline di WF maupun blind.
  Dua eligible nested (decay as-of) justru turun WF -0.0157/-0.0032 AUC dan
  Brier +0.0303/+0.0103 melewati bar 0.22. JANGAN integrasi; model shipped tetap.
- Decay-rate tidak transfer ke basis Lead dalam dua pembacaan (kausal
  strictly-earlier kalah inner; as-of menang inner fold2022 saja, kalah locked),
  berbeda dari lane Yuri (basis lain; di Lead catTE+chainTE+nameTE+NB tampaknya
  sudah menyerap sinyal kategori/chain).
- Relasional/interaksi/ensemble menang guard blind tapi selalu kalah temporal —
  pola memorisasi era yang sama dengan identity/value sebelumnya.
- Caveat bias seleksi: 27 varian diseleksi di inner fold sangat kecil
  (2022 train~14, 2023 test71); eligible decay-asof adalah contoh nested
  overfit (inner +0.0222 -> locked WF -0.0157). Amendment 1 dinyatakan sebelum
  locked tapi sesudah peek seleksi — dihitung dalam 27. Plafon WF ~0.736 bertahan
  di semua keluarga yang dicoba (identity, value, decay, relasional, lean, ensemble).
File: /tmp/lead-pivot/{PROTOCOL.md,pivot.ts,selection.log,selection2.log,full.log,selection.json,results.json,REPORT.md}
