// Fusion odds grind (verdict TOLAK 77.5/100 @e7f8cb0: WF AUC 0.7364
// ceiling vs ~0.80 target; WF Brier 0.2191 and blind 0.8453 already
// pass). Not part of the shipped entry.
//
// Protocol — declared here BEFORE any candidate is measured on the
// locked protocols in this run; nested/train-CV only:
//   * Legs (orthogonal views, all written from scratch in this repo;
//     directions only from the team's shared research): shipped odds
//     model, relational cohort/clone logistic, text Naive Bayes,
//     name-token PMI, GBM stumps over continuous+relational features,
//     kNN/clone-rate logistic.
//   * Fusion = stacking: leg logits are produced out-of-fold (5-fold
//     fnv1a) inside each training set; a ridge logistic stacker is fit
//     on those OOF logits (lambda in {1,6,24} chosen by OOF Brier
//     inside train). Legs are then refit on the full training set.
//     Equal-weight logit/probability blends are declared comparators.
//     A 0.2-logit/year cohort-maturity shift past the training era is
//     applied after fusion, exactly as shipped.
//   * Selection: inner walk-forward (test 2022, test 2023, inside the
//     locked WF training era) mean fold AUC is PRIMARY (this grind
//     targets WF AUC); blind guard = 5-fold CV inside train rows of
//     locked blind repetitions 0..2; shift-stress Brier (prevalence
//     reweight 0.6/0.5/0.4) guards calibration under era shift.
//     Eligible vs shipped baseline: guardAUC >= base - 0.003,
//     innerAUC >= base - 0.005, shiftBrier <= base + 0.005, and
//     (innerAUC > base + 0.003 OR guardAUC > base + 0.003).
//     Rank: innerAUC, then guardAUC, then shiftBrier.
// Protocol v2 (declared after selection rows for the first four
// candidates, BEFORE any locked number was read; the run was stopped):
// stacker lambda chosen by in-sample OOF Brier picked lambda=1 and
// cancelling weights — guard AUC stayed high but inner-WF AUC collapsed
// to ~0.38-0.41 (era shift breaks weight cancellation). V2: stacker
// lambda in {24,96,384} chosen by nested 5-fold CV over the OOF rows,
// plus simplex (non-negative, sum-to-1) logit blends whose weights are
// chosen on OOF Brier. Locked protocols remain unread until selection
// completes under v2.
//
//   * Locked blind (A) + walk-forward, universes rank614 and all758,
//     are read ONCE for baseline + eligible + best ineligible by
//     innerAUC. No locked number feeds selection. Disclosure: locked
//     numbers for earlier model families were seen in prior grinds
//     (evidence/odds-grind-terobosan.md); fusion candidates here are
//     new and selected only by the nested protocol above.
//
// Run 2b (declared after run 2 locked table, disclosed): relational
// ablations (drop catEra/clone, rates-only, knn+clone), stronger extra
// ridge, recency-weighted training — same nested selection; locked read
// once for newly eligible candidates. Run 2 result: simplex
// shipped+rel blind 0.8471, WF 0.7336/0.2196 — no WF AUC gain.
//
// Usage: node tools/grind-fusion.ts <kit>/input/snapshot.json
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ageYears, buildOddsDesign, categoryKey, classify, fitLogistic,
  growthFrac, labelOf, nameTokens, nameTrigrams, oddsFeatures, oddsLogit,
  parseSnapshot, SHIPPED_ODDS,
  type OddsConfig, type Protocol, type SplitFile,
} from '../lib/model.ts';
import { auc, brier, clamp, fnv1a, mean, sigmoid, solveLinear } from '../lib/stats.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const snapshot = parseSnapshot(readFileSync(process.argv[2]!, 'utf8'));
const splits = JSON.parse(readFileSync(join(here, '..', 'evidence', 'blind-splits.json'), 'utf8')) as SplitFile;
const classified = classify(snapshot);
const universe614 = new Set<string>();
for (const p of classified.live) universe614.add(p.slug);
for (const p of classified.ranked) universe614.add(p.slug);
const bySlug = new Map(snapshot.protocols.map((p) => [p.slug, p]));
const AS_OF = snapshot.as_of;
const asOfMs = Date.parse(`${AS_OF}T00:00:00Z`);
const logitOf = (p: number) => Math.log(clamp(p, 1e-6, 1 - 1e-6) / (1 - clamp(p, 1e-6, 1 - 1e-6)));

type Scorer = (train: Protocol[]) => (p: Protocol) => number;

// Leg-fit cache: the same training sets recur across candidates.
const fitCache = new Map<string, (p: Protocol) => number>();
function cached(name: string, scorer: Scorer): Scorer {
  return (train) => {
    const key = `${name}|${train.length}|${fnv1a(train.map((p) => p.slug).join(','))}`;
    let hit = fitCache.get(key);
    if (!hit) { hit = scorer(train); fitCache.set(key, hit); }
    return hit;
  };
}

function plattFit(logits: number[], labels: number[]): { scale: number; shift: number } {
  let best = { scale: 1, shift: 0 };
  let bestB = brier(logits.map((z) => sigmoid(z)), labels);
  for (let si = 4; si <= 30; si++) {
    const scale = si * 0.05;
    for (let sh = -30; sh <= 30; sh++) {
      const shift = sh * 0.1;
      const b = brier(logits.map((z) => sigmoid(scale * z + shift)), labels);
      if (b < bestB - 1e-12) { bestB = b; best = { scale, shift }; }
    }
  }
  return best;
}

// OOF logits of a leg inside train (5-fold fnv1a), for Platt/stacking.
function oofLogits(scorer: Scorer, train: Protocol[]): Map<string, number> {
  const out = new Map<string, number>();
  for (let f = 0; f < 5; f++) {
    const tr = train.filter((p) => fnv1a(p.slug) % 5 !== f);
    const te = train.filter((p) => fnv1a(p.slug) % 5 === f);
    const predict = scorer(tr);
    for (const p of te) out.set(p.slug, logitOf(predict(p)));
  }
  return out;
}

// ------------------------------------------------------------- shipped leg
function shippedLeg(config: OddsConfig): Scorer {
  return (train) => {
    const design = buildOddsDesign(train, AS_OF, config);
    const beta = fitLogistic(design, train);
    const oof = new Map<string, number>();
    for (let f = 0; f < 5; f++) {
      const tr = train.filter((p) => fnv1a(p.slug) % 5 !== f);
      const te = train.filter((p) => fnv1a(p.slug) % 5 === f);
      const d = buildOddsDesign(tr, AS_OF, config);
      const b = fitLogistic(d, tr);
      for (const p of te) oof.set(p.slug, oddsLogit(d, b, p));
    }
    const c = plattFit(train.map((p) => oof.get(p.slug)!), train.map(labelOf));
    return (p) => sigmoid(c.scale * oddsLogit(design, beta, p) + c.shift);
  };
}

// ------------------------------------------- extra-feature logistic (legs)
type ExtraBuilder = (train: Protocol[]) => { names: string[]; feat: (p: Protocol, loo: boolean) => number[] };

function extraScorer(config: OddsConfig, build: ExtraBuilder, lambdaExtra = 6): Scorer {
  const fitAll = (train: Protocol[]) => {
    const design = buildOddsDesign(train, AS_OF, config);
    const extra = build(train);
    const rawExtra = train.map((p) => extra.feat(p, true));
    const cols = extra.names.length;
    const mu: number[] = [];
    const sd: number[] = [];
    for (let c = 0; c < cols; c++) {
      const vs = rawExtra.map((r) => r[c]!);
      mu.push(mean(vs));
      const m = mu[c]!;
      sd.push(Math.max(1e-9, Math.sqrt(mean(vs.map((v) => (v - m) ** 2)))));
    }
    const rows = (list: Protocol[], loo: boolean) =>
      list.map((p) => [
        ...oddsFeatures(design, p, loo && config.loo ? labelOf(p) : null),
        ...extra.feat(p, loo).map((v, c) => (v - mu[c]!) / sd[c]!),
      ]);
    const x = rows(train, true);
    const y = train.map(labelOf);
    const d = x[0]!.length;
    const beta = new Array<number>(d).fill(0);
    for (let iter = 0; iter < 40; iter++) {
      const grad = new Array<number>(d).fill(0);
      const hess: number[][] = Array.from({ length: d }, () => new Array<number>(d).fill(0));
      for (let i = 0; i < x.length; i++) {
        const xi = x[i]!;
        let z = 0;
        for (let c = 0; c < d; c++) z += xi[c]! * beta[c]!;
        const prob = sigmoid(z);
        const w = Math.max(prob * (1 - prob), 1e-9);
        const resid = y[i]! - prob;
        for (let c = 0; c < d; c++) {
          grad[c]! += xi[c]! * resid;
          for (let e = c; e < d; e++) hess[c]![e]! += w * xi[c]! * xi[e]!;
        }
      }
      for (let c = 0; c < d; c++) {
        for (let e = 0; e < c; e++) hess[c]![e] = hess[e]![c]!;
        if (c > 0) {
          const lam = c < design.width ? config.lambda : lambdaExtra;
          grad[c]! -= lam * beta[c]!;
          hess[c]![c]! += lam;
        }
      }
      const step = solveLinear(hess, grad);
      let maxStep = 0;
      for (let c = 0; c < d; c++) { beta[c]! += step[c]!; maxStep = Math.max(maxStep, Math.abs(step[c]!)); }
      if (maxStep < 1e-10) break;
    }
    return { logit: (p: Protocol) => rows([p], false)[0]!.reduce((s, v, c) => s + v * beta[c]!, 0) };
  };
  return (train) => {
    const main = fitAll(train);
    const oof = new Map<string, number>();
    for (let f = 0; f < 5; f++) {
      const tr = train.filter((p) => fnv1a(p.slug) % 5 !== f);
      const te = train.filter((p) => fnv1a(p.slug) % 5 === f);
      const sub = fitAll(tr);
      for (const p of te) oof.set(p.slug, sub.logit(p));
    }
    const c = plattFit(train.map((p) => oof.get(p.slug)!), train.map(labelOf));
    return (p) => sigmoid(c.scale * main.logit(p) + c.shift);
  };
}

// Relational cohort/clone features (same definitions as the odds grind).
const relational: ExtraBuilder = (train) => {
  const prior = mean(train.map(labelOf));
  const shrunk = (n: number, pos: number, k: number) => (pos + k * prior) / (n + k);
  const group = (keyOf: (p: Protocol) => string) => {
    const m = new Map<string, { n: number; pos: number }>();
    for (const p of train) {
      const cell = m.get(keyOf(p)) ?? { n: 0, pos: 0 };
      cell.n++; cell.pos += labelOf(p);
      m.set(keyOf(p), cell);
    }
    return m;
  };
  const catChain = group((p) => `${categoryKey(p)}|${p.chains[0] ?? 'none'}`);
  const firstChain = group((p) => p.chains[0] ?? 'none');
  const catEra = group((p) => `${categoryKey(p)}|${p.listed_at ? p.listed_at.slice(0, 4) : 'unknown'}`);
  const tokenGroups = new Map<string, { n: number; pos: number }>();
  for (const p of train) {
    for (const t of nameTokens(p.name)) {
      const cell = tokenGroups.get(t) ?? { n: 0, pos: 0 };
      cell.n++; cell.pos += labelOf(p);
      tokenGroups.set(t, cell);
    }
  }
  const launched = train.filter((p) => labelOf(p) === 1).map((p) => ({ slug: p.slug, toks: new Set(nameTokens(p.name)) }));
  const vec = (p: Protocol) => [
    Math.log10(Math.max(1, p.tvl_usd)) / 2,
    Math.log10(1 + p.chains.length),
    (ageYears(p, asOfMs) ?? 3) / 3,
    (growthFrac(p) ?? 0) / 0.5,
  ];
  const trainVec = train.map(vec);
  const rate = (m: Map<string, { n: number; pos: number }>, key: string, k: number, loo: boolean, self: number) => {
    const cell = m.get(key);
    if (!cell) return prior;
    return loo ? shrunk(cell.n - 1, cell.pos - self, k) : shrunk(cell.n, cell.pos, k);
  };
  return {
    names: ['catChainRate', 'firstChainRate', 'catEraRate', 'cloneJaccard', 'tokenLaunchRate', 'knn50Rate'],
    feat: (p, loo) => {
      const self = labelOf(p);
      const toks = nameTokens(p.name);
      let clone = 0;
      const tokSet = new Set(toks);
      for (const s of launched) {
        if (loo && s.slug === p.slug) continue;
        let inter = 0;
        for (const t of tokSet) if (s.toks.has(t)) inter++;
        const jac = inter / Math.max(1, tokSet.size + s.toks.size - inter);
        if (jac > clone) clone = jac;
      }
      const tokenRate = toks.length === 0
        ? prior
        : mean(toks.map((t) => {
            const cell = tokenGroups.get(t);
            if (!cell) return prior;
            return loo ? shrunk(cell.n - 1, cell.pos - self, 5) : shrunk(cell.n, cell.pos, 5);
          }));
      const v = vec(p);
      const dists = train.map((q, i) => {
        if (loo && q.slug === p.slug) return { d: Infinity, y: 0 };
        const w = trainVec[i]!;
        let d = 0;
        for (let c = 0; c < 4; c++) d += (v[c]! - w[c]!) ** 2;
        if (categoryKey(q) !== categoryKey(p)) d += 1.0;
        return { d, y: labelOf(q) };
      }).sort((a, b) => a.d - b.d).slice(0, 50);
      return [
        rate(catChain, `${categoryKey(p)}|${p.chains[0] ?? 'none'}`, 8, loo, self),
        rate(firstChain, p.chains[0] ?? 'none', 10, loo, self),
        rate(catEra, `${categoryKey(p)}|${p.listed_at ? p.listed_at.slice(0, 4) : 'unknown'}`, 8, loo, self),
        clone,
        tokenRate,
        mean(dists.map((x) => x.y)),
      ];
    },
  };
};

// Standalone single-view legs: raw score -> Platt on OOF.
function standalone(rawOf: (train: Protocol[]) => (p: Protocol, loo: boolean) => number): Scorer {
  return (train) => {
    const oofScores = train.map((p) => {
      const tr = train.filter((q) => fnv1a(q.slug) % 5 !== fnv1a(p.slug) % 5);
      return rawOf(tr)(p, false);
    });
    const c = plattFit(oofScores, train.map(labelOf));
    const raw = rawOf(train);
    return (p) => sigmoid(c.scale * raw(p, false) + c.shift);
  };
}

const nbRaw = (train: Protocol[]) => {
  const prior = mean(train.map(labelOf));
  const counts = new Map<string, { pos: number; neg: number }>();
  let nPos = 0;
  let nNeg = 0;
  const featsOf = (p: Protocol) => [...nameTokens(p.name).map((t) => `w:${t}`), ...nameTrigrams(p.name).map((t) => `g:${t}`)];
  for (const p of train) {
    const y = labelOf(p);
    if (y) nPos++; else nNeg++;
    for (const f of featsOf(p)) {
      const cell = counts.get(f) ?? { pos: 0, neg: 0 };
      if (y) cell.pos++; else cell.neg++;
      counts.set(f, cell);
    }
  }
  const vocab = counts.size;
  return (p: Protocol, loo: boolean) => {
    const y = labelOf(p);
    let s = logitOf(prior);
    for (const f of featsOf(p)) {
      const cell = counts.get(f);
      if (!cell) continue;
      const pos = cell.pos - (loo && y === 1 ? 1 : 0);
      const neg = cell.neg - (loo && y === 0 ? 1 : 0);
      s += Math.log((pos + 1) / (nPos - (loo && y === 1 ? 1 : 0) + vocab)) -
           Math.log((neg + 1) / (nNeg - (loo && y === 0 ? 1 : 0) + vocab));
    }
    return s;
  };
};

// PMI view: mean pointwise mutual information of name tokens with the
// launch label, plus category-token PMI; train-only counts, smoothed.
const pmiRaw = (train: Protocol[]) => {
  const n = train.length;
  const nPos = train.filter((p) => labelOf(p) === 1).length;
  const tokN = new Map<string, number>();
  const tokPos = new Map<string, number>();
  const catTokN = new Map<string, number>();
  const catTokPos = new Map<string, number>();
  for (const p of train) {
    const y = labelOf(p);
    for (const t of nameTokens(p.name)) {
      tokN.set(t, (tokN.get(t) ?? 0) + 1);
      if (y) tokPos.set(t, (tokPos.get(t) ?? 0) + 1);
      const ck = `${categoryKey(p)}|${t}`;
      catTokN.set(ck, (catTokN.get(ck) ?? 0) + 1);
      if (y) catTokPos.set(ck, (catTokPos.get(ck) ?? 0) + 1);
    }
  }
  const pmi = (joint: number, marg: number) =>
    Math.log(((joint + 0.5) / (n + 1)) / (((marg + 0.5) / (n + 1)) * ((nPos + 0.5) / (n + 1))));
  return (p: Protocol) => {
    const toks = nameTokens(p.name);
    if (toks.length === 0) return 0;
    const a = mean(toks.map((t) => pmi(tokPos.get(t) ?? 0, tokN.get(t) ?? 0)));
    const b = mean(toks.map((t) => {
      const ck = `${categoryKey(p)}|${t}`;
      return pmi(catTokPos.get(ck) ?? 0, catTokN.get(ck) ?? 0);
    }));
    return a + 0.5 * b;
  };
};

// GBM stumps over shipped-design continuous features + relational.
function gbmLeg(rounds: number, lr: number): Scorer {
  return (train) => {
    const config: OddsConfig = { ...SHIPPED_ODDS, eraGapPerYear: 0 };
    const design = buildOddsDesign(train, AS_OF, config);
    const extra = relational(train);
    const prior = mean(train.map(labelOf));
    const feats = (list: Protocol[], loo: boolean) =>
      list.map((p) => [...oddsFeatures(design, p, loo ? labelOf(p) : null), ...extra.feat(p, loo)]);
    const x = feats(train, true);
    const y = train.map(labelOf);
    const d = x[0]!.length;
    const thresholds: number[][] = [];
    for (let col = 0; col < d; col++) {
      const vs = x.map((r) => r[col]!).sort((a, b) => a - b);
      const ts: number[] = [];
      for (let q = 1; q < 10; q++) ts.push(vs[Math.floor((q / 10) * vs.length)]!);
      thresholds.push([...new Set(ts)]);
    }
    interface Stump { col: number; thr: number; left: number; right: number }
    const stumps: Stump[] = [];
    const F = new Array<number>(train.length).fill(logitOf(prior));
    for (let round = 0; round < rounds; round++) {
      const resid = y.map((yi, i) => yi - sigmoid(F[i]!));
      let best: Stump | null = null;
      let bestGain = 0;
      for (let col = 0; col < d; col++) {
        for (const thr of thresholds[col]!) {
          let ln = 0, ls = 0, rn = 0, rs = 0;
          for (let i = 0; i < x.length; i++) {
            if (x[i]![col]! <= thr) { ln++; ls += resid[i]!; } else { rn++; rs += resid[i]!; }
          }
          if (ln < 15 || rn < 15) continue;
          const gain = (ls * ls) / ln + (rs * rs) / rn;
          if (gain > bestGain) { bestGain = gain; best = { col, thr, left: ls / ln, right: rs / rn }; }
        }
      }
      if (!best) break;
      stumps.push(best);
      for (let i = 0; i < x.length; i++) F[i]! += lr * (x[i]![best.col]! <= best.thr ? best.left : best.right);
    }
    const raw = (p: Protocol) => {
      const xs = feats([p], false)[0]!;
      let f = logitOf(prior);
      for (const s of stumps) f += lr * (xs[s.col]! <= s.thr ? s.left : s.right);
      return f;
    };
    const oofScores = train.map((p) => {
      const tr = train.filter((q) => fnv1a(q.slug) % 5 !== fnv1a(p.slug) % 5);
      return logitOf(gbmLegRawCache(rounds, lr, tr)(p));
    });
    const c = plattFit(oofScores, y);
    return (p) => sigmoid(c.scale * raw(p) + c.shift);
  };
}
// GBM OOF helper without its own Platt (avoid recursion): refit stumps.
const gbmRawCache = new Map<string, (p: Protocol) => number>();
function gbmLegRawCache(rounds: number, lr: number, train: Protocol[]): (p: Protocol) => number {
  const key = `${rounds}|${lr}|${train.length}|${fnv1a(train.map((p) => p.slug).join(','))}`;
  let hit = gbmRawCache.get(key);
  if (hit) return hit;
  const config: OddsConfig = { ...SHIPPED_ODDS, eraGapPerYear: 0 };
  const design = buildOddsDesign(train, AS_OF, config);
  const extra = relational(train);
  const prior = mean(train.map(labelOf));
  const feats = (list: Protocol[], loo: boolean) =>
    list.map((p) => [...oddsFeatures(design, p, loo ? labelOf(p) : null), ...extra.feat(p, loo)]);
  const x = feats(train, true);
  const y = train.map(labelOf);
  const d = x[0]!.length;
  const thresholds: number[][] = [];
  for (let col = 0; col < d; col++) {
    const vs = x.map((r) => r[col]!).sort((a, b) => a - b);
    const ts: number[] = [];
    for (let q = 1; q < 10; q++) ts.push(vs[Math.floor((q / 10) * vs.length)]!);
    thresholds.push([...new Set(ts)]);
  }
  interface Stump { col: number; thr: number; left: number; right: number }
  const stumps: Stump[] = [];
  const F = new Array<number>(train.length).fill(logitOf(prior));
  for (let round = 0; round < rounds; round++) {
    const resid = y.map((yi, i) => yi - sigmoid(F[i]!));
    let best: Stump | null = null;
    let bestGain = 0;
    for (let col = 0; col < d; col++) {
      for (const thr of thresholds[col]!) {
        let ln = 0, ls = 0, rn = 0, rs = 0;
        for (let i = 0; i < x.length; i++) {
          if (x[i]![col]! <= thr) { ln++; ls += resid[i]!; } else { rn++; rs += resid[i]!; }
        }
        if (ln < 15 || rn < 15) continue;
        const gain = (ls * ls) / ln + (rs * rs) / rn;
        if (gain > bestGain) { bestGain = gain; best = { col, thr, left: ls / ln, right: rs / rn }; }
      }
    }
    if (!best) break;
    stumps.push(best);
    for (let i = 0; i < x.length; i++) F[i]! += lr * (x[i]![best.col]! <= best.thr ? best.left : best.right);
  }
  hit = (p: Protocol) => {
    const xs = feats([p], false)[0]!;
    let f = logitOf(prior);
    for (const s of stumps) f += lr * (xs[s.col]! <= s.thr ? s.left : s.right);
    return sigmoid(f);
  };
  gbmRawCache.set(key, hit);
  return hit;
}

// ------------------------------------------------------------------- legs
const S = SHIPPED_ODDS;
const legShipped = cached('shipped', shippedLeg({ ...S, eraGapPerYear: 0 }));
const legRel = cached('rel', extraScorer({ ...S, textNb: false, eraGapPerYear: 0 }, relational));
const legRelNb = cached('relnb', extraScorer({ ...S, eraGapPerYear: 0 }, (train) => {
  const a = relational(train);
  return { names: [...a.names, 'nbRaw'], feat: (p, loo) => [...a.feat(p, loo), nbRaw(train)(p, loo)] };
}));
const legNb = cached('nb', standalone(nbRaw));
const legPmi = cached('pmi', standalone(pmiRaw));
const legGbm = cached('gbm', gbmLeg(60, 0.08));
const legGbmSoft = cached('gbmsoft', gbmLeg(30, 0.05));

const eraGap = (base: Scorer, perYear = 0.2): Scorer => (train) => {
  const f = base(train);
  const years = train.filter((p) => p.listed_at !== null).map((p) => Number(p.listed_at!.slice(0, 4)));
  const maxYear = years.length ? Math.max(...years) : 2023;
  return (p) => {
    const y = p.listed_at ? Number(p.listed_at.slice(0, 4)) : maxYear;
    return sigmoid(logitOf(f(p)) - perYear * Math.max(0, y - maxYear));
  };
};

// Stacking: ridge logistic on OOF leg logits; lambda by OOF Brier.
function stacker(legs: Scorer[]): Scorer {
  return (train) => {
    const oofs = legs.map((leg) => oofLogits(leg, train));
    const x = train.map((p) => [1, ...oofs.map((m) => m.get(p.slug)!)]);
    const y = train.map(labelOf);
    const fitStack = (lambda: number) => {
      const d = x[0]!.length;
      const beta = new Array<number>(d).fill(0);
      for (let iter = 0; iter < 60; iter++) {
        const grad = new Array<number>(d).fill(0);
        const hess: number[][] = Array.from({ length: d }, () => new Array<number>(d).fill(0));
        for (let i = 0; i < x.length; i++) {
          const xi = x[i]!;
          let z = 0;
          for (let c = 0; c < d; c++) z += xi[c]! * beta[c]!;
          const prob = sigmoid(z);
          const w = Math.max(prob * (1 - prob), 1e-9);
          const resid = y[i]! - prob;
          for (let c = 0; c < d; c++) {
            grad[c]! += xi[c]! * resid;
            for (let e = c; e < d; e++) hess[c]![e]! += w * xi[c]! * xi[e]!;
          }
        }
        for (let c = 0; c < d; c++) {
          for (let e = 0; e < c; e++) hess[c]![e] = hess[e]![c]!;
          if (c > 0) { grad[c]! -= lambda * beta[c]!; hess[c]![c]! += lambda; }
        }
        const step = solveLinear(hess, grad);
        let maxStep = 0;
        for (let c = 0; c < d; c++) { beta[c]! += step[c]!; maxStep = Math.max(maxStep, Math.abs(step[c]!)); }
        if (maxStep < 1e-10) break;
      }
      return beta;
    };
    // Lambda by nested 5-fold CV over OOF rows (protocol v2).
    const fitOn = (rows: number[][], labels: number[], lambda: number) => {
      const d = rows[0]!.length;
      const beta = new Array<number>(d).fill(0);
      for (let iter = 0; iter < 60; iter++) {
        const grad = new Array<number>(d).fill(0);
        const hess: number[][] = Array.from({ length: d }, () => new Array<number>(d).fill(0));
        for (let i = 0; i < rows.length; i++) {
          const xi = rows[i]!;
          let z = 0;
          for (let c = 0; c < d; c++) z += xi[c]! * beta[c]!;
          const prob = sigmoid(z);
          const w = Math.max(prob * (1 - prob), 1e-9);
          const resid = labels[i]! - prob;
          for (let c = 0; c < d; c++) {
            grad[c]! += xi[c]! * resid;
            for (let e = c; e < d; e++) hess[c]![e]! += w * xi[c]! * xi[e]!;
          }
        }
        for (let c = 0; c < d; c++) {
          for (let e = 0; e < c; e++) hess[c]![e] = hess[e]![c]!;
          if (c > 0) { grad[c]! -= lambda * beta[c]!; hess[c]![c]! += lambda; }
        }
        const step = solveLinear(hess, grad);
        let maxStep = 0;
        for (let c = 0; c < d; c++) { beta[c]! += step[c]!; maxStep = Math.max(maxStep, Math.abs(step[c]!)); }
        if (maxStep < 1e-10) break;
      }
      return beta;
    };
    let bestLambda = 96;
    let bestCv = Infinity;
    for (const lambda of [24, 96, 384]) {
      const probs = new Array<number>(train.length).fill(0);
      for (let f = 0; f < 5; f++) {
        const trIdx = train.map((p, i) => i).filter((i) => fnv1a(train[i]!.slug) % 5 !== f);
        const teIdx = train.map((p, i) => i).filter((i) => fnv1a(train[i]!.slug) % 5 === f);
        const beta = fitOn(trIdx.map((i) => x[i]!), trIdx.map((i) => y[i]!), lambda);
        for (const i of teIdx) probs[i] = sigmoid(x[i]!.reduce((s2, v, c) => s2 + v * beta[c]!, 0));
      }
      const cv = brier(probs, y);
      if (cv < bestCv) { bestCv = cv; bestLambda = lambda; }
    }
    const bestBeta = fitOn(x, y, bestLambda);
    const fitted = legs.map((leg) => leg(train));
    return (p) => sigmoid(bestBeta[0]! + fitted.reduce((s, f, i) => s + bestBeta[i + 1]! * logitOf(f(p)), 0));
  };
}

const logitBlend = (legs: Scorer[], weights?: number[]): Scorer => (train) => {
  const fitted = legs.map((leg) => leg(train));
  const w = weights ?? legs.map(() => 1 / legs.length);
  return (p) => sigmoid(fitted.reduce((s, f, i) => s + w[i]! * logitOf(f(p)), 0));
};
const probBlend = (legs: Scorer[]): Scorer => (train) => {
  const fitted = legs.map((leg) => leg(train));
  return (p) => mean(fitted.map((f) => f(p)));
};

// Simplex logit blend: non-negative weights summing to 1, grid step
// 0.1 over legs, chosen by OOF Brier inside train (protocol v2).
function simplexBlend(legs: Scorer[]): Scorer {
  return (train) => {
    const oofs = legs.map((leg) => oofLogits(leg, train));
    const y = train.map(labelOf);
    const logits = train.map((p) => oofs.map((m) => m.get(p.slug)!));
    let bestW = legs.map(() => 1 / legs.length);
    let bestB = Infinity;
    const grid = (idx: number, remaining: number, cur: number[]) => {
      if (idx === legs.length - 1) {
        const w = [...cur, remaining / 10];
        const probs = logits.map((row) => sigmoid(row.reduce((s2, v, i) => s2 + w[i]! * v, 0)));
        const b = brier(probs, y);
        if (b < bestB) { bestB = b; bestW = w; }
        return;
      }
      for (let k = 0; k <= remaining; k++) grid(idx + 1, remaining - k, [...cur, k / 10]);
    };
    grid(0, 10, []);
    const fitted = legs.map((leg) => leg(train));
    return (p) => sigmoid(fitted.reduce((s2, f, i) => s2 + bestW[i]! * logitOf(f(p)), 0));
  };
}

// Relational ablations: drop era-bound / clone features, stronger ridge
// on extra features, recency-weighted training.
const relSubset = (keep: number[]): ExtraBuilder => (train) => {
  const a = relational(train);
  return { names: keep.map((i) => a.names[i]!), feat: (p, loo) => { const f = a.feat(p, loo); return keep.map((i) => f[i]!); } };
};
const legRelNoEra = cached('relnoera', extraScorer({ ...S, textNb: false, eraGapPerYear: 0 }, relSubset([0, 1, 3, 4, 5])));
const legRelRates = cached('relrates', extraScorer({ ...S, textNb: false, eraGapPerYear: 0 }, relSubset([0, 1, 4])));
const legRelKnnClone = cached('relknnclone', extraScorer({ ...S, textNb: false, eraGapPerYear: 0 }, relSubset([3, 5])));
const legRelLam24 = cached('rellam24', extraScorer({ ...S, textNb: false, eraGapPerYear: 0 }, relational, 24));
const legRelLam96 = cached('rellam96', extraScorer({ ...S, textNb: false, eraGapPerYear: 0 }, relational, 96));
const legShippedRecency = cached('shiprec', shippedLeg({ ...S, eraGapPerYear: 0, recencyHalfLifeYears: 2 }));
const legRelRecency = cached('relrec', extraScorer({ ...S, textNb: false, eraGapPerYear: 0, recencyHalfLifeYears: 2 }, relational));

const CANDIDATES: { name: string; scorer: Scorer }[] = [
  { name: 'shipped baseline (eraGap 0.2)', scorer: eraGap(legShipped) },
  { name: 'stack shipped+rel', scorer: eraGap(stacker([legShipped, legRel])) },
  { name: 'stack shipped+relnb', scorer: eraGap(stacker([legShipped, legRelNb])) },
  { name: 'stack shipped+gbm', scorer: eraGap(stacker([legShipped, legGbm])) },
  { name: 'stack shipped+gbmsoft', scorer: eraGap(stacker([legShipped, legGbmSoft])) },
  { name: 'stack shipped+pmi', scorer: eraGap(stacker([legShipped, legPmi])) },
  { name: 'stack shipped+nb+pmi', scorer: eraGap(stacker([legShipped, legNb, legPmi])) },
  { name: 'stack shipped+rel+gbm', scorer: eraGap(stacker([legShipped, legRel, legGbm])) },
  { name: 'stack shipped+rel+gbm+pmi', scorer: eraGap(stacker([legShipped, legRel, legGbm, legPmi])) },
  { name: 'stack all legs', scorer: eraGap(stacker([legShipped, legRel, legNb, legPmi, legGbm])) },
  { name: 'stack rel+gbm+pmi (no shipped)', scorer: eraGap(stacker([legRel, legGbm, legPmi])) },
  { name: 'logit blend shipped+rel+gbm eq', scorer: eraGap(logitBlend([legShipped, legRel, legGbm])) },
  { name: 'logit blend all eq', scorer: eraGap(logitBlend([legShipped, legRel, legNb, legPmi, legGbm])) },
  { name: 'prob blend shipped+rel+gbm eq', scorer: eraGap(probBlend([legShipped, legRel, legGbm])) },
  { name: 'logit blend shipped0.6+rel0.2+gbm0.2', scorer: eraGap(logitBlend([legShipped, legRel, legGbm], [0.6, 0.2, 0.2])) },
  { name: 'simplex shipped+rel+gbm', scorer: eraGap(simplexBlend([legShipped, legRel, legGbm])) },
  { name: 'simplex all legs', scorer: eraGap(simplexBlend([legShipped, legRel, legNb, legPmi, legGbm])) },
  { name: 'simplex shipped+rel', scorer: eraGap(simplexBlend([legShipped, legRel])) },
  { name: 'relational alone', scorer: eraGap(legRel) },
  { name: 'gbm alone', scorer: eraGap(legGbm) },
  { name: 'simplex shipped+relNoEra', scorer: eraGap(simplexBlend([legShipped, legRelNoEra])) },
  { name: 'simplex shipped+relRates', scorer: eraGap(simplexBlend([legShipped, legRelRates])) },
  { name: 'simplex shipped+relKnnClone', scorer: eraGap(simplexBlend([legShipped, legRelKnnClone])) },
  { name: 'simplex shipped+relLam24', scorer: eraGap(simplexBlend([legShipped, legRelLam24])) },
  { name: 'simplex shipped+relLam96', scorer: eraGap(simplexBlend([legShipped, legRelLam96])) },
  { name: 'shipped recency2y', scorer: eraGap(legShippedRecency) },
  { name: 'simplex shippedRec+relRec', scorer: eraGap(simplexBlend([legShippedRecency, legRelRecency])) },
  { name: 'relNoEra alone', scorer: eraGap(legRelNoEra) },
];

// -------------------------------------------------------------- selection
const INNER_WF = [
  { trainEnd: '2021-12-31', testStart: '2022-01-11', testEnd: '2022-12-31' },
  { trainEnd: '2022-12-31', testStart: '2023-01-11', testEnd: '2023-12-31' },
];

function innerWf(scorer: Scorer): { auc: number; brier: number; shiftBrier: number } {
  const dated = snapshot.protocols.filter((p) => p.listed_at !== null && universe614.has(p.slug));
  const probs: number[] = [];
  const labels: number[] = [];
  const foldAucs: number[] = [];
  for (const def of INNER_WF) {
    const train = dated.filter((p) => p.listed_at! <= def.trainEnd);
    const test = dated.filter((p) => p.listed_at! >= def.testStart && p.listed_at! <= def.testEnd);
    const predict = scorer(train);
    const fp = test.map(predict);
    const fl = test.map(labelOf);
    const fa = auc(fp, fl);
    if (!Number.isNaN(fa)) foldAucs.push(fa);
    probs.push(...fp);
    labels.push(...fl);
  }
  const prev = mean(labels);
  const stressed = [0.6, 0.5, 0.4].map((target) => {
    const wp = target / prev;
    const wn = (1 - target) / (1 - prev);
    let num = 0;
    let den = 0;
    probs.forEach((p, i) => {
      const w = labels[i] === 1 ? wp : wn;
      num += w * (p - labels[i]!) ** 2;
      den += w;
    });
    return num / den;
  });
  return { auc: mean(foldAucs), brier: brier(probs, labels), shiftBrier: mean(stressed) };
}

function blindGuard(scorer: Scorer): { auc: number; brier: number } {
  const aucs: number[] = [];
  const briers: number[] = [];
  for (const rep of splits.repetitions.slice(0, 3)) {
    const trainAll = rep.train.map((s) => bySlug.get(s)!).filter((p) => p !== undefined && universe614.has(p.slug));
    for (let f = 0; f < 5; f++) {
      const train = trainAll.filter((p) => fnv1a(p.slug) % 5 !== f);
      const test = trainAll.filter((p) => fnv1a(p.slug) % 5 === f);
      const predict = scorer(train);
      const probs = test.map(predict);
      const labels = test.map(labelOf);
      const a = auc(probs, labels);
      if (!Number.isNaN(a)) { aucs.push(a); briers.push(brier(probs, labels)); }
    }
  }
  return { auc: mean(aucs), brier: mean(briers) };
}

interface Row {
  name: string; scorer: Scorer;
  innerAuc: number; innerBrier: number; shiftBrier: number;
  guardAuc: number; guardBrier: number; eligible: boolean;
}

const rows: Row[] = [];
for (const c of CANDIDATES) {
  const inner = innerWf(c.scorer);
  const guard = blindGuard(c.scorer);
  rows.push({ name: c.name, scorer: c.scorer, innerAuc: inner.auc, innerBrier: inner.brier, shiftBrier: inner.shiftBrier, guardAuc: guard.auc, guardBrier: guard.brier, eligible: false });
  console.log(`sel ${c.name}: innerAUC=${inner.auc.toFixed(4)} innerBrier=${inner.brier.toFixed(4)} shiftBrier=${inner.shiftBrier.toFixed(4)} guardAUC=${guard.auc.toFixed(4)} guardBrier=${guard.brier.toFixed(4)}`);
}
const base = rows[0]!;
for (const r of rows.slice(1)) {
  r.eligible =
    r.guardAuc >= base.guardAuc - 0.003 &&
    r.innerAuc >= base.innerAuc - 0.005 &&
    r.shiftBrier <= base.shiftBrier + 0.005 &&
    (r.innerAuc > base.innerAuc + 0.003 || r.guardAuc > base.guardAuc + 0.003);
}
const eligible = rows.slice(1).filter((r) => r.eligible)
  .sort((a, b) => b.innerAuc - a.innerAuc || b.guardAuc - a.guardAuc || a.shiftBrier - b.shiftBrier);
console.log(`\nbaseline innerAUC=${base.innerAuc.toFixed(4)} shiftBrier=${base.shiftBrier.toFixed(4)} guardAUC=${base.guardAuc.toFixed(4)}`);
console.log('ELIGIBLE (ranked by innerAUC):');
for (const r of eligible) console.log(`  ${r.name} innerAUC=${r.innerAuc.toFixed(4)} guardAUC=${r.guardAuc.toFixed(4)} shiftBrier=${r.shiftBrier.toFixed(4)}`);
if (eligible.length === 0) console.log('  (none — shipped stands)');

// ------------------------------------------------- locked reporting (once)
const WF_DEFS = [
  { trainEnd: '2023-12-31', testStart: '2024-01-11', testEnd: '2024-12-31' },
  { trainEnd: '2024-12-31', testStart: '2025-01-11', testEnd: '2025-01-13' },
  { trainEnd: '2025-01-13', testStart: '2025-01-23', testEnd: '9999-12-31' },
];

function locked(scorer: Scorer, universe: Set<string> | null) {
  const inU = (p: Protocol) => universe === null || universe.has(p.slug);
  const blindAucs: number[] = [];
  const blindBriers: number[] = [];
  for (const rep of splits.repetitions) {
    const train = rep.train.map((s) => bySlug.get(s)!).filter((p) => p !== undefined && inU(p));
    const test = rep.test.map((s) => bySlug.get(s)!).filter((p) => p !== undefined && inU(p));
    const predict = scorer(train);
    const probs = test.map(predict);
    blindAucs.push(auc(probs, test.map(labelOf)));
    blindBriers.push(brier(probs, test.map(labelOf)));
  }
  const dated = snapshot.protocols.filter((p) => p.listed_at !== null && inU(p));
  const probs: number[] = [];
  const labels: number[] = [];
  for (const def of WF_DEFS) {
    const train = dated.filter((p) => p.listed_at! <= def.trainEnd);
    const test = dated.filter((p) => p.listed_at! >= def.testStart && p.listed_at! <= def.testEnd);
    const predict = scorer(train);
    for (const p of test) { probs.push(predict(p)); labels.push(labelOf(p)); }
  }
  return { blindAuc: mean(blindAucs), blindBrier: mean(blindBriers), wfAuc: auc(probs, labels), wfBrier: brier(probs, labels) };
}

const bestIneligible = rows.slice(1).filter((r) => !r.eligible).sort((a, b) => b.innerAuc - a.innerAuc)[0];
const reportSet = [base, ...eligible, ...(bestIneligible ? [bestIneligible] : [])];
console.log('\n| Candidate | innerAUC | innerBrier | shiftBrier | guardAUC | blind614 AUC/Brier | WF614 AUC/Brier | blind758 AUC/Brier | WF758 AUC/Brier |');
console.log('| --- | --- | --- | --- | --- | --- | --- | --- | --- |');
for (const r of reportSet) {
  const m614 = locked(r.scorer, universe614);
  const m758 = locked(r.scorer, null);
  console.log(
    `| ${r.name} | ${r.innerAuc.toFixed(4)} | ${r.innerBrier.toFixed(4)} | ${r.shiftBrier.toFixed(4)} | ${r.guardAuc.toFixed(4)} | ${m614.blindAuc.toFixed(4)}/${m614.blindBrier.toFixed(4)} | ${m614.wfAuc.toFixed(4)}/${m614.wfBrier.toFixed(4)} | ${m758.blindAuc.toFixed(4)}/${m758.blindBrier.toFixed(4)} | ${m758.wfAuc.toFixed(4)}/${m758.wfBrier.toFixed(4)} |`,
  );
}
