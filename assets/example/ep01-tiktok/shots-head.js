// Episode 99 v3. Long, mostly locked shots that build one change per spoken cue.
const A=k=>start(k),Q=k=>cue(k),win=(t,a,b)=>t>=a&&t<b
await Promise.all(['tiktok-note-colour.png','tiktok-wordmark-black.png','tiktok-note-white.png','tiktok-note-cyan.png','tiktok-note-red.png','tiktok-wordmark-white.png','bytedance-wordmark.png','douyin-wordmark.png','apache-flink.png','kafka.svg','profile.png'].map(async f=>{const a=new Image();a.src='media/'+f;await a.decode();mark[f.replace(/\.(png|svg)$/,'')]=a}))
await loadPhotos();await loadDocs()
for(const f of ['700 40px Plex','500 40px Plex','700 50px Playfair','800 60px Playfair','600 46px News'])await document.fonts.load(f)
function logo(g,key,x,y,w,h=w,tint=null){const a=mark[key],k=Math.min(w/a.naturalWidth,h/a.naturalHeight),dw=a.naturalWidth*k,dh=a.naturalHeight*k
 if(g===c)reg('logo:'+key,x-dw/2,y-dh/2,dw,dh)
 if(!tint){g.drawImage(a,x-dw/2,y-dh/2,dw,dh);return}
 const o=document.createElement('canvas');o.width=Math.ceil(dw);o.height=Math.ceil(dh);const q=o.getContext('2d');q.drawImage(a,0,0,dw,dh);q.globalCompositeOperation='source-in';q.fillStyle=tint;q.fillRect(0,0,dw,dh);g.drawImage(o,x-dw/2,y-dh/2)}
// Use the kit layout for the rail, fitted shots and source windows. Older scores predate reelLayout.
const {progressY:PROGRESS_Y=404,contentTop:CT=500,contentBottom:CB=1650}=SCORE.reelLayout??{}
const CX0=40,CX1=1040
// EVI notes what a shot shows (example, proposed, a source). Record it in sources.md and say it in the voice. It is never drawn.
let EVI='',DOCQ=[]
const ids=Object.keys(FEEDV)
const wall=document.createElement('canvas');wall.width=540;wall.height=960;{const g=wall.getContext('2d');g.fillStyle='#171922';g.fillRect(0,0,540,960)
 for(let y=0;y<16;y++)for(let x=0;x<9;x++){const id=ids[(x*7+y*3+((x*y)%5))%ids.length];g.save();g.beginPath();g.roundRect(3+x*60,3+y*60,54,54,4);g.clip();const im=photo[id],k=Math.max(54/im.naturalWidth,54/im.naturalHeight)*1.4;g.drawImage(im,3+x*60+(54-im.naturalWidth*k)*rnd(x+y*9),3+y*60+(54-im.naturalHeight*k)*rnd(x*3+y),im.naturalWidth*k,im.naturalHeight*k);g.restore()}}
/* ---------- Progress bar, right under the caption ---------- */
const STAGES=[['LIST','b4_0'],['RANK','b7_0'],['PRELOAD','b10_0'],['SIGNALS','b17_0'],['RECOVERY','b22_0']]
function trackerVisible(t){if(t<A('b4_0')-.3||t>A('b26_0')-.05)return 0;const hide=Math.max(ez((t-A('b6_0'))/.3)*(1-ez((t-A('b8_0')+.25)/.3)),0);return cl((t-A('b4_0')+.3)/.3)*(1-cl((t-A('b26_0')+.25)/.2))*(1-hide)}
function tracker(t){
 const op=trackerVisible(t);if(op<=0.01)return
 const y=PROGRESS_Y,x0=262,step=150,xs=STAGES.map((_,i)=>x0+i*step),starts=STAGES.map(([,k])=>A(k)),endT=A('b26_0')
 let prog=0;for(let i=0;i<starts.length;i++){if(t>=starts[i]){const e=starts[i+1]??endT;prog=i+cl((t-starts[i])/(e-starts[i]))}}
 const px=mix(xs[0],xs.at(-1),cl(prog/(xs.length-1)))
 c.save();c.globalAlpha=op
 logo(c,'tiktok-note-colour',170,y,40,46)
 rr(c,xs[0],y-4,xs.at(-1)-xs[0],8,4,'#ffffff59')
 if(prog>0){const g=c.createLinearGradient(xs[0],0,xs.at(-1),0);g.addColorStop(0,'#25f4ee');g.addColorStop(1,'#fe2c55');rr(c,xs[0],y-4,px-xs[0],8,4,g)}
 const cur=STAGES.findLastIndex(([,k])=>t>=A(k))
 STAGES.forEach(([s0,k],i)=>{const x=xs[i],on=t>=A(k),f=cl((t-A(k))/.3),isCur=i===cur
  if(isCur){c.save();c.globalAlpha*=.32+.18*Math.sin(t*4);dot(c,x,y,30,'#fe2c55');c.restore()}
  dot(c,x,y,19,isCur?'#fe2c55':on?'#25f4ee':'#ffffff');c.save();c.strokeStyle=on?'#171922':'#17192266';c.lineWidth=3;c.beginPath();c.arc(x,y,19,0,tau);c.stroke();c.restore()
  if(on){c.save();c.globalAlpha*=f;dot(c,x,y,7,'#171922');c.restore()}
  c.save();c.shadowColor='#ffffffcc';c.shadowBlur=8;mt(s0,x,y+42,23,isCur?'#171922':on?'#2a2c33':'#6f6c66','center',800);c.restore()})
 c.restore()
}
