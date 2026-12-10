// Gate v1.6 odds grind harness (not part of the shipped entry).
//
// Selection protocol — fixed in advance, nested/train-CV only:
//   * WF-selection score: inner expanding-window folds whose test windows
//     (2022, 2023) sit strictly inside the locked walk-forward's
//     TRAINING era; no locked WF test row (2024 onward) is ever scored for
//     selection. Pooled AUC on the rank614 universe.
//   * Blind-guard score: for every locked repetition, 5-fold CV by
//     fnv1a(slug) % 5 inside that repetition's TRAIN rows only (rank614);
//     the locked test rows are never touched for selection.
//   * Eligibility (decided before any locked number was read): blind-guard
//     no worse than the shipped config's guard − 0.003, and WF-selection
//     better than the shipped config's by more than +0.002. Among eligible
//     candidates the highest WF-selection wins; ties break on blind-guard.
// Locked reporting: every candidate is then measured ONCE on the locked
// blind (A) and walk-forward protocols, both universes, and printed —
// shipped or not. That full table is the disclosure record.
//
// Usage: node tools/grind-odds.ts <kit>/input/snapshot.json
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildOddsDesign,
  classify,
  fitLogistic,
  labelOf,
  measureUniverse,
  oddsLogit,
  parseSnapshot,
  SHIPPED_ODDS,
  type OddsConfig,
  type Protocol,
  type SplitFile,
} from '../lib/model.ts';
import { auc, fnv1a, mean, sigmoid } from '../lib/stats.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const snapshot = parseSnapshot(readFileSync(process.argv[2]!, 'utf8'));
const splits = JSON.parse(readFileSync(join(here, '..', 'evidence', 'blind-splits.json'), 'utf8')) as SplitFile;
const classified = classify(snapshot);
const universe614 = new Set<string>();
for (const p of classified.live) universe614.add(p.slug);
for (const p of classified.ranked) universe614.add(p.slug);
const bySlug = new Map(snapshot.protocols.map((p) => [p.slug, p]));

// ------------------------------------------------------------- selection

// No rank614 protocol carries a listing date before 2021, so the earliest
// feasible inner folds test on 2022 and 2023 — both strictly inside the
// locked walk-forward's training era (its first test window opens 2024).
const INNER_WF = [
  { trainEnd: '2021-12-31', testStart: '2022-01-11', testEnd: '2022-12-31' },
  { trainEnd: '2022-12-31', testStart: '2023-01-11', testEnd: '2023-12-31' },
];

function wfSelection(config: OddsConfig): number {
  const dated = snapshot.protocols.filter((p) => p.listed_at !== null && universe614.has(p.slug));
  const probs: number[] = [];
  const labels: number[] = [];
  for (const def of INNER_WF) {
    const train = dated.filter((p) => p.listed_at! <= def.trainEnd);
    const test = dated.filter((p) => p.listed_at! >= def.testStart && p.listed_at! <= def.testEnd);
    const design = buildOddsDesign(train, snapshot.as_of, config);
    const beta = fitLogistic(design, train);
    for (const p of test) {
      probs.push(sigmoid(oddsLogit(design, beta, p)));
      labels.push(labelOf(p));
    }
  }
  return auc(probs, labels);
}

function blindGuard(config: OddsConfig): number {
  const aucs: number[] = [];
  for (const rep of splits.repetitions) {
    const trainAll = rep.train
      .map((s) => bySlug.get(s)!)
      .filter((p: Protocol) => p !== undefined && universe614.has(p.slug));
    for (let f = 0; f < 5; f++) {
      const train = trainAll.filter((p) => fnv1a(p.slug) % 5 !== f);
      const test = trainAll.filter((p) => fnv1a(p.slug) % 5 === f);
      const design = buildOddsDesign(train, snapshot.as_of, config);
      const beta = fitLogistic(design, train);
      const a = auc(
        test.map((p) => sigmoid(oddsLogit(design, beta, p))),
        test.map(labelOf),
      );
      if (!Number.isNaN(a)) aucs.push(a);
    }
  }
  return mean(aucs);
}

// ------------------------------------------------------------- candidates

const S = SHIPPED_ODDS;
const CANDIDATES: { name: string; config: OddsConfig }[] = [
  { name: 'shipped: full encodings, LOO, log-odds, ridge 6', config: { ...S } },
  { name: 'ridge 1', config: { ...S, lambda: 1 } },
  { name: 'ridge 2', config: { ...S, lambda: 2 } },
  { name: 'ridge 3', config: { ...S, lambda: 3 } },
  { name: 'ridge 12', config: { ...S, lambda: 12 } },
  { name: 'ridge 24', config: { ...S, lambda: 24 } },
  { name: 'category encoding only + category indicators, ridge 6', config: { ...S, teMode: 'cat' } },
  { name: 'category encoding only, no indicators, ridge 6', config: { ...S, teMode: 'cat', catHot: false } },
  { name: 'no encodings + category indicators, ridge 6', config: { ...S, teMode: 'none' } },
  { name: 'continuous base only, ridge 6', config: { ...S, teMode: 'none', catHot: false } },
  { name: 'drop era + quarter encodings, ridge 6', config: { ...S, teDrop: ['era', 'quarter'] } },
  { name: 'drop name + trigram encodings, ridge 6', config: { ...S, teDrop: ['name', 'tri'] } },
  { name: 'drop chain-set encoding, ridge 6', config: { ...S, teDrop: ['chain'] } },
  { name: 'recency half-life 3y, ridge 6', config: { ...S, recencyHalfLifeYears: 3 } },
  { name: 'recency half-life 1.5y, ridge 6', config: { ...S, recencyHalfLifeYears: 1.5 } },
  { name: 'drop era + quarter encodings, ridge 3', config: { ...S, lambda: 3, teDrop: ['era', 'quarter'] } },
];

interface Row {
  name: string;
  wfSel: number;
  guard: number;
  blind614: number;
  wf614: number;
  blind758: number;
  wf758: number;
  eligible: boolean;
}

const rows: Row[] = [];
for (const c of CANDIDATES) {
  const wfSel = wfSelection(c.config);
  const guard = blindGuard(c.config);
  rows.push({ name: c.name, wfSel, guard, blind614: 0, wf614: 0, blind758: 0, wf758: 0, eligible: false });
  console.log(`selected-score ${c.name}: wfSel=${wfSel.toFixed(4)} guard=${guard.toFixed(4)}`);
}
const shipped = rows[0]!;
for (const r of rows) {
  r.eligible = r.guard >= shipped.guard - 0.003 && r.wfSel > shipped.wfSel + 0.002;
}
let winner: Row | null = null;
for (const r of rows.slice(1)) {
  if (!r.eligible) continue;
  if (winner === null || r.wfSel > winner.wfSel + 1e-12 || (Math.abs(r.wfSel - winner.wfSel) <= 1e-12 && r.guard > winner.guard)) {
    winner = r;
  }
}
console.log(`\nshipped guard=${shipped.guard.toFixed(4)} wfSel=${shipped.wfSel.toFixed(4)}`);
console.log(winner === null ? 'WINNER: none — shipped config stands' : `WINNER: ${winner.name}`);

// ------------------------------------------------- locked reporting (all)

for (let i = 0; i < CANDIDATES.length; i++) {
  const m614 = measureUniverse(snapshot, splits, universe614, CANDIDATES[i]!.config);
  const m758 = measureUniverse(snapshot, splits, null, CANDIDATES[i]!.config);
  rows[i]!.blind614 = m614.blind.mean;
  rows[i]!.wf614 = m614.wf.pooledAuc;
  rows[i]!.blind758 = m758.blind.mean;
  rows[i]!.wf758 = m758.wf.pooledAuc;
}

console.log('\n| Candidate | WF-sel (inner) | Blind-guard (train-CV) | Blind 614 | WF 614 | Blind 758 | WF 758 | Eligible |');
console.log('| --- | --- | --- | --- | --- | --- | --- | --- |');
for (const r of rows) {
  console.log(
    `| ${r.name} | ${r.wfSel.toFixed(4)} | ${r.guard.toFixed(4)} | ${r.blind614.toFixed(4)} | ${r.wf614.toFixed(4)} | ${r.blind758.toFixed(4)} | ${r.wf758.toFixed(4)} | ${r.eligible ? 'yes' : 'no'} |`,
  );
}
