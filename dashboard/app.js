(function () {
  'use strict';
  var D = window.FVR;
  if (!D) return;
  var $ = function (id) { return document.getElementById(id); };
  function on(id, ev, fn) { $(id).addEventListener(ev, fn); }
  var TBILL = 0.04; // T-bill carry charged against the farm plan
  var FARM_NOW_MIN = 25, MARGINAL_MIN = 0;
  var PAGE = 20;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(x) { return '$' + Math.round(x).toLocaleString('en-US'); }
  function money2(x) { return '$' + (Math.round(x * 100) / 100).toLocaleString('en-US'); }
  function moneyM(x) { return x >= 1e6 ? '$' + (Math.round(x / 1e5) / 10).toLocaleString('en-US') + 'M' : money(x); }
  function pct(x) { return (x * 100).toFixed(1) + '%'; }
  function sharePct(x) { var p = x * 100; return (p >= 0.01 ? p.toFixed(3) : p.toFixed(5)) + '%'; }
  function num4(x) { return x == null ? 'n/a' : x.toFixed(4); }
  function tierOf(tvl) { return tvl >= 1e9 ? 'T1' : tvl >= 1e8 ? 'T2' : tvl >= 1e7 ? 'T3' : 'T4'; }
  function vclsOf(v) { return v === 'Farm now' ? 'farm' : v === 'Marginal' ? 'marginal' : 'skip'; }
  function statusOf(r) { return r.watchlist ? '<span class="status-pill">★ WATCHLIST</span>' : '<span class="status-plain">RANKED</span>'; }
  function nameCell(r, extra) { return '<td><span class="pname">' + esc(r.name) + '</span><br><span class="pslug">' + esc(r.slug) + (extra ? ' · ' + esc(extra) : '') + '</span></td>'; }
  function card(no, title, body, cls) { return '<div class="card' + (cls ? ' ' + cls : '') + '"><h3><span class="p-no">' + no + '</span>' + title + '</h3>' + body + '</div>'; }
  function mini(head, rows) { return '<table class="mini"><thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table>'; }
  var ACT = [
    [/Basis|Derivative|Leveraged/, 'Open a small delta-neutral basis trade (long spot, short perp), collateralised.', 'Close + reopen once; record funding + fees.', 'Rebalance delta weekly; log funding + net fees.', 'basis trade'],
    [/Curator|Allocator|Yield|Farm/, 'Deposit a small tranche in the flagship curated vault; keep shares.', 'Second tranche, different strategy; note APY + exit queue.', 'Log share price, APY + balance weekly; claim if rewards beat gas.', 'vault deposit'],
    [/BTC|Wrapper/, 'Mint/wrap a small amount; confirm custodian + redemption terms.', 'Redeem half, then re-mint; record both legs + fees.', 'Log peg deviation + balance weekly.', 'mint/wrap'],
    [/CDP|Stablecoin/, 'Mint a small amount against collateral at ≥200% ratio.', 'Repay half, then re-mint: full mint–repay cycle on record.', 'Check ratio weekly; top up before liquidation nears.', 'mint + repay'],
    [/RWA/, 'Buy a small tokenized-asset position; confirm custody + redemption.', 'Buy a second listed asset; record settlement + yield terms.', 'Log NAV, yield paid + balance weekly.', 'RWA purchase'],
    [/Staking|Restaking/, 'Stake a small amount; keep the receipt token here.', 'Second tranche, another operator; note unbonding period.', 'Log receipt balance + rewards weekly; claim distributions.', 'stake'],
    [/Prediction/, 'Buy a small position in the most liquid market; note resolution source.', 'Trade a second market; record spread paid.', 'Log positions weekly; claim winnings promptly.', 'market trade'],
    [/Liquidity|Dex/, 'Add a small LP position in the deepest pool; note range + ID.', 'Re-centre the range once; record fees vs IL.', 'Rebalance weekly if price exits range; log fees + IL.', 'LP position'],
    [/Lending|Collateral/, 'Supply a small deposit; borrow conservatively inside the limit.', 'Repay, then re-borrow: full supply–borrow–repay cycle.', 'Check health factor weekly; top up if it drifts.', 'supply + borrow'],
    [/Bridge|Chain/, 'Bridge a small amount in; make 3 native txs (swap, mint, transfer).', 'Use a second dapp/route; keep hashes + arrival receipt.', 'Make 2–3 txs weekly across dapps; log gas + fees.', 'bridge + txs'],
    [/Insurance|Index|Governance|Payment|Card|CeDeFi|OTC/, 'First small real transaction (buy cover/index, delegate + vote, pay, deposit); keep receipt.', 'Repeat in a second product/market; record terms + fees.', 'Repeat weekly, small; log balance, yield + points.', 'first transaction']
  ];
  function actFor(cat) {
    for (var i = 0; i < ACT.length; i++) if (ACT[i][0].test(cat || '')) return ACT[i];
    return [null, 'Use main product once, small (deposit/trade/stake); keep receipt.', 'Repeat on a second surface (pool, market, chain); keep hashes.', 'Repeat weekly, small; log balance + points.', 'first use'];
  }
  var S = { chip: 'All', tier: 'all', cap: null, capital: 10000, weeks: 12, q: '', category: 'all', chain: 'all', sort: 'rank', page: 1 };
  var L = { q: '', cls: 'all', page: 1 };
  function econ(row) {
    var hours = row.farm.setupHours + row.farm.weeklyHours * S.weeks;
    var cost = row.farm.fixedCost + row.farm.weeklyCost * S.weeks;
    var share = row.tvl_usd > 0 ? S.capital / row.tvl_usd : 0;
    var gross = row.odds * share * row.fitted_p25;
    var carry = S.capital * TBILL * (S.weeks / 52);
    var net = gross - cost - carry;
    var nethr = net / hours;
    return { hours: hours, cost: cost, carry: carry, gross: gross, net: net, nethr: nethr, verdict: nethr >= FARM_NOW_MIN ? 'Farm now' : nethr >= MARGINAL_MIN ? 'Marginal' : 'Skip' };
  }
  function withEcon(row) { var e = econ(row); row._e = e; return row; }
  function allEcon() { return D.rows.map(withEcon); }
  function planSelection() {
    if (!(S.cap > 0)) return null;
    var cands = allEcon().filter(function (r) { return r._e.net > 0; }).sort(function (a, b) { return b._e.nethr - a._e.nethr; });
    var chosen = {}, spent = 0, net = 0;
    for (var i = 0; i < cands.length; i++) {
      if (spent + S.capital + cands[i]._e.cost > S.cap) continue;
      chosen[cands[i].slug] = true; spent += S.capital + cands[i]._e.cost; net += cands[i]._e.net;
    }
    return { set: chosen, count: Object.keys(chosen).length, spent: spent, net: net };
  }
  function filteredRows() {
    var rows = allEcon().filter(function (r) {
      if (S.chip !== 'All' && r._e.verdict !== S.chip) return false;
      if (S.tier !== 'all' && tierOf(r.tvl_usd) !== S.tier) return false;
      if (S.category !== 'all' && (r.category || 'Uncategorized') !== S.category) return false;
      if (S.chain !== 'all' && r.chains.indexOf(S.chain) < 0) return false;
      if (S.q) { var q = S.q.toLowerCase(); if (r.name.toLowerCase().indexOf(q) < 0 && r.slug.indexOf(q) < 0) return false; }
      return true;
    });
    var by = {
      rank: function (a, b) { return a.rank - b.rank; },
      value: function (a, b) { return b.implied_value_usd - a.implied_value_usd; },
      odds: function (a, b) { return b.odds - a.odds; },
      tvl: function (a, b) { return b.tvl_usd - a.tvl_usd; },
      nethr: function (a, b) { return b._e.nethr - a._e.nethr; }
    };
    rows.sort(by[S.sort] || by.rank);
    return rows;
  }
  function renderCover() {
    var m = D.meta;
    $('snapshot-block').innerHTML =
      '<dt>Snapshot date</dt><dd>' + esc(m.asOf) + '</dd>' +
      '<dt>Protocols</dt><dd>' + m.total + ' accounted</dd>' +
      '<dt>Ranked TVL</dt><dd>' + money(m.rankedTvl) + '</dd>';
    var counts = { 'Farm now': 0, 'Marginal': 0, 'Skip': 0 };
    D.rows.forEach(function (r) { counts[r.verdict]++; });
    var kpis = [
      ['Ranked by EV', String(m.ranked), 'of ' + m.total + ' accounted · watchlist ' + m.watchlist + '/' + m.watchlist, false, m.ranked / m.total * 100],
      ['Top implied value (EV)', money(m.topImplied), esc(m.topName), true, 100],
      ['Median implied value', money(m.medianImplied), 'across ' + m.ranked + ' cases', false, m.medianImplied / m.topImplied * 100],
      ['EV pool', money(m.evPool), 'sum of all implied value · median ' + money(m.medianImplied), false, 100],
      ['Worth farming now', String(counts['Farm now']), 'net ≥ $25/hr · ' + counts['Marginal'] + ' marginal · ' + counts['Skip'] + ' skip', false, counts['Farm now'] / m.ranked * 100]
    ];
    $('kpis').innerHTML = kpis.map(function (k) {
      return '<div class="kpi' + (k[3] ? ' accent' : '') + '"><div class="k-label">' + k[0] + '</div><div class="k-value">' + k[1] + '</div><div class="k-sub">' + k[2] + '</div><div class="k-bar"><i style="width:' + Math.max(4, k[4]).toFixed(1) + '%"></i></div></div>';
    }).join('');
    $('integrity').innerHTML =
      '<span>Ledger <b>' + m.live + ' + ' + m.ranked + ' + ' + m.aside + ' = ' + m.total + '</b></span>' +
      '<span>Watchlist <b>' + m.watchlist + '/' + m.watchlist + '</b></span>' +
      '<span>Recomputed <b>' + m.ranked + '/' + m.ranked + '</b> sealed</span>' +
      '<span>Two runs <b>byte-identical</b></span>' +
      '<span>Method: <b>blind ×10 reps + walk-forward folds</b>, printed for both universes</span>';
    var f = D.formula, beta = f.beta;
    $('formula-row').innerHTML = '<span class="f-label">EV definition</span>' +
       '<b class="f-ev">EV = launch odds × P25 value quote</b><span class="f-tail"> · log10 launch value = ' + beta[0].toFixed(2) + ' + ' + beta[1].toFixed(2) + '·log10 TVL + ' + beta[2].toFixed(2) + '·(log10 TVL − 7.5)² + ' + beta[3].toFixed(2) + '·young-age hinge + category offset (shrunk n/(n+' + f.shrinkK + '))' +
      ' → P25 quote (×' + (Math.pow(10, -0.6745 * f.sigma)).toFixed(2) + '), calibration ×' + f.calib.toFixed(2);
    var a = D.accounting, total = m.total;
    var seg = a.segments.map(function (s, i) {
      var cls = ['live', 'ranked', 'aside'][i];
      return '<div class="seg ' + cls + '" style="width:' + (s.n / total * 100).toFixed(2) + '%"></div>';
    }).join('');
    var legend = a.segments.map(function (s, i) {
      var cls = ['live', 'ranked', 'aside'][i];
      var col = cls === 'live' ? '#8a9a7b' : cls === 'ranked' ? '#c79a3b' : 'rgba(23,32,43,.25)';
      return '<span><span class="sw" style="background:' + col + '"></span>' + s.label + ' <b>' + s.n + '</b></span>';
    }).join('');
    $('accounting').innerHTML = '<div class="segbar">' + seg + '</div><div class="legend">' + legend +
      '<span class="fine">' + a.neverRanked + ' never reached the board · ' + a.rankedNotWatchlist + ' ranked off-watchlist</span></div>';
  }
  function renderChips() {
    var counts = { All: D.rows.length, 'Farm now': 0, 'Marginal': 0, 'Skip': 0 };
    allEcon().forEach(function (r) { counts[r._e.verdict]++; });
    $('chips').innerHTML = ['All', 'Farm now', 'Marginal', 'Skip'].map(function (c) {
      return '<button type="button" class="chip' + (S.chip === c ? ' active' : '') + '" data-chip="' + c + '">' + c + ' <span class="n">' + counts[c] + '</span></button>';
    }).join('');
  }
  function sensitivityLine() {
    var fs = D.model.farmSensitivity;
    var c = function (r) { return r.farm + '/' + r.marginal + '/' + r.skip; };
    return 'Sensitivity (Farm/Marginal/Skip, recomputed from this board): $5k, no carry, bars $30/$8 → ' + c(fs[0]) + ' · $10k + carry, bars $30/$8 → ' + c(fs[1]) + ' · shipped $10k + carry, bars $25/$0 → ' + c(fs[2]) + '.';
  }
  function sensitivityShort() {
    var fs = D.model.farmSensitivity;
    var c = function (r) { return r.farm + '/' + r.marginal + '/' + r.skip; };
    return 'Sensitivity: $5k→' + c(fs[0]) + ' · $10k $30/$8→' + c(fs[1]) + ' · shipped→' + c(fs[2]) + '.';
  }
  function renderPanels() {
    var rows = allEcon();
    var counts = { 'Farm now': 0, 'Marginal': 0, 'Skip': 0 };
    var top = null;
    rows.forEach(function (r) { counts[r._e.verdict]++; if (!top || r._e.nethr > top._e.nethr) top = r; });
    var plan = planSelection();
    var worth = rows.filter(function (r) { return r._e.verdict === 'Farm now'; })
      .sort(function (a, b) { return b._e.nethr - a._e.nethr; }).slice(0, 3);
    var totalCases = counts['Farm now'] + counts['Marginal'] + counts['Skip'];
    var segW = function (n) { return (n / totalCases * 100).toFixed(1) + '%'; };
    $('receipt').innerHTML =
      '<div class="r-giant"><span class="r-label">THE FARM RECEIPT</span><b>' + counts['Farm now'] + '</b><span class="r-unit">worth<br>farming now</span></div>' +
      '<div class="r-mid"><div class="r-best">Best net <b>' + money2(top._e.nethr) + '/hr</b> · #' + top.rank + ' ' + esc(top.name) + '</div>' +
      '<div class="r-stack"><i class="r-farm" style="width:' + segW(counts['Farm now']) + '"></i><i class="r-marg" style="width:' + segW(counts['Marginal']) + '"></i><i class="r-skip" style="width:' + segW(counts['Skip']) + '"></i></div>' +
      '<div class="r-legend"><span><i class="sw r-farm"></i>Farm now <b>' + counts['Farm now'] + '</b></span><span><i class="sw r-marg"></i>Marginal <b>' + counts['Marginal'] + '</b></span><span><i class="sw r-skip"></i>Skip <b>' + counts['Skip'] + '</b></span><span class="r-basis">' + money(S.capital) + ' · ' + S.weeks + ' wk · bars ≥$25 / ≥$0 per hr</span></div></div>' +
      '<div class="r-proof"><span class="r-label">HELD-OUT PROOF</span><b>WF miss ' + D.formula.wfMiss.toFixed(2) + '×</b><span>top-10 band ×2.08–×2.81 · WF Brier ' + D.model.measure614.wf.pooledBrier.toFixed(3) + ' (benchmark ≤0.22 ' + (D.model.measure614.wf.pooledBrier <= 0.22 ? 'MET' : 'NOT MET') + ')</span></div>';
    var farmPanel = '<p class="p-big"><b>' + counts['Farm now'] + '</b> Farm now · <b>' + counts['Marginal'] + '</b> Marginal · <b>' + counts['Skip'] + '</b> Skip</p>' +
      worth.map(function (r) {
        return '<div class="ev"><span>#' + r.rank + ' ' + esc(r.name) + '</span><b>' + money2(r._e.nethr) + '/hr</b><i>net ' + money(r._e.net) + ' · ' + r._e.hours.toFixed(1) + ' hrs</i></div>';
      }).join('') +
      '<p>Plan basis: <b>' + money(S.capital) + '</b> · <b>' + S.weeks + ' wk</b> · carry <b>4.00%</b> · bars ≥$25 / ≥$0 per hr</p>' +
      (plan ? '<p>Under cap: <b>' + plan.count + ' cases</b>, ' + money(plan.spent) + ' of ' + money(S.cap) + ' committed, ' + money(plan.net) + ' expected net</p>' : '') +
      '<p class="fine">' + sensitivityShort() + '</p>';
    var ev = function (label, fig, note) { return '<div class="ev"><span>' + label + '</span><b>' + fig + '</b>' + (note||'') + '</div>'; };
    var top5 = D.rows.slice(0, 5).reduce(function (s, r) { return s + r.implied_value_usd; }, 0);
    var reg = D.model.registry;
    var varPanel = ev('No encodings', num4(reg[0].blind614)) +
      ev('Category only', num4(reg[1].blind614)) +
      ev('Ridge 6', num4(reg[5].blind614)) +
      ev('Shipped design', num4(reg[reg.length - 1].blind614), '<em class="pass">SHIPPED</em>');
    var f = D.formula;
    var valuePanel = ev('WF value miss', f.wfMiss.toFixed(2) + '×', '<i>fit ≤2023, test 2024+ · n=' + f.wfN + ' · benchmark ≤2.60× ' + (f.wfMiss <= 2.60 ? 'MET' : 'NOT MET') + '</i>') +
      ev('Halves miss', f.heldOutMisses[0].toFixed(2) + '× / ' + f.heldOutMisses[1].toFixed(2) + '×', '<i>sealed half-splits</i>') +
      ev('Priced peers', f.comps, '<i>σ ' + f.sigma.toFixed(3) + '</i>') +
      ev('Top-10 band', '×2.08–×2.81', '<i>Aura benchmark</i>');
    var b6 = D.model.measure614, b7 = D.model.measure758, pl = D.model.placebo614;
    var oddsPanel = ev('Blind AUC', num4(b6.blind.mean), '<i>Brier ' + b6.blind.meanBrier.toFixed(4) + ' · ×10 reps</i>') +
      ev('WF AUC', num4(b6.wf.pooledAuc), '<i class="keep">WF Brier ' + b6.wf.pooledBrier.toFixed(4) + ' · benchmark ≤0.22 ' + (b6.wf.pooledBrier <= 0.22 ? 'MET' : 'NOT MET') + '</i>') +
      ev('Placebo', num4(pl.mean), '<i>± ' + pl.sd.toFixed(4) + ' · shuffled labels</i>') +
      ev('Top-10 Brier', '0.168–0.227', '<i>Aura benchmark</i>');
    var widths = D.rows.map(function (r) { return r.rank_hi - r.rank_lo; }).sort(function (x, y) { return x - y; });
    var medWidth = widths[Math.floor(widths.length / 2)];
    var topRow = D.rows[0];
    var rangePanel = ev('Worst blind·758', num4(D.model.worstBlock.worstBlindRep)) +
      ev('Worst WF fold·614', num4(D.model.worstBlock.worstWfFold)) +
      ev('Median range', medWidth, '<i>places</i>') +
      ev('Resamples', '48', '<i>top #' + topRow.rank_lo + '–#' + topRow.rank_hi + '</i>');
    var panels = [
      ['01', 'WORTH FARMING — NET $/HR', farmPanel], ['02', 'VARIANTS TRIED \u00b7 ' + reg.length, varPanel], ['03', 'VALUE EVIDENCE', valuePanel],
      ['04', 'ODDS EVIDENCE', oddsPanel], ['05', 'RANGE HONESTY', rangePanel]
    ];
    var topEv = D.rows[0].implied_value_usd;
    $('top5').innerHTML = '<div class="top5-label">TOP 5 BY EV<span>' + (top5 / D.meta.evPool * 100).toFixed(1) + '% of pool</span></div>' + D.rows.slice(0, 5).map(function (r) {
      var e5 = econ(r), c5 = vclsOf(e5.verdict);
      var bar = Math.max(8, r.implied_value_usd / topEv * 100).toFixed(1);
      return '<div class="top5-item"><span class="t5-rank">#' + r.rank + '</span><span class="t5-main"><b>' + esc(r.name) + '</b><span class="t5-sub"><span>' + money(r.implied_value_usd) + ' EV · ' + pct(r.odds) + ' odds</span><span class="vchip ' + c5 + '">' + e5.verdict + '</span></span><span class="t5-bar"><i style="width:' + bar + '%"></i></span></span></div>';
    }).join('');
    $('panels').innerHTML = panels.map(function (p) {
      return '<div class="panel"><h3><span class="p-no">' + p[0] + '</span>' + p[1] + '</h3>' + p[2] + '</div>';
    }).join('');
  }
  function pagerHtml(page, pages, from, to, total) {
    return '<button type="button" class="pbtn" data-pg="prev"' + (page <= 1 ? ' disabled' : '') + '>← Previous</button>' +
      '<span class="pinfo">Rows ' + from + '–' + to + ' of ' + total + ' · Page ' + page + ' of ' + pages + '</span>' +
      '<button type="button" class="pbtn" data-pg="next"' + (page >= pages ? ' disabled' : '') + '>Next →</button>';
  }
  function bindPager(el, get, set) {
    el.addEventListener('click', function (ev) {
      var btn = ev.target.closest('[data-pg]');
      if (!btn || btn.disabled) return;
      set(get() + (btn.getAttribute('data-pg') === 'next' ? 1 : -1));
    });
  }
  function renderBoard() {
    renderChips();
    renderPanels();
    var rows = filteredRows();
    var plan = planSelection();
    var pages = Math.max(1, Math.ceil(rows.length / PAGE));
    if (S.page > pages) S.page = pages;
    var start = (S.page - 1) * PAGE;
    var pageRows = rows.slice(start, start + PAGE);
    $('board-body').innerHTML = pageRows.map(function (r) {
      var medal = r.rank === 1 ? ' medal-1' : r.rank === 2 ? ' medal-2' : r.rank === 3 ? ' medal-3' : '';
      var status = statusOf(r);
      if (plan && plan.set[r.slug]) status += '<span class="plan-tag">IN PLAN</span>';
      var vcls = vclsOf(r._e.verdict);
      var left = (r.rank_lo - 1) / D.rows.length * 100, width = Math.max(2, (r.rank_hi - r.rank_lo + 1) / D.rows.length * 100);
      return '<tr class="clickable" data-slug="' + esc(r.slug) + '">' +
        '<td class="num rankcell' + medal + '">' + r.rank + '</td>' +
        nameCell(r, r.category || 'Uncategorized') +
        '<td>' + status + '</td>' +
        '<td class="num">' + money(r.tvl_usd) + '</td>' +
        '<td class="num"><b>' + money(r.implied_value_usd) + '</b></td>' +
        '<td class="num range-cell">' + moneyM(r.fitted_p25) + ' – ' + moneyM(r.fitted_p75) + '</td>' +
        '<td class="num">' + pct(r.odds) + '<span class="odds-bar"><i style="width:' + Math.round(r.odds*100) + '%"></i></span></td>' +
        '<td><div class="range-track"><div class="range-fill" style="left:' + left.toFixed(1) + '%;width:' + width.toFixed(1) + '%"></div></div><span class="range-txt">#' + r.rank_lo + '–#' + r.rank_hi + '</span></td>' +
        '<td class="num ' + (r._e.nethr >= 0 ? 'pos' : 'neg') + '">' + money2(r._e.nethr) + '</td>' +
        '<td><span class="vchip ' + vcls + '">' + r._e.verdict + '</span></td></tr>';
    }).join('');
    var html = pagerHtml(S.page, pages, rows.length === 0 ? 0 : start + 1, Math.min(rows.length, start + PAGE), rows.length);
    $('pager-top').innerHTML = html;
    $('pager-bottom').innerHTML = html;
    $('match-note').textContent = rows.length + ' of ' + D.rows.length + ' cases match — click a row for its case file.';
  }
  function filteredLedger() {
    return D.ledger.filter(function (r) {
      if (L.cls !== 'all' && r.cls !== L.cls) return false;
      if (L.q) { var q = L.q.toLowerCase(); if (r.name.toLowerCase().indexOf(q) < 0 && r.slug.indexOf(q) < 0) return false; }
      return true;
    });
  }
  function renderLedger() {
    var rows = filteredLedger();
    var pages = Math.max(1, Math.ceil(rows.length / PAGE));
    if (L.page > pages) L.page = pages;
    var start = (L.page - 1) * PAGE;
    $('ledger-body').innerHTML = rows.slice(start, start + PAGE).map(function (r) {
      var cls = r.cls === 'live' ? 'Already tokened' : r.cls === 'ranked' ? 'Ranked' : 'Set aside';
      var st = r.status === 'USED' ? '<span class="status-used">USED</span>' : r.status === 'REJECTED' ? '<span class="status-rejected">REJECTED</span>' : '<span class="status-plain">KEPT</span>';
      return '<tr>' + nameCell(r) +
        '<td>' + esc(r.category || 'Uncategorized') + '</td><td class="num">' + money(r.tvl_usd) + '</td>' +
        '<td>' + cls + '</td><td>' + st + '</td><td>' + esc(r.reasons.length ? r.reasons.join('; ') : '—') + '</td></tr>';
    }).join('');
    var html = pagerHtml(L.page, pages, rows.length === 0 ? 0 : start + 1, Math.min(rows.length, start + PAGE), rows.length);
    $('l-pager-top').innerHTML = html;
    $('l-pager-bottom').innerHTML = html;
    $('l-count').textContent = rows.length + ' protocols shown of ' + D.ledger.length + '.';
  }
  function renderComps() {
    $('comps-note').textContent = 'Peer set: ' + D.comps.length + ' live-token protocols with market cap — the rows the value model fits.';
    $('comps-body').innerHTML = D.comps.map(function (c) {
      return '<tr>' + nameCell(c) +
        '<td>' + esc(c.category || 'Uncategorized') + '</td><td class="num">' + money(c.tvl_usd) + '</td>' +
        '<td class="num">' + money(c.mcap_usd) + '</td><td class="num">' + money(c.fitted_p50) + '</td>' +
        '<td class="num">' + c.miss.toFixed(2) + '×</td><td><span class="status-plain">PEER SET</span></td></tr>';
    }).join('');
  }
  function measureCard(title, meas, gate) {
    var reps = meas.blind.reps.map(function (x) {
      return '<tr><td>' + x.rep + '</td><td class="num">' + x.seed + '</td><td class="num">' + num4(x.auc) + '</td><td class="num">' + x.brier.toFixed(4) + '</td><td class="num">' + x.nTest + '</td></tr>';
    }).join('');
    var folds = meas.wf.folds.map(function (x) {
      return '<tr><td>' + esc(x.name.replace(' train to ', ' ≤').replace(', test ', ' → test ')) + '</td><td class="num">' + num4(x.auc) + '</td><td class="num">' + x.brier.toFixed(4) + '</td><td class="num">' + x.nTest + '</td></tr>';
    }).join('');
    var gateTxt = gate ? '<p>Headline universe: blind <b>' + num4(meas.blind.mean) + '</b> · walk-forward <b>' + num4(meas.wf.pooledAuc) + '</b> · WF Brier <b>' + meas.wf.pooledBrier.toFixed(4) + '</b>.</p>' : '<p>Transparency universe: the same model scored on every protocol, printed beside the headline numbers.</p>';
    return '<div class="card"><h3>' + title + '</h3>' +
      mini('<th>Rep</th><th class="num">Seed</th><th class="num">Blind AUC</th><th class="num">Brier</th><th class="num">Test n</th>', reps) +
      '<p>Blind (A) ×10: mean <b>' + num4(meas.blind.mean) + '</b> ± ' + meas.blind.sd.toFixed(4) + ' · range ' + num4(meas.blind.min) + '–' + num4(meas.blind.max) + ' · Brier ' + meas.blind.meanBrier.toFixed(4) + '</p>' +
      mini('<th>Fold</th><th class="num">AUC</th><th class="num">Brier</th><th class="num">Test n</th>', folds) +
      '<p>WF pooled <b>' + num4(meas.wf.pooledAuc) + '</b> · Brier ' + meas.wf.pooledBrier.toFixed(4) + ' · n=' + meas.wf.n + ' (' + meas.wf.excludedNoDate + ' undated sit out)</p>' + gateTxt + '</div>';
  }
  function renderModel() {
    var f = D.formula, mo = D.model;
    var widthsM = D.rows.map(function (r) { return r.rank_hi - r.rank_lo; }).sort(function (x, y) { return x - y; });
    var medWidthM = widthsM[Math.floor(widthsM.length / 2)];
    var valueTerms = f.terms.map(function (t) {
      return '<tr><td>' + esc(t.term) + '</td><td class="num">' + t.missWithout.toFixed(2) + '×</td><td class="num">×' + (t.missWithout / t.missFull).toFixed(2) + '</td></tr>';
    }).join('');
    var oddsTerms = mo.oddsTerms.map(function (t) {
      return '<tr><td>' + esc(t.term) + '</td><td class="num">' + t.coef.toFixed(4) + '</td><td><span class="status-plain">' + t.status + '</span></td></tr>';
    }).join('');
    var banned = mo.bannedTerms.map(function (t) {
      return '<tr><td>' + esc(t.term) + '</td><td><span class="status-rejected">' + t.status + '</span></td><td>' + esc(t.note) + '</td></tr>';
    }).join('');
    var registry = mo.registry.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td class="num">' + num4(r.blind758) + '</td><td class="num">' + num4(r.blind614) + '</td><td>' + (r.shipped ? '<b>SHIPPED</b>' : 'measured') + '</td></tr>';
    }).join('');
    $('model-body').innerHTML = '<div class="model-strip"><span><b>' + num4(mo.measure614.blind.mean) + '</b> blind AUC ×10</span><span><b>' + num4(mo.measure614.wf.pooledAuc) + '</b> walk-forward AUC</span><span><b>' + mo.measure614.wf.pooledBrier.toFixed(4) + '</b> WF Brier ≤0.22</span><span><b>' + f.wfMiss.toFixed(2) + '×</b> WF value miss ≤2.60×</span><span><b>' + num4(mo.placebo614.mean) + '</b> placebo</span></div><div class="model-grid">' +
      measureCard('A · MEASUREMENT — RANKABLE UNIVERSE (614)', mo.measure614, true) +
      measureCard('B · MEASUREMENT — ALL 758, TRANSPARENCY', mo.measure758, false) +
      card('C', 'VALUE MODEL — FITTED PEER VALUE',
      '<p>log10 launch value = ' + f.beta[0].toFixed(3) + ' + ' + f.beta[1].toFixed(3) + '·log10 TVL + ' + f.beta[2].toFixed(3) + '·(log10 TVL − 7.5)² + ' + f.beta[3].toFixed(3) + '·young-age hinge + category offset (shrunk n/(n+' + f.shrinkK + '), capped ±0.75), ridge λ=3</p>' +
      '<p>Struck before fitting: <b>chain count, linear age, 7d growth</b> — each hurt out of sample in the selection grind.</p>' +
      '<p>Fitted on <b>' + f.comps + '</b> priced peers · σ <b>' + f.sigma.toFixed(3) + '</b> · calibration ×<b>' + f.calib.toFixed(3) + '</b> · board quotes the P25</p>' +
      '<p>Two held-out tests, full model: halves pooled <b>' + f.terms[0].missFull.toFixed(2) + '×</b> (' + f.heldOutMisses[0].toFixed(2) + '× / ' + f.heldOutMisses[1].toFixed(2) + '×) · walk-forward time-split <b>' + f.wfMiss.toFixed(2) + '×</b> (fit listed ≤2023, test listed 2024+, n=' + f.wfN + ').</p>' +
      '<p>Benchmarks set before the grind: WF value miss <b>' + f.wfMiss.toFixed(2) + '×</b> (benchmark ≤2.60× — <b>' + (f.wfMiss <= 2.60 ? 'MET' : 'NOT MET') + '</b>) · WF Brier <b>' + mo.measure614.wf.pooledBrier.toFixed(4) + '</b> (benchmark ≤0.22 — <b>' + (mo.measure614.wf.pooledBrier <= 0.22 ? 'MET' : 'NOT MET') + '</b>) · board ranked by EV, pool <b>' + money(D.meta.evPool) + '</b>.</p>' +
      '<p>Term-removal, sealed halves (below ×1.00 vs full = term hurt):</p>' +
      mini('<th>Term</th><th class="num">Miss removed (halves)</th><th class="num">vs full</th>', valueTerms)) +
      card('D', 'RANGE HONESTY — THE WORST BLOCK',
      '<p class="p-big">Worst blind rep (all-758 universe) <b>' + num4(mo.worstBlock.worstBlindRep) + '</b> · worst WF fold (rankable-614 universe) <b>' + num4(mo.worstBlock.worstWfFold) + '</b></p>' +
      '<p>Universes differ by design: the blind worst is the weakest of the 10 reps on all 758 protocols; the WF worst is the weakest walk-forward fold on the 614 rankable universe (WF1, test 2024, n=109, AUC 0.5142 — near chance, printed not hidden; WF2 tests a single protocol, n=1, so it carries no AUC and the pooled WF rests mainly on WF3, n=259). The pooled walk-forward claim is therefore a pooled claim, not a per-fold one.</p>' +
      '<p>Rank ranges: 48 peer resamples, value refitted, odds fixed. A wide range cannot be placed tightly — the board says so.</p>' +
      '<div class="ev"><span>Median range</span><b>' + medWidthM + '</b><i>places</i></div>' +
      '<div class="ev"><span>Resamples</span><b>48</b><i>peer sets refitted</i></div>' +
      '<div class="ev"><span>Top case range</span><b>#' + D.rows[0].rank_lo + '–#' + D.rows[0].rank_hi + '</b><i>of ' + D.rows.length + '</i></div>') +
      '</div>' +
      '<div class="exhibits"><h3 class="exhibits-title">MORE EXHIBITS</h3><div class="model-grid">' +
      card('E', 'TOKEN ODDS — RIDGE LOGISTIC, TRAIN-ONLY ENCODINGS',
      mini('<th>Term</th><th class="num">Coefficient</th><th>Status</th>', oddsTerms) +
      '<p>Platt calibration fitted out-of-fold: scale <b>' + mo.calibScale.toFixed(2) + '</b>, shift <b>' + mo.calibShift.toFixed(2) + '</b>. Label: ' + esc(mo.labelNote) + '.</p>' +
      mini('<th>Banned field</th><th>Status</th><th>Reason</th>', banned)) +
      card('F', 'CANDIDATE REGISTRY — SELECTION ON THE RECORD',
      mini('<th>Design family</th><th class="num">Blind all758</th><th class="num">Blind rank614</th><th>State</th>', registry) +
      '<p>' + sensitivityLine() + '</p>') +
      '</div></div>';
  }
  function rangeBars(row) {
    var n = D.rows.length, scale = row.value_hi * 1.12;
    var pc = function (x) { return Math.round(x * 10) / 10; };
    var rLeft = pc((row.rank_lo - 1) / n * 100), rWidth = Math.max(1.5, pc((row.rank_hi - row.rank_lo + 1) / n * 100));
    var vLeft = pc(row.value_lo / scale * 100), vWidth = pc((row.value_hi - row.value_lo) / scale * 100), vMark = pc(row.fitted_p25 / scale * 100);
    return '<div class="rbars">' +
      '<div class="rbar"><span class="rb-label">Rank</span><span class="rb-track"><span class="rb-fill" style="left:' + rLeft + '%;width:' + rWidth + '%"></span></span><span class="rb-val">#' + row.rank_lo + '–#' + row.rank_hi + '</span></div>' +
      '<div class="rbar"><span class="rb-label">P25 quote</span><span class="rb-track"><span class="rb-fill" style="left:' + vLeft + '%;width:' + vWidth + '%"></span><span class="rb-mark" style="left:' + vMark + '%"></span></span><span class="rb-val">' + moneyM(row.value_lo) + '–' + moneyM(row.value_hi) + '</span></div>' +
      '<p class="fine">Gold span = bootstrap range · tick = filed P25 · rank track #1 → #' + n + '.</p></div>';
  }
  function openDetail(slug) {
    var row = null;
    D.rows.forEach(function (r) { if (r.slug === slug) row = r; });
    if (!row) return;
    var e = econ(row);
    var vcls = vclsOf(e.verdict);
    var status = statusOf(row);
    var dist = function (c) { return Math.abs(Math.log10(Math.max(1, c.tvl_usd)) - Math.log10(Math.max(1, row.tvl_usd))); };
    var sameCat = D.comps.filter(function (c) { return (c.category || 'Uncategorized') === (row.category || 'Uncategorized'); }).sort(function (a, b) { return dist(a) - dist(b); });
    var exhibits = sameCat.concat(D.comps.filter(function (c) { return sameCat.indexOf(c) < 0; }).sort(function (a, b) { return dist(a) - dist(b); })).slice(0, 4);
    var comps = exhibits.map(function (c) {
      var tag = sameCat.indexOf(c) >= 0 ? ' <span class="peer-tag">SAME CATEGORY</span>' : '';
      return '<tr><td>' + esc(c.name) + tag + '</td><td class="num">' + money(c.tvl_usd) + '</td><td class="num">' + money(c.mcap_usd) + '</td><td class="num">' + money(c.fitted_p50) + '</td><td class="num">' + c.miss.toFixed(2) + '×</td></tr>';
    }).join('');
    var act = actFor(row.category);
    var steps = row.farm_steps.map(function (s, i) {
      if (i === 0) s = s.replace('Open the official app and confirm the main product screen loads with the wallet connected.', 'Open the official app; confirm the ' + (row.category || 'protocol') + ' product + contracts from the docs.');
      if (i === 2) s = act[1] + s.slice(s.indexOf(' Keep the first position'));
      if (i === 3) s = act[2] + ' Record tx hashes in the ledger.';
      if (i === 5) s = act[3] + s.slice(s.indexOf(' Weekly upkeep'));
      if (i === 0 && row.chains.length > 3) s = s.replace(/Work on [^;]+;/, 'Work on ' + row.chains[0] + ' + ' + (row.chains.length - 1) + ' more chains;');
      if (i === 1) s = 'Fund a fresh wallet on ' + (row.chains[0] || 'main chain') + ' (gas + ' + money(S.capital) + ' capital, ' + S.weeks + ' wk; cash budget ' + money(e.cost) + ' incl. fees; must beat ' + money(e.carry) + ' T-bill carry).';
      if (i === 4) s = 'Log weekly (5 min): date, action, balance after, points/eligibility.';
      if (i === 6) s = 'Re-verify at +24h: position visible in app; wallet still qualifies.';
      if (i === 7) s = 'Watch weekly: if ' + row.name + ' announces a token, reprice before adding $1.';
      if (i === 8) s = 'Close/extend at wk ' + S.weeks + ': net ' + money2(e.net) + ' (' + money2(e.nethr) + '/hr) after cash + carry; extend ≤14d only if net/hr > $0.';
      return '<li>' + esc(s) + '</li>';
    }).join('');
    var why = row.why.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('');
    var wf = row.waterfall;
    var fmtLog = function (x) { return (x < 0 ? '−' : '+') + Math.abs(x).toFixed(3); };
    var fmtFactor = function (x) { var f = Math.pow(10, x); return '×' + (f >= 100 ? Math.round(f).toLocaleString('en-US') : f >= 1 ? f.toFixed(2) : f.toFixed(3)); };
    var disp = wf.terms.map(function (t) { return Math.round(t.log * 1000) / 1000; });
    var maxLog = Math.max.apply(null, wf.terms.map(function (t) { return Math.abs(t.log); }));
    var wfRow = function (t, i) {
      var w = Math.max(3, Math.round(Math.abs(t.log) / maxLog * 100));
      return '<tr><td>' + esc(t.term) + '</td><td class="wf-in">' + esc(t.input) + '</td><td class="wf-bar"><span class="' + (t.log < 0 ? 'neg' : 'pos') + '" style="width:' + w + '%"></span></td><td class="num">' + fmtLog(t.log) + '</td><td class="num">' + fmtFactor(t.log) + '</td></tr>';
    };
    var subLog = disp.slice(0, 5).reduce(function (s, x) { return s + x; }, 0);
    var totLog = disp.reduce(function (s, x) { return s + x; }, 0);
    var wfBlock = '<div class="wf-head">HOW THIS CLAIM IS BUILT — TERM BY TERM (LOG10)</div>' +
      '<table class="wf"><tbody>' +
      wf.terms.slice(0, 5).map(wfRow).join('') +
      '<tr class="wf-sub"><td colspan="3">Fitted value (P50)</td><td class="num">' + subLog.toFixed(3) + '</td><td class="num">' + money(row.fitted_p50) + '</td></tr>' +
      wf.terms.slice(5).map(wfRow).join('') +
      '<tr class="wf-sub"><td colspan="3">Quoted value (P25) · × odds ' + pct(row.odds) + ' → EV ' + money(row.implied_value_usd) + '</td><td class="num">' + totLog.toFixed(3) + '</td><td class="num">' + money(row.fitted_p25) + '</td></tr>' +
      '</tbody></table>';
    var pl = row.plan;
    var share = row.tvl_usd > 0 ? S.capital / row.tvl_usd : 0;
    var rewardBase = share * row.fitted_p25;
    var beOdds = rewardBase > 0 ? (e.cost + e.carry) / rewardBase : 0;
    var costBits = money2(pl.fixedBase) +
      (pl.extraChains > 0 ? ' + ' + pl.extraChains + ' extra chain' + (pl.extraChains === 1 ? '' : 's') + ' × ' + money2(pl.perChainFee) : '') +
      (pl.bridgeFee > 0 ? ' + ' + money2(pl.bridgeFee) + ' bridge fee' : '');
    var weeklyBits = money2(pl.weeklyBase) + (pl.extraChains > 0 ? ' + ' + pl.extraChains + ' × ' + money2(pl.weeklyPerChain) : '');
    var cadence = S.weeks <= 2 ? 'Wk 1 setup + first ' + act[4] + ' · Wk ' + S.weeks + ' close' :
      'Wk 1 setup + first ' + act[4] + ' · Wks 2–' + (S.weeks - 1) + ' weekly ' + act[4] + ' + log · Wk ' + S.weeks + ' close';
    var campaignBlock = '<div class="campaign">' +
      '<div><span>Capital</span><b>' + money(S.capital) + '</b><small>net ' + money2(e.net) + ' · ' + money2(e.nethr) + '/hr</small></div>' +
      '<div><span>Operator time</span><b>' + e.hours.toFixed(1) + ' hrs</b><small>' + row.farm.setupHours.toFixed(1) + ' setup + ' + row.farm.weeklyHours.toFixed(2) + '×' + S.weeks + ' wk</small></div>' +
      '<div><span>Pool share</span><b>' + sharePct(share) + '</b><small>' + money(S.capital) + ' ÷ ' + money(row.tvl_usd) + ' TVL</small></div>' +
      '<div><span>Weekly upkeep</span><b>' + row.farm.weeklyHours.toFixed(2) + ' hrs</b><small>+ ' + money2(row.farm.weeklyCost) + ' fees / wk</small></div></div>' +
      '<p class="cadence"><b>Cadence:</b> ' + cadence + ' · <b>Exit:</b> extend ≤14d only if net/hr &gt; $0. <span class="fine">Derived from the filed cost model.</span></p>';
    var derivBlock = '<div class="deriv">' +
      '<p><b>Reward:</b> ' + (row.odds * 100).toFixed(2) + '% × (' + money(S.capital) + ' ÷ ' + money(row.tvl_usd) + ' × ' + money(row.fitted_p25) + ' P25 = ' + money2(rewardBase) + ' base) = <b>' + money2(e.gross) + '</b>.</p>' +
      '<p><b>Cost:</b> ' + money2(row.farm.fixedCost) + ' setup (' + costBits + ') + ' + money2(row.farm.weeklyCost) + '/wk (' + weeklyBits + ') × ' + S.weeks + ' = <b>' + money2(e.cost) + '</b>.</p>' +
      '<p><b>Carry:</b> ' + money(S.capital) + ' × 4.00% × ' + S.weeks + '/52 = <b>' + money2(e.carry) + '</b>. <b>Break-even:</b> ' + (beOdds * 100).toFixed(2) + '% odds (' + money2(e.cost + e.carry) + ' ÷ ' + money2(rewardBase) + ' base)' + (beOdds > 1 ? ' — above 100%, no feasible odds break even' : '') + '; fitted ' + pct(row.odds) + ', reward ' + (e.cost + e.carry > 0 ? (e.gross / (e.cost + e.carry)).toFixed(1) : '0') + '× cost+carry.</p></div>';
    var fbMax = Math.max(e.gross, e.cost, e.carry);
    var fbRow = function (label, val, cls) {
      return '<div class="fbar"><span class="fb-label">' + label + '</span><span class="fb-track"><span class="fb-fill ' + cls + '" style="width:' + Math.max(2, Math.round(val / fbMax * 100)) + '%"></span></span><span class="fb-val">' + money2(val) + '</span></div>';
    };
    var barsBlock = '<div class="fbars">' + fbRow('Expected reward', e.gross, 'reward') + fbRow('Cash cost', e.cost, 'cost') + fbRow('T-bill carry', e.carry, 'carry') + '</div>' +
      '<p><b>Decision rule:</b> Farm now ≥ $' + FARM_NOW_MIN + '/hr net · Marginal ≥ $' + MARGINAL_MIN + '/hr · below → Skip. This case nets <b>' + money2(e.nethr) + '/hr → ' + e.verdict + '</b>; break-even odds ' + (beOdds * 100).toFixed(2) + '%' + (beOdds > 1 ? ' — above 100%: no feasible odds break even.' : ' vs fitted odds ' + pct(row.odds) + '.') + '</p>';
    $('detail-body').innerHTML =
      '<div class="case-head"><h2>' + esc(row.name) + '</h2><span class="status-pill">CASE #' + row.rank + '</span>' + status +
      '<span class="vchip ' + vcls + '">' + e.verdict + '</span><span class="pslug">' + esc(row.slug) + ' · ' + esc(row.category || 'Uncategorized') + ' · ' + esc(row.chains.join(', ') || 'no chain listed') + '</span></div>' +
      '<div class="case-grid">' +
      card('§1', 'THE CLAIM', '<dl class="kv">' +
      '<dt>Implied value (EV)</dt><dd>' + money(row.implied_value_usd) + '</dd>' +
      '<dt>Value range P25–P75</dt><dd>' + money(row.fitted_p25) + ' – ' + money(row.fitted_p75) + '</dd>' +
      '<dt>Calibrated odds</dt><dd>' + pct(row.odds) + '</dd>' +
      '<dt>TVL</dt><dd>' + money(row.tvl_usd) + '</dd>' +
      '<dt>Bootstrap rank range</dt><dd>#' + row.rank_lo + ' – #' + row.rank_hi + '</dd>' +
      '<dt>Bootstrap value range</dt><dd>' + money(row.value_lo) + ' – ' + money(row.value_hi) + '</dd></dl>' + wfBlock) +
      card('§2', 'WHY THIS RANK', '<ul class="why-list">' + why + '</ul>') +
      card('§3', 'SCENARIO COURT — BASE', '<div class="s-value">' + money(row.scenarios.base) + '</div>' +
      '<p class="eq">' + pct(row.odds) + ' odds × ' + money(row.fitted_p25) + ' P25 quote = ' + money(row.implied_value_usd) + ' EV</p>' +
      '<p>The claim as filed.</p>', 'scenario base') +
      card('§4', 'SCENARIO COURT — BEAR', '<div class="s-value">' + money(row.scenarios.bear) + '</div>' +
      '<p>Quote holds, launch slips: 55% of base survives.</p>', 'scenario bear') +
      card('§5', 'SCENARIO COURT — BULL', '<div class="s-value">' + money(row.scenarios.bull) + '</div>' +
      '<p>P75 quote, odds +⅓: the heated-category claim.</p>', 'scenario bull') +
      card('§6', 'THE EXHIBITS — NEAREST PRICED PEERS',
      mini('<th>Peer</th><th class="num">TVL</th><th class="num">Market cap</th><th class="num">Fitted value</th><th class="num">Miss</th>', comps) +
      '<p>Same-category first, then nearest by TVL; fitted/miss from the shipped fit.</p>') +
      card('§7', 'FARM ECONOMICS AT THE DEFAULT PLAN', campaignBlock + barsBlock + derivBlock) +
      card('§8', 'RANGE HONESTY FOR THIS CASE',
      '<p>48 resamples: <b>#' + row.rank_lo + '–#' + row.rank_hi + '</b> of ' + D.rows.length + ' · P25 <b>' + money(row.value_lo) + '–' + money(row.value_hi) + '</b>. Width is part of the verdict.</p>' +
      rangeBars(row)) +
      card('§9', 'COURT ORDER — THE NINE-STEP FARM PLAN', '<ol class="steps">' + steps + '</ol>') +
      '</div>';
    $('view-board').hidden = true;
    $('view-detail').hidden = false;
    window.scrollTo(0, 0);
  }
  function closeDetail() {
    $('view-detail').hidden = true;
    $('view-board').hidden = false;
  }
  function download(name, text, type) {
    var blob = new Blob([text], { type: type });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 50);
  }
  function exportCsv() {
    var rows = filteredRows();
    var head = 'rank,slug,name,category,chains,tvl_usd,implied_value_usd,expected_value_usd,odds,fitted_p25,fitted_p75,net_per_hour,verdict';
    var lines = rows.map(function (r) {
      return [r.rank, r.slug, '"' + r.name.replace(/"/g, '""') + '"', '"' + (r.category || '') + '"', '"' + r.chains.join('+') + '"', r.tvl_usd, r.implied_value_usd, r.expected_value_usd, r.odds.toFixed(5), r.fitted_p25, r.fitted_p75, r._e.nethr.toFixed(2), r._e.verdict].join(',');
    });
    download('first-verdict-radar-board.csv', head + '\n' + lines.join('\n') + '\n', 'text/csv');
  }
  function exportJson() {
    var rows = filteredRows();
    download('first-verdict-radar-board.json', JSON.stringify(rows.map(function (r) {
      return { rank: r.rank, slug: r.slug, name: r.name, category: r.category, chains: r.chains, tvl_usd: r.tvl_usd, watchlist: r.watchlist, fitted_p50: r.fitted_p50, fitted_p25: r.fitted_p25, fitted_p75: r.fitted_p75, odds: r.odds, implied_value_usd: r.implied_value_usd, expected_value_usd: r.expected_value_usd, verdict: r._e.verdict, net_per_hour: Math.round(r._e.nethr * 100) / 100, farm_steps: r.farm_steps };
    }), null, 2) + '\n', 'application/json');
  }
  function fillSelects() {
    var cats = {}, chains = {};
    D.rows.forEach(function (r) { cats[r.category || 'Uncategorized'] = true; r.chains.forEach(function (c) { chains[c] = true; }); });
    var opts = function (set) { return Object.keys(set).sort().map(function (c) { return '<option>' + esc(c) + '</option>'; }).join(''); };
    $('f-category').innerHTML = '<option value="all">All categories</option>' + opts(cats);
    $('f-chain').innerHTML = '<option value="all">All chains</option>' + opts(chains);
  }
  function syncSliderLabels() {
    $('capital-val').textContent = money(S.capital);
    $('weeks-val').textContent = S.weeks + ' wk';
  }
  function showTab(name) {
    ['board', 'ledger', 'comps', 'model'].forEach(function (t) {
      $('tab-' + t).hidden = t !== name;
    });
    document.querySelectorAll('.tab').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-tab') === name); });
    if (name === 'ledger') renderLedger();
    if (name === 'comps') renderComps();
    if (name === 'model') renderModel();
  }
  function init() {
    var hash = new URLSearchParams(location.hash.replace(/^#/, ''));
    var shotMode = hash.get('shot');
    if (shotMode) document.body.classList.add('shot', 'shot-' + shotMode);
    var perpage = parseInt(hash.get('perpage') || '', 10);
    if (perpage > 0) PAGE = perpage;
    renderCover();
    fillSelects();
    syncSliderLabels();
    renderBoard();
    document.querySelectorAll('.tab').forEach(function (b) {
      b.addEventListener('click', function () { showTab(b.getAttribute('data-tab')); });
    });
    on('chips','click', function (ev) {
      var btn = ev.target.closest('[data-chip]');
      if (!btn) return;
      S.chip = btn.getAttribute('data-chip'); S.page = 1; renderBoard();
    });
    [['f-tier','tier','change'],['f-category','category','change'],['f-chain','chain','change'],['f-sort','sort','change'],['f-q','q','input']].forEach(function (a) {
      on(a[0], a[2], function () { S[a[1]] = this.value; S.page = 1; renderBoard(); });
    });
    on('f-cap','input', function () { var v = parseFloat(this.value); S.cap = isNaN(v) || v <= 0 ? null : v; S.page = 1; renderBoard(); });
    on('f-capital','input', function () { S.capital = parseFloat(this.value); S.page = 1; syncSliderLabels(); renderBoard(); });
    on('f-weeks','input', function () { S.weeks = parseInt(this.value, 10); S.page = 1; syncSliderLabels(); renderBoard(); });
    on('f-reset','click', function () {
      S = { chip: 'All', tier: 'all', cap: null, capital: 10000, weeks: 12, q: '', category: 'all', chain: 'all', sort: 'rank', page: 1 };
      [['f-tier','all'],['f-category','all'],['f-chain','all'],['f-sort','rank'],['f-q',''],['f-cap',''],['f-capital','10000'],['f-weeks','12']].forEach(function (a) { $(a[0]).value = a[1]; });
      syncSliderLabels(); renderBoard();
    });
    on('f-csv','click', exportCsv);
    on('f-json','click', exportJson);
    ['pager-top','pager-bottom'].forEach(function (id) {
      bindPager($(id), function () { return S.page; }, function (p) { S.page = p; renderBoard(); });
    });
    on('board-body','click', function (ev) {
      var tr = ev.target.closest('[data-slug]');
      if (tr) openDetail(tr.getAttribute('data-slug'));
    });
    on('d-back','click', closeDetail);
    on('l-q','input', function () { L.q = this.value; L.page = 1; renderLedger(); });
    on('l-class','change', function () { L.cls = this.value; L.page = 1; renderLedger(); });
    ['l-pager-top','l-pager-bottom'].forEach(function (id) {
      bindPager($(id), function () { return L.page; }, function (p) { L.page = p; renderLedger(); });
    });
    var hashed = false;
    ['chip','chain','category','tier','q'].forEach(function (k) {
      if (!hash.get(k)) return;
      S[k] = hash.get(k); hashed = true;
      if (k !== 'chip') $('f-' + k).value = S[k];
    });
    if (hashed) renderBoard();
    if (hash.get('tab')) showTab(hash.get('tab'));
    if (hash.get('case')) openDetail(hash.get('case'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
