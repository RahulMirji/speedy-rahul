// iPhone 18 Pro Max, front-on, kit proportions: thin metal frame, Dynamic Island, side
// buttons, rounded OLED screen. The screen content comes from a state function in scenes.js,
// (t, F) => html, built with the iOS helpers in F: statusBar, row, spinner, ripple, banner.
function IPhone(props) {
  const p = Object.assign({width: 470, y: 412, clock: '9:41'}, props);
  const Wp = p.width, Hp = Math.round(Wp * 2.105), R = Math.round(Wp * .158);
  const X = 540 - Wp / 2, Y = p.y;
  const box = el('div', 'ios', document.getElementById('scenes'));
  css(box, {left: X + 'px', top: Y + 'px', width: Wp + 'px', height: Hp + 'px'});
  const body = el('div', '', box);
  css(body, {position: 'absolute', inset: '0', borderRadius: R + 'px',
    background: 'linear-gradient(90deg,#56585d 0%,#d3d5da 5%,#8d8f94 18%,#6a6c71 50%,#8d8f94 82%,#dcdee3 95%,#55575c 100%)',
    boxShadow: '0 36px 70px rgba(0,0,0,.42), 0 10px 22px rgba(0,0,0,.25)'});
  // side buttons: action + volume on the left, power on the right
  [[-3, 190, 70], [-3, 288, 92], [-3, 392, 92]].forEach(([x, y, h]) => css(el('div', '', box), {position: 'absolute', left: x + 'px', top: y + 'px', width: '5px', height: h + 'px', borderRadius: '3px', background: 'linear-gradient(90deg,#4b4d52,#a8aab0)'}));
  css(el('div', '', box), {position: 'absolute', right: '-3px', top: '300px', width: '5px', height: '132px', borderRadius: '3px', background: 'linear-gradient(90deg,#a8aab0,#4b4d52)'});
  const bezel = el('div', '', box);
  const inset = Math.round(Wp * .045);
  css(bezel, {position: 'absolute', inset: '4px', borderRadius: (R - 4) + 'px', background: '#050506'});
  const scr = el('div', '', box);
  const SW = Wp - 2 * inset, SH = Hp - 2 * inset, SR = Math.round(R * .8);
  css(scr, {position: 'absolute', left: inset + 'px', top: inset + 'px', width: SW + 'px', height: SH + 'px', borderRadius: SR + 'px', overflow: 'hidden', background: '#f2f2f7'});
  const ui = el('div', '', scr); css(ui, {position: 'absolute', inset: '0'});
  const island = el('div', '', box);
  css(island, {position: 'absolute', left: (Wp / 2 - Wp * .145) + 'px', top: (inset + 12) + 'px', width: (Wp * .29) + 'px', height: (Wp * .082) + 'px', borderRadius: '30px', background: '#000'});
  const sheen = el('div', '', box);
  css(sheen, {position: 'absolute', left: inset + 'px', top: inset + 'px', width: SW + 'px', height: (SH * .4) + 'px', borderRadius: SR + 'px ' + SR + 'px 0 0', background: 'linear-gradient(155deg,rgba(255,255,255,.10),rgba(255,255,255,0) 46%)', pointerEvents: 'none'});

  const F = {
    SW, SH,
    statusBar: clock => '<div style="position:absolute;left:0;right:0;top:0;height:58px;display:flex;align-items:center;justify-content:space-between;padding:6px 38px 0 48px;font-weight:600;font-size:18px;color:#000">' +
      '<span>' + esc(clock) + '</span><span style="display:flex;gap:7px;align-items:center">' +
      '<svg width="20" height="13" viewBox="0 0 20 13"><rect x="0" y="9" width="3.6" height="4" rx="1"/><rect x="5.4" y="6" width="3.6" height="7" rx="1"/><rect x="10.8" y="3" width="3.6" height="10" rx="1"/><rect x="16.2" y="0" width="3.6" height="13" rx="1"/></svg>' +
      '<svg width="18" height="13" viewBox="0 0 18 13"><path d="M9 12.6 6.3 9.9a3.8 3.8 0 0 1 5.4 0z"/><path d="M3.9 7.5a7.2 7.2 0 0 1 10.2 0l-1.5 1.5a5 5 0 0 0-7.2 0z"/><path d="M1.4 5a10.8 10.8 0 0 1 15.2 0l-1.4 1.5a8.7 8.7 0 0 0-12.4 0z"/></svg>' +
      '<svg width="29" height="14" viewBox="0 0 29 14"><rect x=".5" y=".5" width="24" height="13" rx="4" fill="none" stroke="#000" stroke-opacity=".4"/><rect x="2.5" y="2.5" width="17" height="9" rx="2.4"/><path d="M26.5 4.6v4.8a2.4 2.4 0 0 0 0-4.8z" fill-opacity=".45"/></svg>' +
      '</span></div>',
    row: (a, b, st = '') => '<div style="display:flex;justify-content:space-between;align-items:baseline;' + st + '"><span>' + a + '</span><span>' + b + '</span></div>',
    // the iOS activity spinner, 12 spokes
    spinner: (t, r, col) => {
      let s = '<svg width="' + (r * 2 + 6) + '" height="' + (r * 2 + 6) + '" viewBox="-15 -15 30 30">';
      const step = Math.floor(t * 12) % 12;
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, o = .25 + .75 * (((i - step + 12) % 12) / 11); s += '<line x1="' + (Math.sin(a) * 6.5) + '" y1="' + (-Math.cos(a) * 6.5) + '" x2="' + (Math.sin(a) * 12) + '" y2="' + (-Math.cos(a) * 12) + '" stroke="' + col + '" stroke-width="2.6" stroke-linecap="round" opacity="' + o.toFixed(2) + '"/>'; }
      return s + '</svg>';
    },
    // a finger tap: the touch shrinks, then a soft ring spreads
    ripple: (t, a, x, y) => {
      const u = (t - a) / .42;
      if (u < 0 || u > 1) return '';
      const r = u < .35 ? mix(54, 34, u / .35) : mix(34, 70, (u - .35) / .65);
      const o = u < .35 ? u / .35 * .4 : .4 * (1 - (u - .35) / .65);
      return '<div style="position:absolute;left:' + (x - r) + 'px;top:' + (y - r) + 'px;width:' + 2 * r + 'px;height:' + 2 * r + 'px;border-radius:50%;background:rgba(255,255,255,' + o.toFixed(3) + ')"></div>';
    },
    MESSAGES: '<div style="width:40px;height:40px;border-radius:10px;background:linear-gradient(180deg,#65f27a,#10c22f);display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="26" height="24" viewBox="0 0 26 24"><path d="M13 2C6.9 2 2 5.9 2 10.8c0 2.8 1.6 5.3 4.1 6.9-.2 1.6-1 3.1-2.3 4.3 2.6-.1 4.8-1.1 6.4-2.6 0.9.2 1.8.3 2.8.3 6.1 0 11-3.9 11-8.9S19.1 2 13 2z" fill="#fff"/></svg></div>',
    // a lock-screen style notification banner
    banner: (icon, title, text, when = 'now') => '<div style="display:flex;gap:12px;padding:14px 16px 15px;border-radius:26px;background:rgba(250,250,252,.96);box-shadow:0 10px 30px rgba(0,0,0,.18),0 0 0 .5px rgba(0,0,0,.06);color:#000">' + icon +
      '<div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;font-size:16.5px"><span style="font-weight:700">' + esc(title) + '</span><span style="color:#8e8e93;font-size:14.5px">' + esc(when) + '</span></div>' +
      '<div style="font-size:16px;line-height:21px;margin-top:2px">' + esc(text) + '</div></div></div>',
  };
  let key = '';
  function update(state, t) {
    const html = state(t, F);
    if (html !== key) { ui.innerHTML = html; key = html; }
  }
  function show(on) { box.style.display = on ? 'block' : 'none'; }
  show(false);
  return part({box, update, show, F});
}
