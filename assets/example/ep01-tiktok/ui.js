// The fictional feed. Photos are real (Wikimedia Commons, see photo-credits.txt). Creators and IDs are invented.
const FEEDV={
 v1:{who:'pawsandplay',cap:'she never misses 🥏',vid:'7301528846126927134',likes:'184.2K',com:'2,931',fav:'12.4K',sh:'8,102',fx:.5,fy:.25},
 v2:{who:'pawsandplay',cap:'fetch, round two',vid:'7301530011987434753',likes:'92.7K',com:'1,204',fav:'5,318',sh:'2,207',fx:.5,fy:.5},
 v3:{who:'wanderwei',cap:'golden hour session',vid:'7301519932604431622',likes:'41.0K',com:'611',fav:'2,980',sh:'790',fx:.62,fy:.5},
 v4:{who:'kickflipkai',cap:'finally landed it',vid:'7301488127730650376',likes:'12.9K',com:'402',fav:'611',sh:'198',fx:.5,fy:.3},
 v5:{who:'saltandsky',cap:'low tide, high wind',vid:'7301477730615148806',likes:'8,431',com:'97',fav:'240',sh:'61',fx:.45,fy:.5},
 v6:{who:'catnapclub',cap:'monday energy',vid:'7301466210933640455',likes:'230.5K',com:'4,870',fav:'21.1K',sh:'15.2K',fx:.5,fy:.4},
 v8:{who:'goldenhourbali',cap:'kuta, 17:55',vid:'7301455120938126598',likes:'51.3K',com:'733',fav:'3,940',sh:'1,022',fx:.5,fy:.5},
 v10:{who:'devdesk',cap:'code review is going great',vid:'7301444019826710789',likes:'66.8K',com:'1,980',fav:'4,402',sh:'3,317',fx:.45,fy:.5},
 v11:{who:'labdays',cap:'orange is his colour',vid:'7301432918714295560',likes:'47.6K',com:'512',fav:'2,031',sh:'640',fx:.45,fy:.5},
 v12:{who:'snoutsquad',cap:'airborne terrier',vid:'7301421817602880521',likes:'39.1K',com:'408',fav:'1,877',sh:'512',fx:.5,fy:.4},
 v9:{who:'barkbeach',cap:'mid-air, every time',vid:'7301410716491465482',likes:'73.4K',com:'1,115',fav:'6,207',sh:'2,940',fx:.5,fy:.3}
}
const FEED=['v1','v3','v4','v5','v2','v6','v8','v10','v11','v12']
const NEXT=['v9','v12','v11','v6','v2','v8','v3','v10','v4','v5']
const SCORE0={v1:.94,v3:.81,v4:.66,v5:.58,v2:.90,v6:.88,v8:.79,v10:.73,v11:.85,v12:.69}
const shortId=id=>FEEDV[id].vid.slice(0,4)+'…'+FEEDV[id].vid.slice(-4)
// Glyphs measured from the App Store screenshots of the iOS For You screen.
function uiT(g,s,x,y,z,col='#fff',wt=600,al='left',sh=true){g.save();g.font=wt+' '+z+'px '+UI;g.fillStyle=col;g.textAlign=al;g.textBaseline='middle';if(sh){g.shadowColor='#0008';g.shadowBlur=3;g.shadowOffsetY=1}g.fillText(s,x,y);g.restore()}
function heartG(g,x,y,s){g.save();g.translate(x,y);g.scale(s/32,s/32);g.shadowColor='#0007';g.shadowBlur=4;g.fillStyle='#fff';g.beginPath();g.moveTo(0,13);g.bezierCurveTo(-20,0,-17,-16,-8,-16);g.bezierCurveTo(-3,-16,0,-12,0,-9);g.bezierCurveTo(0,-12,3,-16,8,-16);g.bezierCurveTo(17,-16,20,0,0,13);g.fill();g.restore()}
function bubbleG(g,x,y,s){g.save();g.translate(x,y);g.shadowColor='#0007';g.shadowBlur=4;g.fillStyle='#fff';g.beginPath();g.ellipse(0,-2,s*.5,s*.43,0,0,tau);g.fill();g.beginPath();g.moveTo(-s*.28,s*.28);g.lineTo(-s*.36,s*.5);g.lineTo(-s*.05,s*.38);g.fill();g.shadowBlur=0;for(const dx of [-.2,0,.2]){g.fillStyle='#4a4a4a';g.beginPath();g.arc(dx*s,-2,s*.06,0,tau);g.fill()}g.restore()}
function markG(g,x,y,s){g.save();g.shadowColor='#0007';g.shadowBlur=4;g.fillStyle='#fff';g.beginPath();g.moveTo(x-s*.33,y-s*.46);g.lineTo(x+s*.33,y-s*.46);g.lineTo(x+s*.33,y+s*.46);g.lineTo(x,y+s*.22);g.lineTo(x-s*.33,y+s*.46);g.closePath();g.fill();g.restore()}
function shareG(g,x,y,s){g.save();g.translate(x,y);g.shadowColor='#0007';g.shadowBlur=4;g.fillStyle='#fff';g.beginPath();g.moveTo(s*.5,-s*.05);g.lineTo(s*.02,-s*.48);g.lineTo(s*.02,-s*.24);g.quadraticCurveTo(-s*.48,-s*.2,-s*.5,s*.42);g.quadraticCurveTo(-s*.25,s*.06,s*.02,s*.08);g.lineTo(s*.02,s*.34);g.closePath();g.fill();g.restore()}
function forYou(g,id,t,played=0){
 const v=FEEDV[id]
 g.fillStyle='#000';g.fillRect(0,0,440,956)
 cover(g,photo[id],0,0,440,863,t,v.fx,v.fy,.06)
 let q=g.createLinearGradient(0,0,0,140);q.addColorStop(0,'#0007');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(0,0,440,140)
 q=g.createLinearGradient(0,640,0,863);q.addColorStop(0,'#0000');q.addColorStop(1,'#0009');g.fillStyle=q;g.fillRect(0,640,440,223)
 // Top bar: LIVE, Following • For You, search.
 g.save();g.strokeStyle='#fff';g.lineWidth=2.2;g.beginPath();g.roundRect(20,63,27,21,4);g.stroke();g.beginPath();g.moveTo(27,60);g.lineTo(31,64);g.moveTo(40,60);g.lineTo(36,64);g.stroke();g.restore()
 uiT(g,'LIVE',33.5,74,8.5,'#fff',800,'center',false)
 uiT(g,'Following',190,74,17,'#ffffffb3',600,'right');dot(g,195,63,3.6,'#fe2c55')
 g.fillStyle='#ffffff55';g.fillRect(205,68,1.4,12)
 uiT(g,'For You',214,74,17.5,'#fff',700,'left')
 g.save();g.strokeStyle='#fff';g.lineWidth=2.4;g.shadowColor='#0007';g.shadowBlur=3;g.beginPath();g.arc(402,71,9,0,tau);g.moveTo(409,78);g.lineTo(416,85);g.stroke();g.restore()
 // Right rail.
 g.save();g.beginPath();g.arc(404,399,26,0,tau);g.fillStyle='#fff';g.fill();g.beginPath();g.arc(404,399,24,0,tau);g.clip();cover(g,photo[id],378,373,52,52,0,v.fx,v.fy,0);g.restore()
 dot(g,404,425,10,'#fe2c55');g.fillStyle='#fff';g.fillRect(399,424,10,2.2);g.fillRect(402.9,420,2.2,10)
 heartG(g,404,482,34);uiT(g,v.likes,404,511,12.5,'#fff',700,'center')
 bubbleG(g,404,560,33);uiT(g,v.com,404,592,12.5,'#fff',700,'center')
 markG(g,404,642,30);uiT(g,v.fav,404,672,12.5,'#fff',700,'center')
 shareG(g,404,723,32);uiT(g,v.sh,404,754,12.5,'#fff',700,'center')
 g.save();g.translate(404,818);g.rotate(t*1.4);dot(g,0,0,25,'#2b2b2b');dot(g,0,0,23,'#151515');g.beginPath();g.arc(0,0,14,0,tau);g.clip();cover(g,photo[id],-14,-14,28,28,0,.5,.5,0);g.restore()
 uiT(g,'♫',372,800,14,'#ffffffcc',600,'center')
 // Caption block.
 uiT(g,v.who,16,770,16.5,'#fff',700);uiT(g,v.cap,16,795,15,'#fff',500)
 uiT(g,'♫  original sound - '+v.who,16,821,13.5,'#ffffffe0',500)
 g.fillStyle='#ffffff40';g.fillRect(0,861,440,2);g.fillStyle='#ffffffd9';g.fillRect(0,861,440*cl(played),2)
}
function navBar(g){
 g.fillStyle='#000';g.fillRect(0,863,440,93)
 const cols=[44,133,220,307,396]
 g.save();g.fillStyle='#fff';g.beginPath();g.moveTo(31,888);g.lineTo(44,876);g.lineTo(57,888);g.lineTo(57,898);g.lineTo(31,898);g.closePath();g.fill();g.restore()
 g.save();g.strokeStyle='#ffffffd0';g.lineWidth=2;g.beginPath();g.arc(128,881,5.5,0,tau);g.moveTo(119,897);g.quadraticCurveTo(128,884,137,897);g.moveTo(140,878.5);g.arc(140,883,4.5,-PI/2,1.5*PI);g.moveTo(138,890);g.quadraticCurveTo(147,889,149,897);g.stroke()
 g.beginPath();g.roundRect(296,874,22,20,3);g.moveTo(301,885);g.lineTo(313,885);g.stroke();g.beginPath();g.arc(396,880,6,0,tau);g.moveTo(385,898);g.quadraticCurveTo(396,883,407,898);g.stroke();g.restore()
 rr(g,197,872,40,27,8,'#25f4ee');rr(g,203,872,40,27,8,'#fe2c55');rr(g,200,872,40,27,8,'#fff');g.fillStyle='#000';g.fillRect(219,879,2.4,13);g.fillRect(213.7,884.3,13,2.4)
 uiT(g,'Home',44,912,10.5,'#fff',700,'center',false);uiT(g,'Friends',133,912,10.5,'#ffffffb8',500,'center',false);uiT(g,'Inbox',307,912,10.5,'#ffffffb8',500,'center',false);uiT(g,'Profile',396,912,10.5,'#ffffffb8',500,'center',false)
 g.fillStyle='#fff';g.beginPath();g.roundRect(156,940,128,5,3);g.fill()
}
function statusBar(g){uiT(g,'21:14',52,26,15.5,'#fff',600,'center',false);g.fillStyle='#fff';for(let i=0;i<4;i++)g.fillRect(332+i*5.5,30-i*2.6,3.6,4+i*2.6)
 g.save();g.strokeStyle='#fff';g.lineWidth=1.8;g.beginPath();g.arc(362,32,10,-2.4,-.74);g.stroke();g.beginPath();g.arc(362,32,5.6,-2.4,-.74);g.stroke();g.restore();dot(g,362,31,1.8,'#fff')
 g.save();g.strokeStyle='#ffffffaa';g.lineWidth=1.3;g.beginPath();g.roundRect(380,20,25,12.5,3.5);g.stroke();g.restore();rr(g,382,22,17,8.5,2,'#fff');g.fillStyle='#ffffffaa';g.fillRect(406.5,24,1.6,4.5)}
// cur plays; nxt slides up with the swipe. Times are each clip’s own clock.
function screenFeed(g,cur,nxt,sw,tc,tn,played=0){
 const off=-863*ez(sw)
 g.save();g.translate(0,off);forYou(g,cur,tc,played);g.restore()
 if(nxt&&sw>0){g.save();g.translate(0,off+863);forYou(g,nxt,tn,0);g.restore()}
 navBar(g);statusBar(g)
}
// iPhone 18 Pro Max, front-on: titanium band, black border, Dynamic Island, buttons.
const scr=document.createElement('canvas');scr.width=880;scr.height=1912;const sg=scr.getContext('2d')
function iphone(x,y,w,paintScreen,tap=null){
 const h=w*2.105,r=w*.158
 reg('phone',x,y,w,h)
 softShadow(x+8,y+20,w-16,h-20,r,.75,70,36)
 for(const [bx,by,bl,side] of [[x-3.5,y+h*.17,h*.04,0],[x-3.5,y+h*.245,h*.07,0],[x-3.5,y+h*.335,h*.07,0],[x+w-1.5,y+h*.27,h*.11,1]]){const gb=c.createLinearGradient(bx,0,bx+5,0);gb.addColorStop(0,'#6d6f74');gb.addColorStop(1,'#c4c6cb');rr(c,bx,by,5,bl,2,gb)}
 const g=c.createLinearGradient(x,0,x+w,0);[['#56585d',0],['#d3d5da',.05],['#8d8f94',.18],['#6a6c71',.5],['#8d8f94',.82],['#dcdee3',.95],['#55575c',1]].forEach(([col,k])=>g.addColorStop(k,col))
 rr(c,x,y,w,h,r,g);rr(c,x+3,y+3,w-6,h-6,r-3,'#050506');rr(c,x+w*.035,y+w*.035,w*.93,h-w*.07,r*.86,'#000')
 const sx=x+w*.045,sy=y+w*.045,swd=w*.91,shd=h-w*.09
 sg.save();sg.setTransform(2,0,0,2,0,0);sg.clearRect(0,0,440,956);paintScreen(sg);sg.restore()
 c.save();c.beginPath();c.roundRect(sx,sy,swd,shd,r*.8);c.clip();c.drawImage(scr,sx,sy,swd,shd)
 if(tap){const [u,v,k]=tap;if(k>0){c.globalAlpha=.5*k;dot(c,sx+swd*u,sy+shd*v,34+20*(1-k),'#ffffff55');c.globalAlpha=1}}
 c.restore()
 rr(c,x+w/2-w*.145,sy+w*.03,w*.29,w*.082,w*.041,'#000');dot(c,x+w/2+w*.09,sy+w*.071,w*.016,'#101629')
 const gl=c.createLinearGradient(x,y,x+w*.7,y+h*.35);gl.addColorStop(0,'#ffffff10');gl.addColorStop(1,'#ffffff00');c.save();c.beginPath();c.roundRect(sx,sy,swd,shd,r*.8);c.clip();c.fillStyle=gl;c.fillRect(sx,sy,swd,shd*.4);c.restore()
 return {sx,sy,swd,shd,h}
}
// The device prebuffer, drawn as a storage panel with one row per queued video.
function slots(x,y,w,rows,t){
 const rh=118,h=56+rows.length*rh+12
 panel(x,y,w,h,'ON DEVICE · PREBUFFER')
 rows.forEach((r,i)=>{const yy=y+64+i*rh
  if(i)c.fillStyle='#ece9e1',c.fillRect(x+18,yy-6,w-36,1.5)
  if(!r.id){c.save();c.setLineDash([8,7]);c.strokeStyle=r.q?INK:'#cfcabf';c.lineWidth=2;c.beginPath();c.roundRect(x+20,yy+4,w-40,rh-20,10);c.stroke();c.restore();if(r.q){c.save();c.globalAlpha*=r.q;label(c,'?',x+w/2,yy+rh/2-4,78,INK,'center',700,'Plex',120,0);c.restore()}else mt('empty slot',x+w/2,yy+rh/2-6,20,'#a9a69e','center');return}
  const drop=r.drop||0
  c.save();c.globalAlpha*=1-drop;c.translate(0,drop*60)
  thumb(r.id,x+20,yy+4,54,96,7,t,r.state==='gone'?.6:0)
  mt(shortId(r.id),x+92,yy+24,22,INK,'left',700);mt('@'+FEEDV[r.id].who,x+92,yy+54,19,DIM,'left',500)
  const kb=1024*cl(r.fill)
  odo(kb,x+w-24,yy+24,22,r.fill>=1?INK:'#8a8a8a','right',0,' KB')
  const bx=x+92,bw=w-116,by=yy+80
  rr(c,bx,by,bw,6,3,'#e7e3da');rr(c,bx,by,Math.max(6,bw*cl(r.fill)),6,3,r.state==='skip'?'#b9b4aa':r.fill>=1?'#171922':'#8a8a8a')
  if(r.played>0)rr(c,bx,by,Math.max(6,bw*cl(r.played)),6,3,r.state==='skip'?RD:CY)
  const tag=r.state==='play'?['PLAYING',CY]:r.state==='skip'?['SKIPPED · '+Math.round((1-r.played)*100)+'% UNPLAYED',RD]:r.fill>=1?['READY','#3a3c42']:['DOWNLOADING','#8a8a8a']
  mt(tag[0],x+w-24,yy+54,17,tag[1],'right',700)
  c.restore()
 })
 return {h,rowY:i=>y+64+i*rh+50}
}
