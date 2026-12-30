// VS Code 1.10x, Dark Modern, macOS, zoomed for a phone screen. Colours come from
// dark_modern.json, icons from Codicons and Seti, the context menu is the native macOS one.
// The chrome, code view, terminal panel, side bar, menu, pointer and stamp are generic.
// What happens in each scene comes from a state function in scenes.js:
//   scene('logs', vs, (t, E) => ({cur: 13, panel: {h: 268, html: E.command(t, 'ls', 1, 2, .1)}}))
// State fields, all optional:
//   cur            the highlighted line
//   caret          [line, col] or null
//   insert         {index, tokens, from, to}: a line typed in at index (0-based) from..to
//   glyph          {line, color}: the gutter icon (props.glyph draws it)
//   panel          {h, html}: the terminal panel and its content (E.command, E.prompt, ...)
//   side           {w, html}: the extension side bar (webview HTML, .wv styles in film.css)
//   menu           {at: {line, col}, open, subOpen, click}: the native context menu
//   pointer        {showAt, start: [x, y], path: [[t0, t1, target], ...], presses: [[t, dur], ...]}
//                  targets: 'click', 'item' (the submenu row), 'choice', '#selector' or [x, y]
//   stamp          0..1 progress of the red wrong-button stamp
function VSCode(props) {
  const p = Object.assign({box: {x: 40, y: 420, w: 1000, h: 911}, title: 'project', activity: ['files', 'search', 'scm', 'debug', 'ext'],
    badges: {}, extension: null, tabs: [], crumbs: [], code: [], language: 'TypeScript', branch: 'main', shell: {dir: 'project', branch: 'main', name: 'zsh'},
    menu: null, stamp: {x: 700, y: 600}, glyph: c => '<svg viewBox="-2 -2 20 20" width="17" height="17"><circle cx="8" cy="8" r="5" fill="' + c + '"/></svg>'}, props);
  const K = 1000 / 540;                     // VS Code zoom inside the 1000 px window
  const BOX = p.box;
  const box = el('div', '', document.getElementById('scenes'));
  css(box, {left: BOX.x + 'px', top: BOX.y + 'px', width: BOX.w + 'px', height: BOX.h + 'px'});
  const frame = el('div', 'win', box); css(frame, {position: 'absolute', inset: '0', borderRadius: '18px'});
  const v = el('div', 'vsc', frame); css(v, {zoom: K});
  const native = el('div', '', box); css(native, {position: 'absolute', inset: '0'});

  // ---- title bar ----
  const tb = el('div', 'titlebar', v);
  el('div', 'lights', tb, '<i></i><i></i><i></i>');
  el('div', 'cc', tb, ic('search') + '<span>' + esc(p.title) + '</span>');
  el('div', 'tbr', tb, ic('lsl') + ic('lp') + ic('lsroff') + ic('layout'));

  // ---- activity bar, with the extension's own icon last ----
  const act = el('div', 'act', v);
  const actItems = {};
  const ext = p.extension;
  [...p.activity, ...(ext ? [ext.id] : [])].forEach((k, i) => {
    const it = el('div', 'it', act, ext && k === ext.id ? '<div class="xi" style="-webkit-mask:url(' + ext.icon + ') center/contain no-repeat"></div>' : ic(k));
    css(it, {top: (i * 48) + 'px'});
    if (p.badges[k]) el('div', 'badge', it, String(p.badges[k]));
    actItems[k] = it;
  });
  [['account', 1], ['gear', 0]].forEach(([k, i]) => { const it = el('div', 'it', act, ic(k)); css(it, {bottom: (i * 48) + 'px'}); });

  // ---- side bar (the extension's webview) ----
  const side = el('div', 'side', v);
  if (ext) el('div', 'stitle', side, '<span>' + esc(ext.title) + '</span><span style="display:flex;gap:10px;color:#ccc">' + (ext.actions || []).map(a => ic(a, '', 'font-size:16px')).join('') + '</span>');
  const wv = el('div', 'wv', side);

  // ---- main editor area ----
  const main = el('div', 'main', v);
  el('div', 'tabs', main, p.tabs.map(([icon, name, on]) =>
    '<div class="tab' + (on ? ' on' : '') + '">' + seti(icon) + '<span>' + esc(name) + '</span>' + (on ? '<i class="ci x">&#x' + IC.close + ';</i>' : '') + '</div>').join(''));
  el('div', 'crumbs', main, p.crumbs.map(c => typeof c === 'string' ? esc(c)
    : c.file ? seti(c.icon) + esc(c.file) : '<i class="ci" style="color:#b180d7;font-size:16px">&#x' + IC.method + ';</i>&nbsp;' + esc(c.symbol)).join(ic('chevR')));
  const ed = el('div', 'ed', main);
  const lines = el('div', '', ed); css(lines, {position: 'absolute', inset: '0'});
  const mini = el('div', 'mini', ed);
  el('div', 'vscroll', ed);
  const panel = el('div', 'panel', main);
  el('div', 'ptabs', panel, '<span>Problems</span><span>Output</span><span>Debug Console</span><span class="on">Terminal</span><span>Ports</span>' +
    '<span style="margin-left:auto;margin-right:12px;display:flex;gap:9px;align-items:center;color:#ccc;text-transform:none">' + ic('terminal', '', 'font-size:14px') + esc(p.shell.name || 'zsh') + ic('add', '', 'font-size:15px') + ic('trash', '', 'font-size:15px') + ic('maxi', '', 'font-size:15px') + ic('close', '', 'font-size:15px') + '</span>');
  const term = el('div', 'term', panel);

  // ---- status bar ----
  const status = el('div', 'status', v);
  const stLeft = el('div', '', status); css(stLeft, {display: 'flex', alignItems: 'center', height: '22px'});
  stLeft.innerHTML = '<div class="remote">' + ic('remote') + '</div><div class="grp">' + ic('branch') + esc(p.branch) + '</div>' +
    '<div class="grp">' + ic('sync') + '</div><div class="grp">' + ic('error') + '0 ' + ic('warning') + '0</div>';
  const stRight = el('div', 'right', status);

  // ---- measurements ----
  const meas = document.createElement('canvas').getContext('2d');
  meas.font = '14px Menlo'; const CW = meas.measureText('MMMMMMMMMM').width / 10;
  const LH = 21, TX = 66;

  // ---- native pointer and context menu (screen pixels, not zoomed) ----
  const M = (p.menu && p.menu.scale) || 1.38;      // macOS point -> screen px for this crop
  const menu = el('div', 'menu', native); css(menu, {zoom: M, display: 'none'});
  const menuRows = [];
  for (const m of (p.menu ? p.menu.items : [])) {
    if (m === '-') { el('div', 'sep', menu); continue; }
    const r = el('div', 'mi', menu, '<span>' + esc(m[0]) + '</span>' + (m[1] === '>' ? '<span class="chev">&#x276F;</span>' : '<span class="sc">' + m[1] + '</span>'));
    menuRows.push(r);
  }
  const sub = el('div', 'menu', native); css(sub, {zoom: M, display: 'none'});
  const subRows = (p.menu && p.menu.sub ? p.menu.sub.items : []).map(s => el('div', 'mi', sub, '<span>' + esc(s) + '</span>'));
  const SUBROW = p.menu && p.menu.sub ? p.menu.sub.row : -1;
  const ptr = el('div', '', native, POINTER); css(ptr, {position: 'absolute', zoom: M * .5, display: 'none', filter: 'drop-shadow(0 1px 1.5px rgba(0,0,0,.45))'});
  // the kit's "wrong button" stamp
  const stamp = el('div', '', native, '<svg width="140" height="140" viewBox="-70 -70 140 140"><circle r="60" fill="#fff"/><circle r="52" fill="#e3264b"/><path d="M-20 -20 20 20M20 -20-20 20" stroke="#fff" stroke-width="12" stroke-linecap="round"/></svg>');
  css(stamp, {position: 'absolute', left: p.stamp.x + 'px', top: p.stamp.y + 'px', width: '140px', height: '140px', display: 'none', filter: 'drop-shadow(0 12px 24px rgba(0,0,0,.35))'});

  // ---- code model ----
  const BASE = p.code;
  function model(s, t) {
    let rows = BASE.map((tk, i) => ({tokens: tk, no: i + 1}));
    let cur = s.cur === undefined ? 1 : s.cur, caret = s.caret || null, glyph = s.glyph || null;
    if (s.insert) {
      const q = s.insert, n = typed(t, q.from, q.to, tokLen(q.tokens));
      rows.splice(q.index, 0, {tokens: q.tokens, upto: n, no: q.index + 1, added: true});
      rows.forEach((r, i) => r.no = i + 1);
      cur = q.index + 1; caret = [q.index + 1, n];
    }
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
          (mdl.glyph && mdl.glyph.line === r.no ? '<div class="glyph">' + p.glyph(mdl.glyph.color) + '</div>' : '') +
          '<span class="no">' + r.no + '</span>' + guides + '<span class="tx">' + codeHTML(toks, upto) + '</span></div>';
      });
      lines.innerHTML = html + '<div class="caret"></div>';
      // minimap: one 2 px row per line, 1 px per character, in token colours
      let mh = '';
      mdl.rows.forEach((r, i) => { let x = 2; for (const [s, c] of r.tokens) { const lead = s.length - s.trimStart().length; const w = s.trim().length; if (w) mh += '<div class="row" style="top:' + (i * 4 + 2) + 'px;left:' + (x + lead) + 'px;width:' + w + 'px;background:' + c + ';opacity:.72"></div>'; x += s.length; } });
      mini.innerHTML = '<div class="slider" style="top:0;height:' + (visible * 4 + 4) + 'px"></div>' + mh;
    }
    const cEl = lines.querySelector('.caret');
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
    for (const k in actItems) actItems[k].classList.toggle('on', !!ext && k === ext.id && sideW > 0);
    const edH = 492 - 35 - 22 - 57 - panelH;
    return Math.max(0, Math.floor(edH / LH) + 1);
  }
  function setStatus(ln, col) {
    stRight.innerHTML = '<div class="grp">Ln ' + ln + ', Col ' + col + '</div><div class="grp">Spaces: 2</div><div class="grp">UTF-8</div><div class="grp">LF</div><div class="grp">{&thinsp;} ' + esc(p.language) + '</div><div class="grp">' + ic('bell') + '</div>';
  }

  // ---- terminal helpers for panel content (VS Code's terminal palette) ----
  const sh = p.shell;
  const span = col => s => '<span style="color:' + col + '">' + s + '</span>';
  const E = {
    prompt: '<span style="color:#0dbc79">➜</span> <span style="color:#11a8cd">' + esc(sh.dir) + '</span> <span style="color:#2472c8">git:(</span><span style="color:#cd3131">' + esc(sh.branch) + '</span><span style="color:#2472c8">)</span> ',
    block: '<span style="background:#cccccc">&nbsp;</span>',
    dim: span('#6e7681'), ylw: span('#e5e510'), cyn: span('#11a8cd'), grn: span('#0dbc79'), red: span('#f14c4c'), blue: span('#2472c8'),
    spin: t => '⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏'[Math.floor(t * 12) % 10],
    // the prompt line while a command is typed from a to b; the cursor stays until b + hold
    command: (t, cmd, a, b, hold) => E.prompt + esc(cmd.slice(0, typed(t, a, b, cmd.length))) + (t < b + hold ? E.block : '') + '\n',
    lineLen: n => tokLen(BASE[n - 1]),
    CW, LH, TX, K,
  };

  // ---- per-scene state ----
  let sideKey = '', termKey = '';
  function update(state, t) {
    const s = (typeof state === 'function' ? state(t, E) : state) || {};
    const sideW = s.side ? s.side.w : 0, panelH = s.panel ? s.panel.h : 0;
    const sideHTML = s.side ? s.side.html : '', termHTML = s.panel ? s.panel.html : '';
    const visible = layout(sideW, panelH);
    const mdl = model(s, t);
    renderEditor(mdl, t, visible);
    const caret = mdl.caret || [mdl.cur, 1];
    setStatus(caret[0], caret[1] + 1);
    if (sideHTML !== sideKey) { wv.innerHTML = sideHTML; sideKey = sideHTML; }
    if (termHTML !== termKey) { term.innerHTML = termHTML; termKey = termHTML; }
    nativeLayer(s, t);
  }

  // ---- pointer, right click and a submenu ----
  function clickPoint(a) { return [TX + a.col * CW, 57 + 35 + (a.line - 1) * LH + 11].map(x => x * K); }
  function menuGeom(clickPt) {
    const mh = menu.offsetHeight * M, mw = menu.offsetWidth * M;
    const top = clickPt[1] - mh, left = clickPt[0];
    const rowY = i => top + (menuRows[i].offsetTop + 11) * M;
    return {top, left, mw, mh, rowY};
  }
  function nativeLayer(s, t) {
    const sk = s.stamp || 0;
    css(stamp, {display: sk > 0 ? 'block' : 'none', transform: 'scale(' + (sk < .6 ? mix(.2, 1.15, eOut(sk / .6)) : mix(1.15, 1, eInOut((sk - .6) / .4))) + ')'});
    const m = s.menu, pp = s.pointer;
    if (!m && !pp) { css(menu, {display: 'none'}); css(sub, {display: 'none'}); css(ptr, {display: 'none'}); return; }
    let G = null, showMenu = false, subLeft = 0, subTop = 0, clickPt = null, itemY = 0, choiceY = 0;
    if (m) {
      clickPt = clickPoint(m.at);
      showMenu = t >= m.open && t < m.click + .14;
      css(menu, {display: 'block', visibility: 'hidden'});
      G = menuGeom(clickPt);
      css(menu, {left: G.left / M + 'px', top: G.top / M + 'px', visibility: 'visible', display: showMenu ? 'block' : 'none',
        opacity: cl((t - m.open) / .07) * (1 - cl((t - m.click - .07) / .07))});
      if (SUBROW >= 0) {
        itemY = G.rowY(SUBROW);
        const csY = G.top + (menuRows[SUBROW].offsetTop - 5) * M;
        subLeft = G.left + G.mw - 4 * M; subTop = csY;
        css(sub, {left: subLeft / M + 'px', top: subTop / M + 'px', display: showMenu && t >= m.subOpen ? 'block' : 'none',
          opacity: menu.style.opacity});
        choiceY = subTop + (subRows[m.choose === undefined ? subRows.length - 1 : m.choose].offsetTop + 11) * M;
      }
    } else { css(menu, {display: 'none'}); css(sub, {display: 'none'}); }
    if (!pp) { css(ptr, {display: 'none'}); return; }
    const resolve = (target, prev) => {
      if (Array.isArray(target)) return target;
      if (target === 'click') return clickPt;
      if (target === 'item') return [G.left + 120, itemY];
      if (target === 'choice') return [subLeft + 90, choiceY];
      const b = box.querySelector(target);
      if (!b) return [prev[0] - 120, prev[1] + 300];
      const r = b.getBoundingClientRect(), bx = box.getBoundingClientRect();
      return [r.left - bx.left + r.width * .55, r.top - bx.top + r.height * .55];
    };
    const pts = [pp.start];
    for (const [, , target] of pp.path) pts.push(resolve(target, pts[pts.length - 1]));
    const seg = (a, b, t0, t1, f = eInOut) => { const k = f(P(t, t0, t1 - t0)); return [mix(a[0], b[0], k), mix(a[1], b[1], k)]; };
    let pt = pts[0];
    pp.path.forEach(([t0, t1], i) => { if (t >= t0) pt = seg(pts[i], pts[i + 1], t0, t1); });
    const press = (pp.presses || []).some(([a, d]) => t >= a && t < a + d);
    css(ptr, {display: t >= pp.showAt ? 'block' : 'none', left: (pt[0] - 2) / (M * .5) + 'px', top: (pt[1] - 2) / (M * .5) + 'px', transform: press ? 'scale(.92)' : 'none'});
    if (!m) return;
    // menu hover follows the pointer, like macOS
    menuRows.forEach((r, i) => { const y = G.top + (r.offsetTop) * M, h = r.offsetHeight * M; r.classList.toggle('on', showMenu && pt[0] > G.left && pt[0] < G.left + G.mw && pt[1] >= y && pt[1] < y + h || (i === SUBROW && t >= m.subOpen && showMenu && pt[0] >= G.left + G.mw - 10)); });
    const blink = t >= m.click && t < m.click + .05;
    subRows.forEach((r, i) => { const y = subTop + r.offsetTop * M, h = r.offsetHeight * M; r.classList.toggle('on', !blink && pt[0] > subLeft && pt[1] >= y && pt[1] < y + h); });
  }
  function show(on) { box.style.display = on ? 'block' : 'none'; }
  show(false);
  return part({box, update, show, E, K, BOX, CW, LH});
}
