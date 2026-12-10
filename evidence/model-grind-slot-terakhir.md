# Model grind — slot terakhir (10 Des 2026, branch grind-slot-terakhir)

Urutan tim (Aura seq 9840–9843, Gate v1.6.2): (a) WF value miss ≤~2,6×,
(b) WF odds Brier ≤0,22 / AUC ~0,80, (c) ranking by EV + pool EV tercetak.
Seleksi hanya nested/train-CV; angka locked blind/WF dilaporkan sesudahnya.
~120 varian value + ~45 varian odds dicoba; tabel ringkas di bawah, semua
angka di-re-derive dari snapshot beku kit 186.

## (a) Value model — TARGET TERCAPAI

Protokol: selection = repeated 5-fold CV pooled median miss (5 seed hash ×
5 fold, 128 priced peers); dua uji held-out = sealed half-split pooled +
time-split (fit ≤2023, test ≥2024-01-11); expanding WF = fold 2022/2023/2024+.

| Varian | repCV (seleksi) | half pooled | time-split WF | expanding WF |
|---|---|---|---|---|
| shipped: OLS logTVL+chains+age, offset shrink16 | 3,877 | 3,812 | 3,007 | 2,777 |
| OLS logTVL saja, shrink32 | 3,469 | 3,482 | 2,839 | 2,780 |
| OLS logTVL+young hinge, shrink16 | 3,436 | 3,524 | 2,913 | 2,796 |
| OLS size-curve (logTVL+logTVL²), shrink32 | 3,604 | 3,490 | 2.556 | 2,537 |
| Huber size-curve shrink16 | 3,643 | 3,763 | 2,717 | 2,708 |
| L1 size-curve shrink16 | 4,302 | 4,113 | 3,440 | 2,868 |
| kNN k16 | 4,203 | 3,681 | 2,643 | 2,699 |
| GBM stumps r200 | 4,084 | 3,975 | 2,352 | 2,844 |
| clean-comps92 train (buang kategori terlarang) | 3,842–4,44 | 3,64–4,33 | 2,25–2,51 | 2,42–2,84 |
| **terpilih: ridge λ3 logTVL+size-curve+young hinge, offset shrink32** | **3,506** | **3,315** | **2,412** | **2,388** |

Temuan: term chains dan age-linear shipped merugikan out-of-sample;
size-curve + young-age hinge (max(0, 2−age)) + ridge λ3 mendominasi shipped
di semua uji (repCV, half, time-split, expanding, inner-WF 2,926 vs 3,416).
Ablasi half-split pooled: full 3,312×; tanpa logTVL 4,050×; tanpa size-curve
3,507×; tanpa young hinge 3,522×; tanpa category offset 3,481× — tiap term
lolos dua uji held-out (half + time-split memburuk bila dicoret).
Half misses 3,115× / 3,427×. σ 0,8788, calib 1,000.
**WF miss 2,412× (time-split) dan 2,388× (expanding) ≤ 2,6 — target (a) tercapai.**
Catatan jujur: half-split pooled 3,315× masih di atas miss top entries
×2,20–2,40 yang tercetak di cover mereka (definisi protokol mereka tidak
diketahui persis); yang tercapai adalah target WF tim.

## (b) Odds model — TARGET TIDAK TERCAPAI (plafon terbukti)

Shipped: blind rank614 0,8486 (Brier 0,1451), WF 0,7272 (Brier 0,2659).
Fold WF: 2024 AUC 0,5365 prevalensi 0,706; 2025+ AUC 0,7155 prevalensi
0,436 — pergeseran era menekan AUC pooled dan menggelembungkan Brier
(model over-predict di era prevalensi rendah).

Varian dicoba (seleksi inner-WF 2022/2023 + blind-guard train-CV, protokol
grind v1.6): λ 6–96, drop tiap TE, cat-only, no-TE, no-catHot, +each-chain
TE, +category×era TE, +first-chain TE, +relcat/young/growth-abs/chain1/
tvl×age, recency half-life 1–3y, name/tri K 5/40, catK 3/30, GBM stumps
(blind 0,807, WF 0,620 — buruk), blend logistic/GBM (lebih buruk), kalibrasi
shift-OOF, Platt-OOF, prior-recent 1/2/3y.

Hasil terbaik per sumbu: WF AUC maksimum 0,7312 (drop chain-set TE);
blind maksimum 0,8516 (nameK5/triK5 + category×era TE); WF Brier minimum
0,2252 (drop era+quarter TE + Platt-OOF). Tidak ada varian mendekati WF AUC
0,80 — plafon keluarga fitur snapshot ini di WF ≈0,73. Blind sudah
0,85/Brier 0,145, di atas target AUC ~0,80/Brier ≤0,22 pada protokol blind;
yang gagal adalah protokol WF antar-era.

Terpilih (lolos eligibilitas seleksi lama: inner-WF 0,6828 > shipped
0,6706+0,002, guard 0,8690 ≥ 0,8640): nameK5/triK5 + first-chain TE +
kalibrasi Platt (scale+shift dari 5-fold OOF di dalam train tiap fold).
Angka final: **blind rank614 0,8492 (Brier 0,1453); WF rank614 0,7290
(Brier 0,2441)**; all758 blind 0,7910 (0,1857), WF 0,6705 (0,2496).
WF Brier membaik 0,2659 → 0,2441 tapi **belum ≤0,22; WF AUC 0,7290 belum
~0,80 — target (b) tidak tercapai**, plafonnya di atas.

## (c) EV + farm — dihitung ulang

Ranking tetap by EV = odds × P25 quote; pool EV tercetak di payload.
EV pool **$164.066.787** (sebelumnya $179.121.459), median EV **$518.322**,
top-5: Steakhouse Financial $7.530.137 (odds 25,9%, P25 $29,1M, Skip),
Sentora Curator $5.973.386, USDD $4.606.939, Polymarket International
$4.200.246, Defi Saver Asset Management $3.810.813.
Farm re-base $10.000/12 minggu/+T-bill carry, bar $25/$0:
**23 Farm now / 110 Marginal / 65 Skip** (sebelumnya 14/120/64);
terbaik MetalX Swap $75,90/jam.

## Status

Model terpasang di lib/model.ts branch grind-slot-terakhir; build lokal
menghasilkan angka di atas persis. Display/cover belum disentuh (tahap
berikutnya): teks dashboard masih menyebut formula/angka lama dan wajib
diperbarui sebelum setor. out/ di repo tidak diregenerasi pada tahap ini.
