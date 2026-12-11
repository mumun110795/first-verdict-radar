# Lead identity-family exploration — hasil (scratch, 11 Dec 2026)

Protokol dinyatakan di PROTOCOL.md sebelum locked dibaca. Repo tidak diedit
(git status bersih), tidak submit, tidak posting room.
Baseline tereproduksi persis: blind614 0.8453/0.1469, WF614 0.7364/0.2191,
worst WF fold 0.5020 (WF1 test2024), placebo 0.4898±0.0880.
Snapshot sha256 42a71213…4393 (= blind-splits.json).

## Seleksi nested (inner WF test2022/2023, guard blind reps0-2, shift-stress)
Baseline: innerAUC 0.6308, innerBrier 0.0757, shift 0.4132, guardAUC 0.8823, guardBrier 0.1310.
Eligible (guard>=base-0.003, inner>=base-0.005, shift<=base+0.005, inner/guard naik>0.003): TIDAK ADA (0/33).

| Kandidat | innerAUC | shift | guardAUC | guardBrier | catatan |
|---|---|---|---|---|---|
| stem first k1..k30 | 0.5839 | 0.4198 | 0.8905-0.8907 | 0.1257 | guard naik, inner runtuh |
| stem prefix6 k1..k30 | 0.5839 | 0.4198 | 0.8918-0.8919 | 0.1251-0.1253 | guard terbaik, inner runtuh |
| stem prefix4 k10/k30 | 0.5795 | 0.4152 | 0.8851-0.8852 | 0.1279-0.1281 | |
| stem first2 (semua k) | 0.6308 | 0.4132 | 0.8819 | 0.1315 | nyaris nol (24 baris multi di 614) |
| stem tokenset (semua k) | 0.6331 | 0.4131 | 0.8807-0.8808 | 0.1319 | naik inner +0.0023 < ambang 0.003 |
| stem shared k1 | 0.6554 | 0.4122 | 0.8792 | 0.1320 | inner terbaik; guard -0.0031 gagal ambang -0.003 |
| stem shared k3/k10/k30 | 0.6531/0.6498/0.6476 | 0.4122-0.4124 | 0.8780-0.8785 | 0.1324-0.1332 | k kecil lebih baik di inner |
| bundle first/prefix6 k3+clone+era+miss+kw8 | 0.4733 | 0.4314 | 0.8777/0.8791 | 0.1311/0.1302 | bundle runtuh di inner |
| bundle lain (prefix4/first2/tokenset/shared) | 0.5213-0.5793 | 0.4239-0.4262 | 0.8728-0.8746 | 0.1320-0.1345 | semua gagal |
| first k3 +clone | 0.5192 | 0.4217 | 0.8885 | 0.1264 | |
| first k3 +kw8 | 0.5135 | 0.4245 | 0.8811 | 0.1311 | |
| first k3 +era+miss | 0.5918 | 0.4270 | 0.8848 | 0.1267 | |

Inner fold detail: fold2022 (train n=14) identik baseline untuk semua stem
(tidak ada sibling eligible); perbedaan hanya fold2023 (train73/test71):
baseline 0.7344, first/prefix6 0.6406, tokenset 0.7388, shared k1 0.7835,
bundle first 0.4375. Smoothing k nyaris tidak berpengaruh untuk stem eksak
(sibling n kebanyakan 0/1); untuk shared, k=1 terbaik secara nested.

## Locked (dibaca sekali: baseline + eligible[tidak ada] + best-ineligible per protokol)
| Kandidat | blind614 AUC/Brier | WF614 AUC/Brier | worst WF fold | blind758 | WF758 |
|---|---|---|---|---|---|
| baseline shipped | 0.8453/0.1469 | 0.7364/0.2191 | 0.5020 | 0.7924/0.1853 | 0.6965/0.2272 |
| stem shared k1 (INELIGIBLE, reporting-only) | 0.8431/0.1479 | 0.7195/0.2301 | 0.4911 | 0.7922/0.1856 | 0.6807/0.2364 |

WF folds614 baseline: WF1 2024 n109 pos0.706 AUC0.5020 Brier0.2430;
WF2 n1 AUC nan Brier0.1087; WF3 2025+ n259 pos0.436 AUC0.7356 Brier0.2095.
Shared k1: WF1 0.4911/0.2463; WF3 0.7076/0.2239. Blind worst rep:
baseline 0.8229, shared 0.8193. Sibling coverage shared di WF test614: 0.398.
Placebo blind614: baseline 0.4898±0.0880; shared k1 0.4896±0.0698.

## Kesimpulan + caveat
- Varian identitas keluarga implementasi sendiri di atas model Lead TIDAK
  lolos seleksi nested; tidak ada kandidat eligible untuk diintegrasikan.
  Best-ineligible (shared k1) di locked justru turun WF -0.0169 AUC,
  Brier +0.0110 melewati bar 0.22, blind -0.0022. Plafon WF ~0.74 bertahan.
- Sinyal keluarga ada di guard blind (prefix6 guard +0.0096, guardBrier
  -0.0057) tapi runtuh di inner WF 2023 — pola memorisasi keluarga yang
  tidak bertahan melewati era, konsisten caveat Meguri. Blind locked untuk
  first/prefix6 sengaja TIDAK dibaca (tidak eligible, bukan best-ineligible).
- Perbedaan implementasi vs arah Meguri (bisa menjelaskan selisih hasil,
  tidak diuji post-hoc agar tidak tuning locked): (1) sibling strictly
  earlier diterapkan di semua protokol termasuk blind dan fitur train
  (kausal), bukan hanya test WF; (2) basis Lead sudah punya name-token TE +
  text NB sehingga sinyal nama/keluarga sebagian sudah terserap;
  (3) keyword 8 pilihan a priori sendiri; era numerik; extra lambda 6.
- Inner fold sangat kecil (2022 train14, 2023 test71 dgn sedikit negatif)
  sehingga innerAUC kasar; seleksi 33 kandidat di fold sekecil itu rawan
  nested overfit — shared k1 inner +0.0246 tidak bertahan di locked.
- Miss value 2.41 tidak berubah (model value tidak disentuh).
File: /tmp/lead-identity/{PROTOCOL.md,identity.ts,selection.log,full.log,selection.json,results.json,REPORT.md}
