// Moments above the scene: an official logo popping on its first mention, and callout
// numbers drawn above the vignette (HyperProbe's "₹50,000 × 2" and "₹1,00,000").
//
// LogoPop: shown while one of `scenes` is on screen, from at - lead, fading in over fadeIn,
// out at outAt (or at + hold) over fadeOut, scaling from `from` to 1 with a soft overshoot.
// Place it with `style` (fixed) or `anchor: {part, fx, fy, dx, dy}` (follows a scene's box).
//   LogoPop({src: 'media/vscode.svg', at: cue('vscode1'), scenes: ['snapshot'], hold: .78,
//            style: {width: '150px', height: '150px', left: '465px', top: '600px'},
//            sound: ['popout.wav', -.03, -27]})
function LogoPop(props) {
  const p = Object.assign({lead: .04, fadeIn: .22, fadeOut: .25, from: .7, back: .3, hold: .78, outAt: null, filter: null, anchor: null, style: {}}, props);
  const img = el('img', '', document.getElementById('fx'));
  img.src = p.src;
  css(img, p.style);
  if (p.sound) SFX.push([p.at + p.sound[1], p.sound[0], p.sound[2]]);
  const o = {
    hide() { css(img, {display: 'none'}); },
    tick(t, ctx) {
      const k = cl((t - p.at + p.lead) / p.fadeIn) * (1 - cl((p.outAt === null ? t - p.at - p.hold : t - p.outAt) / p.fadeOut));
      if (!(k > 0 && p.scenes.includes(ctx.scene))) return;
      const st = {display: 'block', opacity: k};
      if (p.anchor) {
        const r = p.anchor.part.box.getBoundingClientRect();
        st.left = (r.left + r.width * p.anchor.fx + p.anchor.dx) + 'px';
        st.top = (r.top + r.height * p.anchor.fy + p.anchor.dy) + 'px';
      }
      st.transform = 'scale(' + mix(p.from, 1, eOutBack(cl((t - p.at + p.lead) / p.back))) + ')';
      if (p.filter) st.filter = p.filter;
      css(img, st);
    },
  };
  TICKERS.push(o);
  return o;
}
// Callout: one or more centred lines over the face, from..to. A line with `rise` slides up
// that many px as it lands; a line with `punch` (a time) punches in from 1.28× on that word.
//   Callout({from: 8.3, to: 10, lines: [{text: '₹50,000 × 2', y: 1392, size: 46, weight: 700, color: '#ffffffe6', ls: -1, rise: 14},
//                                      {text: '₹1,00,000', y: 1512, size: 156, weight: 800, color: '#ffffff', ls: -3, punch: cue('lakh')}]})
function Callout(spec) { CALLOUTS.push(spec); return spec; }
