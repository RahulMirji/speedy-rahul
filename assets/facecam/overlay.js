// Everything drawn above the vignette: the Queen of Clubs captions, the handle, the
// HyperProbe lockup in place of an episode tag, the ₹ total and the DEBUG comment.
// FACECAM CORE: caption(), handle(), lockup() with the new product's mark and name, and
// debugBar() with the new comment word. HYPERPROBE MOMENT: total(), replace or delete it.
// No evidence labels: Rahul removed them, so example data is noted in the post caption.
const OV = (() => {
  const cv = document.getElementById('over'), c = cv.getContext('2d');
  const label = (s, x, y, size, col, align = 'left', wt = 800, font = 'Jakarta', ls = 0) => {
    c.save(); c.font = wt + ' ' + size + 'px ' + font; c.letterSpacing = ls + 'px'; c.fillStyle = col; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y); c.restore();
  };
  const dot = (x, y, r, col) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = col; c.fill(); };
  const sm = (t, a, d) => smooth((t - a) / d);
  // ---- captions: port of the kit's caption() (rail-stage-v1) ----
  function caption(t, b) {
    const hero = !!b.hero;
    let z = hero ? 82 : 72;
    const words = b.cap.split(' ');
    const pre = b.cap.slice(0, b.cap.indexOf(b.focus)).trim();
    const k = pre ? pre.split(' ').length : 0, num = b.focus.split(' ').length;
    const units = words.map((s, i) => ({s, i, hot: i >= k && i < k + num, ts: b.words[Math.min(b.capWords?.[i] ?? i, b.words.length - 1)].start}));
    let rows;
    function measure() {
      c.save(); c.letterSpacing = (-z * .032) + 'px';
      let w = 0;
      for (const u of units) { c.font = (u.hot ? 800 : 500) + ' ' + z + 'px Jakarta'; u.w = c.measureText(u.s).width; u.x = w; w += u.w + z * (u.i === k - 1 || u.i === k + num - 1 ? .42 : .26); }
      c.restore();
      const width = r => r.at(-1).x + r.at(-1).w - r[0].x;
      if (width(units) < 886) return [units];
      let best = 99999, cut = 0;
      for (let i = 1; i < units.length; i++) { if (units[i - 1].hot && units[i].hot) continue; const m = Math.max(width(units.slice(0, i)), width(units.slice(i))); if (m < best) { best = m; cut = i; } }
      return best < 886 ? [units.slice(0, cut), units.slice(cut)] : null;
    }
    while (!(rows = measure())) z -= 2;
    let y = 269 - (rows.length - 1) * z * .665;
    for (const row of rows) {
      const x = 540 - (row.at(-1).x + row.at(-1).w + row[0].x) / 2;
      const pop = u => u.i === 0 || b.reveal === false ? 1 : sm(t, Math.min(u.ts - .097, b.end - .2), .092);
      const hot = row.filter(u => u.hot), active = hot.filter(u => pop(u) > 0);
      if (active.length) {
        const u = active[0], p = pop(u);
        const l = x + u.x - .16 * z; let r = x + u.x + u.w + .16 * z;
        for (const v of active.slice(1)) r = mix(r, x + v.x + v.w + .16 * z, pop(v));
        const h = z * .55;
        c.save(); c.globalAlpha = p; c.lineWidth = 3.3; c.strokeStyle = '#308aff'; c.fillStyle = '#348bff2b';
        c.fillRect(l, y - h, r - l, h * 2); c.strokeRect(l, y - h, r - l, h * 2);
        for (const [a, bb] of [[l, y - h], [r, y + h]]) { dot(a, bb, 12, 'white'); dot(a, bb, 9, '#318bff'); }
        c.restore();
      }
      for (const u of row) {
        const p = pop(u); if (!p) continue;
        c.save(); c.globalAlpha = p; c.translate(0, (1 - p) * 6);
        label(u.s, x + u.x, y - .022 * z, z, u.hot ? '#ffffff' : '#c6ced8', 'left', u.hot ? 800 : 500, 'Jakarta', -.032 * z);
        c.restore();
      }
      y += z * 1.33;
    }
  }
  // ---- HyperProbe lockup, top left (replaces the episode tag on this sponsored film) ----
  const mark = HP_PATHS.map(d => new Path2D(d));
  function lockup(a = 1) {
    c.save(); c.globalAlpha = a;
    const s = 40 / 192;
    c.save(); c.translate(72, 80 - 96 * s); c.scale(s, s); c.fillStyle = '#ffffff'; for (const p of mark) c.fill(p); c.restore();
    label('HYPERPROBE', 116, 81.5, 27, '#ffffff', 'left', 700, 'Inter', 27 * .08);
    c.restore();
  }
  function handle(a = 1) { c.save(); c.globalAlpha = a; label('rahul_mirji.ai', 1001, 80, 35, '#ffffff', 'right', 800, 'Jakarta', -1.155); c.restore(); }
  // ---- HYPERPROBE MOMENT: the ₹ total, two static lines (Rahul rejected a rolling odometer) ----
  function total(t) {
    // "₹50,000 × 2" lands with the cut back to camera, the total punches in on "1 lakh"
    const a = 8.3, b = 10.0;
    const k = cl((t - a) / .22) * (1 - cl((t - b) / .3));
    if (k <= 0) return;
    c.save(); c.globalAlpha = k; c.shadowColor = 'rgba(3,9,22,.6)'; c.shadowBlur = 34; c.shadowOffsetY = 6;
    label('₹50,000 × 2', 540, 1392 + 14 * (1 - eOut(cl((t - a) / .3))), 46, '#ffffffe6', 'center', 700, 'Jakarta', -1);
    const p = cl((t - CUE.lakh + .06) / .32);
    if (p > 0) {
      const z = mix(1.28, 1, eOutBack(p, 1.6));
      c.save(); c.globalAlpha = k * cl(p * 3); c.translate(540, 1512); c.scale(z, z);
      label('₹1,00,000', 0, 0, 156, '#ffffff', 'center', 800, 'Jakarta', -3);
      c.restore();
    }
    c.restore();
  }
  // ---- FACECAM CORE: the comment CTA, Rahul's design. White pill, product avatar, the typed
  // word, blue send. For a new take change `word` and the avatar mark; keep the timing. ----
  const DBG = {cx: 540, cy: 1418, w: 800, h: 150};
  function debugBar(t) {
    const tIn = CUE.comment - .16, tType = CUE.DEBUG - .03, tSend = CUE.link - .2, tOut = tSend + .2;
    if (t < tIn || t > tOut + .45) return;
    const kin = S(t, tIn, .42, x => eOutBack(x, 1.25));             // pops up with a soft overshoot
    const kout = S(t, tOut, .32, eIn);                                 // sent: lifts away and fades
    const a = cl((t - tIn) / .14) * (1 - kout);
    if (a <= 0) return;
    const sc = mix(.86, 1, kin) * mix(1, .94, kout);
    const y = DBG.cy + 46 * (1 - cl(kin)) - 70 * kout;
    const {w, h} = DBG, x0 = -w / 2, r = h / 2;
    c.save(); c.globalAlpha = a; c.translate(DBG.cx, y); c.scale(sc, sc);
    // pill
    c.shadowColor = 'rgba(8,10,20,.34)'; c.shadowBlur = 46; c.shadowOffsetY = 16;
    c.beginPath(); c.roundRect(x0, -r, w, h, r); c.fillStyle = '#ffffff'; c.fill();
    c.shadowColor = 'transparent';
    // HyperProbe avatar: black disc, official white mark
    const ax = x0 + 25 + 52, ar = 52;
    dot(ax, 0, ar, '#0a0a0a');
    const ms = 64 / 192;
    c.save(); c.translate(ax - 96 * ms, -96 * ms); c.scale(ms, ms); c.fillStyle = '#ffffff'; for (const p of mark) c.fill(p); c.restore();
    // text, typed on the spoken "DEBUG"
    const word = 'DEBUG', n = typed(t, tType, tType + .34, word.length);
    const tx = ax + ar + 44;
    if (n === 0) label('Add a comment…', tx, 3, 46, '#a3a6ad', 'left', 600, 'Jakarta', -.6);
    else label(word.slice(0, n), tx, 3, 68, '#111216', 'left', 800, 'Jakarta', -1.2);
    c.save(); c.font = '800 68px Jakarta'; c.letterSpacing = '-1.2px'; const tw = n ? c.measureText(word.slice(0, n)).width : 0; c.restore();
    const blink = t < tType + .34 || Math.floor((t - tType) * 1000 / 500) % 2 === 0;
    if (blink && t < tSend) { c.fillStyle = '#1f6fff'; c.fillRect(tx + tw + 6, -34, 4.5, 70); }
    // send button: blue disc, white arrow; dims until there is text, presses on send
    const bx = -x0 - 25 - 52, br = 52;
    const press = t >= tSend && t < tSend + .16 ? 1 - Math.abs((t - tSend) / .08 - 1) : 0;
    c.save(); c.translate(bx, 0); c.scale(1 - .1 * press, 1 - .1 * press);
    dot(0, 0, br, n === word.length ? '#1f6fff' : '#8fb6ff');
    c.strokeStyle = '#ffffff'; c.lineWidth = 7.5; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(0, 25); c.lineTo(0, -24); c.moveTo(-19, -5); c.lineTo(0, -25); c.lineTo(19, -5); c.stroke();
    c.restore();
    if (t >= tSend && t < tSend + .4) { const u = (t - tSend) / .4; c.globalAlpha = a * .35 * (1 - u); dot(bx, 0, br * (1 + .7 * u), '#1f6fff'); }
    c.restore();
  }
  function draw(t, st) {
    c.clearRect(0, 0, 1080, 1920);
    if (!st.noCaption) {
      const b = SCORE.beats.findLast(b0 => b0.start <= t);
      if (b && t < b.end) caption(t, b);
    }
    lockup(); handle();
    total(t);
    debugBar(t);
  }
  return {draw, c};
})();
