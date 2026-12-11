# Lead value model — eksplorasi nested-CV (scratch, 11 Des 2026)

Protokol dinyatakan dulu di PROTOCOL.md sebelum kandidat dijalankan.
Seleksi hanya nested CV (outer 4×5 fold, inner 3×5 fold memilih grid
tiap keluarga); locked (halves/WF/expanding) dibaca sekali sesudahnya
untuk baseline vs challenger teratas. Repo tidak disentuh
(git status bersih @e725be4), tidak submit/posting.
Baseline tereproduksi persis di Python: halves 3,115×/3,427×,
WF 2,410×, σ 0,8788, calib 1,000, farm 22/99/77, EV pool recomputed
$146.651.801 vs shipped $146.652.121 (selisih $320 = odds terbulat
5 desimal di data.js).

## Hasil seleksi nested-CV (outer pooled median miss; baseline 3,553×)

| Keluarga | outer pooled | mean\|resid\| | menang fold | grid terpilih inner (dari 20) |
|---|---|---|---|---|
| F0 shipped | **3,553×** | 0,7038 | — | — |
| F1 robust Huber δ∈{.15,.3,.5,.8} | 3,955× | 0,7025 | 9/20 | δ0,8 ×12, δ0,15 ×4 |
| F2 quantile τ∈{.4,.5,.6}/OOF-shift | 4,035× | 0,7285 | 6/20 | τ0,6 ×7, τ0,4 ×6, shift ×4 |
| F3 era (offset/slope-dev/recency) | 3,956× | 0,7128 | 8/20 | menyebar 7 config |
| F4 identitas keluarga (name-root/first-chain/all-chains/cat×chain) | 3,809× | **0,6990** | 7/20 | menyebar 6 config |
| F5 fitur ekstra (chains/growth/log-age/cat-count/share) | 3,723× | 0,7207 | 6/20 | growth ×9, log-age ×7 |
| F6 kNN-comp blend | 3,748× | 0,7169 | 10/20 | menyebar 4 config |

Tidak ada keluarga memenuhi syarat integrasi yang dinyatakan
(≥0,05× lebih baik dari baseline + menang ≥12/20 fold + guard
mean|resid|): semuanya lebih buruk pada median miss outer.
F4/F1 sedikit lebih baik pada mean|resid| (−0,005/−0,001 log10)
tapi median miss-nya jauh lebih buruk — bukan perbaikan sah
menurut protokol. Pilihan grid inner tidak stabil antar-fold
(tanda sinyal lemah/noise, n=128).

F7 P25 quote (pinball τ=0,25, outer CV): shipped Gaussian 0,2993;
direct quantile τ0,25 0,2960 (−1,1%, di bawah ambang 2% yang
dinyatakan; coverage 0,723 vs 0,775 shipped — shipped quote
sebenarnya ~P22,5 empiris, lebih konservatif dari label P25);
σ per size-tercile +0,3%; σ per era-group −0,2%. Tidak disarankan.

## Locked read sekali (baseline vs challenger teratas F5-growth)

Config challenger dipilih inner-CV full-data (growth, inner 3,404×).

| | halves | pooled | WF time-split | expanding 2022/2023/2024/2025+ |
|---|---|---|---|---|
| F0 shipped | 3,115× / 3,427× | 3,311×* | 2,410× | 6,82× / 3,25× / 2,51× / 43,22× |
| F5 +growth | 4,064× / 3,459× | 4,001× | 2,676× | 5,19× / 2,67× / 2,67× / 73,01× |

*3,311 vs 3,312 shipped = definisi median n genap numpy vs TS.
Challenger lebih buruk di semua locked — konsisten dengan nested CV.
Dampak bila (seandainya) diintegrasi: EV pool $136.506.401
(−6,9% vs baseline recomputed), farm 18/96/84 (dari 22/99/77),
σ 0,8682, calib tetap 1,000. Rekomendasi: JANGAN integrasi;
model shipped tetap, EV/farm tidak berubah.

## Caveat penting (diagnostik deskriptif, bukan kandidat baru)

1. Halves vs WF bukan populasi yang sama. Halves menguji semua 128
   peers termasuk 33/128 tanpa listed_at (miss OOF deskriptif
   6,50×), kohort 2026 (6,33×) dan 2022 (4,82×); WF hanya menguji
   51 peers terdaftar ≥2024 (2024: 2,47×, 2025: 2,07× OOF).
   Jadi halves 3,12/3,43 di atas band ~2,6× sebagian adalah
   komposisi test, bukan semata model lebih buruk.
2. Young-age hinge rapuh antar-era: β hinge full-fit +0,246,
   WF-train (≤2023) tepat 0 (hinge tak aktif, semua umur ≥2,9 thn —
   WF 2,41× tidak menguji term ini sama sekali), train <2025
   β=−1,816 lalu ekstrapolasi ke test 2025+ (hinge train maks 0,10
   vs test median 0,86) → miss expanding 2025+ 43,22×. Itu
   ekstrapolasi di luar support, bukan angka headline, tapi
   menunjukkan koefisien hinge tidak stabil; 157/198 ranked rows
   punya hinge>0 sehingga quote mereka bergantung pada term ini
   (di full-fit term teridentifikasi dari peers 2025/26 di train).
3. n=128, median miss outer per-fold baseline berkisar
   1,89×–10,48×: perbedaan <~0,2× antar-model tidak dapat
   dibedakan dari noise fold. Semua keluarga baru berada dalam
   rentang itu atau lebih buruk.
4. Kesimpulan jujur: tidak ditemukan perbaikan sah untuk value
   miss dari keluarga era/quantile/identitas/robust/ekstra/kNN
   pada protokol nested ini. Halves tetap ~3,31× pooled; menutup
   gap ke band 2,6× pada halves kemungkinan butuh data/fitur di
   luar snapshot (mis. listed_at untuk 33 peers unknown) atau
   penerimaan bahwa band itu untuk populasi WF, bukan halves.
