// The facecam compositor. Rahul's webcam take is the film: full screen (F), a circle over
// the demo (C) or the bottom half under a typed prompt (S). Every view change is one eased
// 0.62 s morph with its own sound. The approved HyperProbe style lives here and in overlay.js;
// an episode changes only edit.json (the cut) and scenes.js (the motion graphics).
(() => {
  Typing.flush();
  const FPS = SCORE.fps, FRAMES = SCORE.frames;
  const TD = .62;                                     // morph duration
  const MODES = SCORE.modes.map(([t, m, sc]) => ({t, m, sc}));
  for (const m of MODES) {
    if (!['F', 'C', 'S'].includes(m.m)) throw Error('edit.json modes: view "' + m.m + '" at ' + m.t + ' s must be F, C or S');
    if (m.sc && !SCENES[m.sc]) throw Error('edit.json modes uses scene "' + m.sc + '" at ' + m.t + ' s, but scenes.js has no scene() for it');
  }
  const faceWrap = document.getElementById('face'), faceImg = document.getElementById('faceimg'), ring = document.getElementById('facering');
  const scenesEl = document.getElementById('scenes'), vig = document.getElementById('vig');
  // Where Rahul's face sits in each shot of the raw take: the median x of his nose over the
  // shot's settled frames, from Apple Vision face landmarks (score.py, tools/face_center.py).
  // He moves between shots, so one anchor for a whole take left HyperProbe v2 a median 23 px
  // right of centre. Each shot centres on its own face.
  const FACE = SCORE.face;
  const FACE_X = FACE.x, PUNCH_X = FACE.punch;
  const FOCUS = {fy: FACE.fy};
  const GEOM = {
    F: {x: 0, y: 0, w: 1080, h: 1920, q: 0, s: 1.064, px: 540, py: FOCUS.fy},
    // Bottom-left bubble, zoomed out so head, shoulders and a little room show inside it.
    C: {x: 70, y: 1285, w: 310, h: 310, q: 1, s: FACE.circle, px: 227, py: 1420},
    // bottom half under a prompt: head and shoulders sit high, hair about 40 px under the split
    S: {x: 0, y: 960, w: 1080, h: 960, q: 0, s: 1.064, px: 540, py: FACE.bottomPy},
  };
  const PUNCH_SPEC = (EDIT.framing && EDIT.framing.punch) || null;   // the closing punch-in
  const PUNCH = PUNCH_SPEC ? at(PUNCH_SPEC.at) : Infinity;
  // The least zoom that keeps both edges filled once the face is centred (never below 1.064).
  const coverScale = fx => Math.ceil((540 / Math.min(fx, 1080 - fx) + .003) * 1000) / 1000;
  function geomAt(i, t) {
    const m = MODES[i].m, g = {...GEOM[m], fx: FACE_X[i]};
    if (m === 'F' && t >= PUNCH) { g.s = PUNCH_SPEC.zoom; g.fx = PUNCH_X; g.py = FOCUS.fy - PUNCH_SPEC.lift; }
    if (m !== 'C') g.s = Math.max(g.s, coverScale(g.fx));
    return g;
  }
  function segAt(t) { let i = 0; while (i + 1 < MODES.length && MODES[i + 1].t <= t) i++; return i; }
  function faceAt(t) {
    const i = segAt(t), cur = MODES[i], prev = MODES[i - 1];
    const g1 = geomAt(i, t);
    if (!prev || t >= cur.t + TD) return {g: g1, p: 1, from: cur.m, to: cur.m, i};
    const g0 = geomAt(i - 1, cur.t), p = morphEase((t - cur.t) / TD);
    const g = {};
    for (const k of ['x', 'y', 'w', 'h', 's', 'px', 'py', 'fx']) g[k] = mix(g0[k], g1[k], p);
    // corners round early on the way in, stay round until late on the way out
    const qp = g1.q > g0.q ? eOut(cl((t - cur.t) / (TD * .75))) : eIn(cl((t - cur.t) / (TD * .9)));
    g.q = mix(g0.q, g1.q, qp);
    return {g, p, from: prev.m, to: cur.m, i};
  }
  // morph sounds: a whoosh that peaks with the move, a soft landing
  MODES.forEach((m, i) => {
    if (!i) return;
    const prev = MODES[i - 1].m;
    if (m.m === 'C' && prev === 'F') SFX.push([m.t + .04, 'whoosh-short.mp3', -23], [m.t + TD - .1, 'thock.wav', -28]);
    if (m.m === 'F' && prev === 'C') SFX.push([m.t + .02, 'whoosh.wav', -26], [m.t + TD - .12, 'poplow.wav', -30]);
    if (m.m === 'S') SFX.push([m.t + .02, 'glide.wav', -26], [m.t + TD - .1, 'thock.wav', -29]);
    if (m.m === 'C' && prev === 'S') SFX.push([m.t + .02, 'glide.wav', -27], [m.t + TD - .1, 'thock.wav', -29]);
    if (m.m === 'F' && prev === 'S') SFX.push([m.t + .02, 'whoosh.wav', -26], [m.t + TD - .12, 'poplow.wav', -30]);
  });
  if (PUNCH_SPEC) SFX.push([PUNCH, 'thump.wav', -33]);
  // Rahul's own Premium Riser, first second only, at 40% of its file volume (a gain, not a peak target)
  const RISER = EDIT.riser === undefined ? {file: 'premium-riser-1s.wav', gain: 'x0.4'} : EDIT.riser;
  if (RISER) SFX.push([RISER.at || 0.0, RISER.file, RISER.gain]);
  // which scene sits behind the face: the current one, the one leaving during a morph to F,
  // or the next one, waiting behind a full-screen face
  function sceneAt(t) {
    const i = segAt(t), cur = MODES[i];
    if (cur.m !== 'F') return cur.sc;
    if (t < cur.t + TD && i > 0 && MODES[i - 1].sc) return MODES[i - 1].sc;
    const nx = MODES[i + 1];
    return nx ? nx.sc : null;
  }

  let lastSrc = '';
  async function draw(f) {
    const t = f / FPS;
    // ---- face ----
    const st = faceAt(t), g = st.g;
    const rad = Math.min(g.w, g.h) / 2 * g.q;
    css(faceWrap, {left: g.x + 'px', top: g.y + 'px', width: g.w + 'px', height: g.h + 'px', borderRadius: rad + 'px'});
    css(faceImg, {transform: 'translate(' + (g.px - g.x - g.fx * g.s) + 'px,' + (g.py - g.y - FOCUS.fy * g.s) + 'px) scale(' + g.s + ')'});
    const circ = g.q;
    faceWrap.style.boxShadow = circ > .02 ? '0 22px 50px rgba(23,25,34,' + (.36 * circ) + '),0 0 0 ' + (7 * circ) + 'px rgba(255,255,255,' + circ + ')' :
      (st.to === 'S' || st.from === 'S') && g.y > 4 ? '0 -16px 40px rgba(10,12,20,.30)' : 'none';
    const src = 'media/face/' + String(Math.min(FRAMES - 1, f)).padStart(5, '0') + '.jpg';
    if (src !== lastSrc) { faceImg.src = src; lastSrc = src; await faceImg.decode().catch(() => {}); }
    // ---- the scene behind, from scenes.js ----
    const sc = sceneAt(t);
    const ctx = {scene: sc, mode: MODES[st.i].m, from: st.from, to: st.to, p: st.p};
    for (const c of PARTS) c.show(false);
    for (const o of TICKERS) if (o.hide) o.hide();
    const e = sc ? SCENES[sc] : null;
    if (e) {
      const h = e.then, on = !!h && t >= h.at;
      if (!on || t < h.at + h.fade) { e.comp.show(true); e.comp.update(e.state, t, ctx); e.comp.box.style.opacity = on ? 1 - (t - h.at) / h.fade : 1; }
      if (on) { h.part.show(true); h.part.update(h.state, t, ctx); }
    }
    // logo pops and top bands, after the scene so they can follow its box
    for (const o of TICKERS) o.tick(t, ctx);
    // ---- the reveal: the scene settles out of a soft blur as the face shrinks ----
    let blur = 0, scale = 1;
    if (st.p < 1 && st.from === 'F' && st.to !== 'F') { blur = 9 * (1 - eOut(st.p)); scale = mix(1.045, 1, eOut(st.p)); }
    if (st.p < 1 && st.to === 'F' && st.from !== 'F') { blur = 7 * eIn(st.p); scale = mix(1, 1.035, eIn(st.p)); }
    css(scenesEl, {filter: blur > .05 ? 'blur(' + blur.toFixed(2) + 'px)' : 'none', transform: scale !== 1 ? 'scale(' + scale.toFixed(4) + ')' : 'none', transformOrigin: '540px 875px'});
    // ---- one vignette per frame: footage strength over the face, the ui preset on the stage ----
    const fullOf = m => m === 'C' ? 0 : 1;
    const fullF = mix(fullOf(st.from), fullOf(st.to), st.p);
    vig.innerHTML = rahulVignette.html([+(mix(.16, .23, fullF)).toFixed(3), +(mix(.50, .87, fullF)).toFixed(3)]);
    // ---- overlay: captions step aside while a prompt is typed in S ----
    OV.draw(t, {noCaption: st.to === 'S' || (st.from === 'S' && st.p < .6)});
  }
  window.SFX = SFX;
  // Cover: one full-screen frame of Rahul, centred on his nose in that frame, with the title.
  window.cover = async () => {
    const cv = EDIT.cover || {};
    const f = cv.frame !== undefined ? cv.frame : Math.round((cv.time === undefined ? 1 : cv.time) * FPS);
    for (const c of PARTS) c.show(false);
    for (const o of TICKERS) if (o.hide) o.hide();
    css(faceWrap, {left: '0px', top: '0px', width: '1080px', height: '1920px', borderRadius: '0px', boxShadow: 'none'});
    const COVER_X = FACE.cover, cs = Math.max(1.064, coverScale(COVER_X));
    css(faceImg, {transform: 'translate(' + (540 - COVER_X * cs) + 'px,' + (FOCUS.fy - FOCUS.fy * cs) + 'px) scale(' + cs + ')'});
    faceImg.src = 'media/face/' + String(f).padStart(5, '0') + '.jpg'; await faceImg.decode();
    vig.innerHTML = rahulVignette.html([.36, .87]);
    const c = OV.c; c.clearRect(0, 0, 1080, 1920);
    const lab = (s, x, y, z, col, al, wt, font, ls) => { c.save(); c.font = wt + ' ' + z + 'px ' + font; c.letterSpacing = ls + 'px'; c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle'; c.shadowColor = 'rgba(3,9,22,.5)'; c.shadowBlur = 24; c.fillText(s, x, y); c.restore(); };
    (cv.lines || []).forEach(([text, col], i) => lab(text, 540, 318 + 112 * i, 96, col || '#ffffff', 'center', 800, 'Jakarta', -3));
    if (BRAND) { OV.paintMark(72, 80, 40, '#fff'); lab(BRAND.name, 116, 81.5, 27, '#fff', 'left', 700, 'Inter', 2.16); }
    lab(OV.HANDLE, 1001, 80, 35, '#fff', 'right', 800, 'Jakarta', -1.155);
  };
  window.FC = {faceAt, sceneAt, geomAt, MODES, FACE, FOCUS, GEOM, TD};   // for checks and tests
  window.seekFrame = async f => { try { await draw(f); } catch (err) { throw Error('frame ' + f + ' ' + err.stack.split('\n').slice(0, 5).join(' | ')); } };
  (async () => {
    await Promise.all(['500 72px Jakarta', '800 72px Jakarta', '700 21px Plex', '700 27px Inter', '500 27px JBM', '700 27px JBM', '16px codicon', '16px seti'].map(x => document.fonts.load(x)));
    await document.fonts.ready;
    await OV.ready();
    const q = new URLSearchParams(location.search);
    await window.seekFrame(+(q.get('frame') || 0));
    window.ready = true;          // only after the first frame has fully drawn
  })();
})();
