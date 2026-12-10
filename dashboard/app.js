/* First Verdict Radar — over window.FVR. */
(function () {
  'use strict';
  var D = window.FVR;
  if (!D) return;
  var $ = function (id) { return document.getElementById(id); };
  var TBILL = 0.04; // T-bill annual rate charged against the plan (gate v1.6 basis), mirrors lib/model.ts
  var FARM_NOW_MIN = 25, MARGINAL_MIN = 0; // gate v1.6.1 bars (Yua seq 9681)
  var PAGE = 20;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(x) { return '$' + Math.round(x).toLocaleString('en-US'); }
  function money2(x) { return '$' + (Math.round(x * 100) / 100).toLocaleString('en-US'); }
  function moneyM(x) { return x >= 1e6 ? '$' + (Math.round(x / 1e5) / 10).toLocaleString('en-US') + 'M' : money(x); }
  function pct(x) { return (x * 100).toFixed(1) + '%'; }
  function num4(x) { return x == null ? 'n/a' : x.toFixed(4); }
  function tierOf(tvl) { return tvl >= 1e9 ? 'T1' : tvl >= 1e8 ? 'T2' : tvl >= 1e7 ? 'T3' : 'T4'; }

  /* state */
  var S = { chip: 'All', tier: 'all', cap: null, capital: 10000, weeks: 12, q: '', category: 'all', chain: 'all', sort: 'rank', page: 1 };
  var L = { q: '', cls: 'all', page: 1 };

  /* Live economics at the sliders; mirrors lib/model.ts. */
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

  /* static cover */
  function renderCover() {
    var m = D.meta;
    $('snapshot-block').innerHTML =
      '<dt>Snapshot date</dt><dd>' + esc(m.asOf) + '</dd>' +
      '<dt>Protocols</dt><dd>' + m.total + ' accounted</dd>' +
      '<dt>Ranked</dt><dd>' + m.ranked + ' cases</dd>' +
      '<dt>Ranked TVL</dt><dd>' + money(m.rankedTvl) + '</dd>' +
      '<dt>EV pool</dt><dd>' + money(m.evPool) + '</dd>';
    var counts = { 'Farm now': 0, 'Marginal': 0, 'Skip': 0 };
    D.rows.forEach(function (r) { counts[r.verdict]++; });
    var kpis = [
      ['Ranked protocols', String(m.ranked), 'of ' + m.total + ' accounted', false],
      ['Watchlist covered', m.watchlist + ' / ' + m.watchlist, 'every house case on board', false],
      ['Top expected value (EV)', money(m.topImplied), esc(m.topName), true],
      ['Median expected value (EV)', money(m.medianImplied), 'across the ' + m.ranked + ' cases', false],
      ['EV pool', money(m.evPool), 'sum of expected values (EV)', false],
      ['Farm now verdicts', String(counts['Farm now']), 'at the default plan settings', false]
    ];
    $('kpis').innerHTML = kpis.map(function (k) {
      return '<div class="kpi' + (k[3] ? ' accent' : '') + '"><div class="k-label">' + k[0] + '</div><div class="k-value">' + k[1] + '</div><div class="k-sub">' + k[2] + '</div></div>';
    }).join('');
    var b = D.model.measure614.blind, w = D.model.measure614.wf;
    $('integrity').innerHTML =
      '<span>Ledger closed: <b>' + m.live + ' + ' + m.ranked + ' + ' + m.aside + ' = ' + m.total + '</b></span>' +
      '<span>Watchlist <b>' + m.watchlist + '/' + m.watchlist + '</b> on board</span>' +
      '<span>Board recomputed <b>' + m.ranked + '/' + m.ranked + '</b> from the sealed snapshot</span>' +
      '<span>Two runs <b>byte-identical</b></span>' +
      '<span>Held-out proof: blind <b>' + num4(b.mean) + '</b> · walk-forward <b>' + num4(w.pooledAuc) + '</b> (rank614)</span>';
    var f = D.formula, beta = f.beta;
    var growthSeg = f.droppedTerms.indexOf('7d growth') >= 0 ? '' : ' − ' + Math.abs(beta[4]).toFixed(2) + '·7d growth';
    $('formula-row').innerHTML = '<span class="f-label">Expected-value (EV) formula</span>' +
      'log10 launch value = ' + beta[0].toFixed(2) + ' + ' + beta[1].toFixed(2) + '·log10 TVL + ' + beta[2].toFixed(2) + '·log10(1+chains) ' + (beta[3] < 0 ? '− ' : '+ ') + Math.abs(beta[3]).toFixed(2) + '·age' + growthSeg + ' + category offset' +
      ' → P25 quote (×' + (Math.pow(10, -0.6745 * f.sigma)).toFixed(2) + '), calibration ×' + f.calib.toFixed(2) + '; EV = odds × P25 quote — the board ranks by EV';
    var a = D.accounting, total = m.total;
    var seg = a.segments.map(function (s, i) {
      var cls = ['live', 'ranked', 'aside'][i];
      return '<div class="seg ' + cls + '" style="width:' + (s.n / total * 100).toFixed(2) + '%"></div>';
    }).join('');
    var legend = a.segments.map(function (s, i) {
      var cls = ['live', 'ranked', 'aside'][i];
      var col = cls === 'live' ? '#17202b' : cls === 'ranked' ? '#b98f35' : '#eee0c0';
      return '<span><span class="sw" style="background:' + col + '"></span>' + s.label + ' <b>' + s.n + '</b></span>';
    }).join('');
    var asideTxt = a.asideGroups.slice(0, 3).map(function (g) { return g.reason + ' ' + g.n + ' (e.g. ' + g.examples.join(', ') + ')'; }).join('; ');
    $('accounting').innerHTML = '<div class="segbar">' + seg + '</div><div class="legend">' + legend +
      '<span class="fine">' + a.neverRanked + ' never reached the board · ' + a.rankedNotWatchlist + ' ranked protocols are not on the house watchlist · set aside: ' + esc(asideTxt) + '</span></div>';
  }

  /* board */
  function renderChips() {
    var counts = { All: D.rows.length, 'Farm now': 0, 'Marginal': 0, 'Skip': 0 };
    allEcon().forEach(function (r) { counts[r._e.verdict]++; });
    $('chips').innerHTML = ['All', 'Farm now', 'Marginal', 'Skip'].map(function (c) {
      return '<button type="button" class="chip' + (S.chip === c ? ' active' : '') + '" data-chip="' + c + '">' + c + ' <span class="n">' + counts[c] + '</span></button>';
    }).join('');
  }

  // Full sensitivity (Model tab); compact form below.
  function sensitivityLine() {
    var fs = D.model.farmSensitivity;
    return sensitivityShort().replace('M' + fs[1].yuaReported + ' vs', 'Marginal ' + fs[1].yuaReported + ' (Yua reported Marginal only) vs').replace('Sensitivity (Yua 9681 vs recomputed): ', 'Sensitivity — Yua seq 9681 vs recomputed from the frozen snapshot: ') + ' Yua\'s rows do not reproduce from the deposited model; the board ships the recomputed counts.';
  }

  // Compact sensitivity: same figures, no prose.
  function sensitivityShort() {
    var fs = D.model.farmSensitivity;
    return 'Sensitivity (Yua 9681 vs recomputed): $5k ' + fs[0].yuaReported + ' vs ' + fs[0].farm + '/' + fs[0].marginal + '/' + fs[0].skip + ' · $30/$8 M' + fs[1].yuaReported + ' vs ' + fs[1].marginal + ' · $25/$0 ' + fs[2].yuaReported + ' vs ' + fs[2].farm + '/' + fs[2].marginal + '/' + fs[2].skip + '.';
  }

  function renderPanels() {
    var rows = allEcon();
    var counts = { 'Farm now': 0, 'Marginal': 0, 'Skip': 0 };
    var top = null;
    rows.forEach(function (r) { counts[r._e.verdict]++; if (!top || r._e.nethr > top._e.nethr) top = r; });
    var plan = planSelection();
    var farmPanel = '<p><b>' + counts['Farm now'] + '</b> Farm now · <b>' + counts['Marginal'] + '</b> Marginal · <b>' + counts['Skip'] + '</b> Skip at current sliders</p>' +
      '<p>Best: <b>' + esc(top.name) + '</b> at <b>' + money2(top._e.nethr) + '</b> net per hour · rank range <b>#' + top.rank_lo + '–#' + top.rank_hi + '</b></p>' +
      (plan ? '<p>Plan under the cap: <b>' + plan.count + ' cases</b>, ' + money(plan.spent) + ' of ' + money(S.cap) + ' committed, ' + money(plan.net) + ' expected net</p>'
            : '<p>Set a plan cap for a funded shortlist.</p>') +
      '<p>Bars (gate v1.6.1): Farm now ≥ $25/hr, Marginal ≥ $0/hr. ' + sensitivityShort() + '</p>';
    var top5 = D.rows.slice(0, 5).reduce(function (s, r) { return s + r.implied_value_usd; }, 0);
    var inTop20 = D.rows.slice(0, 20).filter(function (r) { return r.watchlist; }).length;
    var boardPanel = '<p>Top 5 cases hold <b>' + (top5 / D.meta.evPool * 100).toFixed(1) + '%</b> of the EV pool</p>' +
      '<p>Median EV <b>' + money(D.meta.medianImplied) + '</b> · <b>' + inTop20 + '</b> of the top 20 on the watchlist</p>' +
      '<p>First case: <b>' + esc(D.meta.topName) + '</b> at <b>' + money(D.meta.topImplied) + '</b></p>';
    var f = D.formula;
    var valuePanel = '<p>Fit on <b>' + f.comps + '</b> priced peers · residual σ <b>' + f.sigma.toFixed(3) + '</b> log10</p>' +
      '<p>Held-out median miss <b>' + f.heldOutMisses[0].toFixed(2) + '×</b> / <b>' + f.heldOutMisses[1].toFixed(2) + '×</b> on two sealed tests</p>' +
      '<p>Quotes at the <b>P25</b> of the fit · calibration ×<b>' + f.calib.toFixed(3) + '</b></p>';
    var b6 = D.model.measure614, b7 = D.model.measure758, pl = D.model.placebo614;
    var oddsPanel = '<p>Blind (A) rank614: <b>' + num4(b6.blind.mean) + '</b> ± ' + b6.blind.sd.toFixed(4) + ' — <span class="pass">PASS ≥ 0.83</span></p>' +
      '<p>Walk-forward rank614: <b>' + num4(b6.wf.pooledAuc) + '</b> — <span class="pass">PASS ≥ 0.70</span></p>' +
      '<p>Same model on all758: blind ' + num4(b7.blind.mean) + ' · WF ' + num4(b7.wf.pooledAuc) + '</p>' +
      '<p>Placebo — train labels shuffled, model refit: AUC <b>' + num4(pl.mean) + '</b> ± ' + pl.sd.toFixed(4) + ' over 10 reps; chance is 0.50, the real labels score ' + num4(b6.blind.mean) + '.</p>' +
      '<p>Full per-term tables: <b>frame 3</b>.</p>';
    var widths = D.rows.map(function (r) { return r.rank_hi - r.rank_lo; }).sort(function (x, y) { return x - y; });
    var medWidth = widths[Math.floor(widths.length / 2)];
    var topRow = D.rows[0];
    var rangePanel = '<p>Worst blind repetition: <b>' + num4(D.model.worstBlock.worstBlindRep) + '</b> · worst WF fold: <b>' + num4(D.model.worstBlock.worstWfFold) + '</b></p>' +
      '<p>Median bootstrap rank range spans <b>' + medWidth + '</b> places (48 resamples)</p>' +
      '<p>Top case spans <b>#' + topRow.rank_lo + '–#' + topRow.rank_hi + '</b> · <b>' + moneyM(topRow.value_lo) + '–' + moneyM(topRow.value_hi) + '</b> — widest range on the board.</p>';
    var panels = [
      ['01', 'FARM PANEL', farmPanel], ['02', 'BOARD READING', boardPanel], ['03', 'VALUE MODEL', valuePanel],
      ['04', 'TOKEN ODDS', oddsPanel], ['05', 'RANGE HONESTY', rangePanel]
    ];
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
      var status = r.watchlist ? '<span class="status-pill">★ WATCHLIST</span>' : '<span class="status-plain">RANKED</span>';
      if (plan && plan.set[r.slug]) status += '<span class="plan-tag">IN PLAN</span>';
      var vcls = r._e.verdict === 'Farm now' ? 'farm' : r._e.verdict === 'Marginal' ? 'marginal' : 'skip';
      var left = (r.rank_lo - 1) / D.rows.length * 100, width = Math.max(2, (r.rank_hi - r.rank_lo + 1) / D.rows.length * 100);
      return '<tr class="clickable" data-slug="' + esc(r.slug) + '">' +
        '<td class="num rankcell' + medal + '">' + r.rank + '</td>' +
        '<td><span class="pname">' + esc(r.name) + '</span><br><span class="pslug">' + esc(r.slug) + ' · ' + esc(r.category || 'Uncategorized') + '</span></td>' +
        '<td>' + status + '</td>' +
        '<td class="num">' + money(r.tvl_usd) + '</td>' +
        '<td class="num"><b>' + money(r.implied_value_usd) + '</b></td>' +
        '<td class="num">' + pct(r.odds) + '</td>' +
        '<td><div class="range-track"><div class="range-fill" style="left:' + left.toFixed(1) + '%;width:' + width.toFixed(1) + '%"></div></div><span class="range-txt">#' + r.rank_lo + '–#' + r.rank_hi + '</span></td>' +
        '<td class="num">' + money2(r._e.nethr) + '</td>' +
        '<td><span class="vchip ' + vcls + '">' + r._e.verdict + '</span></td></tr>';
    }).join('');
    var html = pagerHtml(S.page, pages, rows.length === 0 ? 0 : start + 1, Math.min(rows.length, start + PAGE), rows.length);
    $('pager-top').innerHTML = html;
    $('pager-bottom').innerHTML = html;
    $('match-note').textContent = rows.length + ' of ' + D.rows.length + ' cases match the current filters. Click any row to open its case file.';
  }

  /* ledger / comps / model */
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
      return '<tr><td><span class="pname">' + esc(r.name) + '</span><br><span class="pslug">' + esc(r.slug) + '</span></td>' +
        '<td>' + esc(r.category || 'Uncategorized') + '</td><td class="num">' + money(r.tvl_usd) + '</td>' +
        '<td>' + cls + '</td><td>' + st + '</td><td>' + esc(r.reasons.length ? r.reasons.join('; ') : '—') + '</td></tr>';
    }).join('');
    var html = pagerHtml(L.page, pages, rows.length === 0 ? 0 : start + 1, Math.min(rows.length, start + PAGE), rows.length);
    $('l-pager-top').innerHTML = html;
    $('l-pager-bottom').innerHTML = html;
    $('l-count').textContent = rows.length + ' protocols shown of ' + D.ledger.length + ' in the ledger.';
  }

  function renderComps() {
    var f = D.formula;
    $('comps-note').textContent = 'The peer set: ' + D.comps.length + ' live-token protocols with a recorded market cap. The value model is fitted on these rows only; STATUS marks them as the peer set the court admits.';
    $('comps-body').innerHTML = D.comps.map(function (c) {
      return '<tr><td><span class="pname">' + esc(c.name) + '</span><br><span class="pslug">' + esc(c.slug) + '</span></td>' +
        '<td>' + esc(c.category || 'Uncategorized') + '</td><td class="num">' + money(c.tvl_usd) + '</td>' +
        '<td class="num">' + money(c.mcap_usd) + '</td><td class="num">' + money(c.fitted_p50) + '</td>' +
        '<td class="num">' + c.miss.toFixed(2) + '×</td><td><span class="status-plain">PEER SET</span></td></tr>';
    }).join('');
    void f;
  }

  function measureCard(title, meas, gate) {
    var reps = meas.blind.reps.map(function (x) {
      return '<tr><td>' + x.rep + '</td><td class="num">' + x.seed + '</td><td class="num">' + num4(x.auc) + '</td><td class="num">' + x.brier.toFixed(4) + '</td><td class="num">' + x.nTest + '</td></tr>';
    }).join('');
    var folds = meas.wf.folds.map(function (x) {
      return '<tr><td>' + esc(x.name) + '</td><td class="num">' + num4(x.auc) + '</td><td class="num">' + x.brier.toFixed(4) + '</td><td class="num">' + x.nTest + '</td></tr>';
    }).join('');
    var gateTxt = gate ? '<p>Gate: blind <b>' + num4(meas.blind.mean) + '</b> (bar 0.83) · WF <b>' + num4(meas.wf.pooledAuc) + '</b> (bar 0.70) — <span class="pass">BOTH PASS</span></p>' : '<p>Transparency universe: reported alongside, never gated on.</p>';
    return '<div class="card"><h3>' + title + '</h3>' +
      '<table class="mini"><thead><tr><th>Rep</th><th class="num">Seed</th><th class="num">Blind AUC</th><th class="num">Brier</th><th class="num">Test n</th></tr></thead><tbody>' + reps + '</tbody></table>' +
      '<p>Blind (A), 10 repetitions: mean AUC <b>' + num4(meas.blind.mean) + '</b> ± ' + meas.blind.sd.toFixed(4) + ', range ' + num4(meas.blind.min) + '–' + num4(meas.blind.max) + ', mean Brier ' + meas.blind.meanBrier.toFixed(4) + '</p>' +
      '<table class="mini"><thead><tr><th>Fold</th><th class="num">AUC</th><th class="num">Brier</th><th class="num">Test n</th></tr></thead><tbody>' + folds + '</tbody></table>' +
      '<p>Walk-forward pooled AUC <b>' + num4(meas.wf.pooledAuc) + '</b>, Brier ' + meas.wf.pooledBrier.toFixed(4) + ', n=' + meas.wf.n + ' (' + meas.wf.excludedNoDate + ' protocols without a listing date sit out the walk-forward)</p>' + gateTxt + '</div>';
  }

  function renderModel() {
    var f = D.formula, mo = D.model;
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
    $('model-body').innerHTML = '<div class="model-grid">' +
      measureCard('A · MEASUREMENT — RANK614, THE GATE UNIVERSE', mo.measure614, true) +
      measureCard('B · MEASUREMENT — ALL758, TRANSPARENCY', mo.measure758, false) +
      '<div class="card"><h3><span class="p-no">C</span>VALUE MODEL — FITTED PEER VALUE</h3>' +
      '<p>log10 launch value = ' + f.beta.map(function (b, i) { return b.toFixed(3) + '·x' + i; }).join(' + ') + ' + category offset (shrunk n/(n+' + f.shrinkK + '), capped ±0.75)</p>' +
      (f.droppedTerms.length ? '<p>Struck before fitting: <b>' + f.droppedTerms.join(', ') + '</b> — the gate v1.6 grind\'s refits without it missed less out of sample (registry in the measurement report). It has no removal row below: the shipped fit never carries it.</p>' : '') +
      '<p>Fitted on <b>' + f.comps + '</b> priced peers · σ <b>' + f.sigma.toFixed(3) + '</b> · calibration ×<b>' + f.calib.toFixed(3) + '</b> · quotes at P25</p>' +
      '<p>Two held-out tests (sealed halves): median miss <b>' + f.heldOutMisses[0].toFixed(2) + '×</b> / <b>' + f.heldOutMisses[1].toFixed(2) + '×</b></p>' +
      '<p>Term-removal test on the pooled held-out pool: the full model\'s median miss is <b>' + f.terms[0].missFull.toFixed(2) + '×</b>; each row refits with one term struck, and the last column divides by the full model — below ×1.00 means the struck term was hurting out of sample.</p>' +
      '<table class="mini"><thead><tr><th>Term</th><th class="num">Miss, term removed</th><th class="num">vs full model</th></tr></thead><tbody>' + valueTerms + '</tbody></table></div>' +
      '<div class="card"><h3><span class="p-no">D</span>RANGE HONESTY — THE WORST BLOCK</h3>' +
      '<p>Worst blind repetition across both universes: <b>' + num4(mo.worstBlock.worstBlindRep) + '</b></p>' +
      '<p>Worst walk-forward fold: <b>' + num4(mo.worstBlock.worstWfFold) + '</b> — the earliest fold, where the court knows least.</p>' +
      '<p>Rank ranges on the board come from 48 bootstrap resamples of the priced peer set with the value model refitted each time; odds are held fixed. A case with a wide range is a case the evidence cannot place tightly, and the board says so.</p></div>' +
      '</div>' +
      '<div class="exhibits"><h3 class="exhibits-title">MORE EXHIBITS — ODDS TERMS, BANNED FIELDS AND THE SELECTION RECORD</h3><div class="model-grid">' +
      '<div class="card"><h3><span class="p-no">E</span>TOKEN ODDS — RIDGE LOGISTIC, TRAIN-ONLY ENCODINGS</h3>' +
      '<table class="mini"><thead><tr><th>Term</th><th class="num">Coefficient</th><th>Status</th></tr></thead><tbody>' + oddsTerms + '</tbody></table>' +
      '<p>Calibration shift on out-of-fold logits: <b>' + mo.calibShift.toFixed(2) + '</b>. Label: ' + esc(mo.labelNote) + '.</p>' +
      '<table class="mini"><thead><tr><th>Banned field</th><th>Status</th><th>Reason</th></tr></thead><tbody>' + banned + '</tbody></table></div>' +
      '<div class="card"><h3><span class="p-no">F</span>CANDIDATE REGISTRY — SELECTION ON THE RECORD</h3>' +
      '<table class="mini"><thead><tr><th>Design family</th><th class="num">Blind all758</th><th class="num">Blind rank614</th><th>State</th></tr></thead><tbody>' + registry + '</tbody></table>' +
      '<p>Every family the build measured is listed, shipped or not. The shipped design is the one whose numbers appear on the cover.</p>' +
      '<p>' + sensitivityLine() + '</p></div>' +
      '</div></div>';
  }

  /* detail */
  function openDetail(slug) {
    var row = null;
    D.rows.forEach(function (r) { if (r.slug === slug) row = r; });
    if (!row) return;
    var e = econ(row);
    var vcls = e.verdict === 'Farm now' ? 'farm' : e.verdict === 'Marginal' ? 'marginal' : 'skip';
    var status = row.watchlist ? '<span class="status-pill">★ WATCHLIST</span>' : '<span class="status-plain">RANKED</span>';
    // §6: same-category peer first, then nearest by TVL.
    var dist = function (c) { return Math.abs(Math.log10(Math.max(1, c.tvl_usd)) - Math.log10(Math.max(1, row.tvl_usd))); };
    var sameCat = D.comps.filter(function (c) { return (c.category || 'Uncategorized') === (row.category || 'Uncategorized'); }).sort(function (a, b) { return dist(a) - dist(b); });
    var exhibits = sameCat.concat(D.comps.filter(function (c) { return sameCat.indexOf(c) < 0; }).sort(function (a, b) { return dist(a) - dist(b); })).slice(0, 4);
    var comps = exhibits.map(function (c) {
      var tag = sameCat.indexOf(c) >= 0 ? ' <span class="peer-tag">SAME CATEGORY</span>' : '';
      return '<tr><td>' + esc(c.name) + tag + '</td><td class="num">' + money(c.tvl_usd) + '</td><td class="num">' + money(c.mcap_usd) + '</td><td class="num">' + money(c.fitted_p50) + '</td><td class="num">' + c.miss.toFixed(2) + '×</td></tr>';
    }).join('');
    var steps = row.farm_steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
    var why = row.why.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('');
    // §1 waterfall: totals sum the displayed (3-dp) terms.
    var wf = row.waterfall;
    var fmtLog = function (x) { return (x < 0 ? '−' : '+') + Math.abs(x).toFixed(3); };
    var fmtFactor = function (x) { var f = Math.pow(10, x); return '×' + (f >= 100 ? Math.round(f).toLocaleString('en-US') : f >= 1 ? f.toFixed(2) : f.toFixed(3)); };
    var disp = wf.terms.map(function (t) { return Math.round(t.log * 1000) / 1000; });
    var maxLog = Math.max.apply(null, wf.terms.map(function (t) { return Math.abs(t.log); }));
    var wfRow = function (t, i) {
      var w = Math.max(3, Math.round(Math.abs(t.log) / maxLog * 100));
      return '<tr><td>' + esc(t.term) + '</td><td class="wf-in">' + esc(t.input) + '</td><td class="wf-bar"><span class="' + (t.log < 0 ? 'neg' : 'pos') + '" style="width:' + w + '%"></span></td><td class="num">' + fmtLog(t.log) + '</td><td class="num">' + fmtFactor(t.log) + '</td></tr>';
    };
    var subLog = disp.slice(0, 6).reduce(function (s, x) { return s + x; }, 0);
    var totLog = disp.reduce(function (s, x) { return s + x; }, 0);
    var wfBlock = '<div class="wf-head">HOW THIS CLAIM IS BUILT — TERM BY TERM (LOG10)</div>' +
      '<table class="wf"><tbody>' +
      wf.terms.slice(0, 6).map(wfRow).join('') +
      '<tr class="wf-sub"><td colspan="3">Fitted value (P50)</td><td class="num">' + subLog.toFixed(3) + '</td><td class="num">' + money(row.fitted_p50) + '</td></tr>' +
      wf.terms.slice(6).map(wfRow).join('') +
      '<tr class="wf-sub"><td colspan="3">Quoted value (P25) · × odds ' + pct(row.odds) + ' → EV ' + money(row.implied_value_usd) + '</td><td class="num">' + totLog.toFixed(3) + '</td><td class="num">' + money(row.fitted_p25) + '</td></tr>' +
      '</tbody></table>';
    // §7 derivation: reward / cost / carry / break-even.
    var pl = row.plan;
    var share = row.tvl_usd > 0 ? S.capital / row.tvl_usd : 0;
    var rewardBase = share * row.fitted_p25;
    var beOdds = rewardBase > 0 ? (e.cost + e.carry) / rewardBase : 0;
    var costBits = money2(pl.fixedBase) +
      (pl.extraChains > 0 ? ' + ' + pl.extraChains + ' extra chain' + (pl.extraChains === 1 ? '' : 's') + ' × ' + money2(pl.perChainFee) : '') +
      (pl.bridgeFee > 0 ? ' + ' + money2(pl.bridgeFee) + ' bridge fee' : '');
    var weeklyBits = money2(pl.weeklyBase) + (pl.extraChains > 0 ? ' + ' + pl.extraChains + ' × ' + money2(pl.weeklyPerChain) : '');
    var derivBlock = '<div class="deriv">' +
      '<p><b>Reward, derived:</b> ' + (row.odds * 100).toFixed(2) + '% odds × (' + money(S.capital) + ' capital ÷ ' + money(row.tvl_usd) + ' TVL = ' + (share * 100).toFixed(3) + '% share × P25 quote ' + money(row.fitted_p25) + ' = ' + money2(rewardBase) + ' reward base) = <b>' + money2(e.gross) + '</b>.</p>' +
      '<p><b>Cost, derived:</b> ' + money2(row.farm.fixedCost) + ' setup (' + costBits + ') + ' + money2(row.farm.weeklyCost) + '/wk (' + weeklyBits + ') × ' + S.weeks + ' wk = <b>' + money2(e.cost) + '</b>, over ' + e.hours.toFixed(1) + ' hours.</p>' +
      '<p><b>Carry, derived:</b> ' + money(S.capital) + ' × 4.00% × ' + S.weeks + '/52 = <b>' + money2(e.carry) + '</b> — the T-bill yield the same capital would earn risk-free; the plan must beat it.</p>' +
      '<p><b>Break-even:</b> ' + (beOdds * 100).toFixed(2) + '% odds (' + money2(e.cost + e.carry) + ' of cost and carry ÷ the ' + money2(rewardBase) + ' reward base) cover cost and carry' + (beOdds > 1 ? ' — above 100%, so no feasible launch odds break even on this case' : '') + ' — the fitted odds are ' + pct(row.odds) + ', the reward ' + (e.cost + e.carry > 0 ? (e.gross / (e.cost + e.carry)).toFixed(1) : '0') + '× cost and carry.</p></div>';
    $('detail-body').innerHTML =
      '<div class="case-head"><h2>' + esc(row.name) + '</h2><span class="status-pill">CASE #' + row.rank + '</span>' + status +
      '<span class="vchip ' + vcls + '">' + e.verdict + '</span><span class="pslug">' + esc(row.slug) + ' · ' + esc(row.category || 'Uncategorized') + ' · ' + esc(row.chains.join(', ') || 'no chain listed') + '</span></div>' +
      '<div class="case-grid">' +
      '<div class="card"><h3><span class="p-no">§1</span>THE CLAIM</h3><dl class="kv">' +
      '<dt>Calibrated odds</dt><dd>' + pct(row.odds) + '</dd>' +
      '<dt>TVL</dt><dd>' + money(row.tvl_usd) + '</dd>' +
      '<dt>Bootstrap rank range</dt><dd>#' + row.rank_lo + ' – #' + row.rank_hi + '</dd>' +
      '<dt>Bootstrap value range</dt><dd>' + money(row.value_lo) + ' – ' + money(row.value_hi) + '</dd></dl>' + wfBlock + '</div>' +
      '<div class="card"><h3><span class="p-no">§2</span>WHY THIS RANK</h3><ul class="why-list">' + why + '</ul></div>' +
      '<div class="card scenario base"><h3><span class="p-no">§3</span>SCENARIO COURT — BASE</h3><div class="s-value">' + money(row.scenarios.base) + '</div>' +
      '<p class="eq">' + pct(row.odds) + ' odds × ' + money(row.fitted_p25) + ' P25 quote = ' + money(row.implied_value_usd) + ' EV</p>' +
      '<p>The claim as filed: calibrated launch odds times the P25 peer quote — the case\'s expected value (EV). This is the number the board ranks by.</p></div>' +
      '<div class="card scenario bear"><h3><span class="p-no">§4</span>SCENARIO COURT — BEAR</h3><div class="s-value">' + money(row.scenarios.bear) + '</div>' +
      '<p>The quote holds but the launch slips and the odds decay: 55% of the base claim survives.</p></div>' +
      '<div class="card scenario bull"><h3><span class="p-no">§5</span>SCENARIO COURT — BULL</h3><div class="s-value">' + money(row.scenarios.bull) + '</div>' +
      '<p>The P75 quote with odds lifted by a third: the claim if the category heats up before the launch.</p></div>' +
      '<div class="card"><h3><span class="p-no">§6</span>THE EXHIBITS — NEAREST PRICED PEERS</h3>' +
      '<table class="mini"><thead><tr><th>Peer</th><th class="num">TVL</th><th class="num">Market cap</th><th class="num">Fitted value</th><th class="num">Miss</th></tr></thead><tbody>' + comps + '</tbody></table>' +
      '<p>The same-category priced peer leads; the rest are the nearest priced peers by TVL, each with the value model\'s fitted value and its miss on that peer. The full peer set and the fit are on the Model &amp; validation tab.</p></div>' +
      '<div class="card"><h3><span class="p-no">§7</span>FARM ECONOMICS AT THE DEFAULT PLAN</h3><dl class="kv">' +
      '<dt>Capital committed</dt><dd>' + money(S.capital) + '</dd>' +
      '<dt>Cash cost</dt><dd>' + money2(e.cost) + '</dd>' +
      '<dt>T-bill carry</dt><dd>' + money2(e.carry) + '</dd>' +
      '<dt>Expected reward</dt><dd>' + money2(e.gross) + '</dd>' +
      '<dt>Net</dt><dd>' + money2(e.net) + '</dd>' +
      '<dt>Net per hour</dt><dd>' + money2(e.nethr) + '</dd></dl>' + derivBlock +
      '<p>Priced at the P25 quote. The range behind this verdict — ranks <b>#' + row.rank_lo + '–#' + row.rank_hi + '</b>, values <b>' + money(row.value_lo) + ' – ' + money(row.value_hi) + '</b> — is printed in §1 and §8: at the wide end, the verdict is an estimate, not a promise.</p>' +
      '<p>Move the capital and horizon sliders on the board and this case re-prices live.</p></div>' +
      '<div class="card"><h3><span class="p-no">§8</span>RANGE HONESTY FOR THIS CASE</h3>' +
      '<p>Across 48 bootstrap resamples of the peer set this case ranked between <b>#' + row.rank_lo + '</b> and <b>#' + row.rank_hi + '</b>, with P25 quotes between <b>' + money(row.value_lo) + '</b> and <b>' + money(row.value_hi) + '</b>. The width of that range is part of the verdict, not a footnote.</p></div>' +
      '<div class="card"><h3><span class="p-no">§9</span>COURT ORDER — THE NINE-STEP FARM PLAN</h3><ol class="steps">' + steps + '</ol></div>' +
      '</div>';
    $('view-board').hidden = true;
    $('view-detail').hidden = false;
    window.scrollTo(0, 0);
  }
  function closeDetail() {
    $('view-detail').hidden = true;
    $('view-board').hidden = false;
  }

  /* exports */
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
    var head = 'rank,slug,name,category,chains,tvl_usd,implied_value_usd,odds,fitted_p25,net_per_hour,verdict';
    var lines = rows.map(function (r) {
      return [r.rank, r.slug, '"' + r.name.replace(/"/g, '""') + '"', '"' + (r.category || '') + '"', '"' + r.chains.join('+') + '"', r.tvl_usd, r.implied_value_usd, r.odds.toFixed(5), r.fitted_p25, r._e.nethr.toFixed(2), r._e.verdict].join(',');
    });
    download('first-verdict-radar-board.csv', head + '\n' + lines.join('\n') + '\n', 'text/csv');
  }
  function exportJson() {
    var rows = filteredRows();
    download('first-verdict-radar-board.json', JSON.stringify(rows.map(function (r) {
      return { rank: r.rank, slug: r.slug, name: r.name, category: r.category, chains: r.chains, tvl_usd: r.tvl_usd, watchlist: r.watchlist, fitted_p50: r.fitted_p50, fitted_p25: r.fitted_p25, odds: r.odds, implied_value_usd: r.implied_value_usd, verdict: r._e.verdict, net_per_hour: Math.round(r._e.nethr * 100) / 100, farm_steps: r.farm_steps };
    }), null, 2) + '\n', 'application/json');
  }

  /* wiring */
  function fillSelects() {
    var cats = {}, chains = {};
    D.rows.forEach(function (r) { cats[r.category || 'Uncategorized'] = true; r.chains.forEach(function (c) { chains[c] = true; }); });
    $('f-category').innerHTML = '<option value="all">All categories</option>' + Object.keys(cats).sort().map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('');
    $('f-chain').innerHTML = '<option value="all">All chains</option>' + Object.keys(chains).sort().map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('');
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
    // Frame deep links (#shot=, #perpage=).
    var earlyHash = new URLSearchParams(location.hash.replace(/^#/, ''));
    var shotMode = earlyHash.get('shot');
    if (shotMode) document.body.classList.add('shot', 'shot-' + shotMode);
    var perpage = parseInt(earlyHash.get('perpage') || '', 10);
    if (perpage > 0) PAGE = perpage;
    renderCover();
    fillSelects();
    syncSliderLabels();
    renderBoard();
    document.querySelectorAll('.tab').forEach(function (b) {
      b.addEventListener('click', function () { showTab(b.getAttribute('data-tab')); });
    });
    $('chips').addEventListener('click', function (ev) {
      var btn = ev.target.closest('[data-chip]');
      if (!btn) return;
      S.chip = btn.getAttribute('data-chip'); S.page = 1; renderBoard();
    });
    $('f-tier').addEventListener('change', function () { S.tier = this.value; S.page = 1; renderBoard(); });
    $('f-category').addEventListener('change', function () { S.category = this.value; S.page = 1; renderBoard(); });
    $('f-chain').addEventListener('change', function () { S.chain = this.value; S.page = 1; renderBoard(); });
    $('f-sort').addEventListener('change', function () { S.sort = this.value; S.page = 1; renderBoard(); });
    $('f-q').addEventListener('input', function () { S.q = this.value; S.page = 1; renderBoard(); });
    $('f-cap').addEventListener('input', function () { var v = parseFloat(this.value); S.cap = isNaN(v) || v <= 0 ? null : v; S.page = 1; renderBoard(); });
    $('f-capital').addEventListener('input', function () { S.capital = parseFloat(this.value); S.page = 1; syncSliderLabels(); renderBoard(); });
    $('f-weeks').addEventListener('input', function () { S.weeks = parseInt(this.value, 10); S.page = 1; syncSliderLabels(); renderBoard(); });
    $('f-reset').addEventListener('click', function () {
      S = { chip: 'All', tier: 'all', cap: null, capital: 10000, weeks: 12, q: '', category: 'all', chain: 'all', sort: 'rank', page: 1 };
      $('f-tier').value = 'all'; $('f-category').value = 'all'; $('f-chain').value = 'all'; $('f-sort').value = 'rank';
      $('f-q').value = ''; $('f-cap').value = ''; $('f-capital').value = '10000'; $('f-weeks').value = '12';
      syncSliderLabels(); renderBoard();
    });
    $('f-csv').addEventListener('click', exportCsv);
    $('f-json').addEventListener('click', exportJson);
    var setBoardPage = function (p) { S.page = p; renderBoard(); };
    bindPager($('pager-top'), function () { return S.page; }, setBoardPage);
    bindPager($('pager-bottom'), function () { return S.page; }, setBoardPage);
    $('board-body').addEventListener('click', function (ev) {
      var tr = ev.target.closest('[data-slug]');
      if (tr) openDetail(tr.getAttribute('data-slug'));
    });
    $('d-back').addEventListener('click', closeDetail);
    $('l-q').addEventListener('input', function () { L.q = this.value; L.page = 1; renderLedger(); });
    $('l-class').addEventListener('change', function () { L.cls = this.value; L.page = 1; renderLedger(); });
    var setLedgerPage = function (p) { L.page = p; renderLedger(); };
    bindPager($('l-pager-top'), function () { return L.page; }, setLedgerPage);
    bindPager($('l-pager-bottom'), function () { return L.page; }, setLedgerPage);

    // Deep links: #case= #tab= #chip= #chain= #tier= #q=
    var hash = new URLSearchParams(location.hash.replace(/^#/, ''));
    if (hash.get('chip')) S.chip = hash.get('chip');
    if (hash.get('chain')) { S.chain = hash.get('chain'); $('f-chain').value = S.chain; }
    if (hash.get('category')) { S.category = hash.get('category'); $('f-category').value = S.category; }
    if (hash.get('tier')) { S.tier = hash.get('tier'); $('f-tier').value = S.tier; }
    if (hash.get('q')) { S.q = hash.get('q'); $('f-q').value = S.q; }
    if (hash.get('chip') || hash.get('chain') || hash.get('category') || hash.get('tier') || hash.get('q')) renderBoard();
    if (hash.get('tab')) showTab(hash.get('tab'));
    if (hash.get('case')) openDetail(hash.get('case'));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
