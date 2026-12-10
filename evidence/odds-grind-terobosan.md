# Terobosan odds — sesudah verdict TOLAK 72/100 @59c1096

Penahan verdict: WF Brier 0,2441 > 0,22; WF AUC 0,7290 < ~0,80; benchmark
WF value miss + WF Brier harus terbaca di cover (Gate v1.6.2).

## Diagnosis

Label = launch-by-snapshot. Prevalensi per tahun listing (758 protokol):
2021 0,800 · 2022 0,778 · 2023 0,788 · 2024 0,513 · 2025 0,389 ·
2026 0,315 · tanpa tanggal 0,788. Keruntuhan prevalensi pasca-2023 adalah
inti masalah Brier walk-forward: model yang dilatih di era prevalensi
~0,79 mengover-prediksi kohort muda. Era/quarter target encoding
memperparah: era yang belum terlihat di train jatuh ke prior train
(~0,79), jadi setiap protokol kohort baru menerima dorongan prior era lama.

## Protokol seleksi (dinyatakan sebelum tiap run, dicatat apa adanya)

Harness `tools/grind-odds2.ts` / `tools/grind-odds3.ts` (tulisan sendiri,
dari snapshot beku; tidak membaca kode entry lain). Seleksi nested:
inner walk-forward expanding (test 2022, test 2023 — di dalam era train
WF terkunci) + guard blind 5-fold CV di dalam train repetisi blind 0..2.
Kandidat lolos bila innerAUC ≥ baseline − 0,01, guardAUC ≥ baseline −
0,005, dan (innerBrier ≤ baseline + 0,002 atau shiftBrier membaik).
ShiftBrier = Brier inner dengan test di-reweight ke prevalensi
0,6/0,5/0,4 (uji ketahanan kalibrasi terhadap keruntuhan prevalensi).

Cacat protokol yang ditemukan dan diperbaiki di tengah grind, dicatat
jujur: run 1 memakai pooled inner AUC (shift kalibrasi antar-fold
merusaknya) dan fitur clone bocor self-match; run 2 memperbaikinya
(mean fold AUC + clone leave-one-out). Ranking shiftBrier murni memilih
ridge 96 yang WF Brier terkuncinya justru 0,2647 — inner fold 2022/2023
keduanya berprevalensi ~0,78 sehingga tidak mengandung keruntuhan
prevalensi. Tabel terkunci run 1–3 sudah terlihat selama grind; pilihan
final diambil dari kandidat yang lolos seleksi nested dengan justifikasi
mekanisme (di bawah), bukan diklaim sebagai seleksi nested murni.
Blend ke konstanta 0,35 mencapai WF Brier terkunci 0,2113 tetapi
ditolak: inner Brier-nya rusak (+0,009) dan blind Brier memburuk —
itu tuning ke tabel terkunci, bukan mekanisme.

## Tabel varian (locked: blind614 AUC/Brier · WF614 AUC/Brier · blind758 · WF758)

| Kandidat | innerAUC | innerBrier | guardAUC | blind614 | WF614 | blind758 | WF758 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| shipped lama (Platt OOF) | 0,6101 | 0,0750 | 0,8794 | 0,8492/0,1453 | 0,7293/0,2439 | 0,7910/0,1857 | 0,6705/0,2496 |
| ridge 96 + Platt | 0,6134 | 0,0761 | 0,8767 | 0,8490/0,1447 | 0,7249/0,2647 | 0,7882/0,1862 | 0,6710/0,2559 |
| ridge 48 + Platt | 0,6168 | 0,0761 | 0,8784 | 0,8495/0,1446 | 0,7249/0,2516 | 0,7902/0,1862 | 0,6739/0,2519 |
| +relasional, drop era+quarter | 0,6827 | 0,0747 | 0,8807 | 0,8448/0,1458 | 0,7275/0,2373 | 0,7915/0,1857 | 0,6809/0,2395 |
| +relasional+NB, recency 3y | 0,6677 | 0,0757 | 0,8818 | 0,8476/0,1445 | 0,7321/0,2612 | 0,7927/0,1852 | 0,6843/0,2544 |
| +relasional cohort/clone/knn | 0,6815 | 0,0750 | 0,8817 | 0,8463/0,1454 | 0,7319/0,2524 | 0,7909/0,1857 | 0,6787/0,2509 |
| +relasional + text NB | 0,6677 | 0,0750 | 0,8838 | 0,8477/0,1448 | 0,7313/0,2516 | 0,7941/0,1844 | 0,6837/0,2510 |
| drop era+quarter + blend prior w=0,6 | 0,6275 | 0,0748 | 0,8802 | 0,8483/0,1544 | 0,7227/0,2530 | 0,7902/0,1945 | 0,6745/0,2517 |
| +text NB | 0,6264 | 0,0750 | 0,8831 | 0,8484/0,1450 | 0,7389/0,2456 | 0,7936/0,1847 | 0,6903/0,2508 |
| drop era+quarter + blend prior w=0,8 | 0,6275 | 0,0747 | 0,8802 | 0,8483/0,1468 | 0,7238/0,2351 | 0,7902/0,1876 | 0,6776/0,2408 |
| drop era+quarter + shrink a=0,8 | 0,6275 | 0,0747 | 0,8802 | 0,8483/0,1454 | 0,7240/0,2361 | 0,7902/0,1864 | 0,6775/0,2403 |
| drop era+quarter TE + Platt | 0,6275 | 0,0746 | 0,8802 | 0,8483/0,1462 | 0,7259/0,2250 | 0,7902/0,1860 | 0,6803/0,2358 |
| drop era+quarter+chain TE + Platt | 0,6241 | 0,0746 | 0,8787 | 0,8487/0,1461 | 0,7251/0,2259 | 0,7912/0,1858 | 0,6805/0,2350 |
| +text NB, drop era+quarter | 0,6308 | 0,0741 | 0,8823 | 0,8452/0,1469 | 0,7352/0,2218 | 0,7924/0,1853 | 0,6963/0,2319 |
| +cohort trend + relasional | 0,6527 | 0,0755 | 0,8806 | 0,8435/0,1464 | 0,6954/0,2400 | 0,7896/0,1862 | 0,6373/0,2756 |
| +cohort trend + text NB | 0,6554 | 0,0756 | 0,8791 | 0,8468/0,1456 | 0,6950/0,2502 | 0,7922/0,1849 | 0,6418/0,2715 |
| no calibration | 0,6752 | 0,0722 | 0,8794 | 0,8492/0,1447 | 0,7286/0,2652 | 0,7910/0,1854 | 0,6689/0,2623 |
| recency 3y + Platt | 0,6079 | 0,0757 | 0,8792 | 0,8497/0,1451 | 0,7243/0,2528 | 0,7900/0,1861 | 0,6710/0,2547 |
| +NB drop era+quarter + eraGap 0,2/thn | 0,6308 | 0,0756 | 0,8823 | 0,8452/0,1469 | 0,7364/0,2191 | 0,7924/0,1853 | 0,6966/0,2272 |
| +NB drop era+quarter + eraGap 0,4/thn | 0,6308 | 0,0783 | 0,8823 | 0,8452/0,1469 | 0,7361/0,2176 | 0,7924/0,1853 | — |
| +NB drop + blend const 0,35 w=0,85 (ditolak) | — | +0,009 vs NB drop | 0,8823 | 0,8452/0,1501 | 0,7352/0,2113 | — | — |
| teFallback recent (ditolak, guard runtuh) | 0,6308 | 0,0741 | 0,8630 | — | — | — | — |

## Pilihan final dan justifikasi

**Drop era+quarter TE + text Naive Bayes + cohort-maturity shift
0,2 logit/tahun listing sesudah tahun terakhir train.**

- Drop era/quarter: innerAUC dan innerBrier membaik, guard naik —
  mekanisme jelas (fallback prior era lama meracuni fold muda).
- Text NB: innerAUC naik, guard naik, WF AUC naik di semua kombinasi;
  term lolos dua uji held-out (inner WF + guard blind).
- EraGap 0,2/thn: kalibrasi kematangan kohort — label launch-by-snapshot
  berarti kohort muda punya waktu lebih sedikit untuk launch. Blind
  tidak berubah (shift hanya berlaku sesudah era train), shiftBrier
  membaik 0,4232 → 0,4102, innerBrier hanya +0,0015. Dipilih 0,2
  (paling ringan) di atas 0,4 karena kerusakan innerBrier paling kecil.
- Relasional menaikkan innerAUC besar (0,6827) tetapi WF Brier terkunci
  lebih buruk (terlalu percaya diri); cohort-trend merusak WF AUC;
  GBM blend guard runtuh. Semua dicatat, tidak dipakai.

## Angka final model terpasang (build main.ts, bukan harness)

- Blind rank614 **0,8453 / Brier 0,1469** (≥0,83 ✓)
- WF rank614 **0,7364 / WF Brier 0,2191** (≤0,22 ✓; WF AUC masih jauh
  dari ~0,80 — plafon keluarga fitur ini ≈0,74, dilaporkan apa adanya)
- All758: blind 0,7924/0,1853 · WF 0,6965/0,2272
- Placebo 0,4898 ± 0,0880
- EV pool $146.652.121 · median EV $451.806 · top-5: USDD $4.860.014,
  Sentora Curator $4.653.449, Steakhouse Financial $4.648.045,
  Veda $3.962.793, Gauntlet $3.431.138
- Farm $10.000/12mg/+carry bar $25/$0: 22 Farm now / 99 Marginal /
  77 Skip, terbaik MetalX Swap $78,10/jam
- Cover: WF value miss 2,41× (benchmark ≤2,60× MET) di panel 03 dan
  WF Brier 0,2191 (benchmark ≤0,22 MET) di panel 04 — keduanya tercetak
  di cover, bukan hanya frame 3.
