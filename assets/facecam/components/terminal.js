// A macOS terminal window, with the Codex CLI TUI as a built-in flavour. Layout, colours and
// wording of the Codex parts follow the official splash (openai/codex .github/codex-cli-splash.png)
// and the TUI source: "• Called server.tool(args)" with the args dim and the result under "  └ ".
// The window sits above the circle in C (props.rect) and above Rahul in S (props.bottomRect),
// and moves between the two with the face morph. Rows fill from the top and scroll once full.
// A state is a function (t, T) => ({title, html}); T holds the row and Codex helpers below.
// Keystrokes: call Typing.text(cmd, from, to) or Typing.prompt(words, text) at load time.
function Terminal(props) {
  const p = Object.assign({rect: {x: 40, y: 420, w: 1000, h: 910}, bottomRect: {x: 40, y: 420, w: 1000, h: 520}, title: '',
    shell: {dir: 'project', branch: 'main'}, codex: {version: '0.180.0', model: 'GPT-6.3-Astra medium', dir: '~/code/project', cols: 58}}, props);
  const box = el('div', 'win term-win', document.getElementById('scenes'));
  css(box, {position: 'absolute'});
  const tt = el('div', 'tt', box, '<div class="lights"><i></i><i></i><i></i></div><span class="ttl">' + esc(p.title) + '</span>');
  const body = el('div', 'body', box);
  const rows = el('div', 'rows', body);
  const ttl = tt.querySelector('.ttl');
  const C_RECT = p.rect, S_RECT = p.bottomRect;
  const R = (h, cls = '') => '<div class="r ' + cls + '">' + (h || '&nbsp;') + '</div>';
  const H = (h, cls = '') => '<div class="r hang ' + cls + '">' + h + '</div>';
  const cursor = t => (Math.floor(t * 1000 / 530) % 2 === 0 ? '<span style="background:#f2f2fa;color:#10101c">&nbsp;</span>' : '&nbsp;');
  const cx = p.codex;
  const T = {
    R, H, cursor,
    prompt: '<span class="grn b">➜</span>  <span class="lblue b">' + esc(p.shell.dir) + '</span> <span class="blue">git:(</span><span class="red">' + esc(p.shell.branch) + '</span><span class="blue">)</span> ',
    // ---- Codex CLI ----
    header: () => R('  <span class="blue b">&gt;_</span> <span class="b">OpenAI Codex</span> <span class="dim">(v' + esc(cx.version) + ')</span>') + R('     <span class="dim">' + esc(cx.dir) + '</span>') + R(''),
    footer: () => R('  <span class="ylw">' + esc(cx.model) + '</span> <span class="dim">·</span> <span class="ylw">' + esc(cx.dir) + '</span>') + R('  <span class="wht">←</span> <span class="dim">for agents ·</span> <span class="wht">?</span> <span class="dim">for shortcuts</span>'),
    userBand: s => '<div class="band">' + R('<span class="dim">›</span> ' + esc(s)) + '</div>',
    inputBand: (t, s) => {
      const on = Math.floor(t * 1000 / 530) % 2 === 0;
      const empty = (on ? '<span style="background:#f2f2fa;color:#2c2c37">A</span>' : '<span class="dim">A</span>') + '<span class="dim">sk Codex to do anything</span>';
      return '<div class="inband">' + R('<span class="wht">›</span> ' + (s ? esc(s) + cursor(t) : empty)) + '</div>';
    },
    working: (t, a) => { const s0 = Math.floor(Math.max(0, t - a)); return R('<span class="dim">•</span> <span class="b" style="background:linear-gradient(90deg,#81818c,#f2f2fa,#81818c);background-size:200% 100%;background-position:' + (-(t * 120) % 200) + '% 0;-webkit-background-clip:text;color:transparent">Working</span> <span class="dim">(' + s0 + 's • esc to interrupt)</span>') + R(''); },
    // An MCP tool call, as the TUI prints it: on the header line when it fits, otherwise
    // under "  └ " with a four-space hanging indent. The result follows once it returns.
    called: (t, a, okAt, server, tool, args, result) => {
      if (t < a) return '';
      const done = t >= okAt;
      const spin = '⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏'[Math.floor(t * 12) % 10];
      const head = (done ? '<span class="grn b">•</span>' : '<span class="dim">' + spin + '</span>') + ' <span class="b">' + (done ? 'Called' : 'Calling') + '</span>';
      const call = '<span class="blue">' + esc(server) + '</span>.<span class="blue">' + esc(tool) + '</span>(<span class="dim">' + esc(args) + '</span>)';
      const inline = ('• Called ' + server + '.' + tool + '(' + args + ')').length <= cx.cols;
      let s = inline ? H(head + ' ' + call) : R(head) + H('  <span class="dim">└</span> ' + call);
      if (done && result) s += H((inline ? '  <span class="dim">└</span> ' : '    ') + result);
      return s;
    },
  };
  let key = '';
  function update(state, t, ctx) {
    // C or F: the window above the circle. S: the top half. Morphs move it with the face.
    let rect = ctx.mode === 'S' ? S_RECT : C_RECT;
    if (ctx.to === 'S' || ctx.from === 'S') {
      const a = ctx.from === 'S' ? S_RECT : C_RECT, b = ctx.to === 'S' ? S_RECT : C_RECT;
      rect = {}; for (const k of ['x', 'y', 'w', 'h']) rect[k] = mix(a[k], b[k], ctx.p);
    }
    css(box, {left: rect.x + 'px', top: rect.y + 'px', width: rect.w + 'px', height: rect.h + 'px'});
    const s = state(t, T);
    ttl.textContent = s.title;
    if (s.html !== key) { rows.innerHTML = s.html; key = s.html; }
    // a terminal fills from the top and scrolls once it is full
    const over = rows.offsetHeight - body.clientHeight;
    rows.style.transform = over > 0 ? 'translateY(' + (-over) + 'px)' : 'none';
  }
  function show(on) { box.style.display = on ? 'block' : 'none'; }
  show(false);
  return part({box, update, show, T, C_RECT, S_RECT});
}
