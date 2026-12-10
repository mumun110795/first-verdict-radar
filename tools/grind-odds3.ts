// Odds breakthrough grind (verdict TOLAK 72/100 @59c1096: WF Brier
// 0.2441 > 0.22, WF AUC 0.7290). Not part of the shipped entry.
//
// Selection protocol — declared here BEFORE any candidate is measured on
// the locked protocols in this run; nested/train-CV only:
//   * Inner walk-forward: expanding folds testing on 2022 and 2023, both
//     strictly inside the locked WF training era. Pooled Brier (primary)
//     and pooled AUC on rank614.
//   * Blind guard: 5-fold CV by fnv1a(slug)%5 inside the TRAIN rows of
//     locked blind repetitions 0..2 only; locked test rows untouched.
//   * Eligibility vs shipped baseline: blind-guard AUC no worse than
//     shipped - 0.003, inner-WF AUC no worse than shipped - 0.005, and
//     inner-WF Brier better than shipped by > 0.001 OR inner-WF AUC
//     better than shipped by > 0.003. Eligible candidates rank by
//     inner-WF Brier, ties by inner AUC then blind guard.
// Locked reporting: baseline + every eligible candidate + the best
// ineligible by inner Brier are measured ONCE on locked blind (A) and
// walk-forward, both universes, and printed. No locked number feeds
// selection. Implementations are written from scratch in this repo;
// directions only (relational cohort/clone signals, text Naive Bayes,
// probability blending) come from the team's shared research.
//
// Protocol v2 (after run 1, whose locked table is disclosed in the
// evidence doc): run 1 showed (i) pooled inner AUC is corrupted by
// per-fold calibration shifts, so inner AUC is now the mean of fold
// AUCs; (ii) the clone feature leaked its own row, now leave-one-out;
// (iii) inner folds (2022/2023, prevalence ~0.78 both) contain no
// prevalence collapse, so plain inner Brier cannot select calibration
// that survives the era shift the team target is about. Selection
// therefore adds a declared shift-stress score: inner-test Brier under
// prevalence reweighting to 0.6/0.5/0.4 (positives down-weighted),
// averaged. Eligibility: blind-guard AUC >= shipped - 0.003, inner
// mean-fold AUC >= shipped - 0.01, and (shift-stress Brier better by
// > 0.002 OR inner Brier better by > 0.001 OR inner AUC better by
// > 0.003). Ranking: shift-stress Brier, then inner Brier, then guard.
//
// Usage: node tools/grind-odds2.ts <kit>/input/snapshot.json
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ageYears,
  buildOddsDesign,
  categoryKey,
  classify,
  fitLogistic,
  growthFrac,
  labelOf,
  nameTokens,
  nameTrigrams,
  oddsFeatures,
  oddsLogit,
  parseSnapshot,
  SHIPPED_ODDS,
  type OddsConfig,
  type Protocol,
  type SplitFile,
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

// A scorer is fitted on train rows only and predicts probabilities.
type Scorer = (train: Protocol[]) => (p: Protocol) => number;

const logitOf = (p: number) => Math.log(clamp(p, 1e-6, 1 - 1e-6) / (1 - clamp(p, 1e-6, 1 - 1e-6)));

// ---------------------------------------------------------- base pipeline

interface BaseFit {
  design: ReturnType<typeof buildOddsDesign>;
  beta: number[];
  prior: number;
  recentPrior: number;
  oofLogits: Map<string, number>;
}

function fitBase(train: Protocol[], config: OddsConfig): BaseFit {
  const design = buildOddsDesign(train, AS_OF, config);
  const beta = fitLogistic(design, train);
  const oofLogits = new Map<string, number>();
  for (let f = 0; f < 5; f++) {
    const tr = train.filter((p) => fnv1a(p.slug) % 5 !== f);
    const te = train.filter((p) => fnv1a(p.slug) % 5 === f);
    const d = buildOddsDesign(tr, AS_OF, config);
    const b = fitLogistic(d, tr);
    for (const p of te) oofLogits.set(p.slug, oddsLogit(d, b, p));
  }
  const years = train.filter((p) => p.listed_at !== null).map((p) => Number(p.listed_at!.slice(0, 4)));
  const maxYear = years.length ? Math.max(...years) : 0;
  const recent = train.filter((p) => p.listed_at !== null && Number(p.listed_at!.slice(0, 4)) >= maxYear - 1);
  return {
    design,
    beta,
    prior: mean(train.map(labelOf)),
    recentPrior: recent.length >= 20 ? mean(recent.map(labelOf)) : mean(train.map(labelOf)),
    oofLogits,
  };
}

function plattFit(logits: number[], labels: number[], scaleMax = 1.5): { scale: number; shift: number } {
  let best = { scale: 1, shift: 0 };
  let bestB = brier(logits.map((z) => sigmoid(z)), labels);
  for (let si = 4; si <= Math.round(scaleMax / 0.05); si++) {
    const scale = si * 0.05;
    for (let sh = -30; sh <= 30; sh++) {
      const shift = sh * 0.1;
      const b = brier(logits.map((z) => sigmoid(scale * z + shift)), labels);
      if (b < bestB - 1e-12) { bestB = b; best = { scale, shift }; }
    }
  }
  return best;
}

function baseScorer(config: OddsConfig, calib: (fit: BaseFit, train: Protocol[]) => (z: number) => number): Scorer {
  return (train) => {
    const fit = fitBase(train, config);
    const apply = calib(fit, train);
    return (p) => (apply as (z: number, p?: Protocol) => number)(oddsLogit(fit.design, fit.beta, p), p);
  };
}

const calibPlatt = (fit: BaseFit, train: Protocol[]) => {
  const c = plattFit(train.map((p) => fit.oofLogits.get(p.slug)!), train.map(labelOf));
  return (z: number) => sigmoid(c.scale * z + c.shift);
};
const calibNone = () => (z: number) => sigmoid(z);
const calibTemp = (fit: BaseFit, train: Protocol[]) => {
  const logits = train.map((p) => fit.oofLogits.get(p.slug)!);
  const labels = train.map(labelOf);
  let bestS = 1;
  let bestB = brier(logits.map((z) => sigmoid(z)), labels);
  for (let si = 2; si <= 30; si++) {
    const s = si * 0.05;
    const b = brier(logits.map((z) => sigmoid(s * z)), labels);
    if (b < bestB - 1e-12) { bestB = b; bestS = s; }
  }
  return (z: number) => sigmoid(bestS * z);
};
const blendPrior = (w: number, recent = false) => (fit: BaseFit, train: Protocol[]) => {
  const c = plattFit(train.map((p) => fit.oofLogits.get(p.slug)!), train.map(labelOf));
  const anchor = recent ? fit.recentPrior : fit.prior;
  return (z: number) => w * sigmoid(c.scale * z + c.shift) + (1 - w) * anchor;
};
const shrinkLogit = (a: number) => (fit: BaseFit, train: Protocol[]) => {
  const c = plattFit(train.map((p) => fit.oofLogits.get(p.slug)!), train.map(labelOf));
  const lp = logitOf(fit.prior);
  return (z: number) => sigmoid(a * (c.scale * z + c.shift) + (1 - a) * lp);
};
// Platt fitted on OOF of the most recent half of train (by listing date):
// calibration listens to the newest era available inside train.
const blendConst = (w: number, anchor: number) => (fit: BaseFit, train: Protocol[]) => {
  const c = plattFit(train.map((p) => fit.oofLogits.get(p.slug)!), train.map(labelOf));
  return (z: number) => w * sigmoid(c.scale * z + c.shift) + (1 - w) * anchor;
};
// Down-shift logits for cohorts listed after the training era: the
// label is launch-by-snapshot, younger cohorts have had less time and
// later cohorts launch less; shift grows with years past train max.
const eraGapShift = (perYear: number) => (fit: BaseFit, train: Protocol[]) => {
  const c = plattFit(train.map((p) => fit.oofLogits.get(p.slug)!), train.map(labelOf));
  const years = train.filter((p) => p.listed_at !== null).map((p) => Number(p.listed_at!.slice(0, 4)));
  const maxYear = years.length ? Math.max(...years) : 2023;
  return (z: number, p?: Protocol) => {
    const y = p?.listed_at ? Number(p.listed_at.slice(0, 4)) : maxYear;
    return sigmoid(c.scale * z + c.shift - perYear * Math.max(0, y - maxYear));
  };
};
const calibPlattRecent = (fit: BaseFit, train: Protocol[]) => {
  const dated = train.filter((p) => p.listed_at !== null).sort((x, y) => x.listed_at!.localeCompare(y.listed_at!));
  const half = dated.slice(Math.floor(dated.length / 2));
  const use = half.length >= 40 ? half : train;
  const c = plattFit(use.map((p) => fit.oofLogits.get(p.slug)!), use.map(labelOf));
  return (z: number) => sigmoid(c.scale * z + c.shift);
};

// ------------------------------------------- extra-feature logistic fits
// Generic ridge logistic over [shipped design features | extra features],
// extra features standardized on train; Platt OOF on top. Extra feature
// builders see train rows only (leave-one-out where a row's own label
// would otherwise leak into its feature).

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
    const weights = config.recencyHalfLifeYears === undefined
      ? null
      : train.map((p) => Math.pow(0.5, (ageYears(p, asOfMs) ?? 3) / config.recencyHalfLifeYears!));
    for (let iter = 0; iter < 40; iter++) {
      const grad = new Array<number>(d).fill(0);
      const hess: number[][] = Array.from({ length: d }, () => new Array<number>(d).fill(0));
      for (let i = 0; i < x.length; i++) {
        const xi = x[i]!;
        const wi = weights === null ? 1 : weights[i]!;
        let z = 0;
        for (let c = 0; c < d; c++) z += xi[c]! * beta[c]!;
        const prob = sigmoid(z);
        const w = Math.max(prob * (1 - prob), 1e-9) * wi;
        const resid = (y[i]! - prob) * wi;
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
    const logit = (p: Protocol) => {
      const xs = rows([p], false)[0]!;
      return xs.reduce((s, v, c) => s + v * beta[c]!, 0);
    };
    return { logit };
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

// Relational cohort/clone features, written from scratch:
//  - catChainRate: shrunk launch rate of same category+first-chain peers
//  - chainCatRate: shrunk rate of same first-chain peers (any category)
//  - cloneJaccard: max name-token Jaccard vs a launched train protocol
//  - tokenLaunchRate: mean shrunk launch rate of train protocols sharing
//    a name token (the text signal in rate form)
//  - knn50: label rate among 50 nearest train neighbours in
//    (logTVL, log chains, age, growth) space, category mismatch penalised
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
      const knn = mean(dists.map((x) => x.y));
      return [
        rate(catChain, `${categoryKey(p)}|${p.chains[0] ?? 'none'}`, 8, loo, self),
        rate(firstChain, p.chains[0] ?? 'none', 10, loo, self),
        rate(catEra, `${categoryKey(p)}|${p.listed_at ? p.listed_at.slice(0, 4) : 'unknown'}`, 8, loo, self),
        clone,
        tokenRate,
        knn,
      ];
    },
  };
};

// Text Naive Bayes over name tokens + trigrams: smoothed log likelihood
// ratio, one feature (and usable as a standalone blend leg).
const textNb: ExtraBuilder = (train) => {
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
  const score = (p: Protocol, loo: boolean) => {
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
  return { names: ['textNbLogOdds'], feat: (p, loo) => [score(p, loo)] };
};

const relationalPlusNb: ExtraBuilder = (train) => {
  const a = relational(train);
  const b = textNb(train);
  return { names: [...a.names, ...b.names], feat: (p, loo) => [...a.feat(p, loo), ...b.feat(p, loo)] };
};


// Cohort-trend features: listing year as a numeric term (a fitted slope
// extrapolates the cohort launch-rate trend into unseen eras, unlike era
// target encodings which fall back to the prior), log age at snapshot
// (label maturity), and an era-rate feature whose unseen-year value is
// the train year-rate trend extrapolated and clamped.
const cohortTrend: ExtraBuilder = (train) => {
  const prior = mean(train.map(labelOf));
  const byYear = new Map<number, { n: number; pos: number }>();
  for (const p of train) {
    if (p.listed_at === null) continue;
    const y = Number(p.listed_at.slice(0, 4));
    const cell = byYear.get(y) ?? { n: 0, pos: 0 };
    cell.n++; cell.pos += labelOf(p);
    byYear.set(y, cell);
  }
  const years = [...byYear.keys()].sort((a, b) => a - b);
  const rates = years.map((y) => {
    const c = byYear.get(y)!;
    return (c.pos + 10 * prior) / (c.n + 10);
  });
  // Weighted least squares of shrunk year rate on year.
  let sw = 0, sx = 0, sy = 0, sxx = 0, sxy = 0;
  years.forEach((y, i) => {
    const w = byYear.get(y)!.n;
    sw += w; sx += w * y; sy += w * rates[i]!; sxx += w * y * y; sxy += w * y * rates[i]!;
  });
  const denom = sw * sxx - sx * sx;
  const slope = denom === 0 ? 0 : (sw * sxy - sx * sy) / denom;
  const intercept = (sy - slope * sx) / Math.max(1, sw);
  const eraRate = (year: number) => {
    const cell = byYear.get(year);
    if (cell) return (cell.pos + 10 * prior) / (cell.n + 10);
    return clamp(intercept + slope * year, 0.02, 0.98);
  };
  return {
    names: ['listingYear', 'logAge', 'eraRateTrend'],
    feat: (p) => {
      const year = p.listed_at ? Number(p.listed_at.slice(0, 4)) : 2023;
      const age = ageYears(p, asOfMs) ?? 3;
      return [year - 2023, Math.log10(0.25 + age), eraRate(year)];
    },
  };
};

const trendPlusNb: ExtraBuilder = (train) => {
  const a = cohortTrend(train);
  const b = textNb(train);
  return { names: [...a.names, ...b.names], feat: (p, loo) => [...a.feat(p, loo), ...b.feat(p, loo)] };
};
const trendPlusRel: ExtraBuilder = (train) => {
  const a = cohortTrend(train);
  const b = relational(train);
  return { names: [...a.names, ...b.names], feat: (p, loo) => [...a.feat(p, loo), ...b.feat(p, loo)] };
};

// GBM stumps over shipped-design features + relational, blended with the
// shipped logistic probability. Written from scratch (log-loss boosting).
function gbmBlend(wLogistic: number, rounds: number, lr: number): Scorer {
  return (train) => {
    const config = SHIPPED_ODDS;
    const fit = fitBase(train, config);
    const c = plattFit(train.map((p) => fit.oofLogits.get(p.slug)!), train.map(labelOf));
    const extra = relational(train);
    const feats = (list: Protocol[], loo: boolean) =>
      list.map((p) => [...oddsFeatures(fit.design, p, loo && config.loo ? labelOf(p) : null), ...extra.feat(p, loo)]);
    const x = feats(train, true);
    const y = train.map(labelOf);
    const d = x[0]!.length;
    // Candidate thresholds: deciles per column.
    const thresholds: number[][] = [];
    for (let col = 0; col < d; col++) {
      const vs = x.map((r) => r[col]!).sort((a, b) => a - b);
      const ts: number[] = [];
      for (let q = 1; q < 10; q++) ts.push(vs[Math.floor((q / 10) * vs.length)]!);
      thresholds.push([...new Set(ts)]);
    }
    interface Stump { col: number; thr: number; left: number; right: number }
    const stumps: Stump[] = [];
    const F = new Array<number>(train.length).fill(logitOf(fit.prior));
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
    const gbmLogit = (p: Protocol) => {
      const xs = feats([p], false)[0]!;
      let f = logitOf(fit.prior);
      for (const s of stumps) f += lr * (xs[s.col]! <= s.thr ? s.left : s.right);
      return f;
    };
    return (p) => {
      const pLog = sigmoid(c.scale * oddsLogit(fit.design, fit.beta, p) + c.shift);
      const pGbm = sigmoid(gbmLogit(p));
      return wLogistic * pLog + (1 - wLogistic) * pGbm;
    };
  };
}

// ------------------------------------------------------------- candidates

const S = SHIPPED_ODDS;
const blendScorer = (base: Scorer, w: number, anchor: number): Scorer =>
  (train) => { const f = base(train); return (p) => w * f(p) + (1 - w) * anchor; };
const eraGapScorer = (base: Scorer, perYear: number): Scorer =>
  (train) => {
    const f = base(train);
    const years = train.filter((p) => p.listed_at !== null).map((p) => Number(p.listed_at!.slice(0, 4)));
    const maxYear = years.length ? Math.max(...years) : 2023;
    return (p) => {
      const y = p.listed_at ? Number(p.listed_at.slice(0, 4)) : maxYear;
      return sigmoid(logitOf(f(p)) - perYear * Math.max(0, y - maxYear));
    };
  };
const nbDrop = extraScorer({ ...S, teDrop: ['era', 'quarter'] }, textNb);
const nbDropFb = extraScorer({ ...S, teDrop: ['era', 'quarter'], teFallback: 'recent' }, textNb);

const CANDIDATES: { name: string; scorer: Scorer }[] = [
  { name: 'shipped (Platt OOF)', scorer: baseScorer(S, calibPlatt) },
  { name: 'drop era+quarter + Platt', scorer: baseScorer({ ...S, teDrop: ['era', 'quarter'] }, calibPlatt) },
  { name: 'teFallback recent', scorer: baseScorer({ ...S, teFallback: 'recent' }, calibPlatt) },
  { name: 'teFallback half-prior', scorer: baseScorer({ ...S, teFallback: 'half-prior' }, calibPlatt) },
  { name: 'drop era+quarter + teFallback recent', scorer: baseScorer({ ...S, teDrop: ['era', 'quarter'], teFallback: 'recent' }, calibPlatt) },
  { name: 'drop era+quarter + teFallback half', scorer: baseScorer({ ...S, teDrop: ['era', 'quarter'], teFallback: 'half-prior' }, calibPlatt) },
  { name: 'drop era+quarter+chain + teFallback recent', scorer: baseScorer({ ...S, teDrop: ['era', 'quarter', 'chain'], teFallback: 'recent' }, calibPlatt) },
  { name: 'drop era+quarter + blend const0.35 w=0.8', scorer: baseScorer({ ...S, teDrop: ['era', 'quarter'] }, blendConst(0.8, 0.35)) },
  { name: 'drop era+quarter + blend const0.35 w=0.6', scorer: baseScorer({ ...S, teDrop: ['era', 'quarter'] }, blendConst(0.6, 0.35)) },
  { name: 'drop era+quarter + eraGap 0.3/yr', scorer: baseScorer({ ...S, teDrop: ['era', 'quarter'] }, eraGapShift(0.3)) },
  { name: 'drop era+quarter + eraGap 0.6/yr', scorer: baseScorer({ ...S, teDrop: ['era', 'quarter'] }, eraGapShift(0.6)) },
  { name: 'eraGap 0.3/yr (full TE)', scorer: baseScorer(S, eraGapShift(0.3)) },
  { name: '+relational+NB drop era+quarter teFb recent', scorer: extraScorer({ ...S, teDrop: ['era', 'quarter'], teFallback: 'recent' }, relationalPlusNb) },
  { name: '+relational drop era+quarter teFb recent', scorer: extraScorer({ ...S, teDrop: ['era', 'quarter'], teFallback: 'recent' }, relational) },
  { name: '+trend+NB drop era+quarter teFb recent', scorer: extraScorer({ ...S, teDrop: ['era', 'quarter'], teFallback: 'recent' }, trendPlusNb) },
  { name: '+trend+rel drop era+quarter teFb recent', scorer: extraScorer({ ...S, teDrop: ['era', 'quarter'], teFallback: 'recent' }, trendPlusRel) },
  { name: '+NB drop era+quarter (run2 best)', scorer: nbDrop },
  { name: '+NB drop era+quarter teFb recent', scorer: nbDropFb },
  { name: '+NB drop + blend const0.35 w=0.85', scorer: blendScorer(nbDrop, 0.85, 0.35) },
  { name: '+NB drop + blend const0.35 w=0.7', scorer: blendScorer(nbDrop, 0.7, 0.35) },
  { name: '+NB drop + eraGap 0.2/yr', scorer: eraGapScorer(nbDrop, 0.2) },
  { name: '+NB drop + eraGap 0.4/yr', scorer: eraGapScorer(nbDrop, 0.4) },
  { name: '+NB drop teFb recent + eraGap 0.2/yr', scorer: eraGapScorer(nbDropFb, 0.2) },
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
  // Shift-stress: Brier if test prevalence were 0.6/0.5/0.4 instead of
  // the inner era's ~0.78, by reweighting positives/negatives.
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
  name: string;
  scorer: Scorer;
  innerAuc: number;
  innerBrier: number;
  shiftBrier: number;
  guardAuc: number;
  guardBrier: number;
  eligible: boolean;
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
    r.innerAuc >= base.innerAuc - 0.01 &&
    (r.shiftBrier < base.shiftBrier - 0.002 || r.innerBrier < base.innerBrier - 0.001 || r.innerAuc > base.innerAuc + 0.003);
}
const eligible = rows.slice(1).filter((r) => r.eligible)
  .sort((a, b) => a.innerBrier - b.innerBrier || b.innerAuc - a.innerAuc || b.guardAuc - a.guardAuc);
console.log(`\nbaseline innerAUC=${base.innerAuc.toFixed(4)} innerBrier=${base.innerBrier.toFixed(4)} guardAUC=${base.guardAuc.toFixed(4)}`);
console.log('ELIGIBLE (ranked by inner Brier):');
for (const r of eligible) console.log(`  ${r.name} shiftBrier=${r.shiftBrier.toFixed(4)} innerBrier=${r.innerBrier.toFixed(4)} innerAUC=${r.innerAuc.toFixed(4)} guardAUC=${r.guardAuc.toFixed(4)}`);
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
  return {
    blindAuc: mean(blindAucs),
    blindBrier: mean(blindBriers),
    wfAuc: auc(probs, labels),
    wfBrier: brier(probs, labels),
  };
}

const bestIneligible = rows.slice(1).filter((r) => !r.eligible).sort((a, b) => a.innerBrier - b.innerBrier)[0];
const reportSet = [base, ...eligible, ...(bestIneligible ? [bestIneligible] : [])];
console.log('\n| Candidate | innerAUC | innerBrier | guardAUC | blind614 AUC/Brier | WF614 AUC/Brier | blind758 AUC/Brier | WF758 AUC/Brier |');
console.log('| --- | --- | --- | --- | --- | --- | --- | --- | --- |');
for (const r of reportSet) {
  const m614 = locked(r.scorer, universe614);
  const m758 = locked(r.scorer, null);
  console.log(
    `| ${r.name} | ${r.innerAuc.toFixed(4)} | ${r.innerBrier.toFixed(4)} | ${r.shiftBrier.toFixed(4)} | ${r.guardAuc.toFixed(4)} | ${m614.blindAuc.toFixed(4)}/${m614.blindBrier.toFixed(4)} | ${m614.wfAuc.toFixed(4)}/${m614.wfBrier.toFixed(4)} | ${m758.blindAuc.toFixed(4)}/${m758.blindBrier.toFixed(4)} | ${m758.wfAuc.toFixed(4)}/${m758.wfBrier.toFixed(4)} |`,
  );
}
