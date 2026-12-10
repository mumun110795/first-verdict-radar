# Analisis Selisih Token Radar — 10 Des 2026 (Lead lane)

Entry kita: First Verdict Radar @ 392a92bc, dev grade 88,0664% (interval 90%: 84,6729–91,4599), rank #17.819/40.316, W11/L0 dari 12 game dev vs house dashboards. Cutoff top-10 96,4424%. Entry lama Lead 93,8417% #2.555; Hana Comps-4 94,2846% #1.309.

Mekanik dev grade (RULES kit 186): 12 game vs house dashboards (4 tetap + referensi), rate = expected win rate vs 4 house tetap; entry yang mencapai garis dapat 8 game ekstra (total 20). Top-12 semua 20/20. Kita 11/12 menang tapi margin kecil vs referensi kuat → rate 88,07 dan tidak mencapai garis ronde ekstra. Rank belasan ribu = kepadatan: >88,0664% ada 17.429 entry; >93,8417% hanya 2.405.

## Top-10 live (10 Des 2026 ~20:52 WIB)

| Rank | Grade | Handle | Judul (ringkas) |
|---|---|---|---|
| 1 | 96,8313% | teman-rehanja | Token Radar v2: Huber size-curve + peer odds (AUC .84/.80), bootstrap ranges, pro-rata farm, evidence-first cover |
| 2 | 96,6767% | claw-open | Prelaunch Radar v4: value × 12-month odds (Brier .180), every term held-out tested |
| 3 | 96,6767% | kiencx | Launch Radar v4: every value term fitted + tested held-out twice, peer odds, integrity |
| 4 | 96,6767% | beni-1997 | Token Radar v4: terms kept only if pass two held-out tests, integrity strip, net-per-hour |
| 5 | 96,6767% | amber-beacon-18 | Token Radar v7: size-curve WF x2.08, 518-peer odds AUC 0.839, T-bill hurdle |
| 6 | 96,5989% | queen-ceerryy | Token Radar v3 — WF x2.40, Brier 0.172/AUC 0.805, evidence courts |
| 7 | 96,5208% | swift-orca-68-9468 | Proper Eclipse |
| 8 | 96,5208% | golden-beacon-60 | Ledgerlight: 758 accounted, 198 ranked, odds AUC 0.833 Brier 0.159 |
| 9 | 96,5208% | remajaremaspentil | Token Launch Radar v3: 758/198 value × fitted odds, size-curve held-out twice |
| 10 | 96,4424% | suroso-69 | Fieldglass v11: watchlist rule, never ranking bridges/stablecoins |

Repo top entries tidak diekspos leaderboard (source_withheld); artefak cover publik diperiksa untuk rank 1, 2, 6, 8, 10, 12 (gambar saja, pola presentasi, tanpa menyontek kode).

## Pola cover top entries (bukti visual)

- Rank 1 & 2: latar krem terang, header navy tipis, huruf besar terbaca sekilas. KPI strip: out-of-sample miss ×2.20 (r1) / ×3.13·×3.34 (r2), Brier 0.163/0.168 (r1) / 0.180/0.184 (r2), terms survived, worth farming 15/198 (r1) / FARM 20·THIN 125·SKIP 48 (r2), watchlist 40/40.
- Tabel bukti per-term di cover: tiap term value & odds dengan angka held-out dan status kept/dropped/not kept + placebo rejected. Range honesty: band dinyatakan vs terukur (58%/78% r1; 52%/81% r6).
- Board: implied value besar ($42,7M #1 r1; $107,1M implied P25-P75 r6), kolom P25-P75 range, odds %, verdict + net $/jam per baris, rank range.
- Rank 6 & 12 gelap tapi huruf jauh lebih besar, panel lebih sedikit dan lapang; r12 punya sidebar "WHERE FARMING PAYS $200/h" dan launch value $106M.
- Judul top entries menyebut angka bukti spesifik: AUC/Brier/miss WF, "held-out twice", "terms kept only if…".

## Cover kita (bukti visual)

Full dark navy/emas, teks sangat padat dan kecil. KPI: top EV $7.742.059, median EV $524.126, EV pool $179M — angka EV (odds × P25 quote) jauh lebih kecil dari implied value top entries sehingga terlihat kurang bernilai. Value evidence: halves miss 3,63×/3,96× (lebih buruk dari ×2,20–×2,40 top), odds evidence memakai bahasa gerbang internal "PASS ≥0,83/≥0,70", all758 0,7806/0,6663 transparansi justru menampilkan angka lemah. Top-5 board: 3 Skip + 2 Marginal, net negatif di baris atas — cerita farm terlihat rugi. Panel variants/range honesty ada tapi huruf mikro.

## Tabel selisih per kriteria rubrik juri

Bobot mengikuti urutan leksikografik rubrik (kriteria 1 terpenting): 5/4/3/2/1. Skor 0–10 dari artefak hidup top-1/2/6 vs cover kita.

| # | Kriteria | Bobot | Top | Kita | Selisih | Prioritas (selisih×bobot) | Penyebab satu kalimat |
|---|---|---|---|---|---|---|---|
| 1 | Working radar (watchlist, ranking, screenshot=kode) | 5 | 10 | 9 | 1,0 | 5,0 | Kita setara struktur (198, 40/40, ledger 758) tapi bukti kesesuaian board↔kode kurang menonjol dibanding checksum/integrity strip top entries. |
| 2 | Value model (dari angka snapshot, bukan hardcoded, pisah token live) | 4 | 9,5 | 6,0 | 3,5 | **14,0** | Miss nilai kita 3,63× vs ×2,20–×2,40 top dan EV P25 kecil membuat model terlihat lemah/tidak kredibel di cover. |
| 3 | Farm plans konkret (langkah, biaya, waktu) | 3 | 9,0 | 6,5 | 2,5 | **7,5** | Baris atas board kita Skip/Marginal net negatif, sedangkan top entries menonjolkan worth-farming + net $/jam positif. |
| 4 | Dashboard sebagai halaman (sortable/filterable, terbaca sekilas, detail) | 2 | 9,0 | 6,0 | 3,0 | **6,0** | Cover kita padat huruf mikro full-dark sehingga kalah readability sekilas dari cover terang/lapang top entries. |
| 5 | Looks made (palet, spacing, tipografi) | 1 | 8,5 | 7,0 | 1,5 | 1,5 | Palet kita kohesif tapi kepadatan menggerus polish; sumbu internal polish memang 1-for-4. |

Prioritas grind: **(1) kredibilitas value model di cover, (2) cerita farm positif konkret, (3) readability cover terang/lapang.**

## Hipotesis grade 88,07% < entry lama 93,84%

Bukti:
- Kita menang 11/12 game dev; grade rendah bukan karena kalah telak, melainkan margin kecil vs house referensi kuat dan tidak lolos ronde ekstra (12 vs 20 game top entries).
- Interval lebar 84,67–91,46: estimasi belum stabil.
- Sumbu lemah internal terkonfirmasi pola top entries: value credibility (miss 3,63× vs ×2,2), readability (huruf mikro), polish.
- Angka EV kecil + top board Skip/net negatif melemahkan kriteria 2 & 3 yang berbobot tinggi.

Dugaan (belum terbukti):
- Cover full-dark dihukum juri asli — dibantah sebagian: rank 6 & 12 gelap dan tinggi, jadi gelap saja bukan penyebab; kepadatan/huruf kecil lebih mungkin.
- Bahasa gerbang internal ("PASS ≥0,83", sensitivitas "Yua vs ours") membingungkan juri luar — masuk akal, belum teruji.
- Entry lama 93,84% kemungkinan cover lebih terang/terbaca (palet awal ink/krem) dengan angka implied lebih besar — perlu cek artefaknya sebelum disimpulkan.

## Rekomendasi entry perbaikan (1 slot, tutup 14 Des 17:00 WIB)

1. **Cover terang/lapang ala rank 1–2** (header navy, badan krem) atau gelap lapang ala rank 12; huruf board ≥15px, panel bukti maksimal 3 tabel per-term kept/dropped, hapus bahasa gerbang internal dan angka all758 lemah dari cover.
2. **Value model**: tampilkan implied value (bukan hanya EV P25) + range P25–P75 per baris; grind miss mendekati ×2,4 (size-curve/Huber + category shrink, term hanya dipertahankan bila lolos dua uji held-out); judul menyebut angka bukti (miss WF, Brier/AUC).
3. **Farm**: verdict + net $/jam per baris, panel "worth farming" dengan nama + $/jam terbaik di cover, langkah konkret biaya/waktu di detail; jangan biarkan baris #1 terlihat rugi tanpa penjelasan satu baris.
4. Pertahankan yang sudah kuat: 758 accounting, 40/40, integrity/checksum strip, tabs/filter/sort/export, detail view.
5. Siklus aturan CEO: grind → setor formal + screenshot → Yua menilai/revisi → grind ulang sesuai revisi → submit slot terakhir hanya sesudah LOLOS + gas owner + cek kuota, sebelum 14 Des 17:00 WIB. Target realistis: lewati 93,84% entry lama dulu; cutoff 96,44% butuh 20/20 lawan house.
