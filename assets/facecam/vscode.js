// VS Code 1.10x, Dark Modern, macOS, zoomed for a phone screen. Colours come from
// dark_modern.json, icons from Codicons and Seti, the context menu is the native macOS one,
// and the HyperProbe parts follow the 1.2.36 extension (menus, gutter icon, webview fields).
const VS = (() => {
  const K = 1000 / 540;                     // VS Code zoom inside the 1000 px window
  const BOX = {x: 40, y: 420, w: 1000, h: 911};
  const box = el('div', '', document.getElementById('scenes'));
  css(box, {left: BOX.x + 'px', top: BOX.y + 'px', width: BOX.w + 'px', height: BOX.h + 'px'});
  const frame = el('div', 'win', box); css(frame, {position: 'absolute', inset: '0', borderRadius: '18px'});
  const v = el('div', 'vsc', frame); css(v, {zoom: K});
  const native = el('div', '', box); css(native, {position: 'absolute', inset: '0'});

  // ---- title bar ----
  const tb = el('div', 'titlebar', v);
  el('div', 'lights', tb, '<i></i><i></i><i></i>');
  el('div', 'cc', tb, ic('search') + '<span>checkout-api</span>');
  el('div', 'tbr', tb, ic('lsl') + ic('lp') + ic('lsroff') + ic('layout'));

  // ---- activity bar ----
  const act = el('div', 'act', v);
  const actItems = {};
  [['files', 0], ['search', 1], ['scm', 2], ['debug', 3], ['ext', 4], ['hp', 5]].forEach(([k, i]) => {
    const it = el('div', 'it', act, k === 'hp' ? '<div class="hpi"></div>' : ic(k));
    css(it, {top: (i * 48) + 'px'});
    if (k === 'scm') el('div', 'badge', it, '1');
    actItems[k] = it;
  });
  [['account', 1], ['gear', 0]].forEach(([k, i]) => { const it = el('div', 'it', act, ic(k)); css(it, {bottom: (i * 48) + 'px'}); });

  // ---- side bar (HyperProbe webview) ----
  const side = el('div', 'side', v);
  const sideTitle = el('div', 'stitle', side, '<span>HyperProbe</span><span style="display:flex;gap:10px;color:#ccc">' + ic('refresh', '', 'font-size:16px') + ic('signout', '', 'font-size:16px') + '</span>');
  const hp = el('div', 'hp', side);

  // ---- main editor area ----
  const main = el('div', 'main', v);
  const tabs = el('div', 'tabs', main,
    '<div class="tab on">' + seti('ts') + '<span>charge.ts</span><i class="ci x">&#x' + IC.close + ';</i></div>' +
    '<div class="tab">' + seti('ts') + '<span>gateway.ts</span></div>' +
    '<div class="tab">' + seti('cfg') + '<span>.hprc</span></div>');
  el('div', 'crumbs', main, 'src' + ic('chevR') + 'payments' + ic('chevR') + seti('ts') + 'charge.ts' + ic('chevR') +
    '<i class="ci" style="color:#b180d7;font-size:16px">&#x' + IC.method + ';</i>&nbsp;charge');
  const ed = el('div', 'ed', main);
  const lines = el('div', '', ed); css(lines, {position: 'absolute', inset: '0'});
  const mini = el('div', 'mini', ed);
  el('div', 'vscroll', ed);
  const panel = el('div', 'panel', main);
  el('div', 'ptabs', panel, '<span>Problems</span><span>Output</span><span>Debug Console</span><span class="on">Terminal</span><span>Ports</span>' +
    '<span style="margin-left:auto;margin-right:12px;display:flex;gap:9px;align-items:center;color:#ccc;text-transform:none">' + ic('terminal', '', 'font-size:14px') + 'zsh' + ic('add', '', 'font-size:15px') + ic('trash', '', 'font-size:15px') + ic('maxi', '', 'font-size:15px') + ic('close', '', 'font-size:15px') + '</span>');
  const term = el('div', 'term', panel);

  // ---- status bar ----
  const status = el('div', 'status', v);
  const stLeft = el('div', '', status); css(stLeft, {display: 'flex', alignItems: 'center', height: '22px'});
  stLeft.innerHTML = '<div class="remote">' + ic('remote') + '</div><div class="grp">' + ic('branch') + 'main*</div>' +
    '<div class="grp">' + ic('sync') + '</div><div class="grp">' + ic('error') + '0 ' + ic('warning') + '0</div>';
  const stRight = el('div', 'right', status);

  // ---- measurements ----
  const meas = document.createElement('canvas').getContext('2d');
  meas.font = '14px Menlo'; const CW = meas.measureText('MMMMMMMMMM').width / 10;
  const LH = 21, TX = 66;

  // ---- native pointer and context menu (screen pixels, not zoomed) ----
  const M = 1.38;                                   // macOS point -> screen px for this crop
  const menu = el('div', 'menu', native); css(menu, {zoom: M, display: 'none'});
  const MENU = [
    ['Go to Definition', 'F12'], ['Go to Type Definition', ''], ['Go to Implementations', '⌘F12'], ['Go to References', '⇧F12'],
    ['HyperProbe', '>'], ['Peek', '>'], '-',
    ['Find All References', '⌥⇧F12'], ['Find All Implementations', ''], ['Show Call Hierarchy', '⌥⇧H'], ['Show Type Hierarchy', ''], '-',
    ['Rename Symbol', 'F2'], ['Change All Occurrences', '⌘F2'], ['Format Document', '⌥⇧F'], ['Refactor...', '⌃⇧R'], ['Source Action...', ''], '-',
    ['Cut', '⌘X'], ['Copy', '⌘C'], ['Paste', '⌘V'], '-', ['Command Palette...', '⇧⌘P']];
  const menuRows = [];
  for (const m of MENU) {
    if (m === '-') { el('div', 'sep', menu); continue; }
    const r = el('div', 'mi', menu, '<span>' + m[0] + '</span>' + (m[1] === '>' ? '<span class="chev">&#x276F;</span>' : '<span class="sc">' + m[1] + '</span>'));
    menuRows.push(r);
  }
  const sub = el('div', 'menu', native); css(sub, {zoom: M, display: 'none'});
  const subRows = [el('div', 'mi', sub, '<span>Create Log</span>'), el('div', 'mi', sub, '<span>Create Snapshot</span>')];
  const ptr = el('div', '', native, POINTER); css(ptr, {position: 'absolute', zoom: M * .5, display: 'none', filter: 'drop-shadow(0 1px 1.5px rgba(0,0,0,.45))'});
  // the kit's "wrong button" stamp, on "just to check that?"
  const stamp = el('div', '', native, '<svg width="140" height="140" viewBox="-70 -70 140 140"><circle r="60" fill="#fff"/><circle r="52" fill="#e3264b"/><path d="M-20 -20 20 20M20 -20-20 20" stroke="#fff" stroke-width="12" stroke-linecap="round"/></svg>');
  css(stamp, {position: 'absolute', left: '700px', top: '600px', width: '140px', height: '140px', display: 'none', filter: 'drop-shadow(0 12px 24px rgba(0,0,0,.35))'});

  // ---- code model ----
  const BASE = CODE.charge;
  function model(scene, t) {
    // returns {rows:[{tokens, no, added, glyph}], first, cur, caret:[line, col]|null}
    let rows = BASE.map((tk, i) => ({tokens: tk, no: i + 1}));
    let cur = 13, caret = null, glyph = null;
    if (scene === 'redeploy') {
      cur = 11;
      const tEnter = CUE.add + .02;
      if (t >= tEnter) {
        const n = typed(t, tEnter + .06, tEnter + .82, tokLen(CODE.consoleLog));
        rows.splice(11, 0, {tokens: CODE.consoleLog, upto: n, no: 12, added: true});
        rows.forEach((r, i) => r.no = i + 1);
        cur = 12; caret = [12, 4 + Math.max(0, n - 4) + (n >= 4 ? 0 : 0)];
        caret = [12, n];
      } else caret = [11, BASE[10].reduce((a, [s]) => a + s.length, 0)];
    }
    if (scene === 'snapshot') {
      cur = 13;
      if (t >= CUE.rightclick) caret = [13, 19];
      if (t >= SNAP.live) glyph = {line: 13, color: '#89d185'};
    }
    if (scene === 'hits') { cur = 13; glyph = {line: 13, color: t >= HITS.h2 ? '#f08c3a' : '#89d185'}; }
    if (scene === 'logs') { cur = 13; }
    return {rows, cur, caret, glyph};
  }
  let lastKey = '';
  function renderEditor(mdl, t, visible) {
    const key = JSON.stringify([mdl.rows.map(r => [r.no, r.upto ?? -1]), mdl.cur, mdl.glyph, visible]);
    if (key !== lastKey) {
      lastKey = key;
      let html = '';
      mdl.rows.slice(0, visible).forEach((r, i) => {
        const y = i * LH, isCur = r.no === mdl.cur;
        const toks = r.tokens, upto = r.upto ?? Infinity;
        // indent guides every 2 columns
        const text = toks.map(t0 => t0[0]).join('');
        const ind = text.length - text.trimStart().length;
        const lvl = text.trim() ? Math.floor(ind / 2) : 0;
        let guides = '';
        for (let g = 1; g < lvl; g++) guides += '<div class="guide" style="left:' + (TX + g * 2 * CW) + 'px;top:0;height:' + LH + 'px"></div>';
        html += '<div class="ln' + (isCur ? ' cur' : '') + '" style="top:' + y + 'px">' + (isCur ? '<div class="hl"></div>' : '') +
          (r.added ? '<div style="position:absolute;left:53px;top:0;width:3px;height:' + LH + 'px;background:#2ea043"></div>' : '') +
          (mdl.glyph && mdl.glyph.line === r.no ? '<div class="glyph">' + CAM(mdl.glyph.color) + '</div>' : '') +
          '<span class="no">' + r.no + '</span>' + guides + '<span class="tx">' + codeHTML(toks, upto) + '</span></div>';
      });
      lines.innerHTML = html + '<div class="caret" id="vcaret"></div>';
      // minimap: one 2 px row per line, 1 px per character, in token colours
      let mh = '';
      mdl.rows.forEach((r, i) => { let x = 2; for (const [s, c] of r.tokens) { const lead = s.length - s.trimStart().length; const w = s.trim().length; if (w) mh += '<div class="row" style="top:' + (i * 4 + 2) + 'px;left:' + (x + lead) + 'px;width:' + w + 'px;background:' + c + ';opacity:.72"></div>'; x += s.length; } });
      mini.innerHTML = '<div class="slider" style="top:0;height:' + (visible * 4 + 4) + 'px"></div>' + mh;
    }
    const cEl = document.getElementById('vcaret');
    if (mdl.caret) {
      const idx = mdl.rows.findIndex(r => r.no === mdl.caret[0]);
      const blink = (Math.floor((t * 1000) / 530) % 2 === 0) || (mdl.rows[idx] && mdl.rows[idx].upto !== undefined && mdl.rows[idx].upto < tokLen(mdl.rows[idx].tokens));
      css(cEl, {display: idx >= 0 && idx < visible && blink ? 'block' : 'none', left: (TX + mdl.caret[1] * CW) + 'px', top: (idx * LH + 1) + 'px'});
    } else css(cEl, {display: 'none'});
  }

  // ---- layout ----
  function layout(sideW, panelH) {
    css(side, {width: sideW + 'px', display: sideW ? 'block' : 'none'});
    css(main, {left: (48 + sideW) + 'px'});
    css(panel, {height: panelH + 'px', display: panelH ? 'block' : 'none'});
    css(ed, {bottom: panelH + 'px'});
    for (const k in actItems) actItems[k].classList.toggle('on', k === 'hp' && sideW > 0);
    const edH = 492 - 35 - 22 - 57 - panelH;
    return Math.max(0, Math.floor(edH / LH) + 1);
  }
  function setStatus(ln, col) {
    stRight.innerHTML = '<div class="grp">Ln ' + ln + ', Col ' + col + '</div><div class="grp">Spaces: 2</div><div class="grp">UTF-8</div><div class="grp">LF</div><div class="grp">{&thinsp;} TypeScript</div><div class="grp">' + ic('bell') + '</div>';
  }

  // ---- terminal content per scene ----
  const PROMPT = '<span style="color:#0dbc79">➜</span> <span style="color:#11a8cd">checkout-api</span> <span style="color:#2472c8">git:(</span><span style="color:#cd3131">main</span><span style="color:#2472c8">)</span> ';
  const g = s => '<span style="color:#6e7681">' + s + '</span>', w = s => '<span style="color:#e5e510">' + s + '</span>', c = s => '<span style="color:#11a8cd">' + s + '</span>', gr = s => '<span style="color:#0dbc79">' + s + '</span>', r = s => '<span style="color:#f14c4c">' + s + '</span>';
  const LOGCMD = 'kubectl logs deploy/checkout-api | grep 8421';
  const LOGS = [
    g('10:42:07.118') + ' ' + gr('INFO ') + ' POST /orders/' + c('ord_8421') + '/pay',
    g('10:42:07.120') + ' ' + gr('INFO ') + ' charge.start ' + c('ord_8421') + ' ₹50,000',
    g('10:42:12.121') + ' ' + w('WARN ') + ' charge retry {"attempt":1}',
    g('10:42:12.124') + ' ' + gr('INFO ') + ' charge.start ' + c('ord_8421') + ' ₹50,000',
    g('10:42:12.903') + ' ' + gr('INFO ') + ' charge.ok ' + c('ord_8421') + ' ch_3QxLp',
    g('10:42:13.402') + ' ' + gr('INFO ') + ' webhook paid ' + c('ord_8421') + ' ch_3QxKa',
    g('10:42:13.877') + ' ' + gr('INFO ') + ' webhook paid ' + c('ord_8421') + ' ch_3QxLp',
  ];
  function termLogs(t) {
    const a = 11.62, b = 12.45;
    const n = typed(t, a, b, LOGCMD.length);
    let out = PROMPT + esc(LOGCMD.slice(0, n)) + (t < b + .1 ? '<span style="background:#cccccc">&nbsp;</span>' : '') + '\n';
    if (t >= b + .12) {
      const k = Math.min(LOGS.length, 1 + Math.floor((t - b - .12) / .21));
      out += LOGS.slice(0, k).join('\n') + '\n';
      if (k === LOGS.length) out += PROMPT + (Math.floor(t * 1.9) % 2 ? '<span style="background:#cccccc">&nbsp;</span>' : '');
    }
    return out;
  }
  const DEPCMD = 'npm run deploy';
  function termDeploy(t) {
    const a = CUE.redeploy + .05, b = a + .32;
    const n = typed(t, a, b, DEPCMD.length);
    let out = PROMPT + esc(DEPCMD.slice(0, n)) + (t < b + .08 ? '<span style="background:#cccccc">&nbsp;</span>' : '') + '\n';
    if (t >= b + .12) {
      out += '\n> checkout-api@2.4.1 deploy\n> ./scripts/deploy.sh production\n\n';
      const sp = '⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏'[Math.floor(t * 12) % 10];
      const steps = [['Build image', 0], ['Run tests', .55], ['Push to registry', 1.1], ['Roll out 12 pods', 1.6]];
      steps.forEach(([s, d], i) => {
        const on = t >= b + .2 + d;
        out += (i === 0 ? '<span style="color:#e5e510">' + sp + '</span>' : g('·')) + ' ' + (i === 0 ? s : g(s)) + (i === 0 ? g('   running') : g('   queued')) + '\n';
      });
      const el0 = Math.max(0, t - (b + .2));
      const pct = Math.min(9, Math.floor(el0 * 3.1));
      const bar = '█'.repeat(Math.floor(pct / 5) + 1) + '░'.repeat(19 - Math.floor(pct / 5));
      out += '\n' + 'Deploying ' + '<span style="color:#2472c8">' + bar + '</span> ' + pct + '%  ' + g('ETA ~15 min');
    }
    return out;
  }

  // ---- HyperProbe webview content ----
  const SNAP = {menuOpen: CUE.rightclick + .03, hover: 37.18, subOpen: 37.36, subHover: 38.08, click: CUE.insert,
    form: CUE.insert + .16, t1: CUE.insert + .3, t1e: CUE.insert + .66, t2: CUE.insert + .74, t2e: CUE.insert + 1.18,
    create: CUE.insert + 1.42, live: CUE.insert + 1.6};
  SNAP.live = Math.min(SNAP.live, 40.3);
  const HITS = {h1: 44.62, h2: 44.95, same: CUE.same + .06, diff: CUE.different - .02};
  function hpForm(t) {
    const a = 'order.id', b = 'idempotencyKey';
    const n1 = typed(t, SNAP.t1, SNAP.t1e, a.length), n2 = typed(t, SNAP.t2, SNAP.t2e, b.length);
    const creating = t >= SNAP.create && t < SNAP.live;
    const f1 = t < SNAP.t2 ? ' focus' : '', f2 = t >= SNAP.t2 && t < SNAP.create ? ' focus' : '';
    const caret = Math.floor(t * 1000 / 530) % 2 === 0 ? '<span style="display:inline-block;width:1px;height:15px;background:#ccc;margin-left:1px"></span>' : '';
    return '<div class="sec">' + ic('chevD', '', 'font-size:14px') + 'New Snapshot</div>' +
      '<div style="display:flex;align-items:center;gap:7px;padding:10px 14px 2px;font-family:Menlo,monospace;font-size:12.5px;color:#4daafc">' +
      '<i class="ci" style="color:#3794ff;font-size:16px">&#x' + IC.camera + ';</i>src/payments/charge.ts:13</div>' +
      '<div class="fg"><label>Hit limit ' + ic('info', 'info-icon', 'font-size:12px') + '</label><div class="field">2</div></div>' +
      '<div class="fg"><label>Expiry (Max 30days) ' + ic('info', 'info-icon', 'font-size:12px') + '</label><div style="display:flex;gap:6px;align-items:center"><div class="field" style="width:46px">1</div><span style="color:#9d9d9d">h</span><div class="field" style="width:46px">0</div><span style="color:#9d9d9d">m</span></div></div>' +
      '<div class="fg"><label>Watch expressions</label>' +
      '<div style="display:flex;gap:4px"><div class="field' + (n1 ? '' : ' ph') + f1 + '" style="flex:1">' + (n1 ? esc(a.slice(0, n1)) : 'Enter a variable or method result') + (f1 ? caret : '') + '</div><div style="width:26px;display:flex;align-items:center;justify-content:center">' + ic('close', '', 'font-size:15px') + '</div></div>' +
      (t >= SNAP.t2 - .06 ? '<div style="display:flex;gap:4px"><div class="field' + (n2 ? '' : ' ph') + f2 + '" style="flex:1">' + (n2 ? esc(b.slice(0, n2)) : 'Enter a variable or method result') + (f2 ? caret : '') + '</div><div style="width:26px;display:flex;align-items:center;justify-content:center">' + ic('close', '', 'font-size:15px') + '</div></div>' : '') +
      '<div class="btn sec2">' + ic('add', '', 'font-size:15px') + '</div></div>' +
      '<div class="fg"><label>Condition ' + ic('info', 'info-icon', 'font-size:12px') + '</label><div class="field ph">Insert a boolean expression</div></div>' +
      '<div class="fg"><div class="check"><div class="box"></div><span>Capture Trace ID</span></div></div>' +
      '<div class="fg" style="margin-top:14px"><div class="btn" id="hpcreate" style="' + (creating ? 'background:#026ec1' : '') + '">' + (creating ? '<i class="ci" style="font-size:14px;margin-right:6px;transform:rotate(' + Math.floor(t * 720) + 'deg)">&#x' + IC.loading + ';</i>Creating...' : 'Create') + '</div></div>';
  }
  function hpLive(t) {
    return '<div class="sec">' + ic('chevD', '', 'font-size:14px') + 'Probes</div>' +
      '<div class="hit" style="display:flex;align-items:center;gap:8px"><i class="ci" style="color:#3794ff;font-size:16px">&#x' + IC.camera + ';</i>' +
      '<span class="hitname">charge.ts:13</span><span style="margin-left:auto;display:flex;align-items:center;gap:5px;color:#73c991;font-size:12px">' +
      '<i class="ci" style="font-size:13px">&#x' + IC.pass + ';</i>Probe is live</span></div>' +
      '<div class="meta" style="padding:6px 14px">' + ic('watch', '', 'font-size:13px') + 'order.id, idempotencyKey · 0 of 2 hits</div>';
  }
  function hpHits(t) {
    const rowHL = (on, col) => on ? 'background:' + col + ';box-shadow:inset 3px 0 0 ' + (col.startsWith('rgba(13') ? '#2ea043' : '#f14c4c') : '';
    const same = t >= HITS.same, diff = t >= HITS.diff;
    const card = (n, at, key, att, time) => {
      const k = cl((t - at) / .22);
      if (k <= 0) return '';
      return '<div class="hit" style="opacity:' + k + ';transform:translateY(' + (-10 * (1 - eOut(k))) + 'px)">' +
        '<div class="hithead"><i class="ci" style="color:#3794ff;font-size:16px">&#x' + IC.camera + ';</i><span class="hitname">charge.ts:13</span>' +
        '<span style="margin-left:auto;color:#9d9d9d;font-size:11px;font-weight:700">HIT ' + n + ' OF 2</span></div>' +
        '<div style="color:#9d9d9d;font-size:10px;font-weight:700;margin:2px 0 3px">WATCH EXPRESSIONS</div>' +
        '<div class="var" style="' + rowHL(same, 'rgba(13,188,121,.16)') + '"><span class="k">order.id</span><span class="v">"ord_8421"</span></div>' +
        '<div class="var" style="' + rowHL(diff, 'rgba(241,76,76,.18)') + '"><span class="k">idempotencyKey</span><span class="v">"' + key + '"</span></div>' +
        '<div class="var"><span class="k">attempt</span><span class="n">' + att + '</span></div>' +
        '<div class="meta">' + ic('clock', '', 'font-size:12px') + time + ' · production · checkout-api</div></div>';
    };
    return '<div style="display:flex;gap:8px;padding:8px;border-bottom:1px solid #2b2b2b;align-items:center"><div class="field ph" style="flex:1;height:24px;font-size:12px">' + ic('filter', '', 'font-size:13px;margin-right:6px') + 'Filter by file path</div><div class="field" style="height:24px;font-size:12px;width:86px">Recent ' + ic('chevD', '', 'font-size:13px;margin-left:auto') + '</div></div>' +
      '<div class="sec" style="border-top:0">' + ic('chevD', '', 'font-size:14px') + 'Snapshot hits</div>' +
      card(1, HITS.h1, '7f3c2a9e-41d0-4b8e-9c11-…', 1, '10:42:07 AM') + card(2, HITS.h2, 'b91e04d7-8a62-4c3f-b5e0-…', 2, '10:42:12 AM');
  }

  // ---- per-scene state ----
  let sideKey = '', termKey = '';
  function update(scene, t) {
    let sideW = 0, panelH = 0, sideHTML = '', termHTML = '';
    if (scene === 'logs') { panelH = 268; termHTML = termLogs(t); }
    if (scene === 'redeploy') { if (t >= CUE.redeploy) { panelH = 236; termHTML = termDeploy(t); } }
    if (scene === 'snapshot') { if (t >= SNAP.form) { sideW = 262; sideHTML = t >= SNAP.live ? hpLive(t) : hpForm(t); } }
    if (scene === 'hits') { sideW = 330; sideHTML = hpHits(t); }
    const visible = layout(sideW, panelH);
    const mdl = model(scene, t);
    renderEditor(mdl, t, visible);
    const caret = mdl.caret || [mdl.cur, 1];
    setStatus(caret[0], caret[1] + 1);
    if (sideHTML !== sideKey) { hp.innerHTML = sideHTML; sideKey = sideHTML; }
    if (termHTML !== termKey) { term.innerHTML = termHTML; termKey = termHTML; }
    nativeLayer(scene, t);
  }

  // ---- pointer, right click and the HyperProbe submenu ----
  const clickPt = [TX + 19 * CW, 57 + 35 + 12 * LH + 11].map(x => x * K);   // on "gateway", line 13
  function menuGeom() {
    const mh = menu.offsetHeight * M, mw = menu.offsetWidth * M;
    const top = clickPt[1] - mh, left = clickPt[0];
    const rowY = i => top + (menuRows[i].offsetTop + 11) * M;
    return {top, left, mw, mh, rowY};
  }
  function nativeLayer(scene, t) {
    const sk = scene === 'redeploy' ? P(t, CUE.that - .03, .22) : 0;
    css(stamp, {display: sk > 0 ? 'block' : 'none', transform: 'scale(' + (sk < .6 ? mix(.2, 1.15, eOut(sk / .6)) : mix(1.15, 1, eInOut((sk - .6) / .4))) + ')'});
    if (scene !== 'snapshot') { css(menu, {display: 'none'}); css(sub, {display: 'none'}); css(ptr, {display: 'none'}); return; }
    const showMenu = t >= SNAP.menuOpen && t < SNAP.click + .14;
    css(menu, {display: 'block', visibility: 'hidden'});
    const G = menuGeom();
    css(menu, {left: G.left / M + 'px', top: G.top / M + 'px', visibility: 'visible', display: showMenu ? 'block' : 'none',
      opacity: cl((t - SNAP.menuOpen) / .07) * (1 - cl((t - SNAP.click - .07) / .07))});
    const hpY = G.rowY(4), csY = G.top + (menuRows[4].offsetTop - 5) * M;
    const subLeft = G.left + G.mw - 4 * M, subTop = csY;
    css(sub, {left: subLeft / M + 'px', top: subTop / M + 'px', display: showMenu && t >= SNAP.subOpen ? 'block' : 'none',
      opacity: menu.style.opacity});
    const csRow = subTop + (subRows[1].offsetTop + 11) * M;
    // pointer path
    const p0 = [720, 860], p1 = clickPt, p2 = [G.left + 120, hpY], p3 = [subLeft + 90, csRow];
    const p4 = (() => { const b = document.getElementById('hpcreate'); if (!b) return [p3[0] - 120, p3[1] + 300]; const r = b.getBoundingClientRect(), bx = box.getBoundingClientRect(); return [r.left - bx.left + r.width * .55, r.top - bx.top + r.height * .55]; })();
    const seg = (a, b, t0, t1, f = eInOut) => { const k = f(P(t, t0, t1 - t0)); return [mix(a[0], b[0], k), mix(a[1], b[1], k)]; };
    let pt = p0;
    if (t >= 35.42) pt = seg(p0, p1, 35.42, CUE.rightclick - .05);
    if (t >= 36.62) pt = seg(p1, p2, 36.62, 37.2);
    if (t >= 37.58) pt = seg(p2, p3, 37.58, 38.12);
    if (t >= SNAP.t2e - .3) pt = seg(p3, p4, SNAP.t2e - .3, SNAP.create - .06);
    const press = (t >= CUE.rightclick && t < CUE.rightclick + .09) || (t >= SNAP.click && t < SNAP.click + .08) || (t >= SNAP.create && t < SNAP.create + .08);
    css(ptr, {display: t >= 35.1 ? 'block' : 'none', left: (pt[0] - 2) / (M * .5) + 'px', top: (pt[1] - 2) / (M * .5) + 'px', transform: press ? 'scale(.92)' : 'none'});
    // menu hover follows the pointer, like macOS
    menuRows.forEach((r, i) => { const y = G.top + (r.offsetTop) * M, h = r.offsetHeight * M; r.classList.toggle('on', showMenu && pt[0] > G.left && pt[0] < G.left + G.mw && pt[1] >= y && pt[1] < y + h || (i === 4 && t >= SNAP.subOpen && showMenu && pt[0] >= G.left + G.mw - 10)); });
    const blink = t >= SNAP.click && t < SNAP.click + .05;
    subRows.forEach((r, i) => { const y = subTop + r.offsetTop * M, h = r.offsetHeight * M; r.classList.toggle('on', !blink && pt[0] > subLeft && pt[1] >= y && pt[1] < y + h); });
  }
  function show(on) { box.style.display = on ? 'block' : 'none'; }
  show(false);
  return {box, update, show, SNAP, HITS, K, BOX, CW, LH};
})();
