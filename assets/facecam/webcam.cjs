// Only look in this episode's designated presenter media. Reference videos,
// product demos, portraits and Follow avatars do not establish a webcam take.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {execFileSync} = require('node:child_process');
const {createHash} = require('node:crypto');

const image = (bytes, type = 'jpeg') => 'data:image/' + type + ';base64,' + bytes.toString('base64');
const num = n => String(n).padStart(5, '0');

function take(folder) {
  const dir = path.join(folder, 'media/face');
  const frames = fs.existsSync(dir) ? fs.readdirSync(dir)
    .filter(n => /^\d{5,}\.jpg$/.test(n)).map(n => parseInt(n, 10)).sort((a, b) => a-b) : [];
  if (frames.length) return {dir, frames, name: 'media/face'};
  const media = path.join(folder, 'media');
  if (!fs.existsSync(media)) return null;
  const files = fs.readdirSync(media).filter(n => /^(facecam|webcam|face)\.(mov|mp4|m4v|mkv|webm)$/i.test(n));
  if (!files.length) return null;
  if (files.length > 1) throw Error('Select the episode take by preparing media/face frames first');
  const name = 'media/' + files[0], movie = path.join(folder, name);
  if (!fs.existsSync(movie)) throw Error('Restore the missing episode take at ' + name);
  return {movie, name};
}

// Both routes use the same zero-based, 30 fps clock as the facecam edit.
function framesFor(source, ids, dir, preview = false) {
  if (source.frames) return ids.map(i => path.join(source.dir, num(i) + '.jpg'));
  const select = ids.map(i => 'eq(n\\,' + i + ')').join('+');
  const filters = 'fps=30,select=' + select + (preview ? ',scale=410:410:force_original_aspect_ratio=decrease' : '');
  execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-i', source.movie, '-an', '-vf', filters,
    '-fps_mode', 'passthrough', '-frames:v', String(ids.length), '-q:v', '1', '-start_number', '0',
    path.join(dir, '%05d.jpg')]);
  return ids.map((_, i) => path.join(dir, num(i) + '.jpg'));
}

async function sheet(folder, browser, focus) {
  const src = take(folder);
  if (!src) return console.log('No webcam take. Use the verified Headroom portrait.');
  const count = src.frames?.length ?? Math.floor(30 * Number(execFileSync('ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src.movie], {encoding:'utf8'})));
  if (!Number.isFinite(count) || count < 1) throw Error('Cannot measure this take');
  const center = focus === undefined ? null : Number(focus);
  if (center !== null && (!Number.isInteger(center) || center < 0))
    throw Error('Use the frame number printed on the pose sheet');
  const ids = [];
  for (let j = 0; j < 20; ++j) {
    const index = Math.floor((j + .5) * count / 20);
    const id = center === null ? (src.frames ? src.frames[index] : index) : center + j - 10;
    if (id >= 0 && (src.frames ? src.frames.includes(id) : id < count) && !ids.includes(id)) ids.push(id);
  }
  if (!ids.length) throw Error('No frames near this position');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cover-poses-'));
  try {
    const samples = framesFor(src, ids, tmp, true).map((f,i) => [ids[i],image(fs.readFileSync(f))]);
    const page = await browser.newPage();
    await page.setOfflineMode(true);
    const jpg = await page.evaluate(async items => {
      const canvas = document.createElement('canvas'), col = 5, w = 258, h = 360;
      canvas.width = col * w; canvas.height = Math.ceil(items.length / col) * h;
      const c = canvas.getContext('2d');
      c.fillStyle = '#111720'; c.fillRect(0,0,canvas.width,canvas.height);
      c.imageSmoothingQuality = 'high'; c.font = 'bold 19px monospace'; c.fillStyle = 'white';
      for (const [i, [id, url]] of items.entries()) {
        const img = new Image(); img.src = url; await img.decode();
        const x = i%col*w, y = Math.floor(i/col)*h;
        const scale = Math.min((w-4)/img.width,(h-36)/img.height);
        c.drawImage(img,x+(w-img.width*scale)/2,y+(h-36-img.height*scale)/2,img.width*scale,img.height*scale);
        c.fillText('#'+id+'   '+(id/30).toFixed(2)+'s',x+26,y+h-11);
      }
      return canvas.toDataURL('image/jpeg',.94).split(',')[1];
    }, samples);
    await page.close();
    const dest = path.join(folder, 'proof', center === null ? 'poses.jpg' : 'poses-'+center+'.jpg');
    fs.mkdirSync(path.dirname(dest), {recursive:true});
    if (fs.lstatSync(dest,{throwIfNoEntry:false})?.isSymbolicLink()) throw Error('Linked proof file');
    fs.writeFileSync(dest, Buffer.from(jpg,'base64'));
    console.log(src.name, dest);
  } finally { fs.rmSync(tmp,{recursive:true,force:true}); }
}

function vision(name) {
  const cache = path.join(os.homedir(), '.cache/speedy-rahul'), bin = path.join(cache,name);
  const swift = path.join(__dirname,'tools',name+'.swift');
  if (!fs.existsSync(bin) || fs.statSync(bin).mtimeMs < fs.statSync(swift).mtimeMs) {
    fs.mkdirSync(cache,{recursive:true});
    execFileSync('swiftc',['-O',swift,'-o',bin]);
  }
  return bin;
}

function selected(folder, options) {
  const src = take(folder);
  if (!src) {
    if (options != null) throw Error('Selected webcam source missing. Restore this episode’s take or remove the stale selection.');
    return null;
  }
  const {frame, faceWidth=378, eyeY=1172, eyeX=540} = options ?? {};
  if (!Number.isSafeInteger(frame) || frame < 0 || (src.frames && !src.frames.includes(frame)))
    throw Error('This episode has webcam footage. Run poses and set webcam.frame to a sharp frame from this take.');
  if (![faceWidth,eyeX,eyeY].every(Number.isFinite) || faceWidth <= 0)
    throw Error('Check webcam face width and eye placement');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cover-pose-'));
  try {
    const [file] = framesFor(src,[frame],tmp);
    if (!fs.existsSync(file)) throw Error('Frame outside the webcam take');
    const bytes = fs.readFileSync(file);
    if (src.frames) fs.writeFileSync(path.join(tmp,'00000.jpg'),bytes);
    const info = JSON.parse(execFileSync(vision('faces'),[tmp,'0','0'],{encoding:'utf8'}));
    const [face] = info.faces;
    if (info.faces.length !== 1 || !face.eyes_y || !face.pupils || !face.w)
      throw Error('Pick another frame with one clear face and visible eyes');
    execFileSync(vision('matte'),[tmp,tmp,'0','0']);
    const mask = kind => image(fs.readFileSync(path.join(tmp,kind,'00000.png')),'png');
    const person = mask('p');
    const foreground = fs.existsSync(path.join(tmp,'f/00000.png')) ? mask('f') : person;
    const meta = {source:src.frames ? src.name+'/'+num(frame)+'.jpg' : src.name,
      frame, seconds:frame/30, fps:30, sha256:createHash('sha256').update(bytes).digest('hex'),
      faceWidth,eyeX,eyeY};
    return {src:image(bytes), person, foreground, face, meta};
  } finally { fs.rmSync(tmp,{recursive:true,force:true}); }
}

module.exports = {take, sheet, selected};
