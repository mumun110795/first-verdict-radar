# H9 Round 10 — Sealed anonymization key

Candidate frames: `screenshots/01-board.jpg`, `02-case-detail.jpg`,
`03-model-validation.jpg` @ `bc5dc17` (round-10 frame fixes).
Set 1 opponent: Yuko's Evidence Court Radar, public repo
`mgigin/evidence-court-radar` @ `16b1bab`,
`screenshots/01-evidence-board.png`, `02-protocol-detail.png`,
`03-farm-filtered.png` (fetched from the public repo at that commit).
Set 2 opponent: frozen First Bell Radar,
`first-bell-radar-build/screenshots/board.png`, `detail.png`, `filtered.png`.

All frames re-encoded to uniform 1440×900 PNG (PIL, RGB), neutral names
X1–X3 / Y1–Y3 per set. Candidate label flipped between judges:

- **Judge 1: candidate = X** in both sets (Set 1 Y = Yuko; Set 2 Y = First Bell).
- **Judge 2: candidate = Y** in both sets (Set 1 X = Yuko; Set 2 X = First Bell).

Neither judge received prior-round scores, criticisms, redesign notes, or the
identity of the candidate; each saw only the 12 anonymized frames and the
10-criterion list. Captions verified against the dispatch plan before
sending (no caption errors this round). Anonymized scratch frames deleted
after the ballots returned.
