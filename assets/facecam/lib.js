// Shared helpers. Every value on screen is a pure function of time.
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
const CUE = SCORE.cues;
const SFX = [];   // [time, file, dBFS] collected from every scene; the renderer writes sfx.json
const IC = {files:'eaf0',search:'ea6d',scm:'ea68',debug:'eb91',ext:'eae6',account:'eb99',gear:'eb51',remote:'eb3a',branch:'ec6f',
  error:'ea87',warning:'ea6c',bell:'eaa2',chevR:'eab6',chevD:'eab4',method:'ea8c',close:'ea76',lsl:'ebf3',lp:'ebf2',lsroff:'ec00',
  layout:'ebeb',camera:'eada',pass:'ebb3',loading:'eb19',signout:'ea6e',info:'ea74',add:'ea60',listflat:'eb84',watch:'eb7c',
  trash:'ea81',refresh:'eb37',filter:'eaf1',ellipsis:'ea7c',terminal:'ea85',sync:'ea77',split:'eb56',check:'eab2',
  kebab:'eb10',clearall:'eabf',maxi:'eab7',sparkle:'ec10',clock:'ea82'};
const ic = (k, cls = '', st = '') => '<i class="ci ' + cls + '" style="' + st + '">&#x' + IC[k] + ';</i>';
const SETI = {ts:['e099','#519aba'], json:['e055','#cbcb41'], cfg:['e019','#6d8086'], file:['e023','#d4d7d6'], md:['e060','#519aba'], sh:['e089','#8dc149']};
const seti = k => '<i class="seti" style="color:' + SETI[k][1] + '">&#x' + SETI[k][0] + ';</i>';
// The snapshot gutter icon, copied from the HyperProbe extension (1.2.36).
const CAM = c => '<svg viewBox="-2 -2 20 20" width="17" height="17" fill="' + c + '"><path d="M11 8C11 9.65685 9.65685 11 8 11C6.34315 11 5 9.65685 5 8C5 6.34315 6.34315 5 8 5C9.65685 5 11 6.34315 11 8ZM10 8C10 6.89543 9.10457 6 8 6C6.89543 6 6 6.89543 6 8C6 9.10457 6.89543 10 8 10C9.10457 10 10 9.10457 10 8ZM6.61803 2C6.04988 2 5.53048 2.321 5.27639 2.82918L4.69098 4H4C2.89543 4 2 4.89543 2 6V11C2 12.1046 2.89543 13 4 13H12C13.1046 13 14 12.1046 14 11V6C14 4.89543 13.1046 4 12 4H11.309L10.7236 2.82918C10.4695 2.321 9.95012 2 9.38197 2H6.61803ZM6.17082 3.27639C6.25552 3.107 6.42865 3 6.61803 3H9.38197C9.57135 3 9.74448 3.107 9.82918 3.27639L10.5528 4.72361C10.6375 4.893 10.8106 5 11 5H12C12.5523 5 13 5.44772 13 6V11C13 11.5523 12.5523 12 12 12H4C3.44772 12 3 11.5523 3 11V6C3 5.44772 3.44772 5 4 5H5C5.18939 5 5.36252 4.893 5.44721 4.72361L6.17082 3.27639Z"/></svg>';
// HyperProbe's official mark, the two paths from hyperprobe.co.
const HP_PATHS = ['M94.6 6.36L173.3 130L133.56 131.6L75.31 39.84Z', 'M18.36 124.43L55.57 69.37L115.79 158.48L95.45 185.58L53.54 124.43H18.36Z'];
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
