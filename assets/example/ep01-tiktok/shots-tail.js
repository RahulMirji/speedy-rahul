/* ---------- Edit list, global margin, blur behind overlays. The camera stays locked. ---------- */
const BOX={
 shotPhone1:t=>{const m=T2(t,A('b2_0'),.7);return [mix(300,60,m),620,mix(780,1030,m),mix(1690,1631,m)]},
 shotPhone2:()=>[60,620,1030,1631],shotPredict:()=>[60,620,1030,1631],shotFinal:()=>[60,620,1030,1631],
 shotFeed:()=>[60,600,1040,1610],shotRank:()=>[160,590,920,1335],shotLinks:()=>[50,620,1030,1550],
 shotWaste:()=>[140,650,940,1190],shotNext:()=>[60,640,1040,1570],shotCrash:()=>[60,600,1020,1600]}
const cuts=[[0,opening],[A('b1_0')-.05,shotPhone1],[A('b4_0'),shotFeed],[A('b7_0'),shotFunnel],[A('b8_0'),shotRank],[A('b10_0'),shotLinks],[A('b11_0'),shotPhone2],[A('b15_0'),shotWaste],[A('b16_0'),shotPredict],[A('b17_0'),shotPipe],[A('b21_0'),shotNext],[A('b22_0'),shotCrash],[A('b25_0')-.1,shotFinal],[A('b26_0'),opening]]
const ALLOW={}
const XF=5/30
function fitted(fn,t,a0,e0){
 const name=fn.name
 if(name==='shotPipe'){const k=1.25;c.save();c.beginPath();c.rect(0,CT-8,W,CB-CT+90);c.clip();c.translate(540,(CT+CB)/2);c.scale(k,k);c.translate(-540,-995);fn(t);c.restore();return}
 // Fit the shot's design box into the global margin. No focus zoom: Rahul rejected zoom-in-and-settle on EP-01.
 const [x0,y0,x1,y1]=BOX[name](t),k0=Math.min((CX1-CX0)/(x1-x0),(CB-CT)/(y1-y0))
 c.save();c.beginPath();c.rect(0,CT-8,W,CB-CT+90);c.clip();c.translate(540,(CT+CB)/2);c.scale(k0,k0);c.translate(-(x0+x1)/2,-(y0+y1)/2);fn(t);c.restore()
}
function run(j,t,collect){
 const [a0,fn]=cuts[j],e0=cuts[j+1]?.[0]??filmEnd
 const keepE=EVI,keepD=DOCQ;EVI='';DOCQ=[]
 if(collect)REG=[]
 bg2d()
 if(fn===opening||fn===shotFunnel)fn(t)
 else if(fn===shotFeed&&wallZoom(t)>0){const z=wallZoom(t);drawWall(t,mix(1,.052,z),540,(CT+CB)/2,()=>{bg2d();fitted(fn,t,a0,e0)})
  if(t>Q('b6_1')){c.save();c.globalAlpha=T2(t,Q('b6_1'),.4);c.shadowColor='#000';c.shadowBlur=30;label(c,'billions of videos',540,1300,78,'#fff','center',800,'Jakarta',1000,-1.5);c.shadowBlur=18;mt('your feed is one of these',540,1380,28,'#ffffffdd','center',700);c.restore()}}
 else fitted(fn,t,a0,e0)
 if(collect){window.__layout={shot:fn.name,...layoutOf(REG,ALLOW[fn.name]||[])};REG=null}
 if(!collect){EVI=keepE;DOCQ=keepD}
}
function blurFrame(px){const o=reuse('blurbuf',()=>{const b=document.createElement('canvas');b.width=W;b.height=H;return b});const g=o.getContext('2d');g.clearRect(0,0,W,H);g.drawImage(c.canvas,0,0);c.save();c.filter='blur('+px.toFixed(1)+'px)';c.drawImage(o,0,0);c.restore()}
function draw(f){
 const t=f/30,b=SCORE.beats.findLast(b=>b.start<=t+.5/30)||SCORE.beats[0]
 const i=cuts.findLastIndex(([a])=>a<=t),[a]=cuts[i]
 run(i,t,true)
 if(i>0&&t-a<XF){const e=EVI,d=DOCQ;c.save();c.globalAlpha=1-(t-a)/XF;run(i-1,t,false);c.restore();EVI=e;DOCQ=d}
 // Source pages: blur what is behind, then open the article in its Chrome tab.
 const active=DOCQ.filter(([k,a0,b0])=>t>=a0&&t<=b0)
 if(active.length){const [,a0,b0]=active[0],k=ez((t-a0)/.35)*(1-ez((t-b0+.3)/.3));if(k>0){blurFrame(12*k);c.save();c.globalAlpha=.16*k;c.fillStyle='#171922';c.fillRect(0,0,W,H);c.restore()}
  for(const [key,a0,b0] of active)docPage(t,key,a0,b0)}
 tracker(t)
 rahulVignette.paint(c,'ui')
 for(const fn0 of labels.splice(0))fn0()
 // Follow: centre the card, blur everything behind it.
 const fa=B.follow.at,bf=ez((t-fa+.75)/.28)*(1-ez((t-fa-1.95)/.3))
 if(bf>0){blurFrame(16*bf);c.save();c.globalAlpha=.2*bf;c.fillStyle='#171922';c.fillRect(0,0,W,H);c.restore()}
 const live=CreatorCards.paint(c,'instagram',(f-B.follow.frame)/30,mark.profile,{y:960})
 if(!live)txt('rahul_mirji.ai',1001,80,35,white,'right',800,'Jakarta',247)
 if(SCORE.tag)txt(SCORE.tag.replace(' ','\u2002'),79,80,35,white,'left',800,'Jakarta',560)
 caption(t,true,b)
}
window.cover=()=>{bg2d();opening(.62);rahulVignette.paint(c,'ui');for(const fn0 of labels.splice(0))fn0();mid('The next swipe',215,86,white,960,800,'Jakarta');mid('before it loads',318,86,'#25f4ee',960,800,'Jakarta');txt('rahul_mirji.ai',1001,80,35,white,'right',800,'Jakarta',247);if(SCORE.tag)txt(SCORE.tag.replace(' ','\u2002'),79,80,35,white,'left',800,'Jakarta',560)}
draw(0);window.seekFrame=f=>{try{draw(f)}catch(err){throw Error('frame '+f+' '+err.stack.split('\n').slice(0,5).join(' | '))}}
