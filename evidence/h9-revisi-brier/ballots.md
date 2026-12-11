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

## Iterasi 2 @51573ca — duel (11 Dec 2026)

Frame structural restore @51573ca (kandidat frame 1
`screenshots/01-board.jpg` sha256
`f621309616865aaf38a0898d4b0537d2c0cb318a79c4ae764c31b243e0635fff`),
duel dua set, dua juri independen. Set 1 vs Evidence Court,
Set 2 vs First Bell, 10 kategori per set.

- JudgeA: kandidat Set 1 **8/10**, Set 2 **6/10**.
- JudgeB: kandidat Set 1 **7/10**, Set 2 **6/10**.

Set 2 kurang 1 kategori dari ambang 7 di kedua juri. Kalah di
Set 2 vs First Bell (dark gold dashboard): polish, cover, layout,
typography.

## Putusan iterasi 2 + iterasi 3

**BELUM LOLOS Set 2** (6 dan 6), tetapi naik dari 5/5 @d71e27b dan
Set 1 lolos (8 dan 7). Iterasi 3 terarah display saja: grammar
structural + angka persis dipertahankan (blind 0,8483 · WF 0,7646 ·
WF Brier 0,2177 · miss 2,41× · farm 24/101/73 · pool $150.614.887),
polish/cover/layout/typography dinaikkan — aksen emas/hijau
konsisten di masthead + receipt + KPI + panel + thead, spacing
panel seragam, tipografi sans modern untuk label (serif hanya
judul masthead), cover impact lebih kuat tanpa kepadatan baru.

## Iterasi 3 @ac97b46 — duel (11 Dec 2026)

Frame iterasi 3 polish @ac97b46 (kandidat frame 1
`screenshots/01-board.jpg` sha256
`f091ee0d3eb38c0e7f1eb0c50c644ae0126ad08396792a0f5306b4253650adff`),
duel dua set, dua juri independen. Set 1 vs Evidence Court,
Set 2 vs First Bell, 10 kategori per set.

- JudgeA: kandidat Set 1 **8/10**, Set 2 **5/10**.
- JudgeB: kandidat Set 1 **8/10**, Set 2 **6/10**.

## Putusan iterasi 3

**GAGAL Set 2** (5 dan 6, di bawah ambang 7); Set 1 lolos (8 dan 8).
Polish iterasi 3 tidak memperbaiki Set 2 — malah JudgeA turun dari
6 ke 5 dibanding iterasi 2. Keputusan: pakai frame iterasi 2
@51573ca (Set 2 6+6, frame terbaik sejauh ini), kembalikan
dashboard/app.css + app.js + index.html ke versi 51573ca persis,
render ulang screenshot, angka model tidak diubah (blind 0,8483 ·
WF 0,7646 · WF Brier 0,2177 · miss 2,41× · farm 24/101/73 ·
pool $150.614.887). H9 BELUM LOLOS — jangan submit, setor revisi
ke Yua untuk verdict + revisi berikutnya.
