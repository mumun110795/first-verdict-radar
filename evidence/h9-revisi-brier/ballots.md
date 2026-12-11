# H9 revisi Brier — duel bersih (11 Dec 2026)

Duel bersih dua set, dua juri independen, atas frame revisi Brier
(kandidat frame 1 `screenshots/01-board.jpg` sha256
`abcc7b31f1e6ea76de66e66d70ee1b828fc55087beee6c5e2e22920106410f3a`).
Set 1 vs Evidence Court, Set 2 vs First Bell, 10 kategori per set.
Pemetaan label (dibuka sesudah balot masuk): JudgeA kandidat = X,
JudgeB kandidat = Y.

## Balot verbatim

- JudgeA: kandidat Set 1 **8/10**, Set 2 **6/10**.
- JudgeB: kandidat Set 1 **7/10**, Set 2 **5/10**.

Kalah di: polish, layout, typography, cover impact, readability
(label terpotong, padat).
Menang di: evidence, detail, accuracy, overall.

## Putusan

**GAGAL Set 2** (vs First Bell): kedua juri di bawah ambang 7
(6 dan 5), jadi H9 revisi Brier BELUM LOLOS. Set 1 lolos ambang
(8 dan 7). Iterasi berikutnya display saja — polish/layout/
typography/cover/readability, label tidak terpotong, kurangi
kepadatan — tanpa mengubah model/angka. Duel terkontaminasi
sebelumnya tetap tidak dipakai sebagai balot gate; lihat
contaminated-duel.md.

## Iterasi @d71e27b — duel bersih ulang (11 Dec 2026)

Frame display revision "modern cover" @d71e27b (kandidat frame 1
`screenshots/01-board.jpg` sha256
`0dc134d18f344d69c652d461d5474b84098a8e130ff5b5f517977b215a3d2bc1`),
duel bersih dua set, dua juri independen. Set 1 vs Evidence Court,
Set 2 vs First Bell, 10 kategori per set.

- JudgeA: kandidat Set 1 **7/10**, Set 2 **5/10**.
- JudgeB: kandidat Set 1 **7/10**, Set 2 **5/10**.

Kalah di Set 2 vs First Bell: polish, cover, layout, typography,
hierarchy.

## Putusan iterasi @d71e27b

**GAGAL lagi Set 2** (kedua juri 5/10, di bawah ambang 7); Set 1
lolos ambang pas (7 dan 7). Modern cover tidak memperbaiki duel —
malah Set 1 turun dari 8/7 ke 7/7. Iterasi 2: kembali ke layout
frame structural @21dc00f yang LOLOS duel 8+8/7+7, dengan angka
model sekarang persis (blind 0,8483 · WF 0,7646 · WF Brier 0,2177 ·
miss 2,41× · farm 24/101/73 · pool $150.614.887), checklist fitur
dan pagination 20 atas/bawah tetap, model tidak diubah.
