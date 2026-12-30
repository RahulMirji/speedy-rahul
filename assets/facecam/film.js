// The compositor. Rahul's webcam take is the film: full screen, a circle over the demo,
// or the bottom half under Codex. Every move is one eased morph with its own sound.
// FACECAM CORE (keep for every take, references/facecam.md): TD, FACE_X, FOCUS, GEOM,
// PUNCH, coverScale, faceAt, the morph sounds, the riser, sceneAt, the face block of draw(),
// the reveal blur, the vignette, the overlay call and seekFrame. Paste FACE_X, PUNCH_X,
// FOCUS and the S py from tools/face_center.py.
// HYPERPROBE SCENES (replace for a new take): DIAG_AT, the logo pops, the VS Code and
// phone sounds and the scene block of draw().
const FPS = SCORE.fps, FRAMES = SCORE.frames;
const TD = .62;                                     // morph duration
const MODES = SCORE.modes.map(([t, m, sc]) => ({t, m, sc}));
const faceWrap = document.getElementById('face'), faceImg = document.getElementById('faceimg'), ring = document.getElementById('facering');
const scenesEl = document.getElementById('scenes'), vig = document.getElementById('vig');
// Where Rahul's face sits in each shot of the raw take: the x of his nose, the median over
// the shot's settled frames, from Apple Vision face landmarks. He moves between shots
// (nose x 496-565), so one anchor for the whole take left v2 a median 23 px right of
// centre, and 35-53 px right where he leans right. Each shot now centres on its own face.
const FACE_X = [499, 519, 539, 540, 546, 522, 543, 542, 497, 565, 496, 520, 514, 517, 559, 514, 529];
const PUNCH_X = 504;                                 // the punch-in, 84.96 s to the end
const FOCUS = {fy: 712};
const GEOM = {
  F: {x: 0, y: 0, w: 1080, h: 1920, q: 0, s: 1.064, px: 540, py: FOCUS.fy},
  // Bottom-left bubble, zoomed out so head, shoulders and a little room show inside it.
  C: {x: 70, y: 1285, w: 310, h: 310, q: 1, s: .35, px: 227, py: 1420},
  // bottom half under Codex: less wall above the head, so head and shoulders sit higher
  S: {x: 0, y: 960, w: 1080, h: 960, q: 0, s: 1.064, px: 540, py: 1320},
};
const PUNCH = CUE.ifyou - .02;                       // "Go slightly tighter around 01:25"
// The least zoom that keeps both edges filled once the face is centred (never below 1.064).
const coverScale = fx => Math.ceil((540 / Math.min(fx, 1080 - fx) + .003) * 1000) / 1000;
function geomAt(i, t) {
  const m = MODES[i].m, g = {...GEOM[m], fx: FACE_X[i]};
  if (m === 'F' && t >= PUNCH) { g.s = 1.2; g.fx = PUNCH_X; g.py = FOCUS.fy - 12; }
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
});
SFX.push([PUNCH, 'thump.wav', -33]);
// Rahul's own Premium Riser, first second only, at 40% of its file volume (a gain, not a peak target)
SFX.push([0.0, 'premium-riser-1s.wav', 'x0.4']);
// which scene sits behind the face, and its clock
function sceneAt(t) {
  const i = segAt(t), cur = MODES[i];
  if (cur.m !== 'F') return cur.sc;
  if (t < cur.t + TD && i > 0 && MODES[i - 1].sc) return MODES[i - 1].sc;
  const nx = MODES[i + 1];
  return nx ? nx.sc : null;
}
// ---- HYPERPROBE SCENES ----
const DIAG_AT = 48.06, XF = 5 / 30;
// logo pops on first mention: VS Code and Codex (HyperProbe has its own plate)
const fx = document.getElementById('fx');
const vsLogo = el('img', '', fx); vsLogo.src = 'media/vscode.svg'; css(vsLogo, {width: '150px', height: '150px', left: '465px', top: '600px'});
const cxLogo = el('img', '', fx); cxLogo.src = 'media/codex-white.png'; css(cxLogo, {width: '480px', left: '300px', top: '760px'});
SFX.push([CUE.vscode1 - .03, 'popout.wav', -27]);
// VS Code clicks and keys
(() => {
  const s = VS.SNAP;
  SFX.push([CUE.rightclick - .01, 'click.wav', -21], [s.menuOpen + .01, 'tab.wav', -35], [s.click - .01, 'click.wav', -21],
    [s.t1, 'keytap.wav', -31], [s.t1 + .18, 'keytap.wav', -32], [s.t2, 'keytap.wav', -31], [s.t2 + .2, 'keytap.wav', -32],
    [s.create - .01, 'click.wav', -22], [s.live, 'shutter.wav', -24], [s.live + .02, 'correct.wav', -31]);
  SFX.push([VS.HITS.h1, 'ding.wav', -28], [VS.HITS.h2, 'ding.wav', -27], [VS.HITS.same + .02, 'focus-pop.wav', -30], [VS.HITS.diff, 'denied.wav', -28]);
  SFX.push([11.62, 'keys1.wav', -33], [12.47, 'key-press.mp3', -29], [12.6, 'scroll.wav', -32], [13.25, 'scroll.wav', -33]);
  SFX.push([CUE.add + .02, 'key-press.mp3', -29], [CUE.add + .1, 'keys2.wav', -32], [CUE.redeploy + .05, 'keytap.wav', -30], [CUE.redeploy + .4, 'key-press.mp3', -28],
    [CUE.that - .02, 'reject.wav', -25]);
  SFX.push([CUE.charges - .05, 'notification.mp3', -27], [CUE.twice1 - .05, 'notification.mp3', -25], [CUE.twice1 - .02, 'impact-bass-1.mp3', -33],
    [CUE.unfortunately - .39, 'click-soft.mp3', -24], [CUE.unfortunately + .45, 'correct.wav', -30], [CUE.fifty - .03, 'coin.wav', -31]);
  SFX.push([CUE.lakh - .1, 'cash.wav', -26], [CUE.lakh + .55, 'focus-pop.wav', -30]);
  SFX.push([CUE.comment - .15, 'popout.wav', -29], [CUE.DEBUG - .02, 'keytap.wav', -30], [CUE.DEBUG + .1, 'keytap.wav', -31], [CUE.DEBUG + .2, 'keytap.wav', -31],
    [CUE.DEBUG + .3, 'keytap.wav', -32], [CUE.link - .21, 'click.wav', -22], [CUE.link - .18, 'message.wav', -27], [CUE.link, 'whip.wav', -31]);
})();

let lastScene = null, lastSrc = '';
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
  // ---- HYPERPROBE SCENES: the demo behind the face, its logo pops and the LINK band ----
  let sc = sceneAt(t);
  const showDiag = sc === 'hits' && t >= DIAG_AT;
  for (const m of [VS, PHONE, BRAND, DIAG, CODEX]) m.show(false);
  css(vsLogo, {display: 'none'}); css(cxLogo, {display: 'none'});
  if (sc === 'checkout') { PHONE.show(true); PHONE.update(t); }
  if (sc === 'site') { BRAND.show(true); BRAND.update(t); }
  if (['logs', 'redeploy', 'snapshot', 'hits'].includes(sc)) {
    if (!showDiag || t < DIAG_AT + XF) { VS.show(true); VS.update(sc, t); VS.box.style.opacity = showDiag ? 1 - (t - DIAG_AT) / XF : 1; }
    if (showDiag) { DIAG.show(true); DIAG.update(t); }
  }
  if (['mcp', 'prompt', 'agent'].includes(sc)) {
    CODEX.show(true);
    let rect = sc === 'prompt' ? CODEX.S_RECT : CODEX.C_RECT;
    if (st.to === 'S' || st.from === 'S') {
      const a = st.from === 'S' ? CODEX.S_RECT : CODEX.C_RECT, b = st.to === 'S' ? CODEX.S_RECT : CODEX.C_RECT;
      rect = {}; for (const k of ['x', 'y', 'w', 'h']) rect[k] = mix(a[k], b[k], st.p);
    }
    CODEX.update(sc, t, rect);
  }
  // logo pops on first mention
  const vk = cl((t - CUE.vscode1 + .04) / .22) * (1 - cl((t - CUE.vscode1 - .78) / .25));
  if (sc === 'snapshot' && vk > 0) css(vsLogo, {display: 'block', opacity: vk, transform: 'scale(' + mix(.7, 1, eOutBack(cl((t - CUE.vscode1 + .04) / .3))) + ')', filter: 'drop-shadow(0 18px 30px rgba(0,0,0,.45))'});
  // the HyperProbe ⇄ Codex band fills the top while the prompt is typed
  const lk = (sc === 'prompt' || sc === 'agent') ? cl((t - 63.1) / .3) * (1 - cl((t - 70.72) / .25)) : 0;
  LINK.update(t, lk);
  const ck = cl((t - CUE.codex1 + .04) / .2) * (1 - cl((t - 63.02) / .2));
  if (ck > 0 && (sc === 'mcp' || sc === 'prompt')) {
    const r = CODEX.box.getBoundingClientRect();
    css(cxLogo, {display: 'block', opacity: ck, left: (r.left + r.width / 2 - 240) + 'px', top: (r.top + r.height * .45 - 58) + 'px',
      transform: 'scale(' + mix(.82, 1, eOutBack(cl((t - CUE.codex1 + .04) / .3))) + ')'});
  }
  // ---- FACECAM CORE: the reveal, the scene settles out of a soft blur as the face shrinks ----
  let blur = 0, scale = 1;
  if (st.p < 1 && st.to === 'C' && st.from === 'F') { blur = 9 * (1 - eOut(st.p)); scale = mix(1.045, 1, eOut(st.p)); }
  if (st.p < 1 && st.to === 'F' && st.from === 'C') { blur = 7 * eIn(st.p); scale = mix(1, 1.035, eIn(st.p)); }
  css(scenesEl, {filter: blur > .05 ? 'blur(' + blur.toFixed(2) + 'px)' : 'none', transform: scale !== 1 ? 'scale(' + scale.toFixed(4) + ')' : 'none', transformOrigin: '540px 875px'});
  // ---- one vignette per frame: footage strength over the face, the ui preset on the stage ----
  const fullOf = m => m === 'C' ? 0 : 1;
  const fullF = mix(fullOf(st.from), fullOf(st.to), st.p);
  vig.innerHTML = rahulVignette.html([+(mix(.16, .23, fullF)).toFixed(3), +(mix(.50, .87, fullF)).toFixed(3)]);
  // ---- overlay ----
  // Rahul asked for no evidence labels at the bottom; the post caption notes the example data.
  OV.draw(t, {noCaption: st.to === 'S' || (st.from === 'S' && st.p < .6)});
}
window.SFX = SFX;
window.seekFrame = async f => { try { await draw(f); } catch (err) { throw Error('frame ' + f + ' ' + err.stack.split('\n').slice(0, 5).join(' | ')); } };
(async () => {
  await Promise.all(['500 72px Jakarta', '800 72px Jakarta', '700 21px Plex', '700 27px Inter', '500 27px JBM', '700 27px JBM', '16px codicon', '16px seti'].map(x => document.fonts.load(x)));
  await document.fonts.ready;
  const q = new URLSearchParams(location.search);
  await window.seekFrame(+(q.get('frame') || 0));
  window.ready = true;          // only after the first frame has fully drawn
})();
