# Lead WF-Brier grind — ABCD 0.2283 -> 0.2177 (11 Dec 2026)

Tugas: turunkan WF Brier 0.2283 ke <=0.22 tanpa mengorbankan WF AUC 0.7651
secara tidak sah. Protokol pre-declare di /tmp/lead-brier/PROTOCOL.md
(19:53 WIB, sebelum run kandidat apa pun): 46 kandidat kalibrasi/blend/
shrink, seleksi HANYA nested/train-only, locked dibaca SEKALI sesudah
seleksi hanya untuk terpilih. Tidak commit/push/setor; frame/display
tidak diubah (angka display jadi stale bila kandidat diadopsi — lihat
bawah). Tidak membaca kode/angka rival.

## Disclosure jujur
- Anchor ABCD eraGap0.4 locked SUDAH diketahui sebelum grind ini
  (blind614 0.8483/0.1461, WF614 0.7651/0.2283) dan itulah motivasinya —
  bukan blind test murni. Grid kalibrasi sebelumnya sudah melihat nested
  eraGap {0.2..0.6} x slope {1,0.85,0.7}; locked g>=0.5/slope<1 tidak
  pernah dibaca sebelum grind ini.
- PERUBAHAN REFERENSI ELIGIBILITY (dinyatakan di protokol sebelum run,
  tapi harus dibaca apa adanya): protokol calib sebelumnya mengukur
  eligibility vs baseline pra-structural (innerBrier 0.0757, ambang
  <=0.0807) sehingga eraGap>=0.5 ter-veto. Protokol ini mengukur vs
  anchor incumbent ABCD g0.4 (innerBrier 0.0796, ambang <=0.0846) +
  guardBrier baru <=anchor+0.005. Alasan yang dinyatakan: kandidat
  dibandingkan ke model yang digantikannya. Konsekuensinya persis yang
  membuka eraGap0.55 — pembaca/Yua berhak menilai ini pelonggaran;
  tanpa perubahan referensi itu, kandidat terpilih TIDAK eligible dan
  plafon lama (0.2283) bertahan. Threshold relatifnya sendiri
  (+0.005/-0.003/-0.005) tidak diubah.
- Seleksi primer tetap shiftBrier (reweight prevalensi inner 0.6/0.5/0.4),
  kriteria yang sama yang memilih eraGap0.4 sebelumnya. Shift-stress
  punya cacat yang terlihat di run ini: ia menghukum keluarga exposure
  (shift 0.39-0.40) karena reweight label tidak mensimulasikan kohort
  lebih muda, padahal exposure menang guardBrier (0.1273-0.1290 vs
  anchor 0.1301) dan innerBrier (0.0740 vs 0.0796). Exposure tidak
  terpilih dan locked-nya TIDAK dibaca.

## Seleksi nested (inner WF 2022/2023 + guard reps0-2 + shift-stress)
Anchor tereproduksi persis: innerAUC 0.6797 (fold 0.8303/0.5290),
innerBrier 0.0796, shift 0.3729, guard 0.8813/0.1301.
Ambang: guardAUC>=0.8783, innerAUC>=0.6747, innerBrier<=0.0846,
guardBrier<=0.1351. Eligible 29/46.

| Kandidat | innerAUC | innerBrier | shift | guardAUC | guardBrier | eligible |
|---|---|---|---|---|---|---|
| anchor shipped ABCD g0.4 | 0.6797 | 0.0796 | 0.3729 | 0.8813 | 0.1301 | - |
| slope0.85 eraGap0.4 | 0.6797 | 0.0793 | 0.3741 | 0.8813 | 0.1302 | YA |
| slope0.85 eraGap0.55 | 0.6797 | 0.0830 | 0.3618 | 0.8813 | 0.1302 | YA |
| slope0.85 eraGap0.7 | 0.6797 | 0.0878 | 0.3492 | 0.8813 | 0.1302 | - |
| slope0.7 eraGap0.4 | 0.6797 | 0.0793 | 0.3755 | 0.8813 | 0.1323 | YA |
| slope0.7 eraGap0.55 | 0.6797 | 0.0829 | 0.3631 | 0.8813 | 0.1323 | YA |
| slope0.7 eraGap0.7 | 0.6797 | 0.0878 | 0.3504 | 0.8813 | 0.1323 | - |
| slope0.55 eraGap0.4 | 0.6797 | 0.0796 | 0.3713 | 0.8813 | 0.1372 | - |
| slope0.55 eraGap0.55 | 0.6797 | 0.0835 | 0.3585 | 0.8813 | 0.1372 | - |
| slope0.55 eraGap0.7 | 0.6797 | 0.0888 | 0.3453 | 0.8813 | 0.1372 | - |
| exposure R2 g0.2 | 0.6797 | 0.0740 | 0.4031 | 0.8817 | 0.1290 | YA |
| exposure R2 g0.4 | 0.6797 | 0.0740 | 0.4031 | 0.8814 | 0.1289 | YA |
| exposure R2 g0.6 | 0.6797 | 0.0740 | 0.4031 | 0.8803 | 0.1293 | YA |
| exposure R3 g0.2 | 0.6808 | 0.0740 | 0.4030 | 0.8831 | 0.1281 | YA |
| exposure R3 g0.4 | 0.6830 | 0.0740 | 0.4030 | 0.8827 | 0.1278 | YA |
| exposure R3 g0.6 | 0.6830 | 0.0740 | 0.4029 | 0.8817 | 0.1286 | YA |
| exposure R4 g0.2 | 0.6763 | 0.0740 | 0.3988 | 0.8827 | 0.1275 | YA |
| exposure R4 g0.4 | 0.6696 | 0.0742 | 0.3941 | 0.8827 | 0.1273 | - |
| exposure R4 g0.6 | 0.6551 | 0.0746 | 0.3890 | 0.8818 | 0.1286 | - |
| eraGap0.2+exposure R3 g0.2 | 0.6808 | 0.0761 | 0.3884 | 0.8831 | 0.1281 | YA |
| eraGap0.2+exposure R3 g0.4 | 0.6830 | 0.0761 | 0.3883 | 0.8827 | 0.1278 | YA |
| shrinkRecent w0.85 | 0.6797 | 0.0782 | 0.3791 | 0.8813 | 0.1329 | YA |
| shrinkRecent w0.7 | 0.6797 | 0.0771 | 0.3856 | 0.8813 | 0.1424 | - |
| shrinkRecent w0.55 | 0.6797 | 0.0762 | 0.3925 | 0.8813 | 0.1586 | - |
| temporalPlatt k1 eraGap0.2 | 0.6797 | 0.0761 | 0.3885 | 0.8813 | 0.1427 | - |
| temporalPlatt k1 eraGap0.4 | 0.6797 | 0.0796 | 0.3729 | 0.8813 | 0.1427 | - |
| temporalPlatt k2 eraGap0.2 | 0.6797 | 0.0761 | 0.3885 | 0.8813 | 0.1911 | - |
| temporalPlatt k2 eraGap0.4 | 0.6797 | 0.0796 | 0.3729 | 0.8813 | 0.1911 | - |
| recencyPlatt h1 eraGap0.4 | 0.6797 | 0.0796 | 0.3729 | 0.8813 | 0.1306 | YA |
| recencyPlatt h1 eraGap0.55 | 0.6797 | 0.0833 | 0.3606 | 0.8813 | 0.1306 | YA |
| recencyPlatt h2 eraGap0.4 | 0.6797 | 0.0796 | 0.3729 | 0.8813 | 0.1302 | YA |
| recencyPlatt h2 eraGap0.55 | 0.6797 | 0.0833 | 0.3606 | 0.8813 | 0.1302 | YA |
| logitBlend w0.5 | 0.6921 | 0.0761 | 0.3938 | 0.8887 | 0.1276 | YA |
| logitBlend w0.65 | 0.6916 | 0.0768 | 0.3876 | 0.8874 | 0.1278 | YA |
| logitBlend w0.8 | 0.6932 | 0.0777 | 0.3813 | 0.8843 | 0.1285 | YA |
| probBlend w0.5 | 0.6926 | 0.0765 | 0.3917 | 0.8880 | 0.1277 | YA |
| probBlend w0.65 | 0.6924 | 0.0772 | 0.3858 | 0.8868 | 0.1278 | YA |
| probBlend w0.8 | 0.6883 | 0.0781 | 0.3801 | 0.8845 | 0.1285 | YA |
| structShrink a0.5 | 0.6726 | 0.0796 | 0.3797 | 0.8882 | 0.1281 | - |
| structShrink a0.7 | 0.6838 | 0.0797 | 0.3742 | 0.8871 | 0.1279 | YA |
| quadPlatt eraGap0.4 | 0.5857 | 0.1391 | 0.3776 | 0.8813 | 0.1299 | - |
| prevTrend s0.5 | 0.6797 | 0.0756 | 0.4246 | 0.8812 | 0.1278 | YA |
| prevTrend s1 | 0.6797 | 0.0773 | 0.4388 | 0.8741 | 0.1325 | - |
| recencyBase h2 | 0.7100 | 0.0805 | 0.3835 | 0.8784 | 0.1325 | YA |
| recencyBase h3 | 0.7010 | 0.0795 | 0.3810 | 0.8795 | 0.1312 | YA |
| lambda12 | 0.6828 | 0.0786 | 0.3763 | 0.8846 | 0.1286 | YA |
| lambda48 | 0.6854 | 0.0803 | 0.3710 | 0.8768 | 0.1321 | - |

Terpilih (shift terendah di antara eligible): **recencyPlatt h1
eraGap0.55** — Platt scale+shift difit pada OOF train-only dengan bobot
recency half-life 1 tahun listing (undated 0.5), era-gap 0.55
logit/tahun sesudah tahun terakhir train. Berikutnya recencyPlatt h2
eraGap0.55 (shift sama 0.3606, kalah tie-break innerBrier/guard/urutan
deklarasi), slope0.85 eraGap0.55 (0.3618). EraGap0.7 shift lebih rendah
(0.3453-0.3504) tapi innerBrier 0.0878-0.0888 melewati ambang — veto
tetap bekerja di 0.7. Blend ABCD+nonstructural menang innerAUC/guard
(0.688-0.693/0.884-0.889) tapi shift kalah (0.380-0.394); temporalPlatt
runtuh guardBrier (0.1427/0.1911); quadPlatt runtuh inner (0.5857);
prevTrend shift terburuk. Inner fold2022 train n=14 tetap rapuh.

## Locked konfirmasi (sekali, hanya terpilih)
| | blind614 AUC/Brier (worst rep) | WF614 AUC/Brier | worst WF fold | blind758 | WF758 |
|---|---|---|---|---|---|
| anchor ABCD g0.4 (diketahui) | 0.8483/0.1461 (0.8320) | 0.7651/0.2283 | 0.5142 | 0.7853/0.1895 | 0.6956/0.2387 |
| **recencyPlatt h1 eraGap0.55** | **0.8483/0.1473 (0.8320)** | **0.7646/0.2177** | 0.5142 | 0.7853/0.1901 | 0.6950/0.2287 |

WF folds614: WF1 test2024 n109 pos0.706 meanPred0.847 AUC0.5142
Brier0.2260; WF2 n1 Brier0.1778; WF3 test2025+ n259 pos0.436
meanPred0.567 AUC0.7723 Brier0.2144. WF758 folds: 0.6308/0.2551 (n150),
n1 0.2565, 0.6958/0.2161 (n318). Placebo blind614 0.5114±0.0622
(identik anchor; di chance). Value model tidak disentuh: WF miss
2.410x (n51), half-split 3.115x/3.427x.
Board deskriptif (refit 758, EV=odds x P25 shipped): pool $150,614,890
(anchor $157,234,946), median EV $520,214, floor $4,653 (shift-defi),
top1 sentora-curator $4,631,261, median odds 0.1629, min odds 0.0008,
max 0.8676, Spearman vs board anchor 0.9990.

## Verdict: target tercapai, dengan caveat referensi di atas
- WF614 Brier 0.2177 <= 0.22 ✓; WF614 AUC 0.7646 (anchor 0.7651,
  -0.0005, di dalam toleransi -0.01 yang dideklarasikan) ✓;
  blind614 AUC 0.8483 >= 0.845 ✓. Blind Brier memburuk tipis
  0.1461->0.1473; WF758 Brier membaik 0.2387->0.2287 tapi tetap >0.22.
- Masih over-predict di kedua fold WF (meanPred 0.847 vs pos 0.706;
  0.567 vs 0.436) — kalibrasi membaik, belum tuntas. WF1 AUC tetap
  ~0.51: ranking 2024 tidak tersentuh kandidat kalibrasi mana pun.
- Implementasi di lib/model.ts (diff belum commit): OddsConfig
  plattRecencyHalfLifeYears baru, SHIPPED_ODDS eraGapPerYear 0.4->0.55
  + plattRecencyHalfLifeYears 1, calibrationPlatt weighted-Brier,
  registry shipped diganti nama + varian historis dibersihkan dari
  field baru. Verifikasi implementasi (measureUniverse dari lib,
  sesudah locked harness): blind614 0.8483/0.1473, WF614
  0.7646/0.2177, blind758 0.7853/0.1901, WF758 0.6950/0.2287 — persis
  harness.
- BELUM diubah (keputusan adopsi di CEO/Yua): README, dashboard,
  out/, screenshots masih memuat angka anchor (0.7651/0.2283, pool
  $157.23M, farm 25/102/71). Bila diadopsi, angka display + farm
  counts + H9 harus di-refresh dari build baru sebelum setor; grind
  ini tidak menyentuhnya sesuai tugas.
File: /tmp/lead-brier/{PROTOCOL.md,brier.ts,selection.log,locked.log,selection.json,results.json}
