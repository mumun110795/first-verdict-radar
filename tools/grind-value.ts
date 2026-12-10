// Gate v1.6 value-model grind harness (not part of the shipped entry).
//
// Selection protocol — fixed in advance, train-CV only:
//   * Selection score: 5-fold cross-validation over the 128 priced peers
//     (folds by fnv1a(slug) % 5, the same assignment the calibration uses);
//     pooled median miss of the out-of-fold predictions. The winner is the
//     candidate with the lowest CV miss; the shipped configuration stands
//     unless a candidate's CV miss is strictly lower.
//   * Reported for every candidate, shipped or not: the CV miss, the
//     sealed half-split pooled median miss (the protocol the shipped
//     report already uses) and a time-split miss (fit on peers listed
//     up to 2023-12-31, scored on peers listed later) — the value model's
//     walk-forward evidence.
// Usage: node tools/grind-value.ts <kit>/input/snapshot.json
import { readFileSync } from 'node:fs';
import {
  classify,
  fitValueCore,
  parseSnapshot,
  predictValueLog,
  SHIPPED_VALUE,
  type Protocol,
  type ValueConfig,
} from '../lib/model.ts';
import { fnv1a, median } from '../lib/stats.ts';

const snapshot = parseSnapshot(readFileSync(process.argv[2]!, 'utf8'));
const classified = classify(snapshot);
const comps = classified.live.filter((p) => (p.mcap_usd ?? 0) > 0);
const asOf = snapshot.as_of;

function missOf(pred: number, actual: number): number {
  return Math.max(pred / actual, actual / pred);
}

function cvMiss(config: ValueConfig): number {
  const pool: number[] = [];
  for (let f = 0; f < 5; f++) {
    const train = comps.filter((p) => fnv1a(p.slug) % 5 !== f);
    const test = comps.filter((p) => fnv1a(p.slug) % 5 === f);
    const fit = fitValueCore(train, asOf, null, config);
    for (const p of test) pool.push(missOf(Math.pow(10, predictValueLog(fit, p)), Math.max(1, p.mcap_usd ?? 1)));
  }
  return median(pool);
}

function halfSplitMiss(config: ValueConfig): { pooled: number; halves: [number, number] } {
  const pool: number[] = [];
  const halves: [number, number] = [0, 0];
  for (let s = 0; s < 2; s++) {
    const train = comps.filter((p) => fnv1a(p.slug) % 2 !== s);
    const test = comps.filter((p) => fnv1a(p.slug) % 2 === s);
    const fit = fitValueCore(train, asOf, null, config);
    const ms = test.map((p) => missOf(Math.pow(10, predictValueLog(fit, p)), Math.max(1, p.mcap_usd ?? 1)));
    halves[s] = median(ms);
    pool.push(...ms);
  }
  return { pooled: median(pool), halves };
}

function timeSplitMiss(config: ValueConfig): { miss: number; nTrain: number; nTest: number } {
  const dated = comps.filter((p) => p.listed_at !== null);
  const train = dated.filter((p) => p.listed_at! <= '2023-12-31');
  const test = dated.filter((p) => p.listed_at! >= '2024-01-11');
  if (train.length === 0 || test.length === 0) return { miss: NaN, nTrain: train.length, nTest: test.length };
  const fit = fitValueCore(train, asOf, null, config);
  const ms = test.map((p) => missOf(Math.pow(10, predictValueLog(fit, p)), Math.max(1, p.mcap_usd ?? 1)));
  return { miss: median(ms), nTrain: train.length, nTest: test.length };
}

const V = SHIPPED_VALUE;
const CANDIDATES: { name: string; config: ValueConfig }[] = [
  { name: 'shipped: all terms, shrink 8, cap ±0.75', config: { ...V } },
  { name: 'drop 7d growth', config: { ...V, dropTerms: [4] } },
  { name: 'drop age', config: { ...V, dropTerms: [3] } },
  { name: 'drop age + 7d growth', config: { ...V, dropTerms: [3, 4] } },
  { name: 'drop log10 chains', config: { ...V, dropTerms: [2] } },
  { name: 'drop 7d growth + log10 chains', config: { ...V, dropTerms: [2, 4] } },
  { name: 'shrink 16', config: { ...V, shrinkK: 16 } },
  { name: 'shrink 4', config: { ...V, shrinkK: 4 } },
  { name: 'offset cap ±0.50', config: { ...V, capAbs: 0.5 } },
  { name: 'drop 7d growth, shrink 16', config: { ...V, dropTerms: [4], shrinkK: 16 } },
];

console.log(`priced peers: ${comps.length}`);
console.log('| Candidate | CV miss (selection) | Half-split pooled | Half 1 | Half 2 | Time-split miss | n train/test |');
console.log('| --- | --- | --- | --- | --- | --- | --- |');
let winner: { name: string; cv: number } | null = null;
for (const c of CANDIDATES) {
  const cv = cvMiss(c.config);
  const hs = halfSplitMiss(c.config);
  const ts = timeSplitMiss(c.config);
  console.log(
    `| ${c.name} | ${cv.toFixed(3)}× | ${hs.pooled.toFixed(3)}× | ${hs.halves[0].toFixed(3)}× | ${hs.halves[1].toFixed(3)}× | ${Number.isNaN(ts.miss) ? 'n/a' : ts.miss.toFixed(3) + '×'} | ${ts.nTrain}/${ts.nTest} |`,
  );
  if (winner === null || cv < winner.cv) winner = { name: c.name, cv };
}
console.log(`\nCV winner: ${winner!.name} (${winner!.cv.toFixed(3)}×)`);
