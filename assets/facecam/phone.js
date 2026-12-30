// iPhone 18 Pro Max, front-on, kit proportions. A fictional store checkout and two
// bank SMS debits for the same order. All names and numbers are labelled examples.
const PHONE = (() => {
  const Wp = 470, Hp = Math.round(Wp * 2.105), R = Math.round(Wp * .158);
  const X = 540 - Wp / 2, Y = 412;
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

  const SB = '<div style="position:absolute;left:0;right:0;top:0;height:58px;display:flex;align-items:center;justify-content:space-between;padding:6px 38px 0 48px;font-weight:600;font-size:18px;color:#000">' +
    '<span>10:42</span><span style="display:flex;gap:7px;align-items:center">' +
    '<svg width="20" height="13" viewBox="0 0 20 13"><rect x="0" y="9" width="3.6" height="4" rx="1"/><rect x="5.4" y="6" width="3.6" height="7" rx="1"/><rect x="10.8" y="3" width="3.6" height="10" rx="1"/><rect x="16.2" y="0" width="3.6" height="13" rx="1"/></svg>' +
    '<svg width="18" height="13" viewBox="0 0 18 13"><path d="M9 12.6 6.3 9.9a3.8 3.8 0 0 1 5.4 0z"/><path d="M3.9 7.5a7.2 7.2 0 0 1 10.2 0l-1.5 1.5a5 5 0 0 0-7.2 0z"/><path d="M1.4 5a10.8 10.8 0 0 1 15.2 0l-1.4 1.5a8.7 8.7 0 0 0-12.4 0z"/></svg>' +
    '<svg width="29" height="14" viewBox="0 0 29 14"><rect x=".5" y=".5" width="24" height="13" rx="4" fill="none" stroke="#000" stroke-opacity=".4"/><rect x="2.5" y="2.5" width="17" height="9" rx="2.4"/><path d="M26.5 4.6v4.8a2.4 2.4 0 0 0 0-4.8z" fill-opacity=".45"/></svg>' +
    '</span></div>';
  const row = (a, b, st = '') => '<div style="display:flex;justify-content:space-between;align-items:baseline;' + st + '"><span>' + a + '</span><span>' + b + '</span></div>';
  function checkout(t, pay) {
    const amtS = '₹50,000';
    // the total pulses once when Rahul says the amount
    const pu = P(t, CUE.fifty - .04, .42), pulse = 1 + .1 * Math.sin(Math.PI * cl(pu)) * (pu < 1 ? 1 : 0);
    const tap = CUE.unfortunately - .38;
    const pressed = t >= tap && t < tap + .12;
    const spin = t >= tap + .1;
    return SB +
      '<div style="position:absolute;left:28px;right:28px;top:76px;display:flex;align-items:center;gap:12px;color:#007aff;font-size:19px"><span style="font-size:28px;line-height:0;margin-top:-4px">‹</span><span style="color:#000;font-weight:700;font-size:21px">Checkout</span></div>' +
      '<div style="position:absolute;left:22px;right:22px;top:132px;background:#fff;border-radius:22px;padding:22px 22px 18px;color:#000;box-shadow:0 1px 0 rgba(0,0,0,.04)">' +
      '<div style="color:#8e8e93;font-size:15px;font-weight:600;letter-spacing:.02em">ORDER #8421 · EXAMPLE</div>' +
      '<div style="display:flex;gap:14px;align-items:center;margin-top:16px">' +
      '<div style="width:64px;height:64px;border-radius:14px;background:linear-gradient(160deg,#3a3d46,#1c1d22);display:flex;align-items:center;justify-content:center">' +
      '<svg width="34" height="34" viewBox="0 0 34 34" fill="none" stroke="#e8e8ea" stroke-width="2.2" stroke-linecap="round"><path d="M10 6h14v12H10zM8 18h18M17 18v8M11 30h12M17 26v4"/></svg></div>' +
      '<div style="flex:1"><div style="font-size:19px;font-weight:600">Ergonomic Chair Pro</div><div style="color:#8e8e93;font-size:15px;margin-top:3px">Qty 1 · Graphite</div></div>' +
      '<div style="font-size:19px;font-weight:600">' + amtS + '</div></div>' +
      '<div style="height:1px;background:#e5e5ea;margin:18px 0 14px"></div>' +
      row('<span style="color:#8e8e93">Delivery</span>', '<span style="color:#34c759;font-weight:600">Free</span>', 'font-size:17px') +
      row('<span style="font-weight:700">Total</span>', '<span style="display:inline-block;font-weight:800;font-size:30px;letter-spacing:-.01em;transform-origin:100% 60%;transform:scale(' + pulse.toFixed(3) + ');color:' + (pu > 0 && pu < 1 ? '#0a62d0' : '#000') + '">' + amtS + '</span>', 'margin-top:12px;font-size:19px') + '</div>' +
      '<div style="position:absolute;left:22px;right:22px;top:470px;background:#fff;border-radius:22px;padding:18px 22px;display:flex;align-items:center;gap:14px;font-size:17px;color:#000">' +
      '<div style="width:46px;height:32px;border-radius:6px;background:linear-gradient(135deg,#2c3e70,#4b6cb7)"></div><div><div style="font-weight:600">Card ···· 4821</div><div style="color:#8e8e93;font-size:14px">Example card</div></div><span style="margin-left:auto;color:#c7c7cc;font-size:24px">›</span></div>' +
      '<div style="position:absolute;left:22px;right:22px;top:616px;height:66px;border-radius:18px;background:' + (pressed ? '#2c2c2e' : '#111113') + ';color:#fff;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:600;transform:scale(' + (pressed ? .97 : 1) + ')">' +
      (spin ? spinner(t, 13, '#fff') : 'Pay ' + amtS) + '</div>' +
      ripple(t, tap, SW / 2, 649) +
      '<div style="position:absolute;left:0;right:0;top:700px;text-align:center;color:#8e8e93;font-size:14px">Secured checkout · example store</div>';
  }
  function spinner(t, r, col) {
    let s = '<svg width="' + (r * 2 + 6) + '" height="' + (r * 2 + 6) + '" viewBox="-15 -15 30 30">';
    const step = Math.floor(t * 12) % 12;
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, o = .25 + .75 * (((i - step + 12) % 12) / 11); s += '<line x1="' + (Math.sin(a) * 6.5) + '" y1="' + (-Math.cos(a) * 6.5) + '" x2="' + (Math.sin(a) * 12) + '" y2="' + (-Math.cos(a) * 12) + '" stroke="' + col + '" stroke-width="2.6" stroke-linecap="round" opacity="' + o.toFixed(2) + '"/>'; }
    return s + '</svg>';
  }
  function ripple(t, at, x, y) {
    const u = (t - at) / .42;
    if (u < 0 || u > 1) return '';
    const r = u < .35 ? mix(54, 34, u / .35) : mix(34, 70, (u - .35) / .65);
    const o = u < .35 ? u / .35 * .4 : .4 * (1 - (u - .35) / .65);
    return '<div style="position:absolute;left:' + (x - r) + 'px;top:' + (y - r) + 'px;width:' + 2 * r + 'px;height:' + 2 * r + 'px;border-radius:50%;background:rgba(255,255,255,' + o.toFixed(3) + ')"></div>';
  }
  function success(t, at) {
    const k = S(t, at, .35, eOut);
    return SB + '<div style="position:absolute;left:0;right:0;top:372px;text-align:center;color:#000;opacity:' + k + ';transform:translateY(' + (12 * (1 - k)) + 'px)">' +
      '<div style="width:104px;height:104px;border-radius:52px;background:#34c759;margin:0 auto;display:flex;align-items:center;justify-content:center;transform:scale(' + mix(.6, 1, eOutBack(S(t, at, .4, x => x))) + ')">' +
      '<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg></div>' +
      '<div style="font-size:27px;font-weight:700;margin-top:26px">Payment successful</div>' +
      '<div style="font-size:18px;color:#8e8e93;margin-top:8px">₹50,000 paid · Order #8421</div>' +
      '<div style="margin:34px 22px 0;background:#fff;border-radius:20px;padding:16px 22px;text-align:left;font-size:17px;line-height:30px">' +
      row('<span style="color:#8e8e93">Order</span>', '#8421') + row('<span style="color:#8e8e93">Paid with</span>', 'Card ···· 4821') + row('<span style="color:#8e8e93">Amount</span>', '<b>₹50,000</b>') + '</div></div>';
  }
  const MSG_ICON = '<div style="width:40px;height:40px;border-radius:10px;background:linear-gradient(180deg,#65f27a,#10c22f);display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="26" height="24" viewBox="0 0 26 24"><path d="M13 2C6.9 2 2 5.9 2 10.8c0 2.8 1.6 5.3 4.1 6.9-.2 1.6-1 3.1-2.3 4.3 2.6-.1 4.8-1.1 6.4-2.6 0.9.2 1.8.3 2.8.3 6.1 0 11-3.9 11-8.9S19.1 2 13 2z" fill="#fff"/></svg></div>';
  function banner(ref) {
    return '<div style="display:flex;gap:12px;padding:14px 16px 15px;border-radius:26px;background:rgba(250,250,252,.96);box-shadow:0 10px 30px rgba(0,0,0,.18),0 0 0 .5px rgba(0,0,0,.06);color:#000">' + MSG_ICON +
      '<div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;font-size:16.5px"><span style="font-weight:700">AD-NOVABK</span><span style="color:#8e8e93;font-size:14.5px">now</span></div>' +
      '<div style="font-size:16px;line-height:21px;margin-top:2px">₹50,000.00 debited from A/c XX4821 to Orbit Store. Order 8421. Ref ' + ref + '</div></div></div>';
  }
  function notes(t) {
    const a = CUE.charges - .06, b = CUE.twice1 - .06;
    let s = '';
    const k1 = S(t, a, .42, x => eOutBack(x, 1.15)), k2 = S(t, b, .42, x => eOutBack(x, 1.15));
    if (t >= a) s += '<div style="position:absolute;left:12px;right:12px;top:' + mix(-150, 66 + (t >= b ? 132 * k2 : 0), k1) + 'px">' + banner('418273') + '</div>';
    if (t >= b) s += '<div style="position:absolute;left:12px;right:12px;top:' + mix(-150, 66, k2) + 'px">' + banner('418291') + '</div>';
    return s;
  }
  let key = '';
  function update(t) {
    const ok = CUE.unfortunately + .45;
    let html = t < ok ? checkout(t) : success(t, ok);
    html += notes(t);
    if (html !== key) { ui.innerHTML = html; key = html; }
  }
  function show(on) { box.style.display = on ? 'block' : 'none'; }
  show(false);
  return {box, update, show};
})();
