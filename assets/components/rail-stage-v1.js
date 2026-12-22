import {T,vec,PI,tau,cl,mix,smooth,C,ink,blue,gray,green,red,gold,canvas,c,W,H,TOP,renderer,camera,setup,cam,pt,mat,lit,geo,place,group,mesh,box,ball,cyl,rod,ring,plate,material,batch,shade,gradient,rr,label,poly,line,dot,barcode,shadow,paint,B,cue} from './base.js'
const G=c,night='#070d1d',teal='#4af3cd',muted='#58647b',navy='#101b32',violet='#5442d0',snow='#f7f9ff',honey='#ffb646'
const sm=(t,a,d)=>smooth((t-a)/d),progress=(t,id,d=.36,offset=0)=>sm(t,cue(id)+offset,d),shot=(t,id)=>t>=B[id].start
async function init(){
 await Promise.all(['700 30px Inter','800 66px Jakarta','500 52px Jakarta','600 44px Jakarta','700 40px Plex','400 40px Plex','800 70px Tight','italic 500 64px News'].map(x=>document.fonts.load(x)))
 await document.fonts.load('400 110px Poster')

}
function txt(s,x,y,size=42,col=ink,align='left',wt=800,font='Jakarta',max=960,ls=-.033){label(c,s,x,y,size,col,align,wt,font,max,size*ls)}
function mono(s,x,y,size=31,col=muted,align='left',width=935,weight=700){txt(s,x,y,size,col,align,weight,'Plex',width,0)}
function box2(...a){rr(c,...a)}
function stroke(...a){line(c,...a)}
function spot(...a){dot(c,...a)}
function trans(op,dx,dy,draw,k=1,cx=540,cy=960,theta=0){
 if(op<=0||k<=0)return;c.save();c.globalAlpha*=cl(op);c.translate(dx+cx,dy+cy);c.rotate(theta);c.scale(k,k);c.translate(-cx,-cy);draw();c.restore()
}
function shine(x,y,r,color,u=1){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');trans(u,0,0,()=>box2(x-r,y-r,2*r,2*r,0,g))}
function caption(t,dark,b){
 const hero=!!b.hero
 let z=hero?82:72,words=b.cap.split(' '),a=b.cap.slice(0,b.cap.indexOf(b.focus)).trim(),k=a?a.split(' ').length:0,num=b.focus.split(' ').length
 let units=words.map((s,i)=>({s,i,hot:i>=k&&i<k+num,ts:b.words[Math.min(b.capWords?.[i]??i,b.words.length-1)].start}))
 let rows
 function measure(){
 c.save();c.letterSpacing=(-z*.032)+'px'
 let w=0;for(let u of units){
  c.font=(u.hot?800:500)+' '+z+'px Jakarta'
  u.w=c.measureText(u.s).width;u.x=w;w+=u.w+z*(u.i===k-1||u.i===k+num-1?.42:.26)
 }c.restore()
 function width(r){return r.at(-1).x+r.at(-1).w-r[0].x}
 if(width(units)<886)return [units]
 let best=99999,cut=0
 for(let i=1;i<units.length;i++){if(units[i-1].hot&&units[i].hot)continue
 let m=Math.max(width(units.slice(0,i)),width(units.slice(i)))
 if(m<best){best=m;cut=i}}
 return best<886?[units.slice(0,cut),units.slice(cut)]:null
 }
 while(!(rows=measure()))z-=2
 let y=269-(rows.length-1)*z*.665
 for(let row of rows){
 let x=540-(row.at(-1).x+row.at(-1).w+row[0].x)/2
 const pop=u=>u.i===0||b.reveal===false?1:sm(t,Math.min(u.ts-.097,b.end-.2),.092)
 let hot=row.filter(u=>u.hot),active=hot.filter(u=>pop(u)>0)
 if(active.length){
 let u=active[0],p=pop(u),l=x+u.x-.16*z,r=x+u.x+u.w+.16*z
 for(let v of active.slice(1))r=mix(r,x+v.x+v.w+.16*z,pop(v))
 let h=z*.55
 c.save();c.globalAlpha=p;c.lineWidth=3.3;c.strokeStyle='#308aff';c.fillStyle='#348bff2b'
 c.fillRect(l,y-h,r-l,h*2);c.strokeRect(l,y-h,r-l,h*2)
 for(let [a,b] of [[l,y-h],[r,y+h]]){spot(a,b,12,'white');spot(a,b,9,'#318bff')}
 c.restore()
 }
 for(let u of row){
 let p=pop(u)
 if(!p)continue
 trans(p,0,(1-p)*6,()=>txt(u.s,x+u.x,y-.022*z,z,u.hot?'#ffffff':'#c6ced8','left',u.hot?800:500,'Jakarta',920,-.032))
 }
 y+=z*1.33
 }
}
const white='#ffffff',ice='#a7caff', mint='#48ffcc', pink='#ff4998', orange='#ff9a38',purple='#9862ff', paper='#f5f2ee'
const center=(s,x,y,z=50,col=white,max=950,w=800,f='Jakarta')=>txt(s,x,y,z,col,'center',w,f,max)
const mid=(s,y,z=50,col=white,max=950,w=800,f='Jakarta')=>center(s,540,y,z,col,max,w,f)
const start=k=>B[k].start, E=(t,a,b)=>sm(t,a,Math.max(.001,b-a)), P=progress, mix2=(a,b,f)=>a.map((x,i)=>mix(x,b[i],f))
const ctx=(w,h)=>{let a=document.createElement('canvas');a.width=w;a.height=h;return a.getContext('2d')}
const rnd=i=>{let a=Math.sin(i*153.35+4.12)*8273.3;return a-Math.floor(a)}
function bg(col){c.fillStyle=col;c.fillRect(0,0,W,H)}
function fade(op,fn){trans(op,0,0,fn)}
function at(x,y,fn,k=1,r=0){trans(1,x,y,fn,k,0,0,r)}
const grad=(x,y,w,h,...a)=>gradient(c,x,y,x+w,y+h,...a)
function clip(x,y,w,h,r,fn){c.save();c.beginPath();c.roundRect(x,y,w,h,r);c.clip();fn();c.restore()}
function arc(x,y,r,col,l=3,a=0,d=tau){c.save();c.beginPath();c.arc(x,y,r,a,d);c.strokeStyle=col;c.lineCap='round';c.lineWidth=l;c.stroke();c.restore()}
function ellipse(x,y,w,h,fill,col,lw=2){c.beginPath();c.ellipse(x,y,w,h,0,0,tau);if(fill){c.fillStyle=fill;c.fill()}if(col){c.strokeStyle=col;c.lineWidth=lw;c.stroke()}}
function spark(t,alpha=1){fade(alpha,()=>{for(let i=0;i<140;i++){let x=1080*rnd(i),y=(rnd(i+287)*2200+2200-t*(6+16*rnd(i+60))%2200)%2200-100;spot(x,y,.6+rnd(i+5)*1.9,'rgba(232,212,255,'+(.22+.18*Math.cos(t*2+i))+')')}})}
function studio(t,scheme=0){
 let [a,b,d]=[['#061914','#06443b','#045644'],['#050d1e','#142951','#164e74'],['#0a161e','#113240','#176354']][scheme]
 bg(grad(0,140,0,1450,a,b,d,a));shine(178+40*Math.sin(t),808,816,scheme?'#004bbb70':'#25ffae42');shine(970,1260,608,scheme?'#20aec33a':'#31dfc74f')
 spark(t,.68)
}
function day(t){
 bg(grad(0,0,0,H,'#cce6e0','#f7f5f1','#fcfaf8','#b9dcdc'));shine(200,990,850,'#ffa77726');shine(1060,710,936,'#9f6aff26')
}
function sweep(t,a,len=.22){let p=cl((t-a+len/2)/len);if(p>0&&p<1)fade(Math.sin(p*PI)**4*.87,()=>bg('#fff5eb'))}
function beacon(x,y,u,col=pink,r=40){let p=u%1;shine(x,y,r*1.8,col+'66');spot(x,y,11,col);spot(x,y,5,white);fade(1-p,()=>arc(x,y,10+p*r,col,3))}
function floorShadow(x,y,w,h,a=.6){at(x,y,()=>{c.scale(1,h/w);shine(0,0,w,'#040511dc',a)})}
function glowPath(points,col,wd=6){c.save();c.shadowColor=col;c.shadowBlur=18;stroke(points,col,wd);c.restore();stroke(points,'#fff9',wd*.33)}
function wire(points,u,col=mint,lw=6,n=1){
 stroke(points,col+'38',lw)
 let lens=points.slice(1).map(([x,y],i)=>Math.hypot(x-points[i][0],y-points[i][1])),D=lens.reduce((a,b)=>a+b,0)
 function pos(p){let d=D*cl(p),j=0;while(j<lens.length-1 && d>lens[j]){d-=lens[j];j++}return mix2(points[j],points[j+1],d/Math.max(lens[j],.001))}
 if(u>=0)for(let j=0;j<n;j++){let v=(u+j/n)%1;let a=Array.from({length:14},(_,i)=>pos(v-(13-i)*.009));glowPath(a,col,lw);spot(...pos(v),lw,white)}
}
function lift(s,t,id,y,z,col=white,max=930){let u=P(t,id,.28,-.06);trans(u,0,(1-u)*32,()=>mid(s,y,z,col,max))}
// Preserve the scene transform and fade. The edge light should fall on the scenery only.
await init()
const labels=[]
function afterShade(fn){
 const m=c.getTransform(),a=c.globalAlpha
 labels.push(()=>{c.save();c.setTransform(m);c.globalAlpha=a;fn();c.restore()})
}
function head(s,y,col=ice,z=34){afterShade(()=>center(s,540,y,z,col,920,700,'Plex'))}
function flash(t,id){sweep(t,start(id))}



// All scene props are meshes. Device UI and legible text are drawn locally.
const BL='#fd1640',indigo='#ab142b',aqua='#47ebff',amber='#ffc75e',coral='#ff657f',periwinkle='#a3aeff'
const alloy=mat('#8094a5',.23,.81),steel=mat('#182231',.28,.58),silver=mat('#ccd6f1',.17,.78),ebony=mat('#10172d',.55,.38),brass=mat('#ffae32',.25,.55),ceramic=mat('#d9e6ff',.22,.26)
const filmEnd=SCORE.duration,fract=x=>x-Math.floor(x),sin=Math.sin,cos=Math.cos
const emit=new Map()
function led(k){if(!emit.has(k))emit.set(k,lit(k));return emit.get(k)}
function stage(size=9){
 const scene=setup(size,.43,1.54)
 scene.sun.position.set(-.69*size,1.13*size,.84*size)
 scene.sun.color.set('#fff0eb')
 let rim=new T.DirectionalLight('#cfedff',2.02);rim.position.set(.8,.43,-.52);scene.add(rim)
 const edge=new T.PointLight('#b8cdff',size*size*.45,size*2);edge.position.set(-size*.52,.23*size,.15*size);scene.add(edge)
 return scene
}
function atmosphere(t,hue=0){
 const cols=[['#070a11','#302416','#a55f0c','#463414'],['#030914','#102233','#126277','#11293a'],['#0b0918','#2b182b','#9b344c','#431832']][hue]
 bg(grad(0,0,0,H,cols[0],cols[1],cols[3],cols[0]))
 shine(355+sin(.74*t)*160,900,950,cols[2]+'cf');shine(1050,1110,690,hue?'#07f5cd21':'#ffbb0c37');spark(t,.5)
}
function tube(p,points,r,m){
 const curve=new T.CatmullRomCurve3(points.map(v=>vec(...v)))
 const n=mesh(p,new T.TubeGeometry(curve,60,r,10,false),m)
 return curve
}
function tag(s,y=1444,z=62,col=white,u=1,sub=''){
 afterShade(()=>trans(u,0,(1-u)*19,()=>{c.shadowColor='#05091ac9';c.shadowBlur=16;mid(s,y,z,col,956);if(sub)center(sub,540,y+85,35,ice,930,700,'Plex')}))
}
function projection(g,...v){return pt(...g.localToWorld(vec(...v)).toArray())}
function faceText(p,s,w,h,x,y,z,color=white,weight=800,font='Jakarta'){
 const k=geo('textrect'+[w,h],()=>new T.PlaneGeometry(w,h))
 const m=material(640,Math.round(640*h/w),(g,a,b)=>label(g,s,a/2,b*.48,b*.79,color,'center',weight,font,a*.96),true)
 m.transparent=true;m.depthWrite=false
 const n=mesh(p,k,m,x,y,z);n.castShadow=false;return n
}
function pcb(p,w,d,col,j=0){
 const a=group(p)
 box(a,0,-.135,0,w,.22,d,steel,.1)
 box(a,0,-.055,0,w+.01,.074,d+.01,led(col),.035)
 box(a,0,.007,0,w,.119,d,alloy,.055)
 box(a,0,.06,0,w-.13,.049,d-.14,'#2e3340',.024)
 for(let i=0;i<10;i++){
  let x=w*(i/10-.45)
  box(a,x,.09,d*.422,.088,.012,.124,brass)
  box(a,x,.089,-d*.375,.028,.014,.21+(.07*(i%3)),i%3?alloy:led(col))
 }
 for(let s of [-1,1])for(let b of [-1,1]){
  cyl(a,(w/2-.148)*s,.094,(d/2-.147)*b,.061,.021,silver)
  box(a,(w/2-.148)*s,.107,(d/2-.147)*b,.072,.009,.016,steel).rotation.y=.65
 }
 batch(a);return a
}
function rack(p,x,y,z,k=1,color=mint){
 const a=group(p,x,y,z);a.scale.setScalar(k)
 box(a,0,.75,0,1.04,1.5,.94,alloy,.093)
 box(a,0,.766,.464,.92,1.38,.047,ebony,.023)
 for(let i=0;i<5;i++){
  box(a,0,.234+.26*i,.505,.88,.214,.06,steel,.026)
  box(a,-.274,.237+.26*i,.538,.18,.044,.008,led(i===2?amber:color))
  for(let j=0;j<6;j++)box(a,-.015+j*.067,.237+.26*i,.539,.024,.106,.008,alloy)
 }
 for(let i=0;i<6;i++)box(a,.525,.78,-.32+i*.13,.025,1.21,.04,steel)
 batch(a);return a
}

let lightShot=false
const citrus='#ffb04b',azure='#54c5ff',router='#ffc871',plum='#ff829f',pine='#45ffcd',rubber=mat('#151a2c',.78,.06),steel2=mat('#aab5c7',.29,.8),ivory=mat('#fff3d9',.58,.03),oak=mat('#98502c',.48,.08)
const GH='#0d1117',slate='#161b22',lineC='#333c47',sub='#98a4b3',fg='#f0f6fc',good='#3fb950',bright='#59ef85',skyC='#58a6ff',warn='#ffd266',bad='#ff5866',lav='#b69dff'
const metal=mat('#454e59',.35,.7),nickel=mat('#bfcbd0',.21,.67),coal=mat('#141a20',.42,.29),porcelain=mat('#f4f8f9',.34,.14),onyx=mat('#080b11',.47,.32),jade=mat('#07974a',.29,.52)
const mark={},iconPaths={},hex=(t,k,w=.18)=>Math.exp(-(((t-k)/w)**2))

const textUI=(g,s,x,y,z,col=fg,wt=600,max=1080,align='left',font='-apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial')=>{
 g.save();g.font=wt+' '+z+'px '+font;g.fillStyle=col;g.textAlign=align;g.textBaseline='middle';g.letterSpacing=font==='Plex'?'0px':(-.022*z)+'px';g.fillText(s,x,y,max);g.restore()
}
const codeUI=(g,s,x,y,z=35,col=fg,max=935,align='left',w=400)=>textUI(g,s,x,y,z,col,w,max,align,'Plex')

const haloTex=material(128,128,(g,w,h)=>{let l=g.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,white);l.addColorStop(.25,'#ffffff60');l.addColorStop(1,'#fff0');g.fillStyle=l;g.fillRect(0,0,w,h)},true)
function aura(p,x,y,z,size,col,a=.64){
 let n=place(p,new T.Sprite(new T.SpriteMaterial({map:haloTex.map,transparent:true,color:col,opacity:a,depthWrite:false,blending:T.AdditiveBlending})),x,y,z);n.scale.set(size,size,1);return n
}
function finish(s,x=0,y=0,z=0,width=8,az=0,el=0,cy=949,cx=540){
 lightShot=s.day
 cam(x,y,z,width,az,el,cy,cx,29);paint(s)
}
function title(s,y=452,size=36,col=null,weight=700,font='Plex',op=1){
 afterShade(()=>fade(op,()=>{c.save();c.shadowBlur=lightShot?4:17;c.shadowColor=lightShot?'#ffffffd1':'#000d';mid(s,y,size,col||(lightShot?'#3d5261':'#adbdc7'),918,weight,font);c.restore()}))
}
function result(s,subtext='',col=null,y=1418,size=65,op=1){
 title(s,y,size,col||(lightShot?GH:white),800,'Jakarta',op);if(subtext)title(subtext,y+84,34,null,700,'Plex',op)
}
function label3(p,s,x,y,z,w,h,col=fg,mono1=true){
 const tex=material(950,Math.round(950*h/w),(g,a,b)=>textUI(g,s,a*.5,b*.469,b*.783,col,mono1?700:790,a*.976,'center',mono1?'Plex':'Tight'),true)
 tex.transparent=true;tex.depthWrite=false;return plate(p,x,y,z,w,h,tex)
}
function face(p,w,h,fn,r=28,sw=1200){
 const sh=Math.round(sw*h/w),a=group(p)
 const m=material(sw,sh,(g,a,b)=>{},true);m.transparent=true;m.alphaTest=.475
 const g=m.map.image.getContext('2d')
 const shadow=plate(a,0,-.115,-.143,w*1.51,h*1.63,material(530,360,(g,W,H)=>{
  g.fillStyle='#04121a';g.shadowColor='#011023bb';g.shadowBlur=28;g.fillRect(88,70,354,220)
 },true))
 shadow.material.transparent=true;shadow.material.opacity=.65;shadow.material.depthWrite=false
 const rd=r*w/sw
 box(a,0,0,-.086,w+.04,h+.04,.135,metal,Math.min(.06,rd))
 plate(a,0,0,0,w,h,m)
 a.set=(...v)=>{g.clearRect(0,0,sw,sh);g.save();g.beginPath();g.roundRect(0,0,sw,sh,r);g.clip();rr(g,0,0,sw,sh,0,GH);fn(g,sw,sh,...v);g.restore();m.map.needsUpdate=true}
 a.w=w;a.h=h;a.tex=m;a.ctx=g;a.shadow=shadow;return a
}

function glint(p,x,y,z,r=.06,col=bright){
 const n=group(p,x,y,z);let core=ball(n,0,0,0,r,r,r,led(col)),glow=aura(n,0,0,.028,8*r,col)
 n.set=(color,on=true)=>{core.material=led(color);glow.material.color.set(color);glow.visible=on};return n
}

const sets=new Map()
function reuse(id,create){
 if(!sets.has(id))sets.set(id,create())
 return sets.get(id)
}

function caption3(p,s,x,y,z,w,h,col=white,face='Plex',weight=700){
 const fmt=material(640,Math.max(64,Math.floor(640*h/w)),(g,a,b)=>textUI(g,s,a/2,b*.485,b*.82,col,weight,a*.98,'center',face),true)
 fmt.transparent=true;fmt.alphaTest=.13;fmt.depthWrite=false;return plate(p,x,y,z,w,h,fmt)
}

function balustrade(p,x,y,z,w,d,scale=1){
 const a=group(p,x,y,z)
 for(let j of [-1,1]){
 cyl(a,w*j/2,-d/2,0,.016*scale,d,steel2)
 cyl(a,w*j/2,0,0,.03*scale,.022*scale,nickel,'z')
 }
 cyl(a,0,0,0,.016*scale,w,steel2,'x');return a
}
