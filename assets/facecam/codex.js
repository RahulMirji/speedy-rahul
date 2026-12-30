// Codex CLI 0.180.0 in a macOS terminal. Layout, colours and wording follow the official
// splash (openai/codex .github/codex-cli-splash.png) and the TUI source: "• Called
// server.tool(args)" with the args dim and the result under "  └ ".
const CODEX = (() => {
  const box = el('div', 'win term-win', document.getElementById('scenes'));
  css(box, {position: 'absolute'});
  const tt = el('div', 'tt', box, '<div class="lights"><i></i><i></i><i></i></div><span id="ttl">checkout-api — zsh</span>');
  const body = el('div', 'body', box);
  const rows = el('div', 'rows', body);
  const ttl = tt.querySelector('#ttl');
  const C_RECT = {x: 40, y: 420, w: 1000, h: 910}, S_RECT = {x: 40, y: 420, w: 1000, h: 520};
  const PROMPT = '<span class="grn b">➜</span>  <span class="lblue b">checkout-api</span> <span class="blue">git:(</span><span class="red">main</span><span class="blue">)</span> ';
  const CMD = 'codex mcp add hyperprobe --env BACKEND_URL=https://app.hyperprobe.co -- npx -y @hyperprobe/mcp-server';
  const T = {cmd0: 60.0, cmd1: 61.92, enter1: 62.0, added: 62.1, codex0: 62.26, codex1: 62.48, enter2: 62.56, tui: 62.7,
    send: SCORE.prompt[SCORE.prompt.length - 1].start + .12};
  T.list = T.send + .6; T.listOk = T.list + .4;
  T.probe = CUE.inspect; T.probeOk = T.probe + .42;
  T.wait = CUE.runtime - .05; T.hits = T.wait + .5;
  T.say = CUE.investigate; T.edit = CUE.without + .05; T.done = CUE.redeploying + .1;
  SFX.push([T.enter1, 'key-press.mp3', -26], [T.added, 'pass.wav', -31],
    [T.enter2, 'key-press.mp3', -27], [CUE.codex1 - .02, 'focus-pop.wav', -25],
    [T.send, 'key-press.mp3', -24], [T.listOk, 'tick.wav', -29], [T.probeOk, 'shutter.wav', -27], [T.hits, 'found.wav', -29],
    [T.hits + .25, 'ding.wav', -32], [T.edit, 'write.wav', -26], [T.edit + .12, 'tiny.wav', -30], [T.done, 'correct.wav', -28]);
  // prompt typing follows Rahul's own words
  const PW = SCORE.prompt;
  const PROMPT_TEXT = 'Can you use HyperProbe\'s MCP to check why this customer was charged twice and suggest a fix?';
  function typedPrompt(t) {
    let n = 0, pos = 0;
    for (const w of PW) {
      const wtxt = w.word.replace(/^"|"$/g, '');
      const i = PROMPT_TEXT.indexOf(wtxt.replace(/[?"]/g, ''), pos);
      const start = w.start - .05, dur = Math.max(.12, Math.min(.5, w.end - w.start));
      if (t < start) break;
      const k = cl((t - start) / dur);
      n = i + Math.ceil(wtxt.length * k);
      pos = i + wtxt.length;
      if (k >= 1) n = pos + 1;
    }
    return PROMPT_TEXT.slice(0, Math.min(PROMPT_TEXT.length, n));
  }
  // ---- one real keystroke per character, at the moment it lands on screen ----
  // Six letter keys and two space-bar strokes from one laptop recording, never the same
  // key twice in a row, levels varied by ±1.5 dB like real fingers.
  const KEYS = ['laptop-key-01.wav', 'laptop-key-02.wav', 'laptop-key-03.wav', 'laptop-key-04.wav', 'laptop-key-05.wav', 'laptop-key-06.wav'];
  const SPACES = ['laptop-space-01.wav', 'laptop-space-02.wav'];
  let lastKey = -1, seed = 7;
  const nextRnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const CAND = [];
  function stroke(t, ch) { CAND.push([t, ch]); }
  // A real fast typist lands about 14 keys a second. Keep the strokes that line up with the
  // letters appearing, never closer than 64 ms, with a few ms of human looseness.
  function flushStrokes() {
    CAND.sort((a, b) => a[0] - b[0]);
    let last = -1;
    for (const [t, ch] of CAND) {
      const gap = ch === ' ' ? .05 : .064;
      if (t - last < gap) continue;
      last = t;
      const tt = t + (nextRnd() - .5) * .012;
      if (ch === ' ') { SFX.push([tt, SPACES[nextRnd() < .5 ? 0 : 1], -30.5 + nextRnd() * 1.5]); continue; }
      let k; do { k = Math.floor(nextRnd() * KEYS.length); } while (k === lastKey);
      lastKey = k;
      SFX.push([tt, KEYS[k], -32 + nextRnd() * 3 - 1.5]);
    }
  }
  // the prompt: characters reveal word by word with Rahul's voice (see typedPrompt)
  (() => {
    let pos = 0;
    for (const w of PW) {
      const wtxt = w.word.replace(/^"|"$/g, '');
      const i = PROMPT_TEXT.indexOf(wtxt.replace(/[?"]/g, ''), pos);
      const start = w.start - .05, dur = Math.max(.12, Math.min(.5, w.end - w.start));
      for (let j = 0; j < wtxt.length; j++) stroke(start + dur * j / wtxt.length + .004, wtxt[j]);
      pos = i + wtxt.length;
      if (PROMPT_TEXT[pos] === ' ') stroke(start + dur + .004, ' ');
    }
  })();
  // the two shell commands typed in the same terminal
  for (let j = 0; j < CMD.length; j++) stroke(T.cmd0 + (T.cmd1 - T.cmd0) * j / CMD.length + .004, CMD[j]);
  for (let j = 0; j < 5; j++) stroke(T.codex0 + (T.codex1 - T.codex0) * j / 5 + .004, 'codex'[j]);
  flushStrokes();
  const R = (h, cls = '') => '<div class="r ' + cls + '">' + (h || '&nbsp;') + '</div>';
  const cursor = t => (Math.floor(t * 1000 / 530) % 2 === 0 ? '<span style="background:#f2f2fa;color:#10101c">&nbsp;</span>' : '&nbsp;');
  const header = () => R('  <span class="blue b">&gt;_</span> <span class="b">OpenAI Codex</span> <span class="dim">(v0.180.0)</span>') + R('     <span class="dim">~/code/checkout-api</span>') + R('');
  const footer = () => R('  <span class="ylw">GPT-6.3-Astra medium</span> <span class="dim">·</span> <span class="ylw">~/code/checkout-api</span>') + R('  <span class="wht">←</span> <span class="dim">for agents ·</span> <span class="wht">?</span> <span class="dim">for shortcuts</span>');
  // As the TUI does it: the invocation sits on the header line when it fits,
  // otherwise under "  └ " with a four-space hanging indent. Results follow.
  const COLS = 58;
  const H = (h, cls = '') => '<div class="r hang ' + cls + '">' + h + '</div>';
  const called = (t, at, okAt, inv, args, result) => {
    if (t < at) return '';
    const done = t >= okAt;
    const spin = '⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏'[Math.floor(t * 12) % 10];
    const head = (done ? '<span class="grn b">•</span>' : '<span class="dim">' + spin + '</span>') + ' <span class="b">' + (done ? 'Called' : 'Calling') + '</span>';
    const call = '<span class="blue">hyperprobe</span>.<span class="blue">' + inv + '</span>(<span class="dim">' + esc(args) + '</span>)';
    const inline = ('• Called hyperprobe.' + inv + '(' + args + ')').length <= COLS;
    let s = inline ? H(head + ' ' + call) : R(head) + H('  <span class="dim">└</span> ' + call);
    if (done && result) s += H((inline ? '  <span class="dim">└</span> ' : '    ') + result);
    return s;
  };
  function lines(scene, t) {
    if (scene === 'mcp') {
      let s = '';
      const n = typed(t, T.cmd0, T.cmd1, CMD.length);
      s += R(PROMPT + esc(CMD.slice(0, n)) + (t < T.enter1 ? cursor(t) : ''));
      if (t >= T.added) s += R('Added global MCP server \'hyperprobe\'.');
      if (t >= T.added) { const m = typed(t, T.codex0, T.codex1, 5); s += R(PROMPT + 'codex'.slice(0, m) + (t < T.enter2 ? cursor(t) : '')); }
      if (t >= T.tui) s = header() + R('') + R('') + inputBand(t, '') + footer();
      return s;
    }
    if (scene === 'prompt') {
      const p = typedPrompt(t);
      if (t < T.send) return header() + R('') + R('  <span class="dim">Tip: ask Codex to use an MCP tool by name.</span>') + R('') + inputBand(t, p) + footer();
      return header() + userBand(PROMPT_TEXT) + R('') + working(t, T.send) + inputBand(t, '') + footer();
    }
    // agent
    let s = header() + userBand(PROMPT_TEXT) + R('');
    s += called(t, T.list, T.listOk, 'list_services', '{}', '<span class="dim">checkout-api · production · 2 agents live</span>');
    s += called(t, T.probe, T.probeOk, 'create_probe', '{"uiFilePath":"/Users/rahul/code/checkout-api/src/payments/charge.ts","uiLineNumber":13,"hitLimit":2,"watchExpressions":["order.id","idempotencyKey"]}',
      '<span class="dim">prb_7Kq2 · snapshot ·</span> <span class="grn">LIVE</span>');
    s += called(t, T.wait, T.hits, 'wait_for_snapshot', '{"probeId":"prb_7Kq2"}');
    if (t >= T.hits) {
      s += H('    <span class="dim">hit 1</span>  order.id <span class="grn">ord_8421</span>  key <span class="red">7f3c2a9e…</span>');
      if (t >= T.hits + .25) s += H('    <span class="dim">hit 2</span>  order.id <span class="grn">ord_8421</span>  key <span class="red">b91e04d7…</span>');
    }
    if (t >= T.say) {
      const msg = 'Same order, two keys. charge.ts:11 creates a new randomUUID() on every retry, so the gateway treats attempt 2 as a new payment.';
      const n = typed(t, T.say, T.say + 1.05, msg.length);
      s += R('') + R('<span class="wht">•</span> ' + esc(msg.slice(0, n)).replace('randomUUID()', '<span class="lblue">randomUUID()</span>'));
    }
    if (t >= T.edit) {
      s += R('') + R('<span class="grn b">•</span> <span class="b">Edited</span> src/payments/charge.ts (<span class="grn">+1</span> <span class="red">-1</span>)');
      if (t >= T.edit + .12) s += R('<span class="dred">   11 <span class="red">-</span>   ' + codeHTML(CODE.oldKey).replace(/^(<span[^>]*>)\s{4}/, '$1') + '</span>');
      if (t >= T.edit + .2) s += R('<span class="dgrn">    9 <span class="grn">+</span> ' + codeHTML(CODE.fixKey) + '</span>');
    }
    if (t >= T.done) s += R('') + R('  <span class="dim">Worked for 41s • 10:44 AM</span>');
    return s + inputBand(t, '') + footer();
  }
  const userBand = p => '<div class="band">' + R('<span class="dim">›</span> ' + esc(p)) + '</div>';
  const inputBand = (t, p) => {
    const on = Math.floor(t * 1000 / 530) % 2 === 0;
    const empty = (on ? '<span style="background:#f2f2fa;color:#2c2c37">A</span>' : '<span class="dim">A</span>') + '<span class="dim">sk Codex to do anything</span>';
    return '<div class="inband">' + R('<span class="wht">›</span> ' + (p ? esc(p) + cursor(t) : empty)) + '</div>';
  };
  const working = (t, at) => { const s0 = Math.floor(Math.max(0, t - at)); return R('<span class="dim">•</span> <span class="b" style="background:linear-gradient(90deg,#81818c,#f2f2fa,#81818c);background-size:200% 100%;background-position:' + (-(t * 120) % 200) + '% 0;-webkit-background-clip:text;color:transparent">Working</span> <span class="dim">(' + s0 + 's • esc to interrupt)</span>') + R(''); };
  let key = '';
  function update(scene, t, rect) {
    css(box, {left: rect.x + 'px', top: rect.y + 'px', width: rect.w + 'px', height: rect.h + 'px'});
    ttl.textContent = scene === 'mcp' && t < T.tui ? 'checkout-api — zsh' : 'checkout-api — codex';
    const html = lines(scene, t);
    if (html !== key) { rows.innerHTML = html; key = html; }
    // a terminal fills from the top and scrolls once it is full
    const over = rows.offsetHeight - body.clientHeight;
    rows.style.transform = over > 0 ? 'translateY(' + (-over) + 'px)' : 'none';
  }
  function show(on) { box.style.display = on ? 'block' : 'none'; }
  show(false);
  return {box, update, show, C_RECT, S_RECT, T};
})();
