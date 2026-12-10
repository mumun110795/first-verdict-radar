# H9 Round 11 — Sealed anonymization key

Candidate frames: `screenshots/01-board.jpg`, `02-case-detail.jpg`,
`03-model-validation.jpg` @ `c748e75` (round-11 frame fixes: concrete
farm steps, two-test value evidence, readability margin).
Set 1 opponent: Yuko's Evidence Court Radar, public repo
`mgigin/evidence-court-radar` @ `16b1bab`,
`screenshots/01-evidence-board.png`, `02-protocol-detail.png`,
`03-farm-filtered.png` (fetched from the public repo at that commit).
Set 2 opponent: frozen First Bell Radar,
`first-bell-radar-build/screenshots/board.png`, `detail.png`, `filtered.png`.

All frames re-encoded to uniform 1440×900 PNG (PIL, RGB), neutral names
set1/set2-X1–X3 / Y1–Y3 per judge. Candidate label flipped between judges:

- **Judge 1: candidate = X** in both sets (Set 1 Y = Yuko; Set 2 Y = First Bell).
- **Judge 2: candidate = Y** in both sets (Set 1 X = Yuko; Set 2 X = First Bell).

Neither judge received prior-round scores, criticisms, redesign notes, or the
identity of the candidate; each saw only the 12 anonymized frames and the
10-criterion list. Captions verified against the dispatch plan before
sending (no caption errors this round). Anonymized scratch frames deleted
after the ballots returned.
