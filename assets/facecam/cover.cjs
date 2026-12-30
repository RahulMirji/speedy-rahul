// Standalone Reel cover. See references/mechanism-shots.md for new covers
// and references/facecam-cover.md for the three-line layout.
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');

// The untouched template provides the studio reference for both portrait sources.
const seriesSource = 'private/facecam-cover/lets-design-blank.png';
const seriesSha256 = '554fa99396efb4015facb450d43944309891e07548b64afd4814f2bbb332ad14';

function seriesPortrait() {
  const source = path.resolve(__dirname, '../..', seriesSource);
  let bytes;
  try {
    bytes = fs.readFileSync(source);
  } catch (err) {
    throw Error('Cannot read the original Let’s Design blank at ' + source + ' (' + err.code + '). Restore the original PNG.');
  }
  if (createHash('sha256').update(bytes).digest('hex') !== seriesSha256)
    throw Error('Let’s Design portrait changed. Restore the exact original PNG at ' + source);
  return 'data:image/png;base64,' + bytes.toString('base64');
}

module.exports = async function cover(folder, browser) {
  const file = name => path.join(folder, name);
  const spec = JSON.parse(fs.readFileSync(file('cover.json'), 'utf8'));
  // A portrait path without a template identifies an older, already authored hook cover.
  const {template = spec.component ? 'component' : spec.portrait ? 'hook' : 'facecam-title'} = spec;
  if (!['component', 'facecam-title', 'hook', 'series-title', 'test-title'].includes(template)) throw Error('Use a supported cover template');
  const isComponent = template === 'component';
  if (spec.webcam && !isComponent) throw Error('Use the component template with a webcam frame');
  const isTitle = template !== 'hook';
  const isFacecam = template === 'facecam-title';
  const isTest = template === 'test-title';
  const labelKey = isFacecam ? 'tail' : isTest ? 'detail' : 'episode';
  const required = isComponent ? ['component', 'lead', 'hero', 'accent']
    : isFacecam ? ['lead', 'brand', 'logo', 'tail']
    : isTitle ? ['brand', 'logo', labelKey] : ['lead', 'hero', 'tail', 'portrait'];
  const logoFit = spec.logoFit ?? 'cover';
  if (isTitle && !['cover', 'contain'].includes(logoFit)) throw Error('Use cover or contain for logoFit');
  for (const key of required) {
    if (typeof spec[key] !== 'string' || !spec[key].trim() || /[\r\n\u2028\u2029]/.test(spec[key]))
      throw Error('cover.json requires a single line for ' + key);
  }
  const {heroWidth = 0.80, brand = '', cue = ''} = spec;
  const series = isFacecam ? spec.lead.trim() : isTest ? 'Let’s Test' : isTitle ? 'Let’s Design' : (spec.series ?? '');
  const label = isTitle && !isComponent ? spec[labelKey].trim() : '';
  if (!Number.isFinite(heroWidth) || heroWidth < 0.30 || heroWidth > 0.82)
    throw Error('Set heroWidth to a fraction between 0.30 and 0.82');
  if (typeof brand !== 'string' || (brand && !spec.logo))
    throw Error('Provide the verified logo with the brand, or omit both');
  if (typeof series !== 'string' || /[\r\n]/.test(series))
    throw Error('Keep series on one line');
  if (cue && cue !== 'reel-upload') throw Error('Use a supported cover cue');
  if (!isTitle && /^let['’]s design$/i.test(series.trim()))
    throw Error('Use "component" for new system design covers or "series-title" for requested numbered artwork');
  if (!isTitle && /^let['’]s test$/i.test(series.trim()))
    throw Error('Use "component" for new webcam covers or "facecam-title" for the requested three-line layout');
  if (isTest && ('episode' in spec || /^(?:episode\b|ep[\s.#-]*\d|\d+$)/i.test(label)))
    throw Error('Describe the test in "detail" without an episode number');
  if (template === 'series-title' && !/^Episode (?:0[1-9]|[1-9]\d+)$/.test(spec.episode))
    throw Error('Use a positive episode number with at least two digits, e.g. "Episode 02"');

  // Accept the shared asset library’s local symlinks. Never fetch art from the network.
  function data(name) {
    const mime = {'.jpg':'jpeg', '.jpeg':'jpeg', '.png':'png', '.webp':'webp', '.svg':'svg+xml'}[path.extname(name).toLowerCase()];
    if (!mime || path.isAbsolute(name) || !path.resolve(folder, name).startsWith(folder + path.sep))
      throw Error('Use a local PNG, JPEG, WebP or SVG inside the project');
    return 'data:image/' + mime + ';base64,' + fs.readFileSync(file(name)).toString('base64');
  }
  // Older series specs may contain a local portrait. Never use it as a source.
  const portrait = isTitle ? seriesPortrait() : data(spec.portrait);
  let component;
  if (isComponent) {
    const {x = 540, y = 922, width = 1660, angle = -1} = spec.placement ?? {};
    if (![x, y, width, angle].every(Number.isFinite) || width <= 0)
      throw Error('Use a positive width and finite component placement values');
    const font = (name, type) => 'data:font/' + type + ';base64,' +
      fs.readFileSync(file('art/' + name)).toString('base64');
    component = {src: data(spec.component), accent: spec.accent.trim(), x, y, width, angle,
      webcam: require('./webcam.cjs').selected(folder, spec.webcam),
      book: font('Instrument-Serif-Italic.woff2', 'woff2'), poster: font('Anton-Regular.ttf', 'ttf')};
  }
  const page = await browser.newPage();
  await page.setOfflineMode(true);
  const result = await page.evaluate(compose, {
    portrait, logo: spec.logo && data(spec.logo), brand: isTitle ? brand.trim() : brand, heroWidth, series, cue,
    template, labelKey, label, logoFit, component,
    lead: (spec.lead || '').trim(), hero: (spec.hero || '').trim(), tail: (spec.tail || '').trim()
  });
  if (isTitle) {
    result.layout.template = template;
    const original = {source: seriesSource, sha256: seriesSha256};
    result.layout.portrait = component?.webcam?.meta ?? original;
    if (component?.webcam) result.layout.studio = original;
  }
  fs.mkdirSync(file('proof'), {recursive: true});
  const outputs = {
    'proof/cover.png': result.master, 'proof/cover-grid.jpg': result.grid,
    'proof/cover-phone.png': result.phone, 'cover.jpg': result.upload
  };
  for (const name of [...Object.keys(outputs), 'proof/cover.json']) {
    if (fs.lstatSync(file(name), {throwIfNoEntry: false})?.isSymbolicLink())
      throw Error('Refusing to overwrite linked file ' + name);
    if ([!isTitle && spec.portrait, spec.logo, spec.component].some(src => src && path.resolve(folder, src) === file(name)))
      throw Error('Keep input art separate from cover outputs');
  }
  for (const [name, url] of Object.entries(outputs))
    fs.writeFileSync(file(name), Buffer.from(url.split(',')[1], 'base64'));
  fs.writeFileSync(file('proof/cover.json'), JSON.stringify(result.layout, null, 2) + '\n');
  console.log('cover.jpg  •  proof/cover.png  •  proof/cover-grid.jpg  •  proof/cover-phone.png');
};

// Runs inside Chromium. Align to the visible ink, including italic overhangs.
async function compose({portrait, logo, brand, lead, hero, tail, heroWidth, series, cue, template, labelKey, label, logoFit, component}) {
  function canvas(width, height) {
    const el = document.createElement('canvas');
    el.width = width;
    el.height = height;
    // Use a software canvas so text-only revisions keep identical portrait pixels.
    const ctx = el.getContext('2d', {willReadFrequently: true});
    ctx.imageSmoothingQuality = 'high';
    return ctx;
  }
  async function load(src) {
    const img = new Image();
    img.src = src;
    await img.decode();
    return img;
  }
  const photo = await load(portrait);
  if (photo.width < 900 || Math.abs(photo.width / photo.height - 9 / 16) > .008)
    throw Error('Prepare a high-resolution 9:16 portrait first (target 1080 × 1920)');
  const W = 1080, H = 1920, c = canvas(W, H), white = '#fff5e7';
  const scale = Math.max(W / photo.width, H / photo.height);
  if (component) c.drawImage(photo, 0, 0, W, H);
  else c.drawImage(photo, (W - photo.width * scale) / 2, (H - photo.height * scale) / 2,
                   photo.width * scale, photo.height * scale);
  const layout = {width: W, height: H, grid: [0, 240, W, 1440], phone: [236, 315]};
  function finish() {
    const grid = canvas(W, 1440), phone = canvas(...layout.phone);
    grid.drawImage(c.canvas, 0, -240);
    phone.drawImage(grid.canvas, 0, 0, ...layout.phone);
    return {layout, master: c.canvas.toDataURL(), upload: c.canvas.toDataURL('image/jpeg', .98),
            grid: grid.canvas.toDataURL('image/jpeg', .97), phone: phone.canvas.toDataURL()};
  }
  function savedPortrait() {
    // Trace the original 941 × 1672 photo. Keep the ribbed headrest and the
    // ears, excluding the studio between the chair and the hoodie on both sides.
    const fg = canvas(W, H);
    fg.save();
    fg.scale(W / photo.width, H / photo.height);
    const silhouette = new Path2D(`
      M256 840 Q265 823 284 815 L305 789 Q358 748 419 740 Q449 730 477 718
      Q555 728 580 748 Q609 755 625 789 Q665 811 676 846 Q656 866 640 877
      L628 905 Q616 927 617 976
      C630 970 636 990 635 1014
      C653 1014 657 1021 659 1046 Q662.5 1099 659 1157
      C682 1178 724 1172 713 1203 Q777 1220 812 1252
      Q890 1343 941 1432 L941 1672 H0 V1404 L111 1282
      Q163 1219 197 1203 C188 1174 227 1170 252 1165
      C275 1126 287 1122 320 1120
      L320 1088 Q320 1077 324 1073
      C324 1060 315 1049 313 1030 C310 1016 306 1007 304 993
      Q303 987 310 985 L292 935 L274 911 L268 877 Z`);
    fg.clip(silhouette);
    fg.drawImage(photo, 0, 0);
    fg.restore();
    // The navy spill key is confined to flyaway hair. The chair is blue-gray too.
    const pixels = fg.getImageData(0, 0, W, H);
    const rgba = pixels.data, unit = n => Math.min(1, Math.max(0, n));
    for (let y = 785; y < 1128; ++y) for (let x = 252; x < 805; ++x) {
      const i = (y * W + x) * 4;
      if (!rgba[i + 3] || (y > 1045 && x > 365 && x < 666)) continue;
      const radius = Math.hypot((x - 535) / 174, (y - 1051) / 175);
      const key = unit((17 - (rgba[i + 2] - rgba[i])) / 10);
      rgba[i + 3] *= 1 - unit((radius - .91) / .08) * (1 - key);
    }
    fg.putImageData(pixels, 0, 0);
    layout.mask = 'portrait-headrest-v2';
    return fg;
  }
  async function webcamPortrait(shot) {
    // Keep the studio's gray-blue wall, monitor and warm lamp. Reconstruct
    // only the area behind the old pose from the adjacent empty wall.
    const background = c.getImageData(0, 0, W, H), pixels = background.data;
    const wallSample = pixels.slice(0, 1271*W*4), base = [18,23,34];
    const smooth = v => {
      const t = Math.max(0, Math.min(1, v));
      return t*t*(3-2*t);
    };
    for (let y = 738; y < H; y++) {
      const row = Math.min(y, 1270)*W;
      const fade = smooth((y-738)/76), bottom = smooth((y-1235)/215);
      for (let x = 0; x < W; x++) {
        const inset = Math.min(x, W-1-x);
        const blend = fade * Math.max(bottom, smooth((inset-150+250*bottom)/100));
        if (!blend) continue;
        for (let ch = 0; ch < 3; ++ch) {
          const i = (y*W+x)*4+ch;
          const left = wallSample[(row+142)*4+ch], right = wallSample[(row+W-143)*4+ch];
          const wall = left + (right-left)*x/W;
          pixels[i] += (wall*(1-bottom) + base[ch]*bottom - pixels[i])*blend;
        }
      }
    }
    c.putImageData(background,0,0);
    // Same-frame Vision masks. Keep the hair detail and retain the hands
    // and microphone, with no old headrest path or grade on the new pose.
    const [img, person, subject] = await Promise.all([shot.src, shot.person, shot.foreground].map(load));
    const {face, meta} = shot;
    const z = Math.max(meta.faceWidth/face.w, meta.eyeX/face.pupils, (W-meta.eyeX)/(img.width-face.pupils),
                       (H-meta.eyeY)/(img.height-face.eyes_y));
    const dx = meta.eyeX-face.pupils*z, dy = meta.eyeY-face.eyes_y*z;
    function align(input) {
      const layer = canvas(W,H);
      layer.drawImage(input,dx,dy,img.width*z,img.height*z);
      return layer;
    }
    const fg = align(img), raw = fg.getImageData(0,0,W,H);
    const p = align(person).getImageData(0,0,W,H).data;
    const f = align(subject).getImageData(0,0,W,H).data;
    let top = H;
    for (let y = 0; y < H; y++) {
      const props = smooth((y-meta.eyeY-215)/100);
      const hair = smooth((meta.eyeY-y-50)/65);
      for (let x = 0; x < W; x++) {
        const i = (y*W+x)*4;
        const alpha = Math.max(p[i], f[i]*props);
        let opacity = smooth((alpha-60)/166);
        // Pale walls can leak through fine hair. Estimate the wall from nearby
        // non-person pixels and unmix only edge pixels above the ears.
        if (opacity && hair && x >= 13 && x < W-13 && raw.data[i]-raw.data[i+2] < 32) {
          for (const j of [i-52,i+52,i-W*52,i+W*52]) {
            if (p[j] < 8 && raw.data[j+1] > 98) {
              const coverage = 1-hair*(1-smooth((raw.data[j+1]-raw.data[i+1])/(raw.data[j+1]*.69)));
              opacity *= coverage;
              for (let k = 0; k < 3; k++) {
                raw.data[i+k] = Math.max(0, raw.data[i+k] - (1-coverage)*raw.data[j+k]*.61);
              }
              break;
            }
          }
        }
        raw.data[i+3] = 255*opacity;
        if (opacity>.75) top = Math.min(top,y);
      }
    }
    if (top < 612 || top >= meta.eyeY) throw Error('Check the photo crop. Adjust webcam.eyeY or choose another pose.');
    fg.putImageData(raw,0,0);
    // Feather subpixel matte steps at the ear and shoulder without softening eyes or skin.
    const edge = canvas(W,H);
    edge.filter = 'blur(1px)';
    edge.drawImage(fg.canvas,0,0);
    const soft = edge.getImageData(0,0,W,H).data;
    for (let i=3; i<soft.length; i+=4) {
      if (soft[i] && raw.data[i]) raw.data[i] = soft[i];
    }
    fg.putImageData(raw,0,0);
    layout.mask = 'webcam-vision';
    layout.crop = {dx,dy,scale:z,top};
    return fg;
  }
  if (component) {
    const fg = component.webcam ? await webcamPortrait(component.webcam) : savedPortrait();
    const {x, y, width, angle, accent} = component;
    const prop = await load(component.src), plate = canvas(W, H);
    const height = width * prop.height / prop.width;
    plate.translate(x, y);
    plate.rotate(angle * Math.PI / 180);
    plate.drawImage(prop, -width / 2, -height / 2, width, height);
    const stack = canvas(W, H);
    stack.shadowColor = 'rgba(0,3,10,.62)';
    stack.shadowBlur = 35;
    stack.shadowOffsetY = 20;
    stack.drawImage(plate.canvas, 0, 0);
    stack.globalCompositeOperation = 'source-atop';
    stack.shadowColor = 'rgba(2,7,15,.85)';
    stack.shadowBlur = 39;
    stack.shadowOffsetX = 3;
    stack.shadowOffsetY = -6;
    if (component.webcam) {
      // Cast the new pose's shadow only on the prop. Paint the full pose once.
      stack.shadowOffsetX += W;
      stack.drawImage(fg.canvas, -W, 0);
    } else stack.drawImage(fg.canvas, 0, 0);
    c.drawImage(stack.canvas, 0, 0);
    if (component.webcam) c.drawImage(fg.canvas, 0, 0);
    layout.component = {x, y, width, height, angle};
    layout.phone = [270, 360];

    for (const name of ['book', 'poster']) {
      const face = new FontFace(name, 'url(' + component[name] + ')');
      document.fonts.add(await face.load());
    }
    c.textAlign = 'center';
    c.font = '117px book';
    c.fillStyle = '#fcf6e9';
    if (c.measureText(lead).width > 930) throw Error('Shorten the italic lead');
    c.fillText(lead, 540, 392);
    c.textAlign = 'left';
    c.font = '200px poster';
    const start = c.measureText(hero).width + 34;
    const sx = 849 / (start + c.measureText(accent).width);
    const sy = 152 / c.measureText('B').actualBoundingBoxAscent;
    if (sx < .55 * sy) throw Error('Shorten the main headline');
    c.translate(538 - 849 / 2, 574);
    c.scale(sx, sy);
    c.fillText(hero, 0, 0);
    c.fillStyle = '#ffbc55';
    c.fillText(accent, start, 0);
    return finish();
  }
  function measure(text, px, display = false, mark = false) {
    const font = display ? 'italic 700 ' + px + 'px "Times New Roman", Times, serif'
                         : (mark ? '700 ' : '800 ') + px + 'px system-ui, sans-serif';
    const spacing = (px * (display ? -.043 : mark ? .085 : -.006)) + 'px';
    c.font = font;
    c.letterSpacing = spacing;
    const m = c.measureText(text);
    return {text, font, px, spacing, left: m.actualBoundingBoxLeft, up: m.actualBoundingBoxAscent,
      w: Math.ceil(m.actualBoundingBoxLeft + m.actualBoundingBoxRight),
      h: Math.ceil(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent)};
  }
  function draw(key, row, x, y, colour = white) {
    c.font = row.font;
    c.letterSpacing = row.spacing;
    c.fillStyle = colour;
    c.fillText(row.text, x + row.left, y + row.up);
    layout[key] = {...row, x, y};
  }
  if (template !== 'hook') {
    // Visible ink in Rahul's 941 × 1671 Episode 01 artwork, mapped to the master.
    const X = n => n * W / 941, Y = n => Math.round(n * H / 1671);
    const ivory = '#f8f1e5', labelPx = 95.375;
    c.fontKerning = 'none';
    layout.type = {colour: ivory, kerning: c.fontKerning};
    function titleRow(text, px, tracking = 0) {
      const font = 'italic 700 ' + px + 'px Times, "Times New Roman", serif';
      const spacing = tracking + 'px';
      c.font = font;
      c.letterSpacing = spacing;
      const m = c.measureText(text);
      return {text, font, px, spacing, left: m.actualBoundingBoxLeft, up: m.actualBoundingBoxAscent,
        w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight,
        h: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent};
    }
    const custom = template === 'facecam-title';
    const seriesRow = titleRow(series, labelPx);
    const labelRow = titleRow(label, labelPx);
    // Check a known string so the typeface check works with any three lines.
    const reference = titleRow('Let’s Design', labelPx);
    if (Math.abs(reference.w - 494.406) > 1 || Math.abs(reference.h - 84.660) > 1)
      throw Error('Title text metrics changed. Check Times Bold Italic and use the shared Chrome renderer.');
    const start = Math.round(X(75)), span = X(889) - start;
    if (seriesRow.w > span || labelRow.w > span)
      throw Error('Shorten the ' + (seriesRow.w > span ? 'first' : 'last') + ' line to fit the fixed title layout');
    draw(custom ? 'lead' : 'series', seriesRow, start, Y(402) - seriesRow.up, ivory);
    draw(labelKey, labelRow, X(889) - labelRow.w, Y(698) - labelRow.up, ivory);

    // The official icon and product name always share the middle row.
    const img = await load(logo);
    const x = X(82), y = Y(445), w = X(255) - x, h = Y(605) - y;
    c.save();
    if (logoFit === 'cover') {
      c.beginPath();
      c.roundRect(x, y, w, h, {x: w * .235, y: h * .235});
      c.clip();
    }
    const fit = logoFit === 'contain' ? Math.min : Math.max;
    const iconScale = fit(w / img.width, h / img.height);
    const iw = img.width * iconScale, ih = img.height * iconScale;
    c.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
    c.restore();
    layout.logo = {x, y, w, h, fit: logoFit};

    const left = X(293), available = Math.floor(X(888)) - left;
    const full = titleRow(brand, 160);
    const px = 160 * Math.min(1, available / full.w, Y(122) / full.h);
    if (custom && px <= labelPx) throw Error('Shorten the middle line using the official short product name');
    const naturalWidth = titleRow(brand, px).w;
    const tracking = Math.min(.03 * px, Math.max(0, available - naturalWidth) / Math.max(1, brand.length - 1));
    const row = titleRow(brand, px, tracking);
    draw('brand', row, left, Y(528) - row.h / 2, ivory);
    return finish();
  }
  const sky = c.createLinearGradient(0, 0, 0, 915);
  sky.addColorStop(0, '#0b0f1b');
  sky.addColorStop(.68, '#0b0f1b');
  sky.addColorStop(.92, '#141925');
  sky.addColorStop(1, 'rgba(20,25,37,0)');
  c.fillStyle = sky;
  c.fillRect(0, 0, W, 915);
  if (series) {
    const row = measure(series, 24, false, true);
    draw('series', row, Math.round((W - row.w) / 2), 354, white);
  }
  if (logo) {
    const img = await load(logo);
    const factor = Math.min(440 / img.width, 44 / img.height);
    const w = Math.round(img.width * factor), h = Math.round(img.height * factor);
    const label = brand ? measure(brand, 38, false, true) : null;
    const width = w + (label ? 13 + label.w : 0);
    if (width > 530) throw Error('Use a shorter official lockup');
    const x = Math.round((W - width) / 2);
    c.drawImage(img, x, 420 - h / 2, w, h);
    layout.logo = {x, y: 420 - h / 2, w, h};
    if (label) draw('brand', label, x + w + 13, 420 - label.h / 2);
  }
  if (cue === 'reel-upload') {
    const x = 78, y = 1080, w = 126, h = 154;
    c.save();
    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.fillStyle = 'rgba(11,15,27,.78)';
    c.strokeStyle = white;
    c.lineWidth = 4;
    c.beginPath();
    c.roundRect(x, y, w, h, 18);
    c.fill();
    c.stroke();
    c.fillStyle = '#ffc44b';
    c.beginPath();
    c.moveTo(x + 51, y + 58);
    c.lineTo(x + 51, y + 96);
    c.lineTo(x + 84, y + 77);
    c.closePath();
    c.fill();
    c.strokeStyle = '#ffc44b';
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(x + 63, y);
    c.lineTo(x + 63, y - 56);
    c.moveTo(x + 42, y - 36);
    c.lineTo(x + 63, y - 57);
    c.lineTo(x + 84, y - 36);
    c.stroke();
    c.restore();
    layout.cue = {kind: cue, x, y, w, h};
  }

  let a, b, word;
  for (let px = 80; px >= 58; px--) {
    a = measure(lead, px);
    b = measure(tail, px);
    if (Math.max(a.w, b.w) <= 490) break;
  }
  if (Math.max(a.w, b.w) > 490) throw Error('Shorten the supporting copy for the grid');
  // Tuck the last line beside descenders only if the ink clears it.
  const width = W * heroWidth;
  for (let px = 342; px >= 140; px--) {
    const row = measure(hero, px, true);
    if (row.w > width || row.h > 236) continue;
    const descent = c.measureText(hero).actualBoundingBoxDescent;
    const tuck = Math.max(0, Math.min(34, descent - 5));
    const field = Math.max(row.w, a.w, b.w, 600);
    const left = Math.round((W - field) / 2);
    const x = Math.round((W - row.w) / 2);
    const tailX = W - left - b.w;
    const extent = a.h + row.h + b.h + 24;
    if (extent - tuck > 370) continue;
    let overlap = 0;
    if (tuck) {
      const region = canvas(b.w + 20, tuck + 2);
      region.font = row.font;
      region.letterSpacing = row.spacing;
      region.fillText(hero, x + row.left - tailX + 10, row.up - row.h + tuck);
      const pixels = region.getImageData(0, 0, region.canvas.width, region.canvas.height).data;
      if (!pixels.some((v, i) => i % 4 === 3 && v > 0)) overlap = tuck;
    }
    if (extent - overlap > 370) continue;
    const top = Math.round(649 - (extent - overlap) / 2);
    draw('lead', a, left, top);
    draw('hero', row, x, top + a.h + 12, '#ffc44b');
    draw('tail', b, tailX, top + extent - overlap - b.h);
    word = row;
    break;
  }
  if (!word) throw Error('Shorten the hero to a single readable word for the grid');
  return finish();
}
