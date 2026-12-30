// Front-on technical drawing kit. Neutral greys, one state accent, 2 px wires, real hardware detail.
const BG0='#f7f4ed',INK='#171922',DIM='#6c6e75',FAINT='#a9a69e',EDGE='#dcd8ce',PANEL='#ffffff',PANEL2='#f4f2ec',WIRE='#5d6066',CY='#00b3ad',RD='#e3264b',AM='#f29900',LEDG='#3fd26b'  // AM: pending or unknown state (added for EP-02)
const UI='-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Arial'
const ez=x=>{x=cl(x);return x<.5?4*x*x*x:1-(-2*x+2)**3/2},eo=x=>1-(1-cl(x))**3
function T2(t,a,d){return ez((t-a)/d)}
// Layout guard. While a shot draws, every component registers its screen box. Two boxes must stay 12 px apart or nest
// completely; text may sit closer to text but must not touch it. Free text (not inside a component) must be 40 px or more.
// render.cjs collects window.__layout per frame, writes evidence/layout.json and stops on any problem.
let REG=null,DEPTH=0  // DEPTH>0 while a component draws its own parts: those parts are not checked against each other
function reg(name,x,y,w,h,z=0){if(!REG||DEPTH>0||c.globalAlpha<.1||!(w>0&&h>0))return;const m=c.getTransform();let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9
 for(const [u,v] of [[x,y],[x+w,y],[x,y+h],[x+w,y+h]]){const X=m.a*u+m.c*v+m.e,Y=m.b*u+m.d*v+m.f;x0=Math.min(x0,X);y0=Math.min(y0,Y);x1=Math.max(x1,X);y1=Math.max(y1,Y)}
 REG.push({name,x0,y0,x1,y1,z:z*Math.hypot(m.a,m.b),k:Math.hypot(m.a,m.b)})}
function textBox(s,x,y,z,font,al,max,ls=0){if(!REG||!s)return;c.save();c.font=font;c.letterSpacing=ls+'px';const w=Math.min(c.measureText(s).width,max);c.restore();reg('text:'+s,al==='center'?x-w/2:al==='right'?x-w:x,y-z*.5,w,z,z)}
function layoutOf(list,allow=[]){const over=[],small=[],isT=a=>a.name.startsWith('text:'),inside=(P,Q)=>P.x0>=Q.x0-1&&P.y0>=Q.y0-1&&P.x1<=Q.x1+1&&P.y1<=Q.y1+1
 const ok=(a,b)=>allow.some(([p,q])=>(a.startsWith(p)&&b.startsWith(q))||(a.startsWith(q)&&b.startsWith(p)))
 for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){const A=list[i],B=list[j];if(inside(A,B)||inside(B,A)||ok(A.name,B.name))continue
  const gap=isT(A)&&isT(B)?0:12*Math.min(A.k,B.k),ix=Math.min(A.x1,B.x1)-Math.max(A.x0,B.x0),iy=Math.min(A.y1,B.y1)-Math.max(A.y0,B.y0);if(ix>-gap&&iy>-gap)over.push([A.name,B.name,Math.round(ix),Math.round(iy)])}
 for(const A of list)if(isT(A)&&A.z<39.5&&!list.some(B=>!isT(B)&&inside(A,B)))small.push([A.name,Math.round(A.z)])
 return {over,small}}
function bg2d(){c.fillStyle=BG0;c.fillRect(0,0,W,H);c.fillStyle='#1719220d';for(let x=27;x<W;x+=54)c.fillRect(x,0,1,H);for(let y=27;y<H;y+=54)c.fillRect(0,y,W,1)}
function mt(s,x,y,z=24,col=DIM,al='left',wt=700,max=2000){textBox(s,x,y,z,wt+' '+z+'px Plex',al,max);label(c,s,x,y,z,col,al,wt,'Plex',max,0)}
function st(s,x,y,z=30,col=INK,al='left',wt=800,max=2000){textBox(s,x,y,z,wt+' '+z+'px Jakarta',al,max,-z*.02);label(c,s,x,y,z,col,al,wt,'Jakarta',max,-z*.02)}
function view(k,ox,oy,fn,alpha=1){if(alpha<=0)return;c.save();c.globalAlpha*=alpha;c.translate(ox,oy);c.scale(k,k);fn();c.restore()}
function softShadow(x,y,w,h,r=18,a=.55,blur=46,dy=22){c.save();c.shadowColor='rgba(0,0,0,'+a+')';c.shadowBlur=blur;c.shadowOffsetY=dy;rr(c,x,y,w,h,r,'#000');c.restore()}
function panel(x,y,w,h,title='',icon=''){
 reg('panel:'+title,x,y,w,h);DEPTH++
 softShadow(x,y,w,h,16,.16,40,14)
 rr(c,x,y,w,h,16,PANEL,EDGE,1.5)
 if(title){c.save();c.beginPath();c.roundRect(x,y,w,h,16);c.clip();c.fillStyle=PANEL2;c.fillRect(x,y,w,52);c.fillStyle=EDGE;c.fillRect(x,y+52,w,1.5);c.restore()
  mt(title,x+22,y+27,21,'#5d5f66','left',700,w-40)}
 DEPTH--
}
// One rack unit, drawn the way a 19-inch 1U or 2U front panel actually looks.
function screw(x,y,r=4.5){dot(c,x,y,r,'#6d6d71');dot(c,x,y,r-1.2,'#4a4a4e');c.save();c.strokeStyle='#2a2a2c';c.lineWidth=1.4;c.beginPath();c.moveTo(x-r*.6,y);c.lineTo(x+r*.6,y);c.stroke();c.restore()}
function nameplate(x,y,w,h,s,z=22){
 reg('plate:'+s,x,y,w,h);DEPTH++
 const g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#ececee');g.addColorStop(.5,'#c4c4c8');g.addColorStop(1,'#a3a3a8')
 rr(c,x,y,w,h,3,g,'#6b6b6f',1.2)
 c.save();c.globalAlpha=.12;for(let i=0;i<w;i+=3){c.fillStyle=i%6?'#fff':'#000';c.fillRect(x+i,y+1,1,h-2)}c.restore()
 dot(c,x+7,y+h/2,2,'#77777b');dot(c,x+w-7,y+h/2,2,'#77777b')
 mt(s,x+w/2,y+h/2+1,z,'#161616','center',700,w-24)
 DEPTH--
}
function unit(x,y,w,h,o={}){
 reg('unit:'+(o.label||o.kind||'bays'),x,y,w,h);DEPTH++
 const g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'#2e2e31');g.addColorStop(.08,'#252528');g.addColorStop(1,'#1a1a1c')
 rr(c,x,y,w,h,3,g);c.fillStyle='#3e3e42';c.fillRect(x+2,y,w-4,1.5);c.fillStyle='#0b0b0c';c.fillRect(x+2,y+h-1.5,w-4,1.5)
 const ear=22;for(const ex of [x,x+w-ear]){rr(c,ex,y+1,ear,h-2,2,'#222225');screw(ex+ear/2,y+h*.28);screw(ex+ear/2,y+h*.72)}
 for(const hx of [x+ear+8,x+w-ear-14]){rr(c,hx,y+h*.18,6,h*.64,3,'#3b3b3f');c.fillStyle='#55555a';c.fillRect(hx+1,y+h*.2,1.5,h*.6)}
 let cx=x+ear+26
 if(o.label){nameplate(cx,y+h/2-15,o.lw||150,30,o.label,o.lz||20);cx+=(o.lw||150)+18}
 const kind=o.kind||'bays',right=x+w-ear-28-(o.port?40:0)
 if(kind==='bays'){const cols=Math.floor((right-cx)/38),rows=h>70?2:1,bh=rows>1?(h-26)/2-3:h*.38
  for(let r=0;r<rows;r++)for(let i=0;i<cols;i++){const bx=cx+i*38,by=y+13+r*(bh+6)+(rows>1?0:h*.18);rr(c,bx,by,32,bh,3,'#0f0f10','#8a8a8e',1.3);c.fillStyle='#2a2a2d';c.fillRect(bx+5,by+bh/2-1,22,2)
   if((i+r)%3===0)dot(c,bx+27,by+4,1.8,o.dead?'#5a1f28':LEDG)}}
 if(kind==='vent'){for(let i=0;i<(right-cx)/7;i++){c.fillStyle='#0c0c0d';c.fillRect(cx+i*7,y+12,3.5,h-24);c.fillStyle='#38383c';c.fillRect(cx+i*7+3.5,y+12,1,h-24)}}
 if(kind==='screen'){rr(c,cx,y+9,right-cx,h-18,4,'#0b0b0c','#3a3a3e',1.2);if(o.screen)o.screen(cx+10,y+9,right-cx-20,h-18)}
 if(o.port){rr(c,x+w-ear-56,y+h/2-11,30,22,2,'#0a0a0a','#4a4a4e',1.2);c.fillStyle='#2b2b2e';c.fillRect(x+w-ear-50,y+h/2-4,18,8)}
 const led=o.led||LEDG;dot(c,x+w-ear-16,y+h/2,3.4,o.dead?'#ff2a4a':led);if(!o.dead){c.save();c.globalAlpha=.35;dot(c,x+w-ear-16,y+h/2,7,led);c.restore()}
 DEPTH--
}
// A rack frame with numbered rails holding units listed top to bottom.
function rackFrame(x,y,w,units,title=''){
 const H0=units.reduce((a,u)=>a+u.h+6,0)+30
 reg('rack:'+title,x,title?y-16:y,w,H0+(title?16:0));DEPTH++
 softShadow(x,y,w,H0,6,.35,46,22)
 rr(c,x,y,w,H0,6,'#121213','#2c2c2f',1.5)
 c.fillStyle='#1c1c1e';c.fillRect(x+4,y+4,16,H0-8);c.fillRect(x+w-20,y+4,16,H0-8)
 for(let i=0;i<H0/16;i++){c.fillStyle='#0a0a0a';c.fillRect(x+9,y+14+i*16,6,4);c.fillRect(x+w-15,y+14+i*16,6,4)}
 if(title){nameplate(x+34,y-16,Math.min(260,w-68),30,title,19)}
 let yy=y+18;for(const u of units){unit(x+26,yy,w-52,u.h,u);u.y=yy;yy+=u.h+6}
 DEPTH--
 return {x,y,w,h:H0}
}
// Circuit wires: right angles, 2 px, a dot at every joint, an arrowhead when complete.
function polyLen(p){let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return L}
function polyAt(p,d){for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d<=l||i===p.length-1){const k=l?cl(d/l):0;return [mix(p[i-1][0],p[i][0],k),mix(p[i-1][1],p[i][1],k)]}d-=l}return p.at(-1)}
function circuit(p,u=1,col=WIRE,lw=2.6,arrow=true,joints=true){
 if(u<=0)return;const L=polyLen(p),d=L*cl(u),pts=[p[0]];let acc=0
 for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(acc+l<=d){pts.push(p[i]);acc+=l}else{pts.push(polyAt(p,d));break}}
 c.save();c.strokeStyle=col;c.lineWidth=lw;c.lineJoin='miter';c.lineCap='butt';c.beginPath();pts.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke();c.restore()
 if(joints){dot(c,...p[0],6,col);dot(c,...p[0],3,BG0)}
 if(u>=1&&arrow){const a=p.at(-2),b=p.at(-1),ang=Math.atan2(b[1]-a[1],b[0]-a[0]);c.save();c.translate(...b);c.rotate(ang);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.lineTo(-13,-7);c.lineTo(-13,7);c.fill();c.restore()}
}
function node0(x,y,on,col=CY){dot(c,x,y,10,on?col:BG0);c.save();c.strokeStyle=on?col:'#7a7a7a';c.lineWidth=2.4;c.beginPath();c.arc(x,y,10,0,tau);c.stroke();c.restore()}
// A message travelling on a wire: 30 px label in a 48 px pill (since EP-02; EP-01 used 20 px).
function tokenAt(x,y,s,col=CY){DEPTH++;c.save();c.font='700 30px Plex';const w=c.measureText(s).width+36;c.restore();softShadow(x-w/2,y-24,w,48,12,.18,16,6);rr(c,x-w/2,y-24,w,48,12,'#fff',col,2.5);mt(s,x,y+1,30,col,'center');DEPTH--}
function token(p,u,s,col=CY){if(u<=0||u>=1)return;const [x,y]=polyAt(p,polyLen(p)*ez(u));tokenAt(x,y,s,col)}
// Many messages on one wire at a fixed spacing, so they never stack, and never within margin px of either end, so they never cover a component.
// jam 0..1 brings them to rest where they are. label can be a function of the index.
function stream(p,t,speed,gap,label,col=AM,margin=34,jam=0){const L=polyLen(p),run=L-2*margin;if(run<=0)return;const n=Math.max(1,Math.floor(run/gap)),span=n*gap
 for(let j=0;j<n;j++){const d=margin+((t*speed*(1-jam)+j*gap)%span+span)%span;if(d>L-margin)continue;const [x,y]=polyAt(p,d);const s=typeof label==='function'?label(j):label;tokenAt(x,y,s,typeof col==='function'?col(j):col)}}
// Odometer digits with vertical motion blur while a column rolls.
function odo(value,x,y,z,col=INK,al='center',dec=0,suffix='',font='Plex',group=true){
 const s=dec?value.toFixed(dec):group?Math.floor(value).toLocaleString('en-US'):String(Math.floor(value)),int=Math.floor(Math.abs(value)*10**dec),fr=Math.abs(value)*10**dec-int
 c.save();c.font='700 '+z+'px '+font;const cw=c.measureText('0').width,sw=c.measureText(s+suffix).width
 let x0=al==='center'?x-sw/2:al==='right'?x-sw:x
 reg('text:'+s+suffix,x0,y-z*.5,sw,z,z)
 const chars=[...s];let pos=0,roll=fr
 const digitsIdx=chars.map((ch,i)=>/\d/.test(ch)?i:-1).filter(i=>i>=0).reverse()
 const rollOf={};let carry=fr;for(const i of digitsIdx){rollOf[i]=carry;carry=chars[i]==='9'?carry:0}
 chars.forEach((ch,i)=>{const w=/\d/.test(ch)?cw:c.measureText(ch).width
  if(/\d/.test(ch)&&rollOf[i]>0.001){const k=ez(rollOf[i]),d=+ch,n=(d+1)%10
   c.save();c.beginPath();c.rect(x0,y-z*.62,w,z*1.24);c.clip()
   for(const [dy,a] of [[0,1],[z*.08,.35],[-z*.08,.35]]){c.globalAlpha=a;label(c,String(d),x0+w/2,y-k*z*1.05+dy,z,col,'center',700,font,9999,0);label(c,String(n),x0+w/2,y+(1-k)*z*1.05+dy,z,col,'center',700,font,9999,0)}
   c.restore()}
  else label(c,ch,x0+w/2,y,z,col,'center',700,font,9999,0)
  x0+=w})
 if(suffix)label(c,suffix,x0,y,z,col,'left',700,font,9999,0)
 c.restore()
}
// Photos as feed footage. Cover-crop with a slow, deterministic push.
const photo={}
async function loadPhotos(){await Promise.all(Object.keys(FEEDV).map(async k=>{const a=new Image();a.src='media/photos/'+k+'.jpg';await a.decode();photo[k]=a}))}
function cover(g,img,x,y,w,h,t=0,fx=.5,fy=.5,push=.05){const k=Math.max(w/img.naturalWidth,h/img.naturalHeight)*(1+push*(.5+.5*Math.sin(t*.35))),dw=img.naturalWidth*k,dh=img.naturalHeight*k
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.drawImage(img,x+(w-dw)*fx,y+(h-dh)*fy,dw,dh);g.restore()}
function thumb(id,x,y,w,h,r=6,t=0,dim=0){c.save();c.beginPath();c.roundRect(x,y,w,h,r);c.clip();const v=FEEDV[id];cover(c,photo[id],x,y,w,h,t,v.fx,v.fy,.02);if(dim){c.fillStyle='rgba(15,15,15,'+dim+')';c.fillRect(x,y,w,h)}c.restore();c.save();c.strokeStyle='#0000001f';c.lineWidth=1;c.beginPath();c.roundRect(x+.5,y+.5,w-1,h-1,r);c.stroke();c.restore()}
// A bank drawn as a bank (since EP-02): front-on branch, 440 × 316 at w=440. Name on the frieze at 40 px.
// Use it for the bank that holds someone's money. Keep racks for switches, APIs and databases.
function bankBuilding(x,y,w,name,o={}){
 const s=w/440,h=316*s,acc=o.accent||'#2b4c7e',cx=x+w/2
 reg('bank:'+name,x,y,w,h);DEPTH++
 softShadow(x+40*s,y+h-22*s,w-80*s,20*s,8,.34,30,14)  // the source rect stays hidden under the bottom steps
 // Pediment with a brass rupee medallion.
 const py=y,ph=60*s,pw=w-44*s
 c.save();c.beginPath();c.moveTo(cx-pw/2,py+ph);c.lineTo(cx,py);c.lineTo(cx+pw/2,py+ph);c.closePath();const gp=c.createLinearGradient(0,py,0,py+ph);gp.addColorStop(0,'#f6f3ec');gp.addColorStop(1,'#e4dfd3');c.fillStyle=gp;c.fill();c.strokeStyle='#c9c1b1';c.lineWidth=2*s;c.stroke()
 c.beginPath();c.moveTo(cx-pw/2+26*s,py+ph-8*s);c.lineTo(cx,py+12*s);c.lineTo(cx+pw/2-26*s,py+ph-8*s);c.strokeStyle='#d6cfbf';c.lineWidth=1.5*s;c.stroke();c.restore()
 const mg=c.createRadialGradient(cx-6*s,py+ph*.62-6*s,2,cx,py+ph*.62,20*s);mg.addColorStop(0,'#f6dc8a');mg.addColorStop(1,'#a87f24');dot(c,cx,py+ph*.62,19*s,mg);dot(c,cx,py+ph*.62,15*s,'#c99b3c')
 label(c,'₹',cx,py+ph*.62+1,20*s,'#5a3d0c','center',800,'Jakarta',40,0)
 // Cornice, frieze with the name, architrave.
 let yy=py+ph;rr(c,x+14*s,yy,w-28*s,10*s,2,'#ebe6db','#cdc5b5',1.2);yy+=10*s
 const fg=c.createLinearGradient(0,yy,0,yy+58*s);fg.addColorStop(0,'#f4f0e8');fg.addColorStop(1,'#e6e0d3');rr(c,x+24*s,yy,w-48*s,58*s,0,fg,'#cfc7b7',1.2)
 label(c,name.toUpperCase(),cx,yy+30*s,Math.max(30,38*s),'#3b3832','center',800,'Jakarta',w-60*s,s)
 c.fillStyle=acc;c.fillRect(x+24*s,yy+58*s-5*s,w-48*s,5*s);yy+=58*s
 rr(c,x+28*s,yy,w-56*s,14*s,0,'#ece7dc','#cfc7b7',1);yy+=14*s
 // Bays between four fluted columns: windows at the sides, glass doors in the middle.
 const colH=128*s,top=yy,cw=30*s,xs=[0,1,2,3].map(i=>x+52*s+i*(w-104*s)/3)
 for(let i=0;i<3;i++){const bx=xs[i]+cw/2+10*s,bw=xs[i+1]-xs[i]-cw-20*s
  if(i===1){rr(c,bx,top+28*s,bw,colH-28*s,3,'#1d2731','#3a4652',1.5);c.fillStyle='#2e3a46';c.fillRect(bx+bw/2-1,top+30*s,2,colH-30*s);dot(c,bx+bw/2-8*s,top+colH*.62,3*s,'#d4b05a');dot(c,bx+bw/2+8*s,top+colH*.62,3*s,'#d4b05a')
   const gl=c.createLinearGradient(bx,top,bx+bw,top+colH);gl.addColorStop(0,'#ffffff22');gl.addColorStop(.5,'#ffffff00');c.fillStyle=gl;c.fillRect(bx,top+28*s,bw,colH-28*s)}
  else{rr(c,bx,top+18*s,bw,72*s,3,'#22303b','#3a4652',1.5);c.fillStyle='#3a4652';c.fillRect(bx+bw/2-1,top+18*s,2,72*s);c.fillRect(bx,top+52*s,bw,2)}}
 for(const X of xs){const g=c.createLinearGradient(X-cw/2,0,X+cw/2,0);g.addColorStop(0,'#dcd6c8');g.addColorStop(.35,'#f8f5ef');g.addColorStop(1,'#d2cbbb')
  rr(c,X-cw/2-6*s,top,cw+12*s,9*s,1,'#ebe6db','#cdc5b5',1);c.fillStyle=g;c.fillRect(X-cw/2,top+9*s,cw,colH-17*s)
  c.fillStyle='#cfc8b8';for(let k=1;k<4;k++)c.fillRect(X-cw/2+k*cw/4,top+11*s,1.2,colH-21*s)
  rr(c,X-cw/2-5*s,top+colH-8*s,cw+10*s,8*s,1,'#e2dccf','#cdc5b5',1)}
 yy=top+colH
 // Stylobate and three steps.
 rr(c,x+30*s,yy,w-60*s,10*s,0,'#e7e2d7','#cdc5b5',1);yy+=10*s
 for(let k=0;k<3;k++){const inset=(2-k)*14*s;rr(c,x+16*s+inset-14*s,yy,w-32*s-2*inset+28*s,12*s,1,k%2?'#ece8de':'#e3ddd0','#c4bcad',1);yy+=12*s}
 DEPTH--
 return {x,y,w,h,apex:[cx,y],cx}
}
// The bank's account record under the building: a passbook leaf. Row 1: masked account (28 px) and the entry that changes (40 px, right).
// Row 2: the balance as an odometer (56 px).
function ledgerCard(x,y,w,ac,bal,entry=null,entryCol=RD){
 const h=150;reg('ledger:'+ac,x,y,w,h);DEPTH++
 softShadow(x,y,w,h,10,.16,30,10);rr(c,x,y,w,h,10,'#fffdf7','#d9d4c8',1.5)
 c.fillStyle='#ece7dc';for(let i=1;i<4;i++)c.fillRect(x+24,y+i*37,w-44,1)
 c.fillStyle='#b9b2a3';for(let i=0;i<9;i++)c.fillRect(x+9,y+12+i*15,4,7)
 mt('A/C '+ac,x+30,y+40,28,'#6c6e75','left',700)
 if(entry)st(entry,x+w-26,y+40,40,entryCol,'right',800)
 label(c,'₹',x+30,y+106,56,INK,'left',700,'Plex',60,0);odo(bal,x+30+36,y+106,56,INK,'left',0,'','Plex',true)
 DEPTH--
 return {x,y,w,h}
}
