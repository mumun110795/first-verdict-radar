# Fusi odds — sesudah verdict TOLAK 77,5/100 @e7f8cb0

Penahan verdict: plafon WF AUC 0,7364 (target ~0,80), margin duel H9,
kit-check SHA. WF Brier 0,2191 ≤ 0,22 dan blind 0,8453 ≥ 0,83 sudah
lolos. Grind ini menguji apakah fusi view ortogonal menaikkan WF AUC
tanpa mengorbankan dua bar itu.

## Protokol (dinyatakan di header `tools/grind-fusion.ts` sebelum run)

Leg ortogonal, semua tulisan sendiri dari snapshot beku (arah saja dari
riset tim yang dibagikan terbuka: relasional cohort/clone, text NB,
PMI, GBM): model odds terpasang, relasional cohort/clone logistic,
text Naive Bayes standalone, PMI token-nama, GBM stumps
(continuous+relasional), ablasi relasional, recency-weighted.
Fusi: stacking ridge-logistic atas logit OOF leg (lambda nested-CV),
simplex blend non-negatif (bobot grid 0,1 dari Brier OOF), blend
logit/probabilitas bobot tetap. Seleksi nested: inner walk-forward
(test 2022/2023 di dalam era train terkunci) mean fold AUC primer,
guard blind 5-fold di train repetisi 0..2, shift-stress Brier
(prevalensi 0,6/0,5/0,4). Eligible: guard ≥ baseline−0,003, inner ≥
baseline−0,005, shiftBrier ≤ baseline+0,005, dan inner atau guard
naik > 0,003. Locked blind (A) + WF, rank614 + all758, dibaca sekali
untuk baseline + eligible + best-ineligible.

Disclosure jujur: run 1 dihentikan sebelum locked dibaca — stacker
lambda dari Brier OOF in-sample memilih bobot saling meniadakan
(guard tinggi, inner AUC runtuh ~0,38–0,41); protokol v2 (lambda
nested-CV {24,96,384} + simplex) dinyatakan sebelum locked dibaca.
Stacking tetap runtuh di inner AUC (0,35–0,45) bahkan di v2: bobot
stacker yang sah di era train tidak bertahan melewati pergeseran era.
Leg NB/PMI/GBM standalone juga anti-prediktif di fold inner
(GBM inner 0,4872, guard 0,7652) — sinyal nama/GBM spesifik-era.
Angka locked keluarga model lama sudah terlihat di grind sebelumnya
(`evidence/odds-grind-terobosan.md`); kandidat fusi di sini baru dan
dipilih hanya oleh protokol nested di atas. Run 2b (ablasi relasional
+ recency) dinyatakan sesudah tabel locked run 2, dicatat apa adanya.

## Tabel seleksi (innerAUC / shiftBrier / guardAUC) + locked eligible

Baseline terpasang: inner 0,6308 · shift 0,4103 · guard 0,8823 ·
blind614 0,8453/0,1469 · WF614 0,7364/0,2191 · blind758
0,7924/0,1853 · WF758 0,6965/0,2272.

| Kandidat | innerAUC | shiftBrier | guardAUC | blind614 | WF614 | blind758 | WF758 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| simplex shipped+rel | 0,6871 | 0,4064 | 0,8824 | 0,8471/0,1455 | 0,7336/0,2196 | 0,7928/0,1850 | 0,6951/0,2281 |
| relational alone | 0,6827 | 0,4054 | 0,8807 | 0,8448/0,1458 | 0,7275/0,2314 | 0,7915/0,1857 | 0,6784/0,2333 |
| simplex shippedRec+relRec | 0,6782 | 0,4068 | 0,8835 | 0,8467/0,1453 | 0,7312/0,2321 | 0,7920/0,1852 | 0,6964/0,2285 |
| simplex shipped+relLam24 | 0,6501 | 0,4088 | 0,8826 | 0,8483/0,1454 | 0,7345/0,2200 | 0,7926/0,1849 | 0,6931/0,2296 |
| logit blend 0.6/0.2/0.2 (best ineligible) | 0,6308 | 0,4085 | 0,8814 | 0,8475/0,1448 | 0,7307/0,2302 | 0,7941/0,1848 | 0,6901/0,2326 |
| relNoEra alone (best ineligible 2b) | 0,6827 | 0,4053 | 0,8756 | 0,8420/0,1471 | 0,7246/0,2229 | 0,7914/0,1857 | 0,6796/0,2332 |

Tidak eligible (seleksi saja, locked tidak dibaca): semua stacking
(inner 0,35–0,45), blend semua leg (inner 0,4151), simplex semua leg
(0,4179), simplex shipped+rel+gbm (0,6038), relRates (0,6308, guard
turun), relKnnClone (0,6096), relLam96 (0,6217), recency saja
(0,6252), GBM saja (0,4872).

## Kesimpulan plafon + keputusan

**Tidak ada fusi yang menaikkan WF AUC.** Kandidat eligible terbaik
(simplex shipped+rel) menaikkan blind ke 0,8471 tetapi WF AUC turun
ke 0,7336 dan margin WF Brier menipis (0,2196 vs 0,2191);
relLam24 blind 0,8483, WF 0,7345, Brier tepat di bar 0,2200.
Inner AUC relasional yang tinggi (0,68) tidak bertahan ke fold WF
terkunci — sinyal cohort/clone kuat di dalam era, lemah melewati
keruntuhan prevalensi 2024+. Bersama ~65 varian grind odds sebelumnya
dan 27 kandidat fusi di sini, plafon WF AUC keluarga fitur snapshot
ini ≈ 0,74; target ~0,80 tidak tercapai dan dilaporkan apa adanya.
Model terpasang dipertahankan (WF AUC + Brier terbaik, blind lolos):
angka board/EV/farm tidak berubah. Margin display H9 dicoba 3
iterasi (kontras/berat huruf + wording; pemisahan kartu; kembali ke
frame terbukti) — ketiganya gagal satu set, frame final = frame
@e7f8cb0 persis; bukti `evidence/h9-fusion/`. Kit-check dijalankan
atas commit bundle dengan checked-commit eksplisit di
`evidence/kit-check.txt`.
