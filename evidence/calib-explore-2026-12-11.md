# Lead nested calibration B/ABCD — hasil (scratch, 11 Dec 2026)

Protokol pre-declare di PROTOCOL.md SEBELUM run apa pun. Scratch saja
(/tmp/lead-calib): repo tidak diedit, tidak posting, tidak submit.
Grid: {B, ABCD} (definisi persis structural.ts) × eraGap {0.2,0.3,0.4,0.5,0.6}
× slope-multiplier {1,0.85,0.7} (slope efektif = s×Platt-scale shipped;
intercept di-recal pada inner-OOF train-only, grid shift shipped −2..2/0.1).
Anchor tereproduksi persis: baseline nested inner .6308/.0757 shift .4132
guard .8823/.1310; B g0.2 s1 inner .6452/.0810 shift .3930 guard .8793/.1313;
ABCD g0.2 s1 inner .6797/.0761 shift .3885 guard .8813/.1301 — semua sama
dengan eksplorasi struktural sebelumnya.

## Disclosure terbuka
Locked B/ABCD versi eraGap 0.2/slope 1 SUDAH terlihat di eksplorasi
sebelumnya (B .8501/.1437 WF .7622/.2333; ABCD .8483/.1461 WF .7661/.2348;
baseline .8453/.1469 WF .7364/.2191) dan itulah yang memotivasi grid ini —
jadi ini bukan blind test murni untuk pilihan family. Kekuatan kalibrasi
(eraGap × slope) dipilih HANYA oleh rule nested yang di-declare sebelum run;
locked dibaca SEKALI sesudah seleksi, hanya untuk konfigurasi terpilih
(baseline tidak dihitung ulang, angkanya yang sudah diketahui), sebagai
konfirmasi — bukan untuk memilih dari locked. Konfigurasi lain tidak
dievaluasi di locked.

## Seleksi nested (inner WF2022/2023 + guard reps0-2 + shift .6/.5/.4)
Baseline nested: innerAUC .6308 (fold .5273/.7344), innerBrier .0757,
shiftBrier .4132, guard .8823/.1310.
Eligible: guardAUC ≥ .8793 (=base−.003) DAN innerAUC ≥ .6258 (=base−.005)
DAN innerBrier ≤ .0807 (=base+.005). Di antara eligible dipilih shiftBrier
terendah; tie-break: innerBrier asc → guardAUC desc → innerAUC desc →
eraGap asc → slope desc → B sebelum ABCD. (Tidak ada tie yang terjadi.)
Sesuai prediksi protokol, innerAUC/guardAUC invarian terhadap (g,s) dalam
family: B inner .6452 (fold .7212/.5692) guard .8793; ABCD inner .6797
(fold .8303/.5290) guard .8813. Guard B lolos sangat tipis
(.879310 vs ambang .879285).

| Kandidat | s=1 innerBrier/shift | s=0.85 | s=0.7 | eligible |
|---|---|---|---|---|
| B g0.2 | .0810/.3930 | .0806/.3935 | .0803/.3895 | s0.85, s0.7 |
| B g0.3 | .0832/.3859 | .0828/.3863 | .0825/.3820 | — |
| B g0.4 | .0858/.3786 | .0854/.3790 | .0852/.3743 | — |
| B g0.5 | .0889/.3712 | .0885/.3715 | .0884/.3665 | — |
| B g0.6 | .0925/.3637 | .0921/.3640 | .0922/.3586 | — |
| ABCD g0.2 | .0761/.3885 | .0759/.3898 | .0759/.3912 | semua |
| ABCD g0.3 | .0777/.3808 | .0774/.3821 | .0774/.3834 | semua |
| ABCD g0.4 | **.0796/.3729** | .0793/.3741 | .0793/.3755 | semua |
| ABCD g0.5 | .0819/.3647 | .0816/.3660 | .0816/.3673 | — |
| ABCD g0.6 | .0847/.3565 | .0844/.3576 | .0844/.3589 | — |

GuardBrier (deskriptif, bukan gate): B .1313/.1312/.1333 dan ABCD
.1301/.1302/.1323 untuk s=1/0.85/0.7, invarian terhadap g.
Pola nested: shiftBrier turun monoton dengan eraGap, innerBrier naik
monoton — seleksi berhenti di batas constraint innerBrier. Slope-shrink
tidak pernah membantu shiftBrier untuk ABCD (s=1 terbaik di tiap g);
untuk B s=0.7 membantu, tapi B hanya eligible di g0.2.

**Terpilih nested: ABCD eraGap 0.4, slope 1** (shiftBrier .3729 terendah
di antara 11 eligible; berikutnya ABCD g0.4 s0.85 .3741).

## Locked konfirmasi (sekali, hanya ABCD g0.4 s1)
| | blind614 AUC/Brier (worst rep) | WF614 AUC/Brier | worst WF fold | blind758 | WF758 |
|---|---|---|---|---|---|
| **ABCD g0.4 s1 (terpilih)** | **.8483/.1461 (.8320)** | **.7651/.2283** | .5142 | .7853/.1895 (.7693) | .6956/.2387 |
| ABCD g0.2 s1 (sudah diketahui) | .8483/.1461 (.8320) | .7661/.2348 | .5142 | .7853/.1895 | .6920/.2481 |
| baseline (sudah diketahui) | .8453/.1469 (.8229) | .7364/.2191 | .5020 | .7924/.1853 | .6965/.2272 |

WF folds614 terpilih (n=109/1/259, pos .706/1.000/.436):
WF1 test2024 AUC .5142 Brier .2314; WF2 n=1 AUC nan Brier .1237;
WF3 test2025+ AUC .7717 Brier .2274.
WF folds758: WF1 n=150 pos .513 AUC .6308 Brier .2635; WF2 n=1 nan/.1813;
WF3 n=318 pos .355 AUC .6933 Brier .2271; worst fold758 .6308.
Blind identik dengan g0.2 (train reps memuat tahun maksimum, era excess 0);
placebo blind614 .5114 ± .0622 (di chance; baseline diketahui .4898 ± .0880).

Board (deskriptif, refit 758, ranked198, EV=odds×P25 shipped): pool
$157,234,946, median EV $538,779, floor EV $6,628 (shift-defi), top1
sentora-curator $5,030,376, median odds .1744, odds floor .0012
(shift-defi), max odds .8564, Spearman vs baseline .9435. Identik board
ABCD g0.2 karena slope=1 dan era excess board = 0.

## Verdict: target TIDAK tercapai — Brier masih lewat
- WF614 AUC .7651 ≥ .76 ✓; blind614 .8483 ≥ .845 ✓;
  **WF614 Brier .2283 > .22 ✗** (dan masih lebih buruk dari baseline .2191).
- EraGap 0.4 memperbaiki kalibrasi temporal vs 0.2 (WF Brier .2348→.2283,
  WF758 .2481→.2387, AUC WF758 .6920→.6956) dengan biaya AUC WF614
  nyaris nol (.7661→.7651), tapi tidak cukup menembus bar .22.
- WF758 tetap di bawah baseline (.6956/.2387 vs .6965/.2272) dan blind758
  juga (.7853/.1895 vs .7924/.1853) — gain 614 tidak general ke 758.
- Nested memilih batas constraint, bukan optimum interior: shiftBrier
  masih turun sampai g0.6 tapi innerBrier memveto g≥0.5. Itu sinyal
  konflik antar-kriteria nested, bukan bukti g lebih besar akan lolos
  locked — dan menguji itu sekarang = tuning ke locked, dilarang protokol.
- Caveat tetap: inner fold2022 train n=14, fold2023 ABCD justru .5290;
  inner hanya melihat era excess 1 tahun; guard B lolos dengan margin
  .00003. Rekomendasi: JANGAN integrasi atas dasar run ini; kalibrasi
  era-gap saja tidak menutup celah Brier. Keputusan lanjut (protokol baru
  lain / terima baseline / family lain) di CEO/Yua.
File: /tmp/lead-calib/{PROTOCOL.md,REPORT.md,calib.ts,selection.log,locked.log,selection.json,results.json}
