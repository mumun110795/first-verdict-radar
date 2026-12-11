# Display grind — Verdict Ledger Radar (11 Dec 2026)

Konteks: koreksi CEO kuota Token Radar 5/hari, total 10, Lead terpakai 3
— lane Lead lanjut. Penahan verdict terakhir TOLAK 49: hard gate H9,
readability + polish kalah di hampir semua balot. Model tidak diubah
(plafon WF AUC ~0,74 sudah terbukti di fusion grind; tidak ada ide
ortogonal baru yang sah tanpa tuning ke tabel terkunci).

Redesign cover (tulisan sendiri):
- Band header gelap ink-navy, judul emas serif "Verdict Ledger Radar"
  (judul baru, berbeda dari entri sebelumnya), tagline + angka bukti
  kontras tinggi, snapshot putih/emas.
- Kartu KPI/top-5/panel putih di halaman krem lebih dalam; top-5
  ditambah bar EV proporsional; strip formula jadi band gelap,
  integrity jadi band hijau gelap teks putih — satu strip bukti.
- Header tabel gelap ink dengan teks emas; zebra lebih tegas.
- Lantai huruf shot-mode dinaikkan (KPI, panel, tabel), subline KPI
  disembunyikan di shot untuk memberi udara ke panel + baris tabel;
  20 baris + pager tetap masuk frame 1440x900.
- Angka/model identik: blind 0,8453, WF AUC 0,7364, WF Brier 0,2191,
  WF value miss 2,41x, EV pool $146.652.121, farm 22/99/77.
- Feature test 35/35, 0 console error, dossier dalam cap.

Duel H9: lihat evidence/h9-ledger/ballots.md.
