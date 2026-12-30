// Everything drawn above the vignette: the Queen of Clubs top captions, the handle, the
// featured product's lockup in place of an episode tag, callouts and the comment CTA.
// No evidence labels: Rahul removed them, so example data is named in the post caption.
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
  // ---- the featured product's lockup, top left (replaces the episode tag) ----
  const mark = BRAND ? BRAND.mark.map(d => new Path2D(d)) : [];
  const V = BRAND ? (BRAND.viewBox || 192) : 192;
  function paintMark(x, cy, size, col) {
    const s = size / V;
    c.save(); c.translate(x, cy - (V / 2) * s); c.scale(s, s); c.fillStyle = col; for (const p of mark) c.fill(p); c.restore();
  }
  function lockup(a = 1) {
    if (!BRAND) return;
    c.save(); c.globalAlpha = a;
    paintMark(72, 80, 40, '#ffffff');
    label(BRAND.name, 116, 81.5, 27, '#ffffff', 'left', 700, 'Inter', 27 * .08);
    c.restore();
  }
  const HANDLE = EDIT.handle || 'rahul_mirji.ai';
  function handle(a = 1) { c.save(); c.globalAlpha = a; label(HANDLE, 1001, 80, 35, '#ffffff', 'right', 800, 'Jakarta', -1.155); c.restore(); }
  // ---- callouts from scenes.js: lines that land on the spoken word ----
  function callout(t, s) {
    const a = s.from, b = s.to;
    const k = cl((t - a) / .22) * (1 - cl((t - b) / .3));
    if (k <= 0) return;
    c.save(); c.globalAlpha = k; c.shadowColor = 'rgba(3,9,22,.6)'; c.shadowBlur = 34; c.shadowOffsetY = 6;
    for (const L of s.lines) {
      if (L.punch === undefined) { label(L.text, 540, L.y + (L.rise || 0) * (1 - eOut(cl((t - a) / .3))), L.size, L.color, 'center', L.weight, 'Jakarta', L.ls || 0); continue; }
      const p = cl((t - L.punch + .06) / .32);
      if (p <= 0) continue;
      const z = mix(1.28, 1, eOutBack(p, 1.6));
      c.save(); c.globalAlpha = k * cl(p * 3); c.translate(540, L.y); c.scale(z, z);
      label(L.text, 0, 0, L.size, L.color, 'center', L.weight, 'Jakarta', L.ls || 0);
      c.restore();
    }
    c.restore();
  }
  // ---- the comment CTA: Rahul's design. White pill, product avatar, the typed word, blue send ----
  const CTA = EDIT.cta || null;
  let ct = null;
  if (CTA) {
    const word = CTA.word, n = word.length;
    const A = at(CTA.in), B = at(CTA.type), C0 = at(CTA.send);
    const dur = n <= 5 ? .34 : .068 * n;
    ct = {word, tIn: A - .16, tType: B - .03, tSend: C0 - .2, dur};
    ct.tOut = ct.tSend + .2;
    // sounds: the pill pops up, one key per letter, the send click and the message whoosh
    const taps = n <= 5 ? [-.02, .1, .2, .3].slice(0, Math.max(1, n - 1)) : [-.02, ...Array.from({length: n - 2}, (_, i) => (i + 1) * dur / (n - 1))];
    const lv = [-30, -31, -31, -32];
    SFX.push([A - .15, 'popout.wav', -29]);
    taps.forEach((o, i) => SFX.push([B + o, 'keytap.wav', lv[Math.min(i, 3)]]));
    SFX.push([C0 - .21, 'click.wav', -22], [C0 - .18, 'message.wav', -27], [C0, 'whip.wav', -31]);
  }
  let avatar = null;
  if (CTA && CTA.avatar) { avatar = new Image(); avatar.src = CTA.avatar; }
  const DBG = {cx: 540, cy: 1418, w: 800, h: 150};
  function commentBar(t) {
    if (!ct) return;
    const {tIn, tType, tSend, tOut, word} = ct;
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
    // avatar: the product's white mark on a black disc, or a photo
    const ax = x0 + 25 + 52, ar = 52;
    if (avatar && avatar.complete && avatar.naturalWidth) {
      c.save(); c.beginPath(); c.arc(ax, 0, ar, 0, Math.PI * 2); c.clip(); c.drawImage(avatar, ax - ar, -ar, 2 * ar, 2 * ar); c.restore();
    } else {
      dot(ax, 0, ar, '#0a0a0a');
      if (mark.length) paintMark(ax - (V / 2) * (64 / V), 0, 64, '#ffffff');
    }
    // text, typed on the spoken word
    const nn = typed(t, tType, tType + ct.dur, word.length);
    const tx = ax + ar + 44;
    if (nn === 0) label('Add a comment…', tx, 3, 46, '#a3a6ad', 'left', 600, 'Jakarta', -.6);
    else label(word.slice(0, nn), tx, 3, 68, '#111216', 'left', 800, 'Jakarta', -1.2);
    c.save(); c.font = '800 68px Jakarta'; c.letterSpacing = '-1.2px'; const tw = nn ? c.measureText(word.slice(0, nn)).width : 0; c.restore();
    const blink = t < tType + ct.dur || Math.floor((t - tType) * 1000 / 500) % 2 === 0;
    if (blink && t < tSend) { c.fillStyle = '#1f6fff'; c.fillRect(tx + tw + 6, -34, 4.5, 70); }
    // send button: blue disc, white arrow; pale until the word is complete, presses on send
    const bx = -x0 - 25 - 52, br = 52;
    const press = t >= tSend && t < tSend + .16 ? 1 - Math.abs((t - tSend) / .08 - 1) : 0;
    c.save(); c.translate(bx, 0); c.scale(1 - .1 * press, 1 - .1 * press);
    dot(0, 0, br, nn === word.length ? '#1f6fff' : '#8fb6ff');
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
    for (const s of CALLOUTS) callout(t, s);
    commentBar(t);
  }
  return {draw, c, label, paintMark, HANDLE, ready: () => avatar ? avatar.decode().catch(() => {}) : null};
})();
