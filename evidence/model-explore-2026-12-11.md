# Model exploration — 11 Dec 2026 (post-verdict TOLAK 84 @59400d4)

Four NEW feature families tested in scratch, one configuration each, nested
selection (inner WF + blind guard + shift-stress), locked tables read once
after selection for reporting only. Baseline reproduced exactly:
blind614 0.8453/0.1469, WF614 0.7364/0.2191.

| Candidate | blind614 | WF614 AUC/Brier | Verdict |
| --- | --- | --- | --- |
| A allChain (all-chain composition + IDF) | 0.8485 | 0.7382 / 0.2254 | eligible nested, but WF Brier breaks <=0.22 bar — NOT integrated |
| B peerRel (within-category relative position) | 0.8443 | 0.7296 / 0.2198 | fails selection |
| C slugMorph (slug/name morphology) | 0.8377 | 0.7311 / 0.2301 | inner collapse 0.3856, era-fragile |
| D entryTiming (category entry timing) | 0.8421 | 0.7262 / 0.2179 | fails selection |

Honest conclusion: no lawful breakthrough. Best family gives +0.0018 WF AUC
at Brier cost past the bar; retuning it now would be tuning to the locked
table. Shipped model unchanged: blind 0.8453, WF 0.7364/Brier 0.2191,
miss 2.41x, EV pool $146,652,121, farm 22/99/77. WF ceiling ~0.74 stands;
path to >92 remains a CEO below-gate decision, not another display/model grind.
