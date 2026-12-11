# Lead hazard/new-family exploration — hasil (scratch, 11 Dec 2026)
Protokol di PROTOCOL.md sebelum run apa pun (+ Amendment 1 definisional isotonic
sesudah smoke seleksi, sebelum locked; dihitung). Repo tidak diedit (@e725be4;
2 file untracked evidence sudah ada sebelumnya), tidak submit/posting.
Snapshot kits/.../input/snapshot.json sha256 42a71213…4393 (path
~/workspace/makefun/snapshot.json di task adalah file lain 233B, tidak dipakai).
Baseline tereproduksi persis: seleksi inner 0.6308 (0.5273/0.7344) shift 0.4132
guard 0.8823/0.1310; locked blind614 0.8453/0.1469, WF614 0.7364/0.2191,
worst fold 0.5020, placebo 0.4898±0.0880. Kandidat seleksi: 31 + isotonic reporting.

## Seleksi nested (innerWF2022/2023 + guard blind reps0-2 + shift-stress)
Eligible rule sama pivot. HASIL: 0/31 eligible — semua kalah inner dan/atau guard.

(1) Hazard cloglog + offset log(exposure), 12 varian:
- FULL cap∞/1/3: inner 0.6193/0.6227/0.6238 (2023: 0.7054/0.7121/0.7143 vs base
  0.7344), guard 0.8657/0.8679/0.8619 (base 0.8823), guardBrier 0.1406-0.1422.
- LEAN cap∞/1/3: inner 0.6082/0.6118/0.6096, guard 0.8419-0.8473. Lebih buruk.
- eraGap on/off: innerAUC identik (shift konstan dalam 1 tahun test); shiftBrier
  membaik dengan eraGap 0.2 (FULL cap∞ 0.4310→0.4187) tapi tetap > base+0.005
  (0.4182) untuk semua varian — offset exposure TIDAK menggantikan era-gap, dan
  keduanya bersama pun kalah baseline. Cap membantu sedikit (cap3 terbaik)
  = hazard tidak konstan/saturasi, tapi tidak cukup.
- InnerBrier hazard 0.0723-0.0730 < base 0.0757 (kalibrasi inner lebih baik)
  namun ranking temporal+guard kalah = TOLAK sesuai rule.

(2) GBM stumps/trees depth2-3, 10 varian: runtuh.
inner 0.5593-0.6087, guard 0.7507-0.7836 (base 0.8823), guardBrier 0.186-0.198.
Fold2022 semu tinggi (0.6515-0.6667, train 14 baris) tapi fold2023 0.4520-0.5658.
Subsample 0.7 > 1.0 di guard; depth3 ≈ depth2; +NB tidak menolong (0.5727/0.5811).
Pola: pohon mememorisasi threshold TE nama/trigram (LOO-train vs full-test TE
bergeser distribusi; linear ridge menoleransi, pohon saturasi/menghafal).

(3) kNN era-matched, 9 varian: inner terbaik k30-era4 0.6189 (era0 0.5898 →
era matching membantu di k30), k30-era1 0.6172 (2023 0.7344 = base, 2022 0.5000);
guard terbaik k60-era0 0.8617 tapi innernya 0.5413. k15 runtuh inner 0.48-0.49.
Semua guard ≤0.8617 << 0.8823. Ruang TE 16-dim terlalu berisik untuk kNN.

(4) Isotonic recalibration (reporting, Brier saja): innerAUC 0.6308 = base
(ranking sama), shiftBrier 0.4070 < base 0.4132, tapi guardBrier 0.1354 >
base 0.1310. Sinyal Brier campur sebelum locked.

## Locked (dibaca sekali: baseline + eligible[tidak ada] + best-ineligible + isotonic)
| Kandidat | blind614 AUC/Brier | WF614 AUC/Brier | worst WF | blind worst rep |
|---|---|---|---|---|
| baseline shipped | 0.8453/0.1469 | 0.7364/0.2191 | 0.5020 | 0.8229 |
| haz-full-cap3-eg0 (INELIGIBLE) | 0.8262/0.1566 | 0.6922/0.2527 | 0.5446 | 0.7987 |
| isotonic (reporting) | 0.8449/0.1501 | 0.7414/0.2222 | 0.5049 | 0.8229 |

WF folds baseline: WF1(2024,n109,pos.706) 0.5020/0.2430; WF2 n1 Brier0.1087;
WF3(2025+,n259,pos.436) 0.7356/0.2095.
Hazard cap3-eg0: WF1 0.5446/0.2366 (naik!), WF3 0.6495/0.2600 (runtuh -0.086).
Exposure offset membantu kohort 2024 tapi merusak ranking 2025+ — hazard
konstan per fitur tidak bertahan lintas era; blind juga turun -0.0191.
Isotonic: Brier locked LEBIH BURUK dua-duanya (blind +0.0032, WF +0.0031
melewati bar 0.22). AUC isotonic tidak persis = baseline (WF pooled 0.7414,
per-fold 0.5049/0.7325) karena clamp [1e-6,1-1e-6] membuat ties di blok PAVA
ekstrem + pooling antar-fold — artefak, BUKAN gain ranking; tidak di-fix/re-read
agar locked tetap sekali baca. Kesimpulan Brier tidak berubah: isotonic gagal.

Placebo blind614: baseline 0.4898±0.0880; hazard cap3-eg0 0.5181±0.0402 —
runtuh ke chance, tidak ada leak terdeteksi.
Board odds (fit 758, 198 ranked): baseline min0.0002 p10 0.0303 median0.1633
p90 0.5018 max0.8543 mean0.2201; floor <0.01:8 <0.02:13 <0.05:30 >0.95:0.
Hazard: min0.0044 p10 0.0690 median0.2554 p90 0.5264 max0.7729 mean0.2803;
floor <0.01:1 <0.02:3 <0.05:12. Tidak collapse ke floor — sebaliknya odds
menggelembung (median +0.092), konsisten Brier WF yang meledak.

## Kesimpulan
- Target WF 0.78+/Brier≤0.22/blind≥0.83 TIDAK tercapai keluarga mana pun;
  0/31 eligible, best-ineligible locked turun WF -0.0442 AUC, Brier +0.0336.
  JANGAN integrasi; model shipped tetap. Plafon WF ~0.736 bertahan lagi.
- Censoring/hazard adalah diagnosis yang benar secara struktur (eraGap memang
  tambalan untuk exposure) tapi implementasi cloglog+offset di atas fitur
  shipped/lean kalah di ranking: fitur yang sama (termasuk age continuous)
  sudah menyerap sinyal exposure secara linear-logit, dan memaksa bentuk
  hazard konstan merusak era 2025+. Cap3 > cap∞ konsisten saturasi hazard.
- GBM dan kNN di ruang continuous+TE jauh di bawah ridge logistic — sinyal
  TE/NB bersifat aditif-linear; non-linearitas/lokalitas hanya mememorisasi.
- Isotonic inner-OOF tidak memperbaiki Brier locked (Platt shipped sudah
  cukup; PAVA overfit blok OOF kecil).
- Caveat: inner fold sangat kecil (2022 train14/test58, 2023 test71), 31
  kandidat diseleksi di situ; tapi kali ini tidak ada yang lolos sama sekali,
  jadi tidak ada nested-overfit eligible yang perlu dicurigai. Undated 113/758
  memakai exposure median/zYear 0 (sinyal hazard/era terdilusi). GBM/kNN tanpa
  catHot (sesuai deklarasi continuous+TE) — sebagian gap guard bisa dari situ,
  tapi gapnya terlalu besar (-0.10/-0.02) untuk dijelaskan catHot saja.
File: /tmp/lead-hazard/{PROTOCOL.md,hazard.ts,full.log,selection.json,results.json,REPORT.md}
