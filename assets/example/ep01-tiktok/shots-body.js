/* ---------- Phone shots: phone 480 wide on the left, prebuffer panel on the right ---------- */
function swipeState(t,at){return cl((t-at)/.36)}
function phoneAt(x,y,w,cur,nxt,sw,tc,tn,played=0,tap=null){return iphone(x,y,w,g=>screenFeed(g,cur,nxt,sw,tc,tn,played),tap)}
function thumbTap(t,at){const u=cl((t-at+.3)/.25)*(1-cl((t-at-.3)/.2));return [.5,mix(.72,.4,cl((t-at+.05)/.35)),u]}
const PH={x:60,y:620,w:480},SL={x:580,y:620,w:450}
const rowY=i=>SL.y+64+i*118+50
// An iOS activity spinner, then the red wrong button stamped over it.
function noSpinner(cx,cy,t,at){const k=eo((t-at+.45)/.3)*(1-ez((t-at-1.2)/.3));if(k<=0)return
 c.save();c.globalAlpha=k;dot(c,cx,cy,92,'rgba(20,20,24,.72)')
 for(let i=0;i<12;i++){const a=i/12*tau+Math.floor(t*12)/12*tau;c.save();c.translate(cx,cy);c.rotate(a);c.globalAlpha=k*(.25+.75*((i)/11));rr(c,-5,-58,10,30,5,'#fff');c.restore()}
 const x=cl((t-at)/.22),s=x<1?eo(x)*1.18-(x>.7?(x-.7)*.6:0):1
 if(x>0){c.save();c.translate(cx+64,cy-64);c.scale(s,s);dot(c,0,0,44,'#fff');dot(c,0,0,38,RD);c.strokeStyle='#fff';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(-15,-15);c.lineTo(15,15);c.moveTo(15,-15);c.lineTo(-15,15);c.stroke();c.restore()}
 c.restore()}
function shotPhone1(t){
 const s1=Q('b1_0'),sw=swipeState(t,s1),move=T2(t,A('b2_0'),.7)
 const x=mix(300,PH.x,move)
 const ph=phoneAt(x,PH.y,PH.w,sw>=1?'v1':'v6',sw>=1?null:'v1',sw>=1?0:sw,t,t-s1,cl((t-s1)/14),thumbTap(t,s1))
 if(t>Q('b1_1')&&t<A('b2_0')){c.save();c.globalAlpha=T2(t,Q('b1_1'),.3)*(1-T2(t,A('b2_0')-.3,.3));mt('▶ PLAYING · 0 MS WAIT',540,PH.y+ph.h+34,22,'#00857f','center',800);c.restore()}
 noSpinner(x+PH.w/2,PH.y+ph.h*.46,t,Q('b1_3'))
 if(move>0){c.save();c.globalAlpha=move;c.translate((1-move)*60,0);slots(SL.x,SL.y,SL.w,[{id:'v1',fill:1},{q:t>Q('b3_1')?T2(t,Q('b3_1'),.3):0},{},{},{}],t);c.restore()
  if(t>Q('b2_2'))mt('stored before the swipe',805,1310,23,'#00857f','center',700)}
}
const DROPS=['b14_1','b14_2','b14_3']
function shotPhone2(t){
 const sw0=Q('b12_0'),order=['v1','v6','v3','v4','v2']
 const fillAt=[Q('b11_2')-.3,Q('b11_2')+.15,Q('b11_3')-.1,Q('b11_3')+.3,Q('b11_4')]
 const skipAt=DROPS.map(k=>Q(k)),drop=Q('b14_4')+.1
 let cur='v1',nxt=null,sw=0,tc=t-sw0,tn=0
 if(t<sw0-.3){cur='v10';tc=t}
 else if(t<sw0+.36){cur='v10';nxt='v1';sw=swipeState(t,sw0);tc=t;tn=t-sw0}
 const chain=[sw0,...skipAt]
 for(let i=0;i<3;i++){const s=skipAt[i];if(t>=s-.3&&t<s+.36){cur=order[i];nxt=order[i+1];sw=swipeState(t,s);tc=t-chain[i];tn=t-s}else if(t>=s+.36){cur=order[i+1];nxt=null;sw=0;tc=t-s}}
 const swAt=t<sw0+.36?sw0:skipAt.findLast(s=>t>=s-.3)??sw0
 phoneAt(PH.x,PH.y,PH.w,cur,nxt,sw,tc,tn,cl(tc/14),thumbTap(t,swAt))
 const rows=order.map((id,i)=>{const f=cl((t-fillAt[i])/.5);let r={id,fill:f}
  if(i===0&&t>=sw0+.2)r.state='play',r.played=cl((t-sw0)/14)
  if(i>=1&&i<=3){const s=chain[i],e=skipAt[i];if(t>=s+.2)r.state=t>=e?'skip':'play',r.played=cl((Math.min(t,e)-s)/4.17)*.999+.001
   if(t>=e)r.state='skip';r.drop=cl((t-drop-(i-1)*.1)/.5)}
  return r})
 if(t<A('b11_0'))rows.forEach(r=>r.fill=0)
 slots(SL.x,SL.y,SL.w,rows,t)
 if(t>drop-.2){const k=T2(t,drop,.4),total=3*(1024*(1-.24));panel(SL.x,1300,SL.w,190,'DISCARDED');c.save();c.globalAlpha=k
  for(let i=0;i<3;i++)thumb(order[i+1],SL.x+28+i*66,1370,54,96,7,0,.55)
  odo(total*k,SL.x+SL.w-24,1396,40,RD,'right',0,' KB');mt('downloaded, never played',SL.x+SL.w-24,1444,19,DIM,'right',600);c.restore()}
 DOCQ.push(['dashletPre',A('b11_0')+.05,Q('b11_2')-.35])
 if(t>A('b11_0')&&t<A('b12_0'))EVI='OBSERVED · 2022 STUDY · ANDROID APP'
 if(t>A('b14_0'))EVI='EXAMPLE · ONE SECOND EACH'
}
function shotPredict(t){
 const order=['v6','v3','v4','v2','v8'],likely=[1,0,0,1,0],shrink=T2(t,Q('b16_2'),.6)
 phoneAt(PH.x,PH.y,PH.w,'v6',null,0,t,0,cl((t-A('b16_0'))/14))
 const rows=order.map((id,i)=>({id,fill:likely[i]?1:mix(1,.25,shrink),state:''}))
 slots(SL.x,SL.y,SL.w,rows,t)
 if(t>Q('b16_1'))rows.forEach((r,i)=>{c.save();c.globalAlpha=T2(t,Q('b16_1'),.3);mt(likely[i]?'LIKELY WATCH':'LIKELY SKIP · SMALLER RANGE',SL.x+SL.w-24,rowY(i)+54,16,likely[i]?'#00857f':RD,'right',700);c.restore()})
 EVI='PROPOSED DESIGN · DELOAD, BYTEDANCE 2025'
}
function shotFinal(t){
 const s=Q('b25_0'),sw=swipeState(t,s)
 phoneAt(PH.x,PH.y,PH.w,sw>=1?'v9':'v5',sw>=1?null:'v9',sw>=1?0:sw,t,t-s,sw>=1?cl((t-s)/14):.9,thumbTap(t,s))
 const rows=NEXT.slice(0,5).map((id,i)=>({id,fill:1,state:i===0&&t>s+.2?'play':'',played:i===0&&t>s+.2?cl((t-s)/14):0}))
 slots(SL.x,SL.y,SL.w,rows,t)
 if(t>Q('b25_3'))mt('first megabyte, already waiting',805,1310,23,'#00857f','center',700)
}
/* ---------- Feed service, the year and the score ---------- */
function listPanel(x,y,w,rows,t,title,o={}){
 const rh=o.rh||76,h=56+rows.length*rh+14,z=o.z||1
 panel(x,y,w,h,title)
 rows.forEach(r=>{if(r.alpha<=0)return;const yy=y+64+r.pos*rh
  c.save();c.globalAlpha*=r.alpha??1
  if(r.hot){rr(c,x+8,yy-2,w-16,rh-6,8,r.hot==='rule'?'#fde9ed':'#e3f8f7');c.fillStyle=r.hot==='rule'?RD:CY;c.fillRect(x+8,yy-2,5,rh-6)}
  mt(String(Math.round(r.pos)+1).padStart(2,'0'),x+38,yy+rh/2-4,21*z,'#6f6f6f','center',700)
  if(r.link){mt('https://…/video/'+FEEDV[r.id].vid,x+70,yy+rh/2-4,20*z,'#00857f','left',700,w-90)}
  else{const th=rh-16;thumb(r.id,x+66,yy+3,th*.56,th,5,t,r.dim||0)
   label(c,'@'+FEEDV[r.id].who,x+80+th*.56,yy+rh*.3,23*z,r.hot==='rule'?RD:INK,'left',700,'Jakarta',300*z,0)
   mt(shortId(r.id),x+80+th*.56,yy+rh*.66,18*z,'#777','left',500)
   if(r.score!=null)odo(r.score,x+w-26,yy+rh/2-4,30*z,r.hot?INK:'#3a3c42','right',2)}
  c.restore()})
 return {h}
}
// The year rolls up like an odometer before the source appears.
function yearRoll(t,a,target=2022,from=2014){const u=cl((t-a)/1.15),k=eo((t-a)/.3)*(1-ez((t-a-1.7)/.35));if(k<=0)return
 c.save();c.globalAlpha=k;mt('BACK IN',540,880,28,DIM,'center',700);odo(mix(from,target,ez(u)),540,1040,230,INK,'center',0,'','Plex',false);c.restore()}
function shotFeed(t){
 const rowsAt=Q('b4_4')
 if(t<A('b4_1')+.6){yearRoll(t,A('b4_0')+.05);if(t<A('b4_1')+.2)return}
 rackFrame(60,640,380,[{h:66,label:'feed api',kind:'bays'},{h:66,label:'ranking',kind:'vent',port:true},{h:112,label:'candidates',kind:'bays'},{h:66,label:'cdn edge',kind:'bays'}],'FOR YOU SERVICE')
 const req=rowsAt-.7
 iphone(110,1080,250,g=>screenFeed(g,'v1',null,0,t,0,.5))
 circuit([[235,1080],[235,1010]],T2(t,req-.4,.4),WIRE,2.6,true)
 token([[235,1080],[235,1010]],cl((t-req)/.6),'GET feed')
 circuit([[440,760],[470,760],[470,700],[490,700]],T2(t,rowsAt-.3,.35),WIRE,2.6,true)
 const sorted=[...FEED].sort((a,b)=>SCORE0[b]-SCORE0[a]),sortK=T2(t,Q('b5_7'),.8)
 const rows=FEED.map((id,i)=>({id,pos:mix(i,sorted.indexOf(id),sortK),alpha:cl((t-rowsAt-i*.09)/.25),score:t>Q('b5_2')?SCORE0[id]*cl((t-Q('b5_2')-i*.07)/.6):null,hot:sortK>.5&&sorted.indexOf(id)===0?'top':''}))
 listPanel(490,600,550,rows,t,'FEED RESPONSE · 10 ITEMS')
 if(t>Q('b5_2')){c.save();c.globalAlpha=T2(t,Q('b5_2'),.3);mt('PREDICTION SCORE',1014,632,17,'#00857f','right',700);c.restore()}
 DOCQ.push(['dashletList',A('b4_1')+.25,rowsAt-.15])
 EVI=t<A('b5_0')?'OBSERVED · 2022 STUDY':'TIKTOK TRANSPARENCY CENTER · SCORES ARE EXAMPLES'
}
// Billions: the feed shrinks into one cell of a wall of videos that fills the whole frame.
function wallZoom(t){return T2(t,A('b6_0')+.05,1.9)}
function drawWall(t,kz,fx,fy,inner){
 c.save();c.translate(fx,fy);c.scale(kz,kz);c.translate(-fx,-fy)
 c.fillStyle='#171922';c.fillRect(-40000,-40000,80000,80000)
 const span=Math.ceil(.6/kz)+1
 for(let gy=-span;gy<=span;gy++)for(let gx=-span;gx<=span;gx++){if(!gx&&!gy)continue;const id=ids[((gx*7+gy*13)%ids.length+ids.length)%ids.length],v=FEEDV[id]
  c.save();c.beginPath();c.roundRect(gx*1080+18,gy*1920+18,1044,1884,46);c.clip();cover(c,photo[id],gx*1080,gy*1920,1080,1920,t+gx,v.fx,v.fy,.04);c.restore()}
 c.save();c.beginPath();c.roundRect(18,18,1044,1884,46);c.clip();inner();c.restore()
 c.restore()
}
/* ---------- Funnel: the wall pours into a glass funnel, a few thousand fall out, ranking scores them ---------- */
function funnelSet(){return reuse('funnel3',()=>{
 const s=stage(11);s.background=null;s.environmentIntensity=.9
 const tex=ids.map(id=>{const m=material(144,256,(g,w,h)=>{cover(g,photo[id],0,0,w,h,0,FEEDV[id].fx,FEEDV[id].fy,0)},true);m.side=T.DoubleSide;return m})
 const lathe=new T.LatheGeometry([[.28,0],[.32,.4],[.7,1.1],[1.5,2],[2.6,2.8],[2.75,2.9]].map(([r,y])=>new T.Vector2(r,y)),72)
 const fm=new T.MeshStandardMaterial({color:'#b8d6df',roughness:.06,metalness:.92,transparent:true,opacity:.42,side:T.DoubleSide,depthWrite:false})
 const fun=mesh(s,lathe,fm,0,3.2,0);fun.castShadow=false
 ring(s,0,6.1,0,2.75,.045,lit('#25f4ee'),'y');ring(s,0,3.2,0,.3,.04,lit('#fe2c55'),'y')
 const tiles=[];for(let i=0;i<240;i++){const p=plate(s,0,0,0,.34,.6,tex[i%tex.length]);p.castShadow=false;tiles.push(p)}
 box(s,0,.12,0,10,.1,1.2,mat('#2a2c33',.4,.5),.04)
 const gate=group(s,1.6,0,0);box(gate,-.95,1.25,0,.16,2.5,.5,mat('#c9cdd6',.2,.85),.04);box(gate,.95,1.25,0,.16,2.5,.5,mat('#c9cdd6',.2,.85),.04);box(gate,0,2.5,0,2.06,.18,.5,mat('#c9cdd6',.2,.85),.04);box(gate,0,2.4,.27,1.7,.035,.02,lit('#fe2c55'))
 const cards=[];for(let i=0;i<8;i++){const p=plate(s,0,0,0,.66,1.17,tex[(i*3)%tex.length]);cards.push(p)}
 return {s,tiles,cards}})}
function shotFunnel(t){
 const {s,tiles,cards}=funnelSet(),T0=A('b7_0')
 for(let i=0;i<tiles.length;i++){const p=tiles[i],gx=(i%20)-9.5,gy=Math.floor(i/20)
  const L=T0+.15+rnd(i+11)*2.2,u=cl((t-L)/1.7)
  const sx=gx*.52,sy=13.5-gy*.9,sz=-1.2
  const loop=t>L+1.7?fract((t-L-1.7)*.42+rnd(i)):0
  let x,y,z,sc=1
  if(t<L){x=sx;y=sy;z=sz}
  else if(t<L+1.7){const e=ez(u),a=i*2.4+t*1.6,r=mix(2.6,.3,e**1.6);x=mix(sx,Math.cos(a)*r,e);y=mix(sy,mix(6.4,3.3,e),e);z=mix(sz,Math.sin(a)*r,e);sc=mix(1,.5,e)}
  else{const a=i*2.4+t*1.6,r=mix(2.6,.26,loop**1.4);x=Math.cos(a)*r;y=mix(8.6,3.3,loop);z=Math.sin(a)*r;sc=mix(1,.45,loop)}
  p.position.set(x,y,z);p.rotation.set(0,(t*.7+i)%tau,0);p.scale.setScalar(sc)}
 const flow=t>A('b7_5')
 cards.forEach((p,i)=>{const ph=fract(i/8+(t-A('b7_5'))*.2),x=mix(-4.6,4.6,ph);p.position.set(x,.88,.1);p.visible=flow;p.scale.setScalar(flow?1:.001)})
 const settle=T2(t,T0,1.2)
 cam(0,mix(7.5,3.6,settle),0,mix(13,10.6,settle),0,mix(2,7,settle),1080,540,29);paint(s)
 // Who describes it, then the two stages.
 const bd=T2(t,A('b7_0')+.1,.3)*(1-T2(t,Q('b7_2'),.3)),dy=T2(t,Q('b7_2'),.3)*(1-T2(t,A('b7_5')-.3,.3))
 if(bd>0){c.save();c.globalAlpha=bd;shine(540,560,330,'#ffffffdd');logo(c,'bytedance-wordmark',540,560,560,96);c.restore()}
 if(dy>0){c.save();c.globalAlpha=dy;shine(540,560,330,'#ffffffdd');logo(c,'douyin-wordmark',540,550,330,130,'#171922');mt('DOUYIN · TIKTOK’S CHINESE SISTER APP',540,640,22,INK,'center',800);c.restore()}
 if(t>Q('b7_6')){const p0=pt(0,6.3,0);c.save();c.globalAlpha=T2(t,Q('b7_6'),.3);st('Retrieval',p0[0],p0[1]-58,50,INK,'center',800);mt('billions → a few thousand',p0[0],p0[1]-10,26,'#00857f','center',700);c.restore()}
 if(t>A('b7_7')){const p0=pt(1.6,2.95,0);c.save();c.globalAlpha=T2(t,A('b7_7'),.3);st('Ranking model',p0[0],p0[1]-36,44,INK,'center',800);mt('scores just those',p0[0],p0[1]+6,24,RD,'center',700);c.restore()
  cards.forEach((p,i)=>{if(p.position.x<1.7)return;const q=pt(p.position.x,1.6,.1);mt((.55+.42*rnd(i+3)).toFixed(2),q[0],q[1],26,INK,'center',800)})}
 DOCQ.push(['douyin',A('b7_3')+.1,A('b7_5')-.1])
 EVI='BYTEDANCE PAPER · DOUYIN, NOT CONFIRMED FOR TIKTOK'
}
/* ---------- Ranked list and the rule ---------- */
function shotRank(t){
 const ranked=['v1','v2','v6','v3','v4','v8'],after=['v1','v6','v3','v4','v2','v8']
 const ruleOn=T2(t,A('b9_0'),.4),move=T2(t,Q('b9_6'),.8)
 const rows=ranked.map((id,i)=>{const p1=after.indexOf(id);const hot=(id==='v1'&&t>Q('b8_1')-.2&&t<A('b9_0'))?'top':(t>Q('b9_3')-.2&&(id==='v1'||id==='v2')&&move<.5)?'rule':id==='v2'&&move>=.5?'rule':''
  return {id,pos:mix(i,p1,move),alpha:cl((t-A('b8_0')+.1-i*.08)/.3),score:[.94,.90,.86,.84,.81,.79][i],hot}})
 if(ruleOn>0){c.save();c.globalAlpha=ruleOn;nameplate(170,600,740,40,'DIVERSITY RULE · NO SAME CREATOR TWICE IN A ROW',18);c.restore()}
 listPanel(160,660,760,rows,t,'RANKED FOR YOU',{rh:92,z:1.12})
 if(move>0){c.save();c.globalAlpha=move;mt('rank 2 → 5',540,660+56+6*92+60,30,RD,'center',800);c.restore()}
 DOCQ.push(['newsroom',Q('b9_1')-.1,Q('b9_4')-.1])
 EVI=t<A('b9_0')?'SCORES ARE EXAMPLES':'TIKTOK NEWSROOM · 2021'
}
function shotLinks(t){
 const after=['v1','v6','v3','v4','v2','v8','v11','v10','v5','v12'],flip=i=>t>A('b10_2')+.08*i
 const rows=after.map((id,i)=>({id,pos:i,alpha:1,link:flip(i),score:null}))
 listPanel(50,620,640,rows,t,'FEED RESPONSE · 10 LINKS',{rh:78})
 iphone(740,760,290,g=>screenFeed(g,'v10',null,0,t,0,.6))
 circuit([[690,1000],[715,1000],[715,1020],[740,1020]],T2(t,Q('b10_1'),.4),WIRE)
 for(let i=0;i<4;i++)token([[690,1000],[740,1000]],cl((t-Q('b10_2')-.4-i*.25)/.5),'url',CY)
 if(t>Q('b10_3')){c.save();c.globalAlpha=T2(t,Q('b10_3'),.3);mt('10 links · 0 bytes of video',370,1530,24,'#00857f','center',800);c.restore()}
 EVI='OBSERVED · 2022 STUDY'
}
function fmtKB(v){return Math.round(v).toLocaleString('en-US')+' KB'}
function shotWaste(t){
 panel(140,660,800,520,'DISCARDED · THIS SESSION')
 for(let i=0;i<3;i++){thumb(['v6','v3','v4'][i],180+i*110,740,90,160,8,0,.55);mt('-'+fmtKB(1024*.76),225+i*110,930,18,RD,'center',700)}
 const n=cl((t-A('b15_0'))/3)
 odo(2334,900,780,44,RD,'right',0,' KB');mt('downloaded, never watched',900,830,20,DIM,'right',600)
 for(let i=0;i<24;i++){const x=180+(i%12)*62,y=1000+Math.floor(i/12)*70,on=i<3+Math.floor(n*21);rr(c,x,y,50,56,6,on?'#fde9ed':'#f1eee6',on?'#f2a8b6':EDGE,1.4)}
 mt('every early swipe adds a tile',540,1150,20,DIM,'center',600)
 DOCQ.push(['register',A('b15_0')+.1,A('b16_0')-.1])
 EVI='SIGCOMM 2025 · DOUYIN AND KUAISHOU'
}
