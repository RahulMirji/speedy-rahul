// Render chosen frames of a 1920 × 1080 HTML episode with the captions and brand hidden, so
// layout-check.py can see what sits behind them. Run through layout-check.py.
// Usage: node layout-check.cjs EPISODE OUT SECONDS_FILE
const fs = require('fs'), path = require('path');
const {pathToFileURL, fileURLToPath} = require('url');
const [episode, out, list] = process.argv.slice(2);
const folder = path.resolve(episode), F = name => path.join(folder, name);
const S = path.resolve(__dirname, '../../..');
function puppeteer() {
  const candidates = [process.env.PUPPETEER_CORE, 'puppeteer-core', 'puppeteer', F('node_modules/puppeteer-core'), path.join(S, 'node_modules/puppeteer-core')];
  for (const name of candidates.filter(Boolean)) { try { return require(name); } catch {} }
  throw Error('Install puppeteer-core in the Speedy Rahul folder or set PUPPETEER_CORE.');
}
const exe = [process.env.CHROME_BIN, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(p => p && fs.existsSync(p));
const secs = fs.readFileSync(list, 'utf8').trim().split(/\s+/).map(Number);
(async () => {
  fs.mkdirSync(out, {recursive: true});
  const browser = await puppeteer().launch({headless: true, executablePath: exe, args: ['--allow-file-access-from-files', '--disable-background-timer-throttling', '--mute-audio']});
  const p = await browser.newPage();
  await p.setViewport({width: 1920, height: 1080, deviceScaleFactor: 1});
  const errors = [];
  p.on('pageerror', e => errors.push(e.message));
  await p.setRequestInterception(true);
  p.on('request', r => {
    const u = r.url();
    if (u.startsWith('data:') || u.startsWith('blob:') || (u.startsWith('file:') && fileURLToPath(u).startsWith(folder + path.sep))) r.continue();
    else { errors.push('External request ' + u.slice(0, 120)); r.abort(); }
  });
  await p.goto(pathToFileURL(F('index.html')).href, {waitUntil: 'load'});
  await p.evaluate(async () => { await window.loadedFrame; await document.fonts.ready; });
  await p.addStyleTag({content: '#canvas .caption,#canvas .brand{visibility:hidden!important}'});
  const cdp = await p.createCDPSession();
  for (const s of secs) {
    const f = Math.round(s * 30);
    try { await p.evaluate(async f => { await window.seekFrame(f); }, f); }
    catch (e) { errors.push('frame ' + f + ': ' + e.message.slice(0, 300)); continue; }
    const r = await cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: 85, fromSurface: true});
    fs.writeFileSync(path.join(out, String(f).padStart(5, '0') + '.jpg'), Buffer.from(r.data, 'base64'));
  }
  await browser.close();
  if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1); }
})();
