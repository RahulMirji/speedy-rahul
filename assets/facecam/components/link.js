// Two products joined by a wire in the top band, above the vignette like the handle.
// HyperProbe used it while the prompt was typed: HYPERPROBE —MCP— Codex, with a packet
// travelling the wire on each spoken word of the prompt.
//   LinkBand({mark: BRAND.mark, name: 'HYPERPROBE', logo: 'media/codex-white.png', label: 'MCP',
//             scenes: ['prompt', 'agent'], from: 63.1, to: 70.72, drawAt: 63.2})
function LinkBand(props) {
  const p = Object.assign({viewBox: 192, label: '', fadeIn: .3, fadeOut: .25, packets: SCORE.prompt}, props);
  const box = el('div', '', document.getElementById('top'));
  css(box, {position: 'absolute', left: '0', top: '0', width: '1080px', height: '400px', display: 'none'});
  const s = 34 / p.viewBox;
  box.innerHTML =
    '<svg width="1080" height="400" style="position:absolute;inset:0;overflow:visible">' +
    '<g transform="translate(118 ' + (262 - 17) + ') scale(' + s + ')">' + p.mark.map(d => '<path d="' + d + '" fill="#fff"/>').join('') + '</g>' +
    '<text x="160" y="275" font-family="Inter" font-weight="700" font-size="30" letter-spacing="2.4" fill="#fff">' + esc(p.name) + '</text>' +
    '<g class="lkwire"></g></svg>' +
    '<img src="' + p.logo + '" style="position:absolute;left:740px;top:233px;height:58px">' +
    '<div style="position:absolute;left:0;width:1080px;top:206px;text-align:center;padding-left:56px;font-family:Plex;font-weight:700;font-size:21px;letter-spacing:.12em;color:#ffffffb0">' + esc(p.label) + '</div>';
  const wire = box.querySelector('.lkwire');
  function draw(t, a) {
    css(box, {display: a > 0 ? 'block' : 'none', opacity: a});
    if (a <= 0) return;
    const x0 = 432, x1 = 716, y = 262, k = S(t, p.drawAt, .45, eOut), xe = mix(x0, x1, k);
    let g = '<path d="M' + x0 + ' ' + y + ' L' + xe + ' ' + y + '" stroke="#ffffffcc" stroke-width="2.6" fill="none"/>' +
      '<circle cx="' + x0 + '" cy="' + y + '" r="6" fill="#fff"/><circle cx="' + x0 + '" cy="' + y + '" r="3" fill="#0c101b"/>';
    if (k >= 1) g += '<circle cx="' + x1 + '" cy="' + y + '" r="6" fill="#fff"/><circle cx="' + x1 + '" cy="' + y + '" r="3" fill="#0c101b"/>';
    // a packet travels the wire with each spoken word
    const w = p.packets.findLast(w0 => w0.start <= t);
    if (w && k >= 1) { const u = cl((t - w.start) / .45); if (u < 1) g += '<circle cx="' + mix(x0, x1, eInOut(u)) + '" cy="' + y + '" r="7" fill="#63a8f8"/>'; }
    wire.innerHTML = g;
  }
  const o = {box, tick(t, ctx) { draw(t, p.scenes.includes(ctx.scene) ? cl((t - p.from) / p.fadeIn) * (1 - cl((t - p.to) / p.fadeOut)) : 0); }};
  TICKERS.push(o);
  return o;
}
