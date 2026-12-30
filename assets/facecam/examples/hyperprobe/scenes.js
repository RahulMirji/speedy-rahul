// HyperProbe · Charged twice, debugged live. The motion graphics of the approved facecam edit,
// written on the generic components. Each scene name here is a scene in edit.json modes.
// Store, order, bank SMS and snapshot values are examples; the post caption says so.
//
// Creation order is layer order: the editor, phone, plate, diagram and terminal stack in
// #scenes in the order they are made here, and logo pops stack in #fx in their order.

// ---- HyperProbe's snapshot gutter icon, copied from the VS Code extension (1.2.36) ----
const CAM = c => '<svg viewBox="-2 -2 20 20" width="17" height="17" fill="' + c + '"><path d="M11 8C11 9.65685 9.65685 11 8 11C6.34315 11 5 9.65685 5 8C5 6.34315 6.34315 5 8 5C9.65685 5 11 6.34315 11 8ZM10 8C10 6.89543 9.10457 6 8 6C6.89543 6 6 6.89543 6 8C6 9.10457 6.89543 10 8 10C9.10457 10 10 9.10457 10 8ZM6.61803 2C6.04988 2 5.53048 2.321 5.27639 2.82918L4.69098 4H4C2.89543 4 2 4.89543 2 6V11C2 12.1046 2.89543 13 4 13H12C13.1046 13 14 12.1046 14 11V6C14 4.89543 13.1046 4 12 4H11.309L10.7236 2.82918C10.4695 2.321 9.95012 2 9.38197 2H6.61803ZM6.17082 3.27639C6.25552 3.107 6.42865 3 6.61803 3H9.38197C9.57135 3 9.74448 3.107 9.82918 3.27639L10.5528 4.72361C10.6375 4.893 10.8106 5 11 5H12C12.5523 5 13 5.44772 13 6V11C13 11.5523 12.5523 12 12 12H4C3.44772 12 3 11.5523 3 11V6C3 5.44772 3.44772 5 4 5H5C5.18939 5 5.36252 4.893 5.44721 4.72361L6.17082 3.27639Z"/></svg>';

// ======== VS Code with the HyperProbe extension: logs, redeploy, snapshot, hits ========
const vs = VSCode({
  title: 'checkout-api',
  extension: {id: 'hp', icon: 'media/hp-activity.png', title: 'HyperProbe', actions: ['refresh', 'signout']},
  badges: {scm: 1},
  tabs: [['ts', 'charge.ts', true], ['ts', 'gateway.ts'], ['cfg', '.hprc']],
  crumbs: ['src', 'payments', {file: 'charge.ts', icon: 'ts'}, {symbol: 'charge'}],
  code: CODE.charge, language: 'TypeScript', branch: 'main*',
  shell: {dir: 'checkout-api', branch: 'main', name: 'zsh'},
  glyph: CAM,
  menu: {scale: 1.38, items: [
    ['Go to Definition', 'F12'], ['Go to Type Definition', ''], ['Go to Implementations', '⌘F12'], ['Go to References', '⇧F12'],
    ['HyperProbe', '>'], ['Peek', '>'], '-',
    ['Find All References', '⌥⇧F12'], ['Find All Implementations', ''], ['Show Call Hierarchy', '⌥⇧H'], ['Show Type Hierarchy', ''], '-',
    ['Rename Symbol', 'F2'], ['Change All Occurrences', '⌘F2'], ['Format Document', '⌥⇧F'], ['Refactor...', '⌃⇧R'], ['Source Action...', ''], '-',
    ['Cut', '⌘X'], ['Copy', '⌘C'], ['Paste', '⌘V'], '-', ['Command Palette...', '⇧⌘P']],
    sub: {row: 4, items: ['Create Log', 'Create Snapshot']}},
});
// "I started looking at my production logs": the command, then the lines stream in
const LOGCMD = 'kubectl logs deploy/checkout-api | grep 8421';
const LOGS = (E => [
  E.dim('10:42:07.118') + ' ' + E.grn('INFO ') + ' POST /orders/' + E.cyn('ord_8421') + '/pay',
  E.dim('10:42:07.120') + ' ' + E.grn('INFO ') + ' charge.start ' + E.cyn('ord_8421') + ' ₹50,000',
  E.dim('10:42:12.121') + ' ' + E.ylw('WARN ') + ' charge retry {"attempt":1}',
  E.dim('10:42:12.124') + ' ' + E.grn('INFO ') + ' charge.start ' + E.cyn('ord_8421') + ' ₹50,000',
  E.dim('10:42:12.903') + ' ' + E.grn('INFO ') + ' charge.ok ' + E.cyn('ord_8421') + ' ch_3QxLp',
  E.dim('10:42:13.402') + ' ' + E.grn('INFO ') + ' webhook paid ' + E.cyn('ord_8421') + ' ch_3QxKa',
  E.dim('10:42:13.877') + ' ' + E.grn('INFO ') + ' webhook paid ' + E.cyn('ord_8421') + ' ch_3QxLp',
])(vs.E);
function termLogs(t, E) {
  const a = 11.62, b = 12.45;
  let out = E.command(t, LOGCMD, a, b, .1);
  if (t >= b + .12) {
    const k = Math.min(LOGS.length, 1 + Math.floor((t - b - .12) / .21));
    out += LOGS.slice(0, k).join('\n') + '\n';
    if (k === LOGS.length) out += E.prompt + (Math.floor(t * 1.9) % 2 ? E.block : '');
  }
  return out;
}
// "add another console log and redeploy": typed in, then a 15-minute deploy starts
const DEPCMD = 'npm run deploy';
function termDeploy(t, E) {
  const a = CUE.redeploy + .05, b = a + .32;
  let out = E.command(t, DEPCMD, a, b, .08);
  if (t >= b + .12) {
    out += '\n> checkout-api@2.4.1 deploy\n> ./scripts/deploy.sh production\n\n';
    const sp = E.spin(t);
    const steps = [['Build image', 0], ['Run tests', .55], ['Push to registry', 1.1], ['Roll out 12 pods', 1.6]];
    steps.forEach(([s], i) => {
      out += (i === 0 ? E.ylw(sp) : E.dim('·')) + ' ' + (i === 0 ? s : E.dim(s)) + (i === 0 ? E.dim('   running') : E.dim('   queued')) + '\n';
    });
    const el0 = Math.max(0, t - (b + .2));
    const pct = Math.min(9, Math.floor(el0 * 3.1));
    const bar = '█'.repeat(Math.floor(pct / 5) + 1) + '░'.repeat(19 - Math.floor(pct / 5));
    out += '\n' + 'Deploying ' + E.blue(bar) + ' ' + pct + '%  ' + E.dim('ETA ~15 min');
  }
  return out;
}
// "right-click on this line of code and select Insert a snapshot": the extension's webview
const SNAP = {menuOpen: CUE.rightclick + .03, hover: 37.18, subOpen: 37.36, subHover: 38.08, click: CUE.insert,
  form: CUE.insert + .16, t1: CUE.insert + .3, t1e: CUE.insert + .66, t2: CUE.insert + .74, t2e: CUE.insert + 1.18,
  create: CUE.insert + 1.42, live: CUE.insert + 1.6};
SNAP.live = Math.min(SNAP.live, 40.3);
const HITS = {h1: 44.62, h2: 44.95, same: CUE.same + .06, diff: CUE.different - .02};
function hpForm(t) {
  const a = 'order.id', b = 'idempotencyKey';
  const n1 = typed(t, SNAP.t1, SNAP.t1e, a.length), n2 = typed(t, SNAP.t2, SNAP.t2e, b.length);
  const creating = t >= SNAP.create && t < SNAP.live;
  const f1 = t < SNAP.t2 ? ' focus' : '', f2 = t >= SNAP.t2 && t < SNAP.create ? ' focus' : '';
  const caret = Math.floor(t * 1000 / 530) % 2 === 0 ? '<span style="display:inline-block;width:1px;height:15px;background:#ccc;margin-left:1px"></span>' : '';
  return '<div class="sec">' + ic('chevD', '', 'font-size:14px') + 'New Snapshot</div>' +
    '<div style="display:flex;align-items:center;gap:7px;padding:10px 14px 2px;font-family:Menlo,monospace;font-size:12.5px;color:#4daafc">' +
    '<i class="ci" style="color:#3794ff;font-size:16px">&#x' + IC.camera + ';</i>src/payments/charge.ts:13</div>' +
    '<div class="fg"><label>Hit limit ' + ic('info', 'info-icon', 'font-size:12px') + '</label><div class="field">2</div></div>' +
    '<div class="fg"><label>Expiry (Max 30days) ' + ic('info', 'info-icon', 'font-size:12px') + '</label><div style="display:flex;gap:6px;align-items:center"><div class="field" style="width:46px">1</div><span style="color:#9d9d9d">h</span><div class="field" style="width:46px">0</div><span style="color:#9d9d9d">m</span></div></div>' +
    '<div class="fg"><label>Watch expressions</label>' +
    '<div style="display:flex;gap:4px"><div class="field' + (n1 ? '' : ' ph') + f1 + '" style="flex:1">' + (n1 ? esc(a.slice(0, n1)) : 'Enter a variable or method result') + (f1 ? caret : '') + '</div><div style="width:26px;display:flex;align-items:center;justify-content:center">' + ic('close', '', 'font-size:15px') + '</div></div>' +
    (t >= SNAP.t2 - .06 ? '<div style="display:flex;gap:4px"><div class="field' + (n2 ? '' : ' ph') + f2 + '" style="flex:1">' + (n2 ? esc(b.slice(0, n2)) : 'Enter a variable or method result') + (f2 ? caret : '') + '</div><div style="width:26px;display:flex;align-items:center;justify-content:center">' + ic('close', '', 'font-size:15px') + '</div></div>' : '') +
    '<div class="btn sec2">' + ic('add', '', 'font-size:15px') + '</div></div>' +
    '<div class="fg"><label>Condition ' + ic('info', 'info-icon', 'font-size:12px') + '</label><div class="field ph">Insert a boolean expression</div></div>' +
    '<div class="fg"><div class="check"><div class="box"></div><span>Capture Trace ID</span></div></div>' +
    '<div class="fg" style="margin-top:14px"><div class="btn" id="hpcreate" style="' + (creating ? 'background:#026ec1' : '') + '">' + (creating ? '<i class="ci" style="font-size:14px;margin-right:6px;transform:rotate(' + Math.floor(t * 720) + 'deg)">&#x' + IC.loading + ';</i>Creating...' : 'Create') + '</div></div>';
}
function hpLive() {
  return '<div class="sec">' + ic('chevD', '', 'font-size:14px') + 'Probes</div>' +
    '<div class="hit" style="display:flex;align-items:center;gap:8px"><i class="ci" style="color:#3794ff;font-size:16px">&#x' + IC.camera + ';</i>' +
    '<span class="hitname">charge.ts:13</span><span style="margin-left:auto;display:flex;align-items:center;gap:5px;color:#73c991;font-size:12px">' +
    '<i class="ci" style="font-size:13px">&#x' + IC.pass + ';</i>Probe is live</span></div>' +
    '<div class="meta" style="padding:6px 14px">' + ic('watch', '', 'font-size:13px') + 'order.id, idempotencyKey · 0 of 2 hits</div>';
}
// "Same order ID, but two completely different idempotency keys"
function hpHits(t) {
  const rowHL = (on, col) => on ? 'background:' + col + ';box-shadow:inset 3px 0 0 ' + (col.startsWith('rgba(13') ? '#2ea043' : '#f14c4c') : '';
  const same = t >= HITS.same, diff = t >= HITS.diff;
  const card = (n, at0, key, att, time) => {
    const k = cl((t - at0) / .22);
    if (k <= 0) return '';
    return '<div class="hit" style="opacity:' + k + ';transform:translateY(' + (-10 * (1 - eOut(k))) + 'px)">' +
      '<div class="hithead"><i class="ci" style="color:#3794ff;font-size:16px">&#x' + IC.camera + ';</i><span class="hitname">charge.ts:13</span>' +
      '<span style="margin-left:auto;color:#9d9d9d;font-size:11px;font-weight:700">HIT ' + n + ' OF 2</span></div>' +
      '<div style="color:#9d9d9d;font-size:10px;font-weight:700;margin:2px 0 3px">WATCH EXPRESSIONS</div>' +
      '<div class="var" style="' + rowHL(same, 'rgba(13,188,121,.16)') + '"><span class="k">order.id</span><span class="v">"ord_8421"</span></div>' +
      '<div class="var" style="' + rowHL(diff, 'rgba(241,76,76,.18)') + '"><span class="k">idempotencyKey</span><span class="v">"' + key + '"</span></div>' +
      '<div class="var"><span class="k">attempt</span><span class="n">' + att + '</span></div>' +
      '<div class="meta">' + ic('clock', '', 'font-size:12px') + time + ' · production · checkout-api</div></div>';
  };
  return '<div style="display:flex;gap:8px;padding:8px;border-bottom:1px solid #2b2b2b;align-items:center"><div class="field ph" style="flex:1;height:24px;font-size:12px">' + ic('filter', '', 'font-size:13px;margin-right:6px') + 'Filter by file path</div><div class="field" style="height:24px;font-size:12px;width:86px">Recent ' + ic('chevD', '', 'font-size:13px;margin-left:auto') + '</div></div>' +
    '<div class="sec" style="border-top:0">' + ic('chevD', '', 'font-size:14px') + 'Snapshot hits</div>' +
    card(1, HITS.h1, '7f3c2a9e-41d0-4b8e-9c11-…', 1, '10:42:07 AM') + card(2, HITS.h2, 'b91e04d7-8a62-4c3f-b5e0-…', 2, '10:42:12 AM');
}
// VS Code foley: clicks, the menu, the two watch expressions typed, the probe going live, the hits
SFX.push([CUE.rightclick - .01, 'click.wav', -21], [SNAP.menuOpen + .01, 'tab.wav', -35], [SNAP.click - .01, 'click.wav', -21],
  [SNAP.t1, 'keytap.wav', -31], [SNAP.t1 + .18, 'keytap.wav', -32], [SNAP.t2, 'keytap.wav', -31], [SNAP.t2 + .2, 'keytap.wav', -32],
  [SNAP.create - .01, 'click.wav', -22], [SNAP.live, 'shutter.wav', -24], [SNAP.live + .02, 'correct.wav', -31]);
SFX.push([HITS.h1, 'ding.wav', -28], [HITS.h2, 'ding.wav', -27], [HITS.same + .02, 'focus-pop.wav', -30], [HITS.diff, 'denied.wav', -28]);
SFX.push([11.62, 'keys1.wav', -33], [12.47, 'key-press.mp3', -29], [12.6, 'scroll.wav', -32], [13.25, 'scroll.wav', -33]);
SFX.push([CUE.add + .02, 'key-press.mp3', -29], [CUE.add + .1, 'keys2.wav', -32], [CUE.redeploy + .05, 'keytap.wav', -30], [CUE.redeploy + .4, 'key-press.mp3', -28],
  [CUE.that - .02, 'reject.wav', -25]);

// ======== iPhone: the checkout and two bank SMS for the same order ========
const phone = IPhone({width: 470, y: 412});
function checkout(t, F) {
  const amtS = '₹50,000';
  // the total pulses once when Rahul says the amount
  const pu = P(t, CUE.fifty - .04, .42), pulse = 1 + .1 * Math.sin(Math.PI * cl(pu)) * (pu < 1 ? 1 : 0);
  const tap = CUE.unfortunately - .38;
  const pressed = t >= tap && t < tap + .12;
  const spin = t >= tap + .1;
  return F.statusBar('10:42') +
    '<div style="position:absolute;left:28px;right:28px;top:76px;display:flex;align-items:center;gap:12px;color:#007aff;font-size:19px"><span style="font-size:28px;line-height:0;margin-top:-4px">‹</span><span style="color:#000;font-weight:700;font-size:21px">Checkout</span></div>' +
    '<div style="position:absolute;left:22px;right:22px;top:132px;background:#fff;border-radius:22px;padding:22px 22px 18px;color:#000;box-shadow:0 1px 0 rgba(0,0,0,.04)">' +
    '<div style="color:#8e8e93;font-size:15px;font-weight:600;letter-spacing:.02em">ORDER #8421 · EXAMPLE</div>' +
    '<div style="display:flex;gap:14px;align-items:center;margin-top:16px">' +
    '<div style="width:64px;height:64px;border-radius:14px;background:linear-gradient(160deg,#3a3d46,#1c1d22);display:flex;align-items:center;justify-content:center">' +
    '<svg width="34" height="34" viewBox="0 0 34 34" fill="none" stroke="#e8e8ea" stroke-width="2.2" stroke-linecap="round"><path d="M10 6h14v12H10zM8 18h18M17 18v8M11 30h12M17 26v4"/></svg></div>' +
    '<div style="flex:1"><div style="font-size:19px;font-weight:600">Ergonomic Chair Pro</div><div style="color:#8e8e93;font-size:15px;margin-top:3px">Qty 1 · Graphite</div></div>' +
    '<div style="font-size:19px;font-weight:600">' + amtS + '</div></div>' +
    '<div style="height:1px;background:#e5e5ea;margin:18px 0 14px"></div>' +
    F.row('<span style="color:#8e8e93">Delivery</span>', '<span style="color:#34c759;font-weight:600">Free</span>', 'font-size:17px') +
    F.row('<span style="font-weight:700">Total</span>', '<span style="display:inline-block;font-weight:800;font-size:30px;letter-spacing:-.01em;transform-origin:100% 60%;transform:scale(' + pulse.toFixed(3) + ');color:' + (pu > 0 && pu < 1 ? '#0a62d0' : '#000') + '">' + amtS + '</span>', 'margin-top:12px;font-size:19px') + '</div>' +
    '<div style="position:absolute;left:22px;right:22px;top:470px;background:#fff;border-radius:22px;padding:18px 22px;display:flex;align-items:center;gap:14px;font-size:17px;color:#000">' +
    '<div style="width:46px;height:32px;border-radius:6px;background:linear-gradient(135deg,#2c3e70,#4b6cb7)"></div><div><div style="font-weight:600">Card ···· 4821</div><div style="color:#8e8e93;font-size:14px">Example card</div></div><span style="margin-left:auto;color:#c7c7cc;font-size:24px">›</span></div>' +
    '<div style="position:absolute;left:22px;right:22px;top:616px;height:66px;border-radius:18px;background:' + (pressed ? '#2c2c2e' : '#111113') + ';color:#fff;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:600;transform:scale(' + (pressed ? .97 : 1) + ')">' +
    (spin ? F.spinner(t, 13, '#fff') : 'Pay ' + amtS) + '</div>' +
    F.ripple(t, tap, F.SW / 2, 649) +
    '<div style="position:absolute;left:0;right:0;top:700px;text-align:center;color:#8e8e93;font-size:14px">Secured checkout · example store</div>';
}
function success(t, at0, F) {
  const k = S(t, at0, .35, eOut);
  return F.statusBar('10:42') + '<div style="position:absolute;left:0;right:0;top:372px;text-align:center;color:#000;opacity:' + k + ';transform:translateY(' + (12 * (1 - k)) + 'px)">' +
    '<div style="width:104px;height:104px;border-radius:52px;background:#34c759;margin:0 auto;display:flex;align-items:center;justify-content:center;transform:scale(' + mix(.6, 1, eOutBack(S(t, at0, .4, x => x))) + ')">' +
    '<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg></div>' +
    '<div style="font-size:27px;font-weight:700;margin-top:26px">Payment successful</div>' +
    '<div style="font-size:18px;color:#8e8e93;margin-top:8px">₹50,000 paid · Order #8421</div>' +
    '<div style="margin:34px 22px 0;background:#fff;border-radius:20px;padding:16px 22px;text-align:left;font-size:17px;line-height:30px">' +
    F.row('<span style="color:#8e8e93">Order</span>', '#8421') + F.row('<span style="color:#8e8e93">Paid with</span>', 'Card ···· 4821') + F.row('<span style="color:#8e8e93">Amount</span>', '<b>₹50,000</b>') + '</div></div>';
}
// "our app charges him twice": two debit SMS drop in on "charges" and "twice"
function notes(t, F) {
  const a = CUE.charges - .06, b = CUE.twice1 - .06;
  const sms = ref => F.banner(F.MESSAGES, 'AD-NOVABK', '₹50,000.00 debited from A/c XX4821 to Orbit Store. Order 8421. Ref ' + ref, 'now');
  let s = '';
  const k1 = S(t, a, .42, x => eOutBack(x, 1.15)), k2 = S(t, b, .42, x => eOutBack(x, 1.15));
  if (t >= a) s += '<div style="position:absolute;left:12px;right:12px;top:' + mix(-150, 66 + (t >= b ? 132 * k2 : 0), k1) + 'px">' + sms('418273') + '</div>';
  if (t >= b) s += '<div style="position:absolute;left:12px;right:12px;top:' + mix(-150, 66, k2) + 'px">' + sms('418291') + '</div>';
  return s;
}
SFX.push([CUE.charges - .05, 'notification.mp3', -27], [CUE.twice1 - .05, 'notification.mp3', -25], [CUE.twice1 - .02, 'impact-bass-1.mp3', -33],
  [CUE.unfortunately - .39, 'click-soft.mp3', -24], [CUE.unfortunately + .45, 'correct.wav', -30], [CUE.fifty - .03, 'coin.wav', -31]);
SFX.push([CUE.lakh - .1, 'cash.wav', -26], [CUE.lakh + .55, 'focus-pop.wav', -30]);

// ======== the HyperProbe plate, backed by Y Combinator (ycombinator.com/companies/hyperprobe) ========
const plate = Plate({mark: BRAND.mark, viewBox: BRAND.viewBox, name: BRAND.name, tileAt: 27.36, nameAt: CUE.hyperprobe - .04,
  backer: {label: 'Backed by', logo: 'media/y-combinator.png', name: 'Combinator'}});
const link = LinkBand({mark: BRAND.mark, viewBox: BRAND.viewBox, name: BRAND.name, logo: 'media/codex-white.png', label: 'MCP',
  scenes: ['prompt', 'agent'], from: 63.1, to: 70.72, drawAt: 63.2});

// ======== the retry, drawn: "my app went through properly, but timed out and retried with a new key" ========
const DT = {req1: CUE.basically - .05, ok1: CUE.went, resp1: CUE.properly - .1, timeout: CUE.timed, req2: CUE.retried - .08, ok2: CUE.newkey + .02};
SFX.push([DT.req1, 'tx-client-to-server.wav', -27], [DT.ok1, 'cash.wav', -25], [DT.ok1 + .02, 'ding.wav', -31],
  [DT.resp1, 'tx-server-to-client.wav', -30], [DT.timeout, 'error.mp3', -27], [DT.req2, 'tx-client-to-server.wav', -27],
  [DT.ok2, 'cash.wav', -24], [DT.ok2 + .05, 'denied.wav', -27]);
const APP = {x: 120, y: 470, w: 840, h: 104}, GW = {x: 120, y: 890, w: 840, h: 104};
const REQ = [[360, APP.y + APP.h], [360, GW.y]], RESP = [[720, GW.y], [720, APP.y + APP.h]];
const diag = Board(t => {
  const T = DT, D = Drawing;
  const app = t < T.timeout ? (t < T.req1 ? '<span style="color:#3fd26b">ready</span>' : '<span style="color:#e8e8ea">attempt 1 · waiting ' + Math.min(5, Math.max(0, (t - T.req1) * (5 / (T.timeout - T.req1)))).toFixed(1) + 's</span>')
    : t < T.req2 ? '<span style="color:#ff2a4a">attempt 1 · TIMEOUT 5000ms</span>' : '<span style="color:#e8e8ea">attempt 2 · new key</span>';
  const appLed = t >= T.timeout && t < T.req2 ? '#ff2a4a' : '#3fd26b';
  const nCh = (t >= T.ok1 ? 1 : 0) + (t >= T.ok2 ? 1 : 0);
  const gw = '<span style="color:' + (nCh === 2 ? '#ff2a4a' : '#e8e8ea') + '">charges for ord_8421: ' + nCh + '</span>';
  const flash = (t >= T.ok1 && t < T.ok1 + .3) || (t >= T.ok2 && t < T.ok2 + .3);
  let html = D.rack(APP.x, APP.y, APP.w, APP.h, 'CHECKOUT-API', appLed, app) + D.rack(GW.x, GW.y, GW.w, GW.h, 'PAYMENT GATEWAY', flash ? '#9cffb8' : '#3fd26b', gw);
  // wires
  const w1 = D.wire(REQ, S(t, T.req1 - .4, .4, eOut)), w2 = D.wire(RESP, S(t, T.resp1 - .3, .35, eOut));
  html += '<svg width="1080" height="1920" style="position:absolute;inset:0;overflow:visible">' + w1.svg + (t >= T.resp1 - .3 ? w2.svg : '') + '</svg>';
  // wire labels
  html += D.note(384, APP.y + APP.h + 22, 'REQUEST');
  if (t >= T.resp1 - .3) html += D.note(744, GW.y - 46, 'REPLY');
  // token 1: charge with key A
  const tk = (t0, d) => eInOut(P(t, t0, d));
  if (t >= T.req1 && t < T.ok1 + .15) { const p = w1.at(tk(T.req1, T.ok1 - T.req1 - .05)); html += D.token(p[0], p[1], 'charge · key 7f3c…', '#00857f'); }
  // reply crawls back and arrives too late
  if (t >= T.resp1 && t < T.req2) {
    const k = Math.min(.42, (t - T.resp1) * .32), p = w2.at(k), dead = t >= T.timeout;
    html += '<div style="opacity:' + (dead ? 1 - cl((t - T.timeout - .45) / .3) : 1) + '">' + D.token(p[0], p[1], '200 OK · ch_3QxKa', dead ? '#c81e43' : '#00857f') + '</div>';
    if (dead) { const kk = eOutBack(S(t, T.timeout, .22, x => x)); html += D.cross(p[0] + 120, p[1] - 44, kk); }
  }
  // token 2: the retry, a brand new key
  if (t >= T.req2 && t < T.ok2 + .15) { const p = w1.at(tk(T.req2, T.ok2 - T.req2 - .04)); html += D.token(p[0], p[1], 'charge · key b91e…', '#c81e43'); }
  // the gateway's charges, a real list
  const panelY = 1040, rows = [];
  if (t >= T.ok1) rows.push(['ch_3QxKa', 'key 7f3c…', '#00857f', T.ok1, false]);
  if (t >= T.ok2) rows.push(['ch_3QxLp', 'key b91e…', '#c81e43', T.ok2, true]);
  html += '<div style="position:absolute;left:120px;top:' + panelY + 'px;width:840px;height:' + (52 + 2 * 66 + 16) + 'px;border-radius:16px;background:#fff;border:1.5px solid #dcd8ce;box-shadow:0 14px 40px rgba(0,0,0,.16);overflow:hidden">' +
    '<div style="height:52px;background:#f4f2ec;border-bottom:1.5px solid #dcd8ce;display:flex;align-items:center;padding:0 22px;font-family:Plex;font-weight:700;font-size:21px;color:#5d5f66">GATEWAY · CHARGES · ORD_8421</div>';
  rows.forEach(([id, k, col, at0, dup], i) => {
    const a = S(t, at0, .25, eOut);
    html += '<div style="position:absolute;left:0;right:0;top:' + (60 + i * 66) + 'px;height:60px;display:flex;align-items:center;gap:30px;padding:0 22px 0 26px;font-family:Plex;font-weight:700;font-size:23px;color:#171922;opacity:' + a + ';transform:translateY(' + (10 * (1 - a)) + 'px);' + (dup ? 'background:#fde9ed;box-shadow:inset 5px 0 0 #e3264b' : 'background:#e3f8f7;box-shadow:inset 5px 0 0 #00b3ad') + '">' +
      '<span>' + id + '</span><span>₹50,000</span><span style="color:' + col + '">' + k + '</span><span style="margin-left:auto;color:' + col + '">captured</span></div>';
  });
  html += '</div>';
  return html;
});

// ======== Codex CLI 0.180.0 with HyperProbe's MCP server ========
const term = Terminal({title: 'checkout-api — zsh', shell: {dir: 'checkout-api', branch: 'main'},
  codex: {version: '0.180.0', model: 'GPT-6.3-Astra medium', dir: '~/code/checkout-api', cols: 58}});
const CMD = 'codex mcp add hyperprobe --env BACKEND_URL=https://app.hyperprobe.co -- npx -y @hyperprobe/mcp-server';
const T = {cmd0: 60.0, cmd1: 61.92, enter1: 62.0, added: 62.1, codex0: 62.26, codex1: 62.48, enter2: 62.56, tui: 62.7,
  send: SCORE.prompt[SCORE.prompt.length - 1].start + .12};
T.list = T.send + .6; T.listOk = T.list + .4;
T.probe = CUE.inspect; T.probeOk = T.probe + .42;
T.wait = CUE.runtime - .05; T.hits = T.wait + .5;
T.say = CUE.investigate; T.edit = CUE.without + .05; T.done = CUE.redeploying + .1;
SFX.push([T.enter1, 'key-press.mp3', -26], [T.added, 'pass.wav', -31], [T.enter2, 'key-press.mp3', -27],
  [T.send, 'key-press.mp3', -24], [T.listOk, 'tick.wav', -29], [T.probeOk, 'shutter.wav', -27], [T.hits, 'found.wav', -29],
  [T.hits + .25, 'ding.wav', -32], [T.edit, 'write.wav', -26], [T.edit + .12, 'tiny.wav', -30], [T.done, 'correct.wav', -28]);
// Rahul reads the prompt aloud while Codex types it (the S view); one keystroke per character
const PROMPT_TEXT = 'Can you use HyperProbe\'s MCP to check why this customer was charged twice and suggest a fix?';
Typing.prompt(SCORE.prompt, PROMPT_TEXT);
Typing.text(CMD, T.cmd0, T.cmd1);
Typing.text('codex', T.codex0, T.codex1);
function mcpState(t, X) {
  let s = '';
  const n = typed(t, T.cmd0, T.cmd1, CMD.length);
  s += X.R(X.prompt + esc(CMD.slice(0, n)) + (t < T.enter1 ? X.cursor(t) : ''));
  if (t >= T.added) s += X.R('Added global MCP server \'hyperprobe\'.');
  if (t >= T.added) { const m = typed(t, T.codex0, T.codex1, 5); s += X.R(X.prompt + 'codex'.slice(0, m) + (t < T.enter2 ? X.cursor(t) : '')); }
  if (t >= T.tui) s = X.header() + X.R('') + X.R('') + X.inputBand(t, '') + X.footer();
  return {title: t < T.tui ? 'checkout-api — zsh' : 'checkout-api — codex', html: s};
}
function promptState(t, X) {
  const p = Typing.shown(t, SCORE.prompt, PROMPT_TEXT);
  const html = t < T.send
    ? X.header() + X.R('') + X.R('  <span class="dim">Tip: ask Codex to use an MCP tool by name.</span>') + X.R('') + X.inputBand(t, p) + X.footer()
    : X.header() + X.userBand(PROMPT_TEXT) + X.R('') + X.working(t, T.send) + X.inputBand(t, '') + X.footer();
  return {title: 'checkout-api — codex', html};
}
// "my Codex agent can inspect actual runtime variables and investigate the issue for me"
function agentState(t, X) {
  let s = X.header() + X.userBand(PROMPT_TEXT) + X.R('');
  s += X.called(t, T.list, T.listOk, 'hyperprobe', 'list_services', '{}', '<span class="dim">checkout-api · production · 2 agents live</span>');
  s += X.called(t, T.probe, T.probeOk, 'hyperprobe', 'create_probe', '{"uiFilePath":"/Users/rahul/code/checkout-api/src/payments/charge.ts","uiLineNumber":13,"hitLimit":2,"watchExpressions":["order.id","idempotencyKey"]}',
    '<span class="dim">prb_7Kq2 · snapshot ·</span> <span class="grn">LIVE</span>');
  s += X.called(t, T.wait, T.hits, 'hyperprobe', 'wait_for_snapshot', '{"probeId":"prb_7Kq2"}');
  if (t >= T.hits) {
    s += X.H('    <span class="dim">hit 1</span>  order.id <span class="grn">ord_8421</span>  key <span class="red">7f3c2a9e…</span>');
    if (t >= T.hits + .25) s += X.H('    <span class="dim">hit 2</span>  order.id <span class="grn">ord_8421</span>  key <span class="red">b91e04d7…</span>');
  }
  if (t >= T.say) {
    const msg = 'Same order, two keys. charge.ts:11 creates a new randomUUID() on every retry, so the gateway treats attempt 2 as a new payment.';
    const n = typed(t, T.say, T.say + 1.05, msg.length);
    s += X.R('') + X.R('<span class="wht">•</span> ' + esc(msg.slice(0, n)).replace('randomUUID()', '<span class="lblue">randomUUID()</span>'));
  }
  if (t >= T.edit) {
    s += X.R('') + X.R('<span class="grn b">•</span> <span class="b">Edited</span> src/payments/charge.ts (<span class="grn">+1</span> <span class="red">-1</span>)');
    if (t >= T.edit + .12) s += X.R('<span class="dred">   11 <span class="red">-</span>   ' + codeHTML(CODE.oldKey).replace(/^(<span[^>]*>)\s{4}/, '$1') + '</span>');
    if (t >= T.edit + .2) s += X.R('<span class="dgrn">    9 <span class="grn">+</span> ' + codeHTML(CODE.fixKey) + '</span>');
  }
  if (t >= T.done) s += X.R('') + X.R('  <span class="dim">Worked for 41s • 10:44 AM</span>');
  return {title: 'checkout-api — codex', html: s + X.inputBand(t, '') + X.footer()};
}

// ======== logo pops on first mention ========
LogoPop({src: 'media/vscode.svg', at: CUE.vscode1, scenes: ['snapshot'], fadeIn: .22, hold: .78, fadeOut: .25, from: .7,
  style: {width: '150px', height: '150px', left: '465px', top: '600px'}, filter: 'drop-shadow(0 18px 30px rgba(0,0,0,.45))',
  sound: ['popout.wav', -.03, -27]});
LogoPop({src: 'media/codex-white.png', at: CUE.codex1, scenes: ['mcp', 'prompt'], fadeIn: .2, outAt: 63.02, fadeOut: .2, from: .82,
  style: {width: '480px', left: '300px', top: '760px'}, anchor: {part: term, fx: .5, fy: .45, dx: -240, dy: -58},
  sound: ['focus-pop.wav', -.02, -25]});

// ======== "And that is ₹1 lakh!": the total over Rahul's face ========
Callout({from: 8.3, to: 10.0, lines: [
  {text: '₹50,000 × 2', y: 1392, size: 46, weight: 700, color: '#ffffffe6', ls: -1, rise: 14},
  {text: '₹1,00,000', y: 1512, size: 156, weight: 800, color: '#ffffff', ls: -3, punch: CUE.lakh}]});

// ======== which state each scene name shows ========
scene('checkout', phone, (t, F) => { const ok = CUE.unfortunately + .45; return (t < ok ? checkout(t, F) : success(t, ok, F)) + notes(t, F); });
scene('logs', vs, t => ({cur: 13, panel: {h: 268, html: termLogs(t, vs.E)}}));
scene('redeploy', vs, (t, E) => {
  const tEnter = CUE.add + .02;
  const s = t >= tEnter ? {cur: 11, insert: {index: 11, tokens: CODE.consoleLog, from: tEnter + .06, to: tEnter + .82}} : {cur: 11, caret: [11, E.lineLen(11)]};
  if (t >= CUE.redeploy) s.panel = {h: 236, html: termDeploy(t, E)};
  s.stamp = P(t, CUE.that - .03, .22);          // the wrong-button stamp on "just to check that?"
  return s;
});
scene('site', plate, null);
scene('snapshot', vs, t => ({
  cur: 13, caret: t >= CUE.rightclick ? [13, 19] : null, glyph: t >= SNAP.live ? {line: 13, color: '#89d185'} : null,
  side: t >= SNAP.form ? {w: 262, html: t >= SNAP.live ? hpLive(t) : hpForm(t)} : null,
  menu: {at: {line: 13, col: 19}, open: SNAP.menuOpen, subOpen: SNAP.subOpen, click: SNAP.click, choose: 1},
  pointer: {showAt: 35.1, start: [720, 860], presses: [[CUE.rightclick, .09], [SNAP.click, .08], [SNAP.create, .08]],
    path: [[35.42, CUE.rightclick - .05, 'click'], [36.62, 37.2, 'item'], [37.58, 38.12, 'choice'], [SNAP.t2e - .3, SNAP.create - .06, '#hpcreate']]},
}));
scene('hits', vs, t => ({cur: 13, glyph: {line: 13, color: t >= HITS.h2 ? '#f08c3a' : '#89d185'}, side: {w: 330, html: hpHits(t)}}),
  {at: 48.06, part: diag, state: null, fade: 5 / 30});    // hands over to the retry diagram on "basically"
scene('mcp', term, mcpState);
scene('prompt', term, promptState);
scene('agent', term, agentState);
