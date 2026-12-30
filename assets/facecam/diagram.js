// "My app went through properly, but my application timed out and retried with a new key."
// Front-on technical drawing in the kit's real look: rack units, right-angle wires,
// tokens that are the messages, one data panel for the gateway's charges.
const DIAG = (() => {
  const box = el('div', '', document.getElementById('scenes'));
  css(box, {left: '0', top: '0', width: '1080px', height: '1920px'});
  const svgNS = 'http://www.w3.org/2000/svg';
  const T = {
    req1: CUE.basically - .05, ok1: CUE.went, resp1: CUE.properly - .1, timeout: CUE.timed,
    req2: CUE.retried - .08, ok2: CUE.newkey + .02};
  SFX.push([T.req1, 'tx-client-to-server.wav', -27], [T.ok1, 'cash.wav', -25], [T.ok1 + .02, 'ding.wav', -31],
    [T.resp1, 'tx-server-to-client.wav', -30], [T.timeout, 'error.mp3', -27], [T.req2, 'tx-client-to-server.wav', -27],
    [T.ok2, 'cash.wav', -24], [T.ok2 + .05, 'denied.wav', -27]);
  function rack(x, y, w, h, name, led, screen) {
    const g = (a, b) => 'linear-gradient(180deg,#2e2e31 0%,#252528 8%,#1a1a1c 100%)';
    let s = '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:3px;background:' + g() + ';box-shadow:inset 0 1.5px 0 #3e3e42,inset 0 -1.5px 0 #0b0b0c,0 22px 46px rgba(0,0,0,.35)">';
    for (const ex of [0, w - 22]) {
      s += '<div style="position:absolute;left:' + ex + 'px;top:0;width:22px;height:' + h + 'px;background:#222225">';
      for (const fy of [.28, .72]) s += '<div style="position:absolute;left:6.5px;top:' + (h * fy - 4.5) + 'px;width:9px;height:9px;border-radius:50%;background:#6d6d71"><div style="position:absolute;left:1.2px;top:1.2px;width:6.6px;height:6.6px;border-radius:50%;background:#4a4a4e"></div><div style="position:absolute;left:1px;top:3.8px;width:7px;height:1.4px;background:#2a2a2c"></div></div>';
      s += '</div>';
    }
    // vents
    for (let i = 0; i < 9; i++) s += '<div style="position:absolute;left:' + (40 + i * 7) + 'px;top:' + (h * .22) + 'px;width:3.5px;height:' + (h * .56) + 'px;background:#0c0c0d;box-shadow:1px 0 0 #38383c"></div>';
    // name plate
    s += '<div style="position:absolute;left:120px;top:' + (h / 2 - 17) + 'px;height:34px;padding:0 16px;border-radius:3px;border:1.2px solid #6b6b6f;background:linear-gradient(180deg,#ececee,#c4c4c8 55%,#a3a3a8);display:flex;align-items:center;font-family:Plex;font-weight:700;font-size:21px;color:#161616;letter-spacing:.02em">' + name + '</div>';
    // recessed screen with live text
    s += '<div style="position:absolute;right:62px;top:' + (h / 2 - 22) + 'px;width:300px;height:44px;border-radius:3px;background:#0b0b0c;border:1.2px solid #3a3a3e;display:flex;align-items:center;padding:0 14px;font-family:Plex;font-weight:700;font-size:20px;white-space:nowrap">' + screen + '</div>';
    s += '<div style="position:absolute;right:36px;top:' + (h / 2 - 7) + 'px;width:14px;height:14px;border-radius:50%;background:' + led + '33"><div style="position:absolute;left:3.6px;top:3.6px;width:6.8px;height:6.8px;border-radius:50%;background:' + led + '"></div></div>';
    return s + '</div>';
  }
  const token = (x, y, text, col) => '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;transform:translate(-50%,-50%);height:40px;padding:0 15px;border-radius:9px;background:#fff;border:2px solid ' + col + ';display:flex;align-items:center;font-family:Plex;font-weight:700;font-size:21px;color:#171922;white-space:nowrap;box-shadow:0 6px 16px rgba(0,0,0,.18)">' + text + '</div>';
  function wire(points, prog, col = '#5d6066') {
    // right-angle polyline drawn on along its length
    const segs = []; let L = 0;
    for (let i = 1; i < points.length; i++) { const d = Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]); segs.push(d); L += d; }
    let left = L * cl(prog), path = 'M' + points[0].join(' '), end = points[0];
    for (let i = 1; i < points.length && left > 0; i++) { const k = Math.min(1, left / segs[i - 1]); end = [mix(points[i - 1][0], points[i][0], k), mix(points[i - 1][1], points[i][1], k)]; path += ' L' + end.join(' '); left -= segs[i - 1]; }
    let s = '<path d="' + path + '" fill="none" stroke="' + col + '" stroke-width="2.6" stroke-linejoin="miter" stroke-linecap="butt"/>';
    s += '<circle cx="' + points[0][0] + '" cy="' + points[0][1] + '" r="6" fill="' + col + '"/><circle cx="' + points[0][0] + '" cy="' + points[0][1] + '" r="3" fill="#f7f4ed"/>';
    if (prog >= 1) { const a = points[points.length - 2], b = points[points.length - 1], ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; s += '<path d="M0 -7 L13 0 L0 7 Z" fill="' + col + '" transform="translate(' + (b[0] - 13 * Math.cos(ang * Math.PI / 180)) + ' ' + (b[1] - 13 * Math.sin(ang * Math.PI / 180)) + ') rotate(' + ang + ')"/>'; }
    return {svg: s, at: k0 => { let d = L * cl(k0), p = points[0]; for (let i = 1; i < points.length; i++) { if (d <= segs[i - 1]) { const k = d / segs[i - 1]; return [mix(points[i - 1][0], points[i][0], k), mix(points[i - 1][1], points[i][1], k)]; } d -= segs[i - 1]; p = points[i]; } return p; }};
  }
  const APP = {x: 120, y: 470, w: 840, h: 104}, GW = {x: 120, y: 890, w: 840, h: 104};
  const REQ = [[360, APP.y + APP.h], [360, GW.y]], RESP = [[720, GW.y], [720, APP.y + APP.h]];
  let key = '';
  function update(t) {
    const app = t < T.timeout ? (t < T.req1 ? '<span style="color:#3fd26b">ready</span>' : '<span style="color:#e8e8ea">attempt 1 · waiting ' + Math.min(5, Math.max(0, (t - T.req1) * (5 / (T.timeout - T.req1)))).toFixed(1) + 's</span>')
      : t < T.req2 ? '<span style="color:#ff2a4a">attempt 1 · TIMEOUT 5000ms</span>' : '<span style="color:#e8e8ea">attempt 2 · new key</span>';
    const appLed = t >= T.timeout && t < T.req2 ? '#ff2a4a' : '#3fd26b';
    const nCh = (t >= T.ok1 ? 1 : 0) + (t >= T.ok2 ? 1 : 0);
    const gw = '<span style="color:' + (nCh === 2 ? '#ff2a4a' : '#e8e8ea') + '">charges for ord_8421: ' + nCh + '</span>';
    const flash = (t >= T.ok1 && t < T.ok1 + .3) || (t >= T.ok2 && t < T.ok2 + .3);
    let html = rack(APP.x, APP.y, APP.w, APP.h, 'CHECKOUT-API', appLed, app) + rack(GW.x, GW.y, GW.w, GW.h, 'PAYMENT GATEWAY', flash ? '#9cffb8' : '#3fd26b', gw);
    // wires
    const w1 = wire(REQ, S(t, T.req1 - .4, .4, eOut)), w2 = wire(RESP, S(t, T.resp1 - .3, .35, eOut));
    html += '<svg width="1080" height="1920" style="position:absolute;inset:0;overflow:visible">' + w1.svg + (t >= T.resp1 - .3 ? w2.svg : '') + '</svg>';
    // wire labels
    html += '<div style="position:absolute;left:384px;top:' + (APP.y + APP.h + 22) + 'px;font-family:Plex;font-weight:700;font-size:20px;color:#6c6e75">REQUEST</div>';
    if (t >= T.resp1 - .3) html += '<div style="position:absolute;left:744px;top:' + (GW.y - 46) + 'px;font-family:Plex;font-weight:700;font-size:20px;color:#6c6e75">REPLY</div>';
    // token 1: charge with key A
    const tk = (t0, d) => eInOut(P(t, t0, d));
    if (t >= T.req1 && t < T.ok1 + .15) { const p = w1.at(tk(T.req1, T.ok1 - T.req1 - .05)); html += token(p[0], p[1], 'charge · key 7f3c…', '#00857f'); }
    // reply crawls back and arrives too late
    if (t >= T.resp1 && t < T.req2) {
      const k = Math.min(.42, (t - T.resp1) * .32), p = w2.at(k), dead = t >= T.timeout;
      html += '<div style="opacity:' + (dead ? 1 - cl((t - T.timeout - .45) / .3) : 1) + '">' + token(p[0], p[1], '200 OK · ch_3QxKa', dead ? '#c81e43' : '#00857f') + '</div>';
      if (dead) { const kk = eOutBack(S(t, T.timeout, .22, x => x)); html += '<div style="position:absolute;left:' + (p[0] + 120) + 'px;top:' + (p[1] - 44) + 'px;width:52px;height:52px;border-radius:50%;background:#e3264b;box-shadow:0 0 0 6px #fff;transform:scale(' + kk + ');display:flex;align-items:center;justify-content:center"><svg width="26" height="26" viewBox="-13 -13 26 26"><path d="M-8 -8 8 8M8 -8-8 8" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg></div>'; }
    }
    // token 2: the retry, a brand new key
    if (t >= T.req2 && t < T.ok2 + .15) { const p = w1.at(tk(T.req2, T.ok2 - T.req2 - .04)); html += token(p[0], p[1], 'charge · key b91e…', '#c81e43'); }
    // the gateway's charges, a real list
    const panelY = 1040, rows = [];
    if (t >= T.ok1) rows.push(['ch_3QxKa', 'key 7f3c…', '#00857f', T.ok1, false]);
    if (t >= T.ok2) rows.push(['ch_3QxLp', 'key b91e…', '#c81e43', T.ok2, true]);
    html += '<div style="position:absolute;left:120px;top:' + panelY + 'px;width:840px;height:' + (52 + 2 * 66 + 16) + 'px;border-radius:16px;background:#fff;border:1.5px solid #dcd8ce;box-shadow:0 14px 40px rgba(0,0,0,.16);overflow:hidden">' +
      '<div style="height:52px;background:#f4f2ec;border-bottom:1.5px solid #dcd8ce;display:flex;align-items:center;padding:0 22px;font-family:Plex;font-weight:700;font-size:21px;color:#5d5f66">GATEWAY · CHARGES · ORD_8421</div>';
    rows.forEach(([id, k, col, at, dup], i) => {
      const a = S(t, at, .25, eOut);
      html += '<div style="position:absolute;left:0;right:0;top:' + (60 + i * 66) + 'px;height:60px;display:flex;align-items:center;gap:30px;padding:0 22px 0 26px;font-family:Plex;font-weight:700;font-size:23px;color:#171922;opacity:' + a + ';transform:translateY(' + (10 * (1 - a)) + 'px);' + (dup ? 'background:#fde9ed;box-shadow:inset 5px 0 0 #e3264b' : 'background:#e3f8f7;box-shadow:inset 5px 0 0 #00b3ad') + '">' +
        '<span>' + id + '</span><span>₹50,000</span><span style="color:' + col + '">' + k + '</span><span style="margin-left:auto;color:' + col + '">captured</span></div>';
    });
    html += '</div>';
    if (html !== key) { box.innerHTML = html; key = html; }
  }
  function show(on) { box.style.display = on ? 'block' : 'none'; }
  show(false);
  return {box, update, show, T};
})();
