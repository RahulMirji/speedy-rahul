// Frame-exact renderer for the HyperProbe facecam edit. Each frame is a DOM state
// captured by Chrome; the webcam frames are pre-decoded JPEGs, so every render is identical.
// node render.cjs <episode> still <seconds...> | sfx | render <jobs> | poses [frame] | cover
const fs = require('fs'), path = require('path'), {spawn, spawnSync} = require('child_process');
const {once} = require('events'), {pathToFileURL, fileURLToPath} = require('url');
const [folderArg, mode, ...rest] = process.argv.slice(2);
const folder = path.resolve(folderArg), F = n => path.join(folder, n);
const score = ['render', 'still'].includes(mode) ? JSON.parse(fs.readFileSync(F('score.json'), 'utf8')) : null;
const SKILL = process.env.SPEEDY_RAHUL_SKILL || path.resolve(folder, '../..');
function puppeteer() {
  for (const n of [process.env.PUPPETEER_CORE, path.join(SKILL, 'node_modules/puppeteer-core'), 'puppeteer-core'].filter(Boolean)) { try { return require(n); } catch {} }
  throw Error('puppeteer-core not found');
}
const exe = [process.env.CHROME_BIN, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => p && fs.existsSync(p));
const pp = puppeteer();
async function pageFor(browser) {
  const p = await browser.newPage();
  await p.setViewport({width: 1080, height: 1920, deviceScaleFactor: 1});
  const errors = [];
  p.on('pageerror', e => errors.push(e.stack || e.message));
  p.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await p.setRequestInterception(true);
  p.on('request', r => {
    const u = r.url();
    if (u.startsWith('data:') || u.startsWith('blob:') || (u.startsWith('file:') && fileURLToPath(u).startsWith(folder + path.sep))) r.continue();
    else { errors.push('Blocked non-local request ' + u.slice(0, 90)); r.abort(); }
  });
  await p.goto(pathToFileURL(F('index.html')).href, {waitUntil: 'load'});
  for (let i = 0; i < 200 && !(await p.evaluate(() => window.ready === true)); i++) { if (errors.length) break; await new Promise(r => setTimeout(r, 50)); }
  if (errors.length) throw Error(errors.join('\n'));
  await p.evaluate(require(path.join(SKILL, 'scripts/vignette-guard.cjs')));
  const cdp = await p.createCDPSession();
  const capture = async frame => {
    await p.evaluate(async f => { await window.seekFrame(f); await new Promise(requestAnimationFrame); }, frame);
    if (errors.length) throw Error('Frame ' + frame + ' ' + errors.join('\n'));
    const {data} = await cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: 99, clip: {x: 0, y: 0, width: 1080, height: 1920, scale: 1}, optimizeForSpeed: false});
    return Buffer.from(data, 'base64');
  };
  return {p, capture};
}
async function launch() {
  return pp.launch({headless: true, protocolTimeout: 120000, executablePath: exe,
    args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--allow-file-access-from-files', '--disable-background-networking',
      '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--force-color-profile=srgb', '--hide-scrollbars', '--mute-audio', '--font-render-hinting=none']});
}
async function render(jobs) {
  const first = Number(process.env.FIRST || 0), last = Number(process.env.LAST || score.frames);
  const n = Math.min(jobs, last - first), pieces = Array.from({length: n}, (_, i) => 'part-' + i + '.mp4');
  fs.mkdirSync(F('evidence'), {recursive: true});
  await Promise.all(pieces.map(async (name, i) => {
    const b = await launch();
    try {
      const {p, capture} = await pageFor(b);
      const a = first + Math.floor(i * (last - first) / n), z = first + Math.floor((i + 1) * (last - first) / n);
      const proc = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(score.fps), '-vcodec', 'mjpeg', '-i', '-', '-an',
        '-vf', 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '12', '-threads', '3',
        '-colorspace', 'bt709', '-color_trc', 'bt709', '-color_primaries', 'bt709', '-video_track_timescale', '90000', name], {cwd: folder, stdio: ['pipe', 'ignore', 'inherit']});
      const done = once(proc, 'close');
      try {
        for (let f = a; f < z; f++) {
          if (!proc.stdin.write(await capture(f))) await once(proc.stdin, 'drain');
          if ((f - a) % 150 === 149) console.log(name, f + 1 - a, '/', z - a);
        }
      } finally { proc.stdin.end(); }
      if ((await done)[0] !== 0) throw Error(name + ' encoder failed');
      const edge = await p.evaluate(() => window.vignetteGuard);
      if (edge.frames !== z - a) throw Error('Missing per-frame vignette checks');
      fs.writeFileSync(F('evidence/vignette-' + i + '.json'), JSON.stringify({first: a, last: z - 1, ...edge}, null, 2));
    } finally { await b.close(); }
  }));
  fs.writeFileSync(F('parts.txt'), pieces.map(p => "file '" + p + "'").join('\n') + '\n');
  const out = spawnSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '1', '-i', 'parts.txt', '-c', 'copy', process.env.SEGMENT || 'picture.mp4'], {cwd: folder, encoding: 'utf8'});
  if (out.status !== 0) throw Error(out.stderr);
  for (const p of pieces) fs.unlinkSync(F(p));
  fs.unlinkSync(F('parts.txt'));
}
(async () => {
  if (mode === 'render') return render(Number(rest[0] || 3));
  const b = await launch();
  try {
    if (mode === 'poses') return await require('./webcam.cjs').sheet(folder, b, rest[0]);
    if (mode === 'cover') return await require('./cover.cjs')(folder, b);
    const {p, capture} = await pageFor(b);
    if (mode === 'sfx') { const s = await p.evaluate(() => window.SFX); fs.writeFileSync(F('sfx.json'), JSON.stringify(s.sort((x, y) => x[0] - y[0]), null, 1)); console.log(s.length, 'sound cues'); }
    if (mode === 'still') { fs.mkdirSync(F('tests'), {recursive: true}); for (const s of rest) { fs.writeFileSync(F('tests/' + s + '.jpg'), await capture(Math.round(+s * score.fps))); } console.log('stills', rest.join(' ')); }
  } finally { await b.close(); }
})().then(() => process.exit(0)).catch(e => { console.error(String(e.stack || e).slice(0, 2500)); process.exit(1); });
