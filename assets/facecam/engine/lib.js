// Facecam engine helpers. Every value on screen is a pure function of time.
// Loaded after score.js (SCORE, EDIT) and code.js (CODE), before the components and scenes.js.
const cl = x => Math.min(1, Math.max(0, x));
const mix = (a, b, p) => a + (b - a) * p;
const smooth = p => (p = cl(p), p * p * (3 - 2 * p));
const eOut = p => (p = cl(p), 1 - Math.pow(1 - p, 3));
const eIn = p => (p = cl(p), p * p * p);
const eInOut = p => (p = cl(p), p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const eOutQuint = p => (p = cl(p), 1 - Math.pow(1 - p, 5));
const eOutBack = (p, s = 1.4) => (p = cl(p), 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2));
function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = t => ((ax * t + bx) * t + cx) * t, sy = t => ((ay * t + by) * t + cy) * t;
  const dx = t => (3 * ax * t + 2 * bx) * t + cx;
  return p => {
    p = cl(p); let t = p;
    for (let i = 0; i < 8; i++) { const e = sx(t) - p, d = dx(t); if (Math.abs(e) < 1e-6 || Math.abs(d) < 1e-6) break; t -= e / d; }
    return sy(cl(t));
  };
}
// The face move. Fast through the middle, a long soft landing.
const morphEase = bezier(.72, 0, .16, 1);
const P = (t, a, d) => cl((t - a) / d);                  // linear progress
const S = (t, a, d, f = smooth) => f(P(t, a, d));       // eased progress
const win = (t, a, b) => t >= a && t < b;
const rnd = i => { const a = Math.sin(i * 153.35 + 4.12) * 8273.3; return a - Math.floor(a); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---- the clock: named word onsets from edit.json -> cues, compiled by score.py ----
const CUE = SCORE.cues;
function cue(name) {
  if (!Object.prototype.hasOwnProperty.call(CUE, name)) throw Error('Unknown cue "' + name + '". Add it to edit.json cues. Known: ' + Object.keys(CUE).join(', '));
  return CUE[name];
}
// Time expressions in edit.json: 12.5, "lakh", "ifyou-0.02", "insert+0.16+0.6".
// Evaluated left to right, so they give the same doubles as the JS they replace.
function at(x) {
  if (typeof x === 'number') return x;
  const m = String(x).replace(/\s+/g, '').match(/^([A-Za-z_][\w]*)((?:[+-]\d*\.?\d+)*)$/);
  if (!m) throw Error('Bad time expression "' + x + '". Use a number, a cue name or cue+0.12-0.03.');
  let v = cue(m[1]);
  for (const [, sign, num] of m[2].matchAll(/([+-])(\d*\.?\d+)/g)) v = sign === '+' ? v + parseFloat(num) : v - parseFloat(num);
  return v;
}
const BRAND = EDIT.brand || null;                      // {name, mark: [svg paths], viewBox}

// ---- sound: [time, file in media/sfx, peak dBFS or 'xGAIN'] collected from every part ----
const SFX = [];
const sfx = (t, file, level) => SFX.push([t, file, level]);

// ---- typing: one real laptop keystroke per visible character (Rahul's rule) ----
// Six letter keys and two space-bar strokes, never the same key twice in a row, levels
// varied by ±1.5 dB, ±6 ms looseness, never closer than 64 ms (50 ms for a space).
// Components call Typing.text / Typing.prompt at load; the compositor flushes once.
const Typing = (() => {
  const KEYS = ['laptop-key-01.wav', 'laptop-key-02.wav', 'laptop-key-03.wav', 'laptop-key-04.wav', 'laptop-key-05.wav', 'laptop-key-06.wav'];
  const SPACES = ['laptop-space-01.wav', 'laptop-space-02.wav'];
  let lastKey = -1, seed = 7, done = false;
  const nextRnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const CAND = [];
  const stroke = (t, ch) => CAND.push([t, ch]);
  // characters typed evenly from a to b
  function text(s, a, b) { for (let j = 0; j < s.length; j++) stroke(a + (b - a) * j / s.length + .004, s[j]); }
  // a prompt read aloud: each spoken word's characters land across that word
  function prompt(words, full) {
    let pos = 0;
    for (const w of words) {
      const wtxt = w.word.replace(/^"|"$/g, '');
      const i = full.indexOf(wtxt.replace(/[?"]/g, ''), pos);
      const start = w.start - .05, dur = Math.max(.12, Math.min(.5, w.end - w.start));
      for (let j = 0; j < wtxt.length; j++) stroke(start + dur * j / wtxt.length + .004, wtxt[j]);
      pos = i + wtxt.length;
      if (full[pos] === ' ') stroke(start + dur + .004, ' ');
    }
  }
  // what is visible of a read-aloud prompt at time t
  function shown(t, words, full) {
    let n = 0, pos = 0;
    for (const w of words) {
      const wtxt = w.word.replace(/^"|"$/g, '');
      const i = full.indexOf(wtxt.replace(/[?"]/g, ''), pos);
      const start = w.start - .05, dur = Math.max(.12, Math.min(.5, w.end - w.start));
      if (t < start) break;
      const k = cl((t - start) / dur);
      n = i + Math.ceil(wtxt.length * k);
      pos = i + wtxt.length;
      if (k >= 1) n = pos + 1;
    }
    return full.slice(0, Math.min(full.length, n));
  }
  function flush() {
    if (done) return;
    done = true;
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
  return {stroke, text, prompt, shown, flush};
})();

// ---- scenes: the demo behind the face, keyed by the scene names in edit.json modes ----
const SCENES = {}, PARTS = [], TICKERS = [], CALLOUTS = [];
function part(o) { PARTS.push(o); return o; }               // a component with a box
// scene('logs', vs, state) shows component vs with state while that scene is on screen.
// then: {at, part, state, fade} hands over to a second component, e.g. a diagram.
function scene(name, comp, state, then) {
  if (SCENES[name]) throw Error('Scene "' + name + '" is registered twice in scenes.js');
  SCENES[name] = {comp, state, then: then || null};
}

// ---- VS Code icons (Codicons 0.0.46) and file icons (Seti) ----
const IC = {files:'eaf0',search:'ea6d',scm:'ea68',debug:'eb91',ext:'eae6',account:'eb99',gear:'eb51',remote:'eb3a',branch:'ec6f',
  error:'ea87',warning:'ea6c',bell:'eaa2',chevR:'eab6',chevD:'eab4',method:'ea8c',close:'ea76',lsl:'ebf3',lp:'ebf2',lsroff:'ec00',
  layout:'ebeb',camera:'eada',pass:'ebb3',loading:'eb19',signout:'ea6e',info:'ea74',add:'ea60',listflat:'eb84',watch:'eb7c',
  trash:'ea81',refresh:'eb37',filter:'eaf1',ellipsis:'ea7c',terminal:'ea85',sync:'ea77',split:'eb56',check:'eab2',
  kebab:'eb10',clearall:'eabf',maxi:'eab7',sparkle:'ec10',clock:'ea82'};
const ic = (k, cls = '', st = '') => '<i class="ci ' + cls + '" style="' + st + '">&#x' + IC[k] + ';</i>';
const SETI = {ts:['e099','#519aba'], json:['e055','#cbcb41'], cfg:['e019','#6d8086'], file:['e023','#d4d7d6'], md:['e060','#519aba'], sh:['e089','#8dc149']};
const seti = k => '<i class="seti" style="color:' + SETI[k][1] + '">&#x' + SETI[k][0] + ';</i>';
// macOS arrow pointer
const POINTER = '<svg width="34" height="50" viewBox="0 0 17 25"><path d="M1.5 1.5v18.2l4.6-4.4 3 7.1 3.1-1.3-3-6.9h6.4z" fill="#000" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg>';
function el(tag, cls, parent, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  if (parent) parent.appendChild(e);
  return e;
}
function css(e, o) { for (const k in o) e.style[k] = o[k]; return e; }
// Code tokens from code.js ([text, colour] pairs), cut at `upto` characters.
function codeHTML(tokens, upto = Infinity) {
  let n = 0, out = '';
  for (const [s, c] of tokens) {
    if (n >= upto) break;
    const take = s.slice(0, Math.max(0, upto - n));
    n += s.length;
    const col = c && c.toUpperCase() === '#D4D4D4' ? '#CCCCCC' : c;
    out += '<span style="color:' + col + '">' + esc(take) + '</span>';
  }
  return out;
}
const tokLen = toks => toks.reduce((a, [s]) => a + s.length, 0);
// Typed text: how many characters are visible at time t when typing n chars from a to b.
const typed = (t, a, b, n) => t < a ? 0 : t >= b ? n : Math.floor(n * (t - a) / (b - a));
