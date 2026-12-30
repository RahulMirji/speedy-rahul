// Front-on technical drawing in the kit's real look (references/insta-look.md): rack units
// with ears, screws, vents, a name plate, a live screen and one status LED; right-angle
// 2.6 px wires that draw on; tokens that are the messages; data panels with real rows.
// A diagram scene builds its HTML from these each frame (see examples/hyperprobe/scenes.js).
const Drawing = {
  rack(x, y, w, h, name, led, screen) {
    const g = () => 'linear-gradient(180deg,#2e2e31 0%,#252528 8%,#1a1a1c 100%)';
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
  },
  // a message travelling on a wire, centred on (x, y)
  token: (x, y, text, col) => '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;transform:translate(-50%,-50%);height:40px;padding:0 15px;border-radius:9px;background:#fff;border:2px solid ' + col + ';display:flex;align-items:center;font-family:Plex;font-weight:700;font-size:21px;color:#171922;white-space:nowrap;box-shadow:0 6px 16px rgba(0,0,0,.18)">' + text + '</div>',
  // a right-angle polyline drawn on along its length; .at(k) is the point k of the way along
  wire(points, prog, col = '#5d6066') {
    const segs = []; let L = 0;
    for (let i = 1; i < points.length; i++) { const d = Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]); segs.push(d); L += d; }
    let left = L * cl(prog), path = 'M' + points[0].join(' '), end = points[0];
    for (let i = 1; i < points.length && left > 0; i++) { const k = Math.min(1, left / segs[i - 1]); end = [mix(points[i - 1][0], points[i][0], k), mix(points[i - 1][1], points[i][1], k)]; path += ' L' + end.join(' '); left -= segs[i - 1]; }
    let s = '<path d="' + path + '" fill="none" stroke="' + col + '" stroke-width="2.6" stroke-linejoin="miter" stroke-linecap="butt"/>';
    s += '<circle cx="' + points[0][0] + '" cy="' + points[0][1] + '" r="6" fill="' + col + '"/><circle cx="' + points[0][0] + '" cy="' + points[0][1] + '" r="3" fill="#f7f4ed"/>';
    if (prog >= 1) { const a = points[points.length - 2], b = points[points.length - 1], ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; s += '<path d="M0 -7 L13 0 L0 7 Z" fill="' + col + '" transform="translate(' + (b[0] - 13 * Math.cos(ang * Math.PI / 180)) + ' ' + (b[1] - 13 * Math.sin(ang * Math.PI / 180)) + ') rotate(' + ang + ')"/>'; }
    return {svg: s, at: k0 => { let d = L * cl(k0), q = points[0]; for (let i = 1; i < points.length; i++) { if (d <= segs[i - 1]) { const k = d / segs[i - 1]; return [mix(points[i - 1][0], points[i][0], k), mix(points[i - 1][1], points[i][1], k)]; } d -= segs[i - 1]; q = points[i]; } return q; }};
  },
  // the red ✕ disc, scaled by k
  cross: (x, y, k) => '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:52px;height:52px;border-radius:50%;background:#e3264b;box-shadow:0 0 0 6px #fff;transform:scale(' + k + ');display:flex;align-items:center;justify-content:center"><svg width="26" height="26" viewBox="-13 -13 26 26"><path d="M-8 -8 8 8M8 -8-8 8" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg></div>',
  // a wire label in the kit's mono caps
  note: (x, y, text) => '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;font-family:Plex;font-weight:700;font-size:20px;color:#6c6e75">' + text + '</div>',
};
// A scene that rebuilds its own HTML every frame from a function (t) => html.
function Board(render) {
  const box = el('div', '', document.getElementById('scenes'));
  css(box, {left: '0', top: '0', width: '1080px', height: '1920px'});
  let key = '';
  function update(state, t) { const html = render(t, state); if (html !== key) { box.innerHTML = html; key = html; } }
  function show(on) { box.style.display = on ? 'block' : 'none'; }
  show(false);
  return part({box, update, show});
}
