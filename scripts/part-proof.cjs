// Isolated stills only. The studio and custom scenes share the exact same pinned part source.
const fs=require('node:fs'),path=require('node:path'),{fileURLToPath,pathToFileURL}=require('node:url');
const [dir,out,list]=process.argv.slice(2),folder=fs.realpathSync(dir);
const F=k=>path.join(folder,k);
function puppeteer(){
  const candidates=[process.env.PUPPETEER_CORE,'puppeteer-core','puppeteer'];
  const d=path.join(require('node:os').homedir(),'.npm/_npx');
  if(fs.existsSync(d))for(const entry of fs.readdirSync(d))candidates.push(path.join(d,entry,'node_modules/puppeteer-core'));
  for(const id of candidates.filter(Boolean)){try{return require(id)}catch{}}
  throw Error('Install puppeteer-core or set PUPPETEER_CORE');
}
const exe=[process.env.CHROME_BIN,'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(p=>p&&fs.existsSync(p));
async function run(){
  const browser=await puppeteer().launch({headless:true,executablePath:exe,args:['--allow-file-access-from-files','--disable-background-networking']});
  try{
    for(const kit of ['insta-kit','youtube-kit']){
      const page=await browser.newPage();
      await page.setRequestInterception(true);
      page.on('request',r=>{
        const u=r.url();
        if(u.startsWith('file:')&&fileURLToPath(u).startsWith(folder+path.sep))r.continue();
        else r.abort();
      });
      await page.goto(pathToFileURL(F('index.html')).href);
      await page.evaluate(async kit=>{
        window.SCORE={kit};
        const {paint}=await import('./studio.js');
        const shots=new Map();
        window.still=async (id,p)=>{
          if(!shots.has(id))shots.set(id,{mode:'part',component:id,travel:[0,1]});
          const canvas=await paint(shots.get(id),{dt:p});
          return canvas.toDataURL('image/jpeg',.94).split(',')[1];
        };
      },kit);
      for(const id of JSON.parse(list)){
        let first;
        for(const p of [0,.34,.4,.6,1,0]){
          const jpg=await page.evaluate((...args)=>window.still(...args),id,p);
          if(p===0&&first){
            if(first!==jpg)throw Error('Non-reproducible seek for '+id);
            continue;
          }
          if(p===0)first=jpg;
          fs.writeFileSync(path.join(out,id+'-'+kit+'-'+Math.round(100*p)+'.jpg'),Buffer.from(jpg,'base64'),{flag:'wx'});
        }
        console.log(kit,id,'5 stills and repeatable seek');
      }
      await page.close();
    }
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});
