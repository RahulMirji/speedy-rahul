// Render seekable HTML in local Chromium. Capture only assets inside the episode.
const fs=require("fs"), path=require("path"), {spawn,spawnSync}=require("child_process");
const {once}=require("events"), {pathToFileURL,fileURLToPath}=require("url");
const [folder,mode,count]=process.argv.slice(2), jobs=Number(count), F=name=>path.join(folder,name);
fs.mkdirSync(F("evidence"),{recursive:true});
const score=JSON.parse(fs.readFileSync(F("score.json"),"utf8"));
function puppeteer(){
  const candidates=[process.env.PUPPETEER_CORE, "puppeteer-core", "puppeteer", F("node_modules/puppeteer-core")];
  const d=path.join(require("os").homedir(),".npm/_npx");
  if(fs.existsSync(d)) for(const entry of fs.readdirSync(d))candidates.push(path.join(d,entry,"node_modules/puppeteer-core"));
  for(const name of candidates.filter(Boolean)){try{return require(name)}catch{}}
  throw Error("Install puppeteer-core locally in the episode folder or set PUPPETEER_CORE.");
}
const exe=[process.env.CHROME_BIN,"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome","/usr/bin/google-chrome","/usr/bin/chromium","/usr/bin/chromium-browser"].find(p=>p&&fs.existsSync(p));
const pp=puppeteer();
async function pageFor(browser) {
  const p=await browser.newPage();
  await p.setViewport({width:1080,height:1920,deviceScaleFactor:1});
  const errors=[];
  p.on("pageerror",e=>console.error(e.stack||e.message) || errors.push(e.stack||e.message));
  await p.setRequestInterception(true);
  p.on("request",r=>{
    const u=r.url();
    if(u.startsWith("data:") || u.startsWith("blob:") || (u.startsWith("file:") && fileURLToPath(u).startsWith(folder+path.sep)))r.continue();
    else {errors.push("Use a local media file for "+u.slice(0,90));r.abort()}
  });
  await p.goto(pathToFileURL(F("index.html")).href,{waitUntil:"load"});
  if(errors.length)throw Error(errors.join(' / '));
  for(let tries=0;tries<150;tries++){
    if(errors.length)throw Error(errors.join(" / "))
    if(await p.evaluate(()=>typeof window.seekFrame==="function"))break
    await new Promise(resolve=>setTimeout(resolve,65))
  }
  await p.evaluate(async()=>{ await document.fonts.ready; });
  await p.evaluate(require(process.env.SPEEDY_RAHUL_SKILL+'/scripts/vignette-guard.cjs'));
  const cdp=await p.createCDPSession();
  const layouts=[];
  const cap=async(frame,image=true)=>{
    if(errors.length)throw Error(errors.join("\n"));
    const r=await p.evaluate(async(f,image)=>{if(f===-1){window.cover()}else{await window.seekFrame(f)}const L=window.__layout||{};window.__layout=null
      return {data:image?document.querySelector('#film').toDataURL("image/jpeg",.987).split(",")[1]:null,shot:L.shot,over:L.over||[],small:L.small||[]}},frame,image);
    if(errors.length)throw Error("Frame "+frame+" "+errors.join("\n"));
    if(frame>=0&&(r.over.length||r.small.length))layouts.push({frame,shot:r.shot,over:r.over,small:r.small});
    return image?Buffer.from(r.data,"base64"):null;
  };
  cap.layouts=layouts;
  return cap;
}
// One entry per problem, with the frame ranges where it shows. Overlaps name both components, small text names the text.
function layoutReport(list,file){
  const rows={};
  for(const {frame,shot,over,small} of list){
    for(const [a,b] of over){const k=shot+" · overlap · "+a+"  ×  "+b;(rows[k]=rows[k]||[]).push(frame)}
    for(const [a,z] of small){const k=shot+" · small text "+z+" px · "+a;(rows[k]=rows[k]||[]).push(frame)}
  }
  const out=Object.entries(rows).map(([problem,frames])=>{frames.sort((x,y)=>x-y);const ranges=[];for(const f of frames){const r=ranges.at(-1);if(r&&f<=r[1]+6)r[1]=f;else ranges.push([f,f])}
    return {problem,frames:frames.length,seconds:ranges.map(([a,b])=>[+(a/score.fps).toFixed(2),+(b/score.fps).toFixed(2)])}});
  fs.writeFileSync(F(file),JSON.stringify(out,null,1));
  return out;
}
function printLayout(out,head){
  console.log(out.length?head+": "+out.length+" layout problems. See evidence/layout.json.":head+": no overlaps and no small free text.");
  for(const o of out.slice(0,25))console.log("  "+o.problem+"  @ "+o.seconds.map(([a,b])=>a===b?a+"s":a+"–"+b+"s").join(", "));
}
function ff(args){
  const proc=spawnSync("ffmpeg",["-y","-v","error","-nostdin",...args],{cwd:folder,encoding:"utf8"});
  if(proc.status!==0)throw Error(proc.stderr||String(proc.error));
}
async function proof(browser){
  fs.mkdirSync(F("proof"),{recursive:true});
  const capture=await pageFor(browser);
  const frames=new Set([0,score.frames-1]);
  for(const b of score.beats) for(const n of [b.frame-1,b.frame,Math.round((b.end+b.at)*.5*score.fps)])frames.add(Math.min(score.frames-1,Math.max(n,0)));
  const ids=[...frames].sort((a,b)=>a-b);
  for(let i=0;i<ids.length;i++)fs.writeFileSync(F("proof/"+String(i).padStart(5,"0")+".jpg"),await capture(ids[i]));
  fs.writeFileSync(F("proof/index.json"),JSON.stringify(ids.map((frame,i)=>({i,frame,sec:frame/score.fps})),null,2));
  ff(["-framerate","30","-start_number","0","-i","proof/%05d.jpg","-vf","trim=end_frame="+ids.length+",scale=216:384,tile=5x4:padding=5:margin=6:color=0x777777","-q:v","2","-frames:v",String(Math.ceil(ids.length/20)),"proof/sheet-%03d.jpg"]);
  console.log("Review",ids.length,"frames on",Math.ceil(ids.length/20),"sheets in proof/. Use index.json for timing.");
}
async function render(browsers){
  const orbit=mode==="orbit"
  const start=Number(process.env.FIRST||0),limit=Number(process.env.LAST||score.frames)
  const pieces=Array.from({length:Math.min(jobs,score.frames)},(_,i)=>"part-"+i+".mp4");
  const captures=[];
  const tasks=pieces.map(async(name,i)=>{
    const capture=await pageFor(browsers[i]);captures.push(capture);
    const a=start+Math.floor(i*(limit-start)/pieces.length),b=start+Math.floor((i+1)*(limit-start)/pieces.length);
    if(orbit) {
      const world=await (await browsers[i].pages()).at(-1).evaluate(()=>window.plazaInfo)
      fs.writeFileSync(F('evidence/scene.json'),JSON.stringify({...world,start,limit},null,2))
    }
    const proc=spawn("ffmpeg",["-y","-v","error","-f","image2pipe","-framerate",String(score.fps),"-vcodec","mjpeg","-i","-","-an","-vf","scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p","-c:v","libx264","-preset","fast","-crf",orbit?"13":"15","-threads","3","-colorspace","bt709","-color_trc","bt709","-color_primaries","bt709","-video_track_timescale","90000",name],{cwd:folder,stdio:["pipe","ignore","inherit"]});
    const done=once(proc,"close");
    try{
      for(let f=a;f<b;f++){
        if(!proc.stdin.write(await capture(f)))await once(proc.stdin,"drain");
        if((f-a)%120===119) console.log(name,f+1-a,"/",b-a);
      }
    }finally{proc.stdin.end()}
    if((await done)[0]!==0)throw Error(name+" encoder failed");
    const edge = await (await browsers[i].pages()).at(-1).evaluate(()=>window.vignetteGuard);
    if(edge.frames !== b-a)throw Error("Missing per-frame vignette checks");
    fs.writeFileSync(F('evidence/vignette-'+i+'.json'),JSON.stringify({first:a,last:b-1,...edge},null,2));

  });
  await Promise.all(tasks);
  const out=layoutReport(captures.flatMap(c=>c.layouts),"evidence/layout.json");
  printLayout(out,"Render");
  if(out.length&&process.env.LAYOUT!=="report")throw Error("Layout check failed. Fix the overlaps and small text, or declare an intended overlap in ALLOW. Set LAYOUT=report to encode anyway.");
  fs.writeFileSync(F("parts.txt"),pieces.map(p=>"file '"+p+"'").join("\n")+"\n");
  ff(["-f","concat","-safe","1","-i","parts.txt","-c","copy",process.env.SEGMENT||"picture.mp4"]);
  for(const p of pieces)fs.unlinkSync(F(p));
  fs.unlinkSync(F("parts.txt"));
}
(async()=>{
  const browsers=[];
  try{
    for(let i=0;i<(["proof","layout"].includes(mode)?1:Math.min(jobs,score.frames));i++) browsers.push(await pp.launch({headless:true,protocolTimeout:45000,executablePath:exe,args:["--use-angle=metal","--enable-gpu","--ignore-gpu-blocklist","--allow-file-access-from-files","--disable-background-networking","--disable-background-timer-throttling","--disable-renderer-backgrounding","--mute-audio"]}));
    if(mode==="artwork"){let cap=await pageFor(browsers[0]);fs.mkdirSync(F("tests"),{recursive:true});fs.writeFileSync(F('Cover.jpg'),await cap(-1));fs.copyFileSync(F('Cover.jpg'),F('tests/cover.jpg'))}
  else if(mode==="still"){let cap=await pageFor(browsers[0]);fs.mkdirSync(F("tests"),{recursive:true});
    for(const t of process.argv.slice(5))fs.writeFileSync(F("tests/"+t+".jpg"),await cap(Math.round(+t*score.fps)));
    printLayout(layoutReport(cap.layouts,"evidence/layout-stills.json"),"Stills");
  }else if(mode==="layout"){let cap=await pageFor(browsers[0]);const step=Math.max(1,jobs||3);
    for(let f=0;f<score.frames;f+=step)await cap(f,false);
    const out=layoutReport(cap.layouts,"evidence/layout.json");printLayout(out,"Layout, every "+step+" frames");if(out.length)process.exitCode=2;
  }else if(mode==="proof") await proof(browsers[0]); else await render(browsers);
  }finally{await Promise.allSettled(browsers.map(b=>b.close()))}
})().then(()=>process.exit(process.exitCode||0)).catch(e=>{console.error(e.stack.slice(0,1800));process.exit(1)});
