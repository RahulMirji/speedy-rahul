// HyperProbe intro on the cream stage, laid out like Rahul's reference: the app-icon tile,
// the official wordmark (Inter 700, uppercase, 0.08em, as hyperprobe.co sets it), then
// "Backed by" and the Y Combinator mark. Verified: ycombinator.com/companies/hyperprobe.
const BRAND = (() => {
  const box = el('div', '', document.getElementById('scenes'));
  css(box, {left: '0', top: '0', width: '1080px', height: '1920px'});
  const TILE = 300, TX = 540 - TILE / 2, TY = 520;
  const tile = el('div', '', box);
  css(tile, {position: 'absolute', left: TX + 'px', top: TY + 'px', width: TILE + 'px', height: TILE + 'px', borderRadius: (TILE * .225) + 'px',
    background: 'linear-gradient(180deg,#141414,#050505)', boxShadow: '0 30px 60px rgba(16,18,26,.32),0 8px 18px rgba(16,18,26,.22),inset 0 1px 0 rgba(255,255,255,.08)'});
  const M = 228;
  el('div', '', tile, '<svg width="' + M + '" height="' + M + '" viewBox="0 0 192 192" style="position:absolute;left:' + (TILE - M) / 2 + 'px;top:' + (TILE - M) / 2 + 'px;overflow:visible">' +
    '<path id="hpa" d="' + HP_PATHS[0] + '" fill="#ffffff"/><path id="hpb" d="' + HP_PATHS[1] + '" fill="#ffffff"/></svg>');
  const word = el('div', '', box);
  css(word, {position: 'absolute', left: '0', right: '0', top: (TY + TILE + 58) + 'px', textAlign: 'center', fontFamily: 'Inter', fontWeight: '700', fontSize: '86px',
    letterSpacing: '.08em', color: '#171922', whiteSpace: 'nowrap', lineHeight: '1'});
  const letters = 'HYPERPROBE'.split('').map(ch => { const s = el('span', '', word, ch); s.style.display = 'inline-block'; return s; });
  const by = el('div', '', box, 'Backed by');
  css(by, {position: 'absolute', left: '0', right: '0', top: (TY + TILE + 196) + 'px', textAlign: 'center', fontFamily: 'Jakarta', fontWeight: '600', fontSize: '32px', color: '#6c6e75'});
  const yc = el('div', '', box, '<img src="media/y-combinator.png" style="width:56px;height:56px;border-radius:4px">' +
    '<span style="font-family:Jakarta;font-weight:800;font-size:46px;color:#171922;letter-spacing:-.01em">Combinator</span>');
  css(yc, {position: 'absolute', left: '0', right: '0', top: (TY + TILE + 252) + 'px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px'});
  const A = document.getElementById('hpa'), Bp = document.getElementById('hpb');
  const T0 = 27.36, TW = CUE.hyperprobe - .04;
  SFX.push([T0 + .02, 'glide.wav', -28], [T0 + .4, 'thock.wav', -24], [TW, 'sparkle.mp3', -28], [TW + .02, 'impact-bass-1.mp3', -32], [TW + .5, 'tick.wav', -30]);
  function update(t) {
    const kt = S(t, T0, .5, x => eOutBack(x, 1.35));
    tile.style.transform = 'translateY(' + (40 * (1 - cl(kt))) + 'px) scale(' + mix(.55, 1, kt) + ')';
    tile.style.opacity = cl((t - T0) / .18);
    const ka = S(t, T0 + .12, .55, eOutQuint), kb = S(t, T0 + .2, .55, eOutQuint);
    A.setAttribute('transform', 'translate(' + (46 * (1 - ka)) + ',' + (-46 * (1 - ka)) + ')'); A.style.opacity = ka;
    Bp.setAttribute('transform', 'translate(' + (-46 * (1 - kb)) + ',' + (46 * (1 - kb)) + ')'); Bp.style.opacity = kb;
    letters.forEach((l, i) => { const k = S(t, TW + i * .03, .3, eOut); l.style.opacity = k; l.style.transform = 'translateY(' + (26 * (1 - k)) + 'px)'; });
    const kb2 = S(t, TW + .42, .32, eOut); by.style.opacity = kb2; by.style.transform = 'translateY(' + (12 * (1 - kb2)) + 'px)';
    const ky = S(t, TW + .56, .36, x => eOutBack(x, 1.2)); yc.style.opacity = cl(ky); yc.style.transform = 'translateY(' + (14 * (1 - cl(ky))) + 'px) scale(' + mix(.92, 1, ky) + ')';
  }
  function show(on) { box.style.display = on ? 'block' : 'none'; }
  show(false);
  return {box, update, show};
})();

// "HyperProbe ⇄ Codex" over the MCP wire, in the top band while the prompt is typed (S mode).
const LINK = (() => {
  const box = el('div', '', document.getElementById('top'));   // brand marks sit above the vignette, like the handle
  css(box, {position: 'absolute', left: '0', top: '0', width: '1080px', height: '400px', display: 'none'});
  const s = 34 / 192;
  box.innerHTML =
    '<svg width="1080" height="400" style="position:absolute;inset:0;overflow:visible">' +
    '<g transform="translate(118 ' + (262 - 17) + ') scale(' + s + ')"><path d="' + HP_PATHS[0] + '" fill="#fff"/><path d="' + HP_PATHS[1] + '" fill="#fff"/></g>' +
    '<text x="160" y="275" font-family="Inter" font-weight="700" font-size="30" letter-spacing="2.4" fill="#fff">HYPERPROBE</text>' +
    '<g id="lkwire"></g></svg>' +
    '<img src="media/codex-white.png" style="position:absolute;left:740px;top:233px;height:58px">' +
    '<div id="lkmcp" style="position:absolute;left:0;width:1080px;top:206px;text-align:center;padding-left:56px;font-family:Plex;font-weight:700;font-size:21px;letter-spacing:.12em;color:#ffffffb0">MCP</div>';
  const wire = box.querySelector('#lkwire');
  function update(t, a) {
    css(box, {display: a > 0 ? 'block' : 'none', opacity: a});
    if (a <= 0) return;
    const x0 = 432, x1 = 716, y = 262, k = S(t, 63.2, .45, eOut), xe = mix(x0, x1, k);
    let g = '<path d="M' + x0 + ' ' + y + ' L' + xe + ' ' + y + '" stroke="#ffffffcc" stroke-width="2.6" fill="none"/>' +
      '<circle cx="' + x0 + '" cy="' + y + '" r="6" fill="#fff"/><circle cx="' + x0 + '" cy="' + y + '" r="3" fill="#0c101b"/>';
    if (k >= 1) g += '<circle cx="' + x1 + '" cy="' + y + '" r="6" fill="#fff"/><circle cx="' + x1 + '" cy="' + y + '" r="3" fill="#0c101b"/>';
    // a packet travels the wire with each spoken word of the prompt
    const w = SCORE.prompt.findLast(w0 => w0.start <= t);
    if (w && k >= 1) { const u = cl((t - w.start) / .45); if (u < 1) g += '<circle cx="' + mix(x0, x1, eInOut(u)) + '" cy="' + y + '" r="7" fill="#63a8f8"/>'; }
    wire.innerHTML = g;
  }
  return {update};
})();
