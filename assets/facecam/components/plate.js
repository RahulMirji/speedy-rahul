// The product plate on the cream stage, as Rahul laid it out for HyperProbe: the app-icon
// tile with the official mark, the wordmark rising letter by letter on the spoken name, then
// "Backed by" and the backer's logo. Show a backer only when it is verified first-party.
//   Plate({mark: BRAND.mark, viewBox: 192, name: 'HYPERPROBE', tileAt: 27.36, nameAt: cue('hyperprobe') - .04,
//          backer: {label: 'Backed by', logo: 'media/y-combinator.png', name: 'Combinator'}})
// Sounds: glide and thock as the tile lands, sparkle and a low impact on the name, a tick on the backer.
function Plate(props) {
  const p = Object.assign({viewBox: 192, font: 'Inter', backer: null}, props);
  const box = el('div', '', document.getElementById('scenes'));
  css(box, {left: '0', top: '0', width: '1080px', height: '1920px'});
  const TILE = 300, TX = 540 - TILE / 2, TY = 520;
  const tile = el('div', '', box);
  css(tile, {position: 'absolute', left: TX + 'px', top: TY + 'px', width: TILE + 'px', height: TILE + 'px', borderRadius: (TILE * .225) + 'px',
    background: 'linear-gradient(180deg,#141414,#050505)', boxShadow: '0 30px 60px rgba(16,18,26,.32),0 8px 18px rgba(16,18,26,.22),inset 0 1px 0 rgba(255,255,255,.08)'});
  const M = 228, V = p.viewBox;
  const svg = el('div', '', tile, '<svg width="' + M + '" height="' + M + '" viewBox="0 0 ' + V + ' ' + V + '" style="position:absolute;left:' + (TILE - M) / 2 + 'px;top:' + (TILE - M) / 2 + 'px;overflow:visible">' +
    p.mark.map(d => '<path d="' + d + '" fill="#ffffff"/>').join('') + '</svg>');
  const word = el('div', '', box);
  css(word, {position: 'absolute', left: '0', right: '0', top: (TY + TILE + 58) + 'px', textAlign: 'center', fontFamily: p.font, fontWeight: '700', fontSize: '86px',
    letterSpacing: '.08em', color: '#171922', whiteSpace: 'nowrap', lineHeight: '1'});
  const letters = p.name.split('').map(ch => { const s = el('span', '', word, esc(ch)); s.style.display = 'inline-block'; return s; });
  let by = null, yc = null;
  if (p.backer) {
    by = el('div', '', box, esc(p.backer.label || 'Backed by'));
    css(by, {position: 'absolute', left: '0', right: '0', top: (TY + TILE + 196) + 'px', textAlign: 'center', fontFamily: 'Jakarta', fontWeight: '600', fontSize: '32px', color: '#6c6e75'});
    yc = el('div', '', box, '<img src="' + p.backer.logo + '" style="width:56px;height:56px;border-radius:4px">' +
      '<span style="font-family:Jakarta;font-weight:800;font-size:46px;color:#171922;letter-spacing:-.01em">' + esc(p.backer.name) + '</span>');
    css(yc, {position: 'absolute', left: '0', right: '0', top: (TY + TILE + 252) + 'px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px'});
  }
  // the mark's paths fly in from opposite corners, like the HyperProbe logo's two strokes
  const paths = [...svg.querySelectorAll('path')];
  const T0 = p.tileAt, TW = p.nameAt;
  SFX.push([T0 + .02, 'glide.wav', -28], [T0 + .4, 'thock.wav', -24], [TW, 'sparkle.mp3', -28], [TW + .02, 'impact-bass-1.mp3', -32]);
  if (p.backer) SFX.push([TW + .5, 'tick.wav', -30]);
  function update(state, t) {
    const kt = S(t, T0, .5, x => eOutBack(x, 1.35));
    tile.style.transform = 'translateY(' + (40 * (1 - cl(kt))) + 'px) scale(' + mix(.55, 1, kt) + ')';
    tile.style.opacity = cl((t - T0) / .18);
    paths.forEach((el0, i) => {
      const delay = i === 0 ? .12 : i === 1 ? .2 : .12 + .08 * i;
      const k = S(t, T0 + delay, .55, eOutQuint), d = (i % 2 ? -46 : 46) * V / 192;
      el0.setAttribute('transform', 'translate(' + (d * (1 - k)) + ',' + (-d * (1 - k)) + ')'); el0.style.opacity = k;
    });
    letters.forEach((l, i) => { const k = S(t, TW + i * .03, .3, eOut); l.style.opacity = k; l.style.transform = 'translateY(' + (26 * (1 - k)) + 'px)'; });
    if (!by) return;
    const kb2 = S(t, TW + .42, .32, eOut); by.style.opacity = kb2; by.style.transform = 'translateY(' + (12 * (1 - kb2)) + 'px)';
    const ky = S(t, TW + .56, .36, x => eOutBack(x, 1.2)); yc.style.opacity = cl(ky); yc.style.transform = 'translateY(' + (14 * (1 - cl(ky))) + 'px) scale(' + mix(.92, 1, ky) + ')';
  }
  function show(on) { box.style.display = on ? 'block' : 'none'; }
  show(false);
  return part({box, update, show});
}
