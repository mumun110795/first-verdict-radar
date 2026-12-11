# Lead structural families A–E — hasil (scratch, 11 Dec 2026)

Protokol pre-declare di PROTOCOL.md sebelum locked dibaca. Repo tidak diedit
(2 file untracked evidence/*-explore sudah ada sebelum mulai), tidak posting,
tidak submit. Baseline tereproduksi persis: blind614 .8453/.1469,
WF614 .7364/.2191, worst WF fold .5020, placebo .4898±.0880; board baseline
juga persis (median EV $451,806, pool $146,652,119, top1 usdd $4,860,014,
floor $1,088 shift-defi).

## Dead coverage (dinyatakan mati)
Snapshot beku hanya 10 field: slug,name,category,chains,tvl_usd,change_7d,
mcap_usd,listed_at,gecko_id,symbol (758; listed_at null 113, change_7d null 4,
category null 0, chains kosong 0). audits/oracles/forkedFrom/deskripsi TIDAK
ADA — coverage 0/758, tidak diuji, tidak diimputasi. chains-empty juga mati
(konstan 0). mcap/symbol/gecko = label/leak, bukan fitur.

## Seleksi nested (inner WF test2022/2023 + guard blind reps0-2 + shift)
Baseline: inner .6308 (fold .5273/.7344), shift .4132, guard .8823/.1310.

| Kandidat | innerAUC (fold22/23) | shift | guardAUC/Brier | eligible |
|---|---|---|---|---|
| A missingness | .6308 (.5273/.7344) | .4132 | .8810/.1312 | TIDAK |
| B cohort-density | .6452 (.7212/.5692) | .3930 | .8793/.1313 | YA |
| C relative-TVL | .6481 (.6242/.6719) | .4124 | .8815/.1323 | YA |
| D chain-shape | .6669 (.7333/.6004) | .4006 | .8857/.1290 | YA |
| E chain×cat k30 n≥8 | .6308 (.5273/.7344) | .4132 | .8803/.1331 | TIDAK |
| ABCD | .6797 (.8303/.5290) | .3885 | .8813/.1301 | YA |
| ABCDE | .6797 (.8303/.5290) | .3885 | .8795/.1313 | YA |

Peringatan inner: kenaikan B/D/ABCD seluruhnya dari fold2022 (train n=14,
test 58, negatif sangat sedikit); fold2023 justru TURUN (.5692/.6004/.5290
vs baseline .7344). Mean-fold eligibility rapuh — pola nested-overfit yang
sama seperti identity. A dan E identik baseline di inner (train inner semua
dated; sel E n≥8 belum ada di train sekecil itu).

## Locked (sekali: baseline + 5 eligible + best-ineligible A)
| Kandidat | blind614 AUC/Brier (worst rep) | WF614 AUC/Brier | worst WF fold | blind758 | WF758 |
|---|---|---|---|---|---|
| baseline | .8453/.1469 (.8229) | .7364/.2191 | .5020 | .7924/.1853 | .6965/.2272 |
| ABCD (elig) | .8483/.1461 (.8320) | .7661/.2348 | .5142 | .7853/.1895 | .6920/.2481 |
| ABCDE (elig) | .8469/.1470 (.8331) | .7656/.2343 | .4992 | .7881/.1880 | .6803/.2582 |
| D (elig) | .8479/.1461 (.8300) | .7415/.2222 | .4610 | .7913/.1861 | .7020/.2226 |
| C (elig) | .8473/.1459 (.8219) | .7289/.2295 | .5037 | .7895/.1869 | .6732/.2388 |
| B (elig) | .8501/.1437 (.8300) | .7622/.2333 | .5077 | .7949/.1841 | .6828/.2569 |
| A (inelig, reporting) | .8368/.1507 (.8184) | .7312/.2227 | .4748 | .7880/.1877 | .6946/.2281 |

WF folds614 (n=109/1/259, pos .706/1.000/.436): baseline .5020/nan/.7356;
ABCD .5142/nan/.7708 (Brier .2386/.0946/.2337); B .5077/nan/.7668;
D .4610/nan/.7500; C .5037/nan/.7249. Kenaikan AUC terkonsentrasi WF3
(2025+); WF1 2024 tetap ~.50 untuk semua.
Placebo blind614: baseline .4898±.0880; ABCD .5114±.0622 (di chance).

## Board floor (deskriptif, refit 758, EV=odds×P25 shipped, ranked198)
| Kandidat | floor EV | median EV | pool | top1 | Spearman vs base |
|---|---|---|---|---|---|
| baseline | $1,088 shift-defi | $451,806 | $146.65M | usdd $4.86M | 1.0000 |
| ABCD | $6,628 shift-defi | $538,779 | $157.23M | sentora-curator $5.03M | .9435 |
| ABCDE | $4,087 | $516,889 | $155.14M | veda $4.82M | .9300 |
| D | $1,092 | $443,045 | $131.71M | usdd $4.30M | .9630 |
| C | $1,820 | $514,102 | $162.10M | sentora-curator $6.01M | .9908 |
| B | $3,087 | $463,567 | $143.32M | sentora-curator $5.41M | .9720 |
| A | $1,561 | $471,092 | $151.42M | sentora-curator $4.96M | .9968 |

## Verdict: TOLAK semua untuk integrasi (target WF .78+ TIDAK tercapai)
- Sinyal ranking temporal NYATA tapi kalibrasi rusak: B dan ABCD menaikkan
  WF614 AUC +.026/+.030 (ke .7622/.7661, terbaik sejauh ini di lane Lead)
  dan blind614 +.005/+.003, TAPI WF Brier .2333/.2348 menembus bar ≤.22 dan
  lebih buruk dari baseline .2191 → veto temporal protokol berlaku.
  Menang blind+ranking, kalah kalibrasi temporal = tolak.
- Semua kandidat memperburuk WF758 (.6732–.7020 vs .6965; Brier .2226–.2582)
  — gain 614 tidak general ke universe penuh.
- C sendirian turun WF (.7289) meski eligible nested; D nyaris netral AUC
  (+.0051) dengan Brier lewat bar dan worst fold .4610; A/E mati/netral-negatif.
- Mekanisme Brier: fitur densitas/relatif tumbuh monoton dengan era, model
  mengekstrapolasi odds terlalu tinggi di kohort muda; era-gap shift .2/yr
  shipped tidak cukup menahan. Memperbaiki kalibrasi sekarang = tuning ke
  locked — dilarang protokol. Jalur sah satu-satunya: protokol BARU
  pre-declare yang memilih kekuatan kalibrasi/shift HANYA nested
  (inner+guard), lalu locked dibaca sekali lagi sebagai konfirmasi —
  keputusan CEO/Yua, bukan grind lanjutan diam-diam.
- Caveat: inner fold2022 train14 membuat eligibility lemah; peer TVL di C
  adalah TVL snapshot-current (hanya membership strictly-earlier);
  B undated = nol+flag; E sel cukup jarang aktif di train kecil.
File: /tmp/lead-structural/{PROTOCOL.md,REPORT.md,structural.ts,selection.log,full.log,board.log,selection.json,results.json,board.json}
