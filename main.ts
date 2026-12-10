// First Verdict Radar — entrypoint (Node 22, standard library only).
//
// Reads the sealed snapshot, builds the ranked board with the model in
// lib/model.ts, writes /output/board.json and the dashboard data file, copies
// dashboard/ and screenshots/ into the output, and writes /output/dossier.json
// with the vendored make.fun library. The output directory itself is never
// deleted: it is created when missing and only its contents are cleared.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts --input <kit>/input/snapshot.json

import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  boardIssue,
  buildRadar,
  exclusionReasons,
  farmSensitivity,
  labelOf,
  oddsTermList,
  parseSnapshot,
  predictValueLog,
  type Protocol,
  type Radar,
  type SplitFile,
} from './lib/model.ts';
import { buildDossier } from './vendor/makefun-board.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const TEXT_MAX_BYTES = 65_536;
const SCREENSHOT_CAPS = { max: 4, max_bytes: 524_288 };
const IMAGE_NAME = /^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/;

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const inputArg = arg('input', '/input');
const inputFile = inputArg.endsWith('.json') ? inputArg : join(inputArg, 'snapshot.json');
if (!existsSync(inputFile)) {
  process.stderr.write(`first verdict radar: no snapshot at ${inputFile}\n`);
  process.exit(2);
}
const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

const snapshot = parseSnapshot(readFileSync(inputFile, 'utf8'));
const splits = JSON.parse(readFileSync(join(here, 'evidence', 'blind-splits.json'), 'utf8')) as SplitFile;
const radar = buildRadar(snapshot, splits);
const issue = boardIssue(radar.rows, snapshot);
if (issue !== null) {
  process.stderr.write(`first verdict radar: the model wrote a board the gate refuses: ${issue}\n`);
  process.exit(1);
}

// Create the output directory when missing and clear only its contents.
mkdirSync(out, { recursive: true });
for (const name of readdirSync(out)) {
  rmSync(join(out, name), { recursive: true, force: true });
}

const boardRows = radar.rows.map((r) => ({
  slug: r.slug,
  name: r.name,
  rank: r.rank,
  implied_value_usd: r.implied_value_usd,
  expected_value_usd: r.implied_value_usd,
  fitted_p25_usd: r.fitted_p25,
  fitted_p75_usd: r.fitted_p75,
  farm_steps: r.farm_steps,
}));
writeFileSync(join(out, 'board.json'), `${JSON.stringify({ rows: boardRows })}\n`);
writeFileSync(join(out, 'data.js'), dataScript(radar));

function copyFiles(from: string, to: string): string[] {
  if (!existsSync(from)) return [];
  mkdirSync(to, { recursive: true });
  const copied: string[] = [];
  for (const name of readdirSync(from)) {
    if (name.startsWith('.')) continue;
    const path = join(from, name);
    if (!statSync(path).isFile()) continue;
    copyFileSync(path, join(to, name));
    copied.push(name);
  }
  return copied;
}

copyFiles(join(here, 'dashboard'), join(out, 'dashboard'));
const shots = copyFiles(join(here, 'screenshots'), join(out, 'screenshots'));
if (shots.length < 3) {
  process.stderr.write(`first verdict radar: screenshots/ holds ${shots.length} images: hand in 3\n`);
  process.exit(1);
}
for (const name of shots) {
  if (!IMAGE_NAME.test(name)) {
    process.stderr.write(`first verdict radar: screenshots/${name}: bad file name\n`);
    process.exit(1);
  }
}

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: TEXT_MAX_BYTES, screenshots: SCREENSHOT_CAPS, dashboard: { max_files: 400, max_bytes: 4_194_304 } }),
);

const farmCount = radar.rows.filter((r) => r.farm.verdict === 'Farm now').length;
const marginalCount = radar.rows.filter((r) => r.farm.verdict === 'Marginal').length;
process.stdout.write(
  `first verdict radar: ${snapshot.protocols.length} protocols (${radar.classified.live.length} live, ${radar.classified.ranked.length} ranked, ${radar.classified.aside.length} aside), board ${radar.rows.length} rows, farm now ${farmCount}, marginal ${marginalCount}, skip ${radar.rows.length - farmCount - marginalCount}\n` +
    `first verdict radar: blind (A) rank614 ${radar.measure614.blind.mean.toFixed(4)} / all758 ${radar.measure758.blind.mean.toFixed(4)}; WF rank614 ${radar.measure614.wf.pooledAuc.toFixed(4)} / all758 ${radar.measure758.wf.pooledAuc.toFixed(4)}\n`,
);

// ------------------------------------------------------------- data for page

function round(x: number, dp: number): number {
  const f = Math.pow(10, dp);
  return Math.round(x * f) / f;
}

function dataScript(radar: Radar): string {
  const { classified, valueModel } = radar;
  const rows = radar.rows;
  const rankedTvl = classified.ranked.reduce((s, p) => s + p.tvl_usd, 0);
  const evPool = rows.reduce((s, r) => s + r.implied_value_usd, 0);
  const sortedImplied = [...rows.map((r) => r.implied_value_usd)].sort((a, b) => a - b);
  // Standard median: for an even count, the mean of the two middle values.
  const mid = sortedImplied.length / 2;
  const medianImplied = Math.round((sortedImplied[mid - 1]! + sortedImplied[mid]!) / 2);

  const asideGroups = new Map<string, { reason: string; n: number; examples: string[] }>();
  for (const p of classified.aside) {
    for (const reason of exclusionReasons(p)) {
      const g = asideGroups.get(reason) ?? { reason, n: 0, examples: [] };
      g.n += 1;
      if (g.examples.length < 3) g.examples.push(p.name);
      asideGroups.set(reason, g);
    }
  }

  const ledger = [...classified.bySlug.values()].map((p: Protocol) => {
    const klass = classified.klass.get(p.slug)!;
    const priced = (p.mcap_usd ?? 0) > 0;
    return {
      slug: p.slug,
      name: p.name,
      category: p.category,
      tvl_usd: p.tvl_usd,
      cls: klass,
      status: klass === 'aside' ? 'REJECTED' : klass === 'live' ? (priced ? 'USED' : 'KEPT') : 'KEPT',
      reasons: klass === 'aside' ? exclusionReasons(p) : [],
    };
  });

  const comps = classified.live
    .filter((p) => (p.mcap_usd ?? 0) > 0)
    .map((p) => {
      const fitted = Math.pow(10, predictValueLog(radar.valueModel.fit, p)) * radar.valueModel.calib;
      const actual = p.mcap_usd ?? 0;
      return {
        slug: p.slug,
        name: p.name,
        category: p.category,
        tvl_usd: p.tvl_usd,
        mcap_usd: actual,
        fitted_p50: Math.round(fitted),
        miss: Math.round(Math.max(fitted / actual, actual / fitted) * 100) / 100,
      };
    })
    .sort((a, b) => b.mcap_usd - a.mcap_usd);

  const oddsTerms = oddsTermList(radar.oddsDesign, radar.oddsBeta);

  const payload = {
    meta: {
      title: 'First Verdict Radar — 758 accounted, 198 ranked by EV, WF value miss 2.41x, WF Brier 0.219, blind AUC 0.845',
      asOf: radar.asOf,
      source: radar.source,
      total: classified.bySlug.size,
      live: classified.live.length,
      ranked: classified.ranked.length,
      aside: classified.aside.length,
      watchlist: classified.watchlist.size,
      rankedTvl,
      evPool,
      medianImplied,
      topImplied: rows[0]!.implied_value_usd,
      topName: rows[0]!.name,
    },
    formula: {
      beta: valueModel.fit.beta.map((b) => round(b, 4)),
      sigma: round(valueModel.sigma, 4),
      calib: round(valueModel.calib, 4),
      comps: valueModel.comps,
      heldOutMisses: valueModel.heldOutMisses.map((m) => round(m, 3)),
      wfMiss: round(valueModel.wfMiss, 3),
      wfN: valueModel.wfN,
      terms: valueModel.terms.map((t) => ({ term: t.term, missFull: round(t.missFull, 3), missWithout: round(t.missWithout, 3) })),
      droppedTerms: valueModel.droppedTerms,
      shrinkK: valueModel.config.shrinkK,
    },
    accounting: {
      segments: [
        { label: 'Already tokened', n: classified.live.length },
        { label: 'Ranked on this board', n: classified.ranked.length },
        { label: 'Set aside', n: classified.aside.length },
      ],
      asideGroups: [...asideGroups.values()].sort((a, b) => b.n - a.n),
      rankedNotWatchlist: classified.ranked.length - classified.watchlist.size,
      neverRanked: classified.live.length + classified.aside.length,
    },
    rows: rows.map((r) => ({
      rank: r.rank,
      slug: r.slug,
      name: r.name,
      category: r.category,
      chains: r.chains,
      tvl_usd: r.tvl_usd,
      watchlist: r.watchlist,
      fitted_p50: r.fitted_p50,
      fitted_p25: r.fitted_p25,
      fitted_p75: r.fitted_p75,
      odds: round(r.odds, 5),
      implied_value_usd: r.implied_value_usd,
      expected_value_usd: r.implied_value_usd,
      value_lo: r.value_lo,
      value_hi: r.value_hi,
      rank_lo: r.rank_lo,
      rank_hi: r.rank_hi,
      verdict: r.farm.verdict,
      farm: {
        setupHours: round(r.farm.setupHours, 3),
        weeklyHours: round(r.farm.weeklyHours, 3),
        fixedCost: round(r.farm.fixedCost, 2),
        weeklyCost: round(r.farm.weeklyCost, 2),
        hours: round(r.farm.hours, 2),
        cost: round(r.farm.cost, 2),
        carry: round(r.farm.carry, 2),
        gross: round(r.farm.gross, 2),
        net: round(r.farm.net, 2),
        netPerHour: round(r.farm.netPerHour, 2),
      },
      waterfall: {
        terms: r.waterfall.terms.map((t) => ({ term: t.term, input: t.input, log: round(t.log, 4) })),
        logP50: round(r.waterfall.logP50, 4),
        logP25: round(r.waterfall.logP25, 4),
      },
      plan: {
        extraChains: r.plan.breakdown.extraChains,
        fixedBase: r.plan.breakdown.fixedBase,
        perChainFee: r.plan.breakdown.perChainFee,
        bridgeFee: r.plan.breakdown.bridgeFee,
        weeklyBase: r.plan.breakdown.weeklyBase,
        weeklyPerChain: r.plan.breakdown.weeklyPerChain,
        capital: r.plan.capital,
        share: round(r.plan.share, 6),
        rewardBase: round(r.plan.rewardBase, 2),
        carry: round(r.plan.carry, 2),
        breakEvenOdds: round(r.plan.breakEvenOdds, 5),
        coverMultiple: round(r.plan.coverMultiple, 2),
      },
      farm_steps: r.farm_steps,
      why: r.why,
      scenarios: r.scenarios,
      comps: r.comps,
    })),
    ledger,
    comps,
    model: {
      oddsTerms: oddsTerms.map((t) => ({ term: t.term, coef: round(t.coef, 4), status: t.status })),
      bannedTerms: [
        { term: 'gecko_id', status: 'REJECTED', note: 'Names a token that already trades; banned as a leak field.' },
        { term: 'Token symbol', status: 'REJECTED', note: 'The label itself in disguise; never a feature.' },
        { term: 'Market cap and has-mcap', status: 'REJECTED', note: 'Mcap-adjacent partial leak; banned by team rule.' },
      ],
      calibShift: round(radar.calibShift, 3),
      calibScale: round(radar.calibScale, 3),
      measure614: radar.measure614,
      measure758: radar.measure758,
      placebo614: radar.placebo614,
      registry: radar.registry.map((r) => ({ name: r.name, blind758: round(r.blind758, 4), blind614: round(r.blind614, 4), shipped: r.shipped })),
      worstBlock: radar.worstBlock,
      farmSensitivity: farmSensitivity(radar.rows),
      labelNote: `${classified.live.length} of ${classified.bySlug.size} protocols record a token (${classified.live.filter((p) => labelOf(p) === 1).length} positives)`,
    },
  };
  return `window.FVR = ${JSON.stringify(payload)};\n`;
}
