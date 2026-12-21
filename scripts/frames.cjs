// Render seekable HTML in local Chromium. Capture only assets inside the episode.
const fs=require("fs"), path=require("path"), {spawn,spawnSync}=require("child_process");
const {once}=require("events"), {pathToFileURL,fileURLToPath}=require("url");
const [folder,mode,count]=process.argv.slice(2), jobs=Number(count), F=name=>path.join(folder,name);
const score=JSON.parse(fs.readFileSync(F("score.json"),"utf8"));
const wide=score.kit==="youtube-kit";
const width=wide?1920:1080,height=wide?1080:1920;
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
  await p.setViewport({width,height,deviceScaleFactor:1});
  const errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  await p.setRequestInterception(true);
  p.on("request",r=>{
    const u=r.url();
    if(u.startsWith("data:") || u.startsWith("blob:") || (u.startsWith("file:") && fileURLToPath(u).startsWith(folder+path.sep)))r.continue();
    else {errors.push("Use a local media file for "+u.slice(0,90));r.abort()}
  });
  await p.goto(pathToFileURL(F("index.html")).href,{waitUntil:"load"});
  await p.evaluate(async()=>{ await window.loadedFrame; await document.fonts.ready; });
  const dims=await p.evaluate(()=>{const c=document.querySelector('#canvas');return c?[c.offsetWidth,c.offsetHeight]:null});
  if(dims && (dims[0]!==width||dims[1]!==height))throw Error('Kit and stage size disagree: '+dims.join('x'));
  if(!wide) await p.evaluate(require('./vignette-guard.cjs'));
  const cdp=await p.createCDPSession();
  return async frame=>{
    if(errors.length)throw Error(errors.join("\n"));
    await p.evaluate(async f=>{await window.seekFrame(f)},frame);
    if(errors.length)throw Error("Frame "+frame+" "+errors.join("\n"));
    const result=await cdp.send("Page.captureScreenshot",{format:"jpeg",quality:96,fromSurface:true,optimizeForSpeed:true});
    return Buffer.from(result.data,"base64");
  }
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
  for(const n of score.inspectFrames||[])frames.add(n);
  const ids=[...frames].sort((a,b)=>a-b);
  const stamps = {};
  for(let i=0;i<ids.length;i++){
    const name = String(i).padStart(5,"0")+".jpg", file = F("proof/"+name);
    const data = await capture(ids[i]);
    if(fs.existsSync(file) && (!fs.lstatSync(file).isFile() || fs.statSync(file).nlink!==1))
      throw Error("Expected an unlinked preview image: "+file);
    fs.writeFileSync(file,data);
    stamps[name] = require("node:crypto").createHash("sha256").update(data).digest("hex");
  }
  fs.writeFileSync(F("proof/index.json"),JSON.stringify(ids.map((frame,i)=>({i,frame,sec:frame/score.fps})),null,2));
  ff(["-framerate","30","-start_number","0","-i","proof/%05d.jpg","-vf","trim=end_frame="+ids.length+(wide?",scale=384:216,tile=4x5":",scale=216:384,tile=5x4")+":padding=5:margin=6:color=0x777777","-q:v","2","-frames:v",String(Math.ceil(ids.length/20)),"proof/sheet-%03d.jpg"]);
  fs.writeFileSync(F("proof/.generated-frames.json"),JSON.stringify(stamps));
  console.log("Review",ids.length,"frames on",Math.ceil(ids.length/20),"sheets in proof/. Use index.json for timing.");
}
async function render(browsers){
  const pieces=Array.from({length:Math.min(jobs,score.frames)},(_,i)=>"part-"+i+".mp4");
  const tasks=pieces.map(async(name,i)=>{
    const capture=await pageFor(browsers[i]);
    const a=Math.floor(i*score.frames/pieces.length),b=Math.floor((i+1)*score.frames/pieces.length);
    const proc=spawn("ffmpeg",["-y","-v","error","-f","image2pipe","-framerate",String(score.fps),"-vcodec","mjpeg","-i","-","-an","-vf","scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p","-c:v","libx264","-preset","veryfast","-crf","15","-threads","3","-colorspace","bt709","-color_trc","bt709","-color_primaries","bt709","-video_track_timescale","90000",name],{cwd:folder,stdio:["pipe","ignore","inherit"]});
    const done=once(proc,"close");
    try{
      for(let f=a;f<b;f++){
        if(!proc.stdin.write(await capture(f)))await once(proc.stdin,"drain");
        if((f-a)%300===299) console.log(name,f+1-a,"/",b-a);
      }
    }finally{proc.stdin.end()}
    if((await done)[0]!==0)throw Error(name+" encoder failed");
  });
  await Promise.all(tasks);
  fs.writeFileSync(F("parts.txt"),pieces.map(p=>"file '"+p+"'").join("\n")+"\n");
  ff(["-f","concat","-safe","1","-i","parts.txt","-c","copy","picture.mp4"]);
  for(const p of pieces)fs.unlinkSync(F(p));
  fs.unlinkSync(F("parts.txt"));
}
(async()=>{
  const browsers=[];
  try{
    for(let i=0;i<(mode==="proof"?1:Math.min(jobs,score.frames));i++) browsers.push(await pp.launch({headless:true,protocolTimeout:45000,executablePath:exe,args:[...(fs.existsSync(F("studio.js"))?["--allow-file-access-from-files"]:[]),"--disable-background-networking","--disable-background-timer-throttling","--disable-renderer-backgrounding","--mute-audio"]}));
    if(mode==="proof") await proof(browsers[0]); else await render(browsers);
  }finally{await Promise.allSettled(browsers.map(b=>b.close()))}
})().catch(e=>{console.error(e.message.slice(0,1800));process.exitCode=1});
