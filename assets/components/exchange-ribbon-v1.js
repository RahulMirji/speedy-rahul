// Perspective exchange board. Quotes are set by the host, including the dim ticker.
function exchangeWall(parent,quotes,redMode=false){
 const rig=group(parent),fire=redMode?'#fe1926':'#16b59a',hi=redMode?'#ffb389':'#b8fdfa'
 const materialKey='matrix'+redMode
 let wall=reuse(materialKey,()=>material(2880,2100,(g,w,h)=>{
  rr(g,0,0,w,h,0,gradient(g,0,0,0,h,...(redMode?['#0b0109','#380009','#750b13','#2b020b','#0e030a']:['#020812','#0b1620','#0b3036','#081827','#020a10'])))
  for(let i=0;i<6;i++){
   let x=w*(.26+i*.091),y=h*(.23+rnd(i)*.51)
   let r=g.createRadialGradient(x,y,1,x,y,504);r.addColorStop(0,fire+(i%2?'57':'24'));r.addColorStop(1,fire+'00');g.fillStyle=r;g.fillRect(0,0,w,h)
  }
  for(let x=0;x<=w;x+=32)line(g,[[x,0],[x,h]],hi+(x%128?'2a':'66'),x%128?1.05:1.88)
  for(let y=0;y<=h;y+=32)line(g,[[0,y],[w,y]],hi+(y%128?'25':'57'),y%128?1.05:1.79)
  for(let y=0;y<h;y+=128)for(let x=0;x<w;x+=128)dot(g,x,y,2.6,hi+'a0')
  for(let y=3;y<h;y+=6)line(g,[[0,y],[w,y]],'#06071929',1.4)
  for(let k=0;k<6200;k++)rr(g,w*rnd(k+2),h*rnd(51*k),1,3,0,'#ffd9cc35')
 },true))
 let bg=plate(rig,0,0,-6.83,42,30.625,wall)
 let numbers=material(2336,1536,(g,w,h)=>{
  for(let y=0;y<12;y++)for(let x=0;x<6;x++){
   let k=x+y*6,txt=quotes[(k*3+y)%quotes.length]
   label(g,txt,185+x*389,61+128*y,59+10*rnd(k),hi,'center',700,'Plex',380)
  }
 },true)
 numbers.transparent=true;numbers.depthWrite=false;numbers.map.wrapS=numbers.map.wrapT=T.RepeatWrapping
 numbers.opacity=redMode?.205:.12
 let tape=plate(rig,0,0,-6.67,36,24,numbers)
 let lights=[]
 for(let k=0;k<4;k++){
  let q=group(rig)
  let col=k%2?hi:fire
  let flare=haze(q,0,0,0,k%2?13:6,.087,col,.52)
  haze(q,0,0,-.01,7,.54,col,.32)
  haze(q,0,0,-.09,4.03,4.03,col,.29)
  lights.push(q)
 }
 const rails=group(rig,0,-.6,-5.62),sticks=[]
 for(let i=0;i<43;i++){
   let a=group(rails,i*.492-10.079,0,0),u=rnd(i*43),h=.34+u*2.22
   let col=redMode?(i%4?'#ff8376':'#ffe1ad'):(i%5<2?'#ff493f':'#3bebbf')
   let m=new T.MeshBasicMaterial({color:col,transparent:true,opacity:redMode?.39:.155,depthWrite:false})
   box(a,0,0,0,.267,h,.059,m)
   box(a,0,0,.005,.024,h+1.04+rnd(i+36)*1.88,.024,m)
   box(a,-.115,0,.057,.012,h,.011,m)
   sticks.push(a)
 }
 return {rig,seek(t,intensity=1){
  let ph=t*.57
  rig.position.set(.63*sin(ph),.41*cos(ph),0);rig.rotation.set(-.045,.14*sin(.57*t+.89),-.031+.035*sin(ph))
  numbers.map.offset.set(.047*t,.018*t)
  numbers.opacity=(redMode?.206:.123)*intensity
  lights.forEach((l,i)=>viewPose(l,-9+18*fract(.54+.22*t+i*.27),-6.33+i*3.73+.35*sin(ph+i),-5.16))
  rails.position.x=-.73*t%1.96;rails.position.y=-1+.88*cos(ph)
  sticks.forEach((a,i)=>{a.position.y=1.8*sin(i*.38+t*.28)+.37*sin(i*1.01)-.14*(i-21);a.scale.y=.72+.35*sin(i+1.82*t);a.children[0].material.opacity=(redMode?.43:.16)*intensity})
 }}
}
// Generate a closed, beveled luminous strip along an XY price polyline.
function tradeCurve(parent,pts,palette,width=.163,arrow=false){
 const root=group(parent),sections=[],total=pts.length-1
 const dash=group(root)
 const tone=(col,n=1)=>new T.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:n,metalness:.36,roughness:.247})
 const makeTip=(a,size)=>{
  const q=new T.Shape()
  q.moveTo(0,0);q.lineTo(-.99,-.409);q.lineTo(-.84,0);q.lineTo(-.99,.409);q.closePath()
  const m=new T.MeshBasicMaterial({color:'#ff392d'}),side=mat('#b90e07',.24,.54)
  let tip=place(a,new T.Mesh(new T.ExtrudeGeometry(q,{depth:.19,bevelEnabled:true,bevelSegments:3,bevelThickness:.024,bevelSize:.023}),[m,side]),0,0,-.045)
  tip.scale.setScalar(size)
  for(let j of [1,-1])rod(a,[0,0,.188*size],[-.986*size,.41*size*j,.188*size],.017*size,led('#fff0c5'))
  return m
 }
 const tip=arrow?makeTip(dash,width*4.3):null
 const bloom=haze(dash,0,0,-.12,2.13,2.13,'#ff3012',.79)
 const spark=haze(dash,0,0,.26,1.66,.056,'#fff4da',.88)
 if(!arrow){ball(dash,0,0,.164,.094,.094,.095,led('#fff9ea'));ring(dash,0,0,.198,.17,.012,led('#fffff8'))}
 const radiate=ring(dash,0,0,.182,.168,.012,new T.MeshBasicMaterial({color:'#fff7d4',transparent:true,depthWrite:false}))
 for(let i=0;i<total;i++){
  let [x,y]=pts[i],[X,Y]=pts[i+1],len=Math.hypot(X-x,Y-y),theta=Math.atan2(Y-y,X-x),paint=palette[i%palette.length]
  let q=group(root,x,y,0);q.rotation.z=theta
  let g=group(q),fill=tone(paint,.71)
  let shade=box(g,.5,-.053,-.11,1.003,width+.041,.19,mat(paint,.24,.7),.022)
  let main=box(g,.5,0,.026,1.004,width,.157,fill,.022)
  box(g,.5,width*.416,.109,1.006,width*.102,.022,led('#fff9e1'))
  box(g,.5,-width*.458,.107,1.004,.009,.009,led(paint))
  haze(g,.5,0,-.244,1.95,width*5.25,paint,.63)
  let dot1=group(root,x,y,.028)
  cyl(dot1,0,0,0,width*.543,.162,fill,'z')
  if(!arrow){
   cyl(dot1,0,0,.114,width*.486,.041,led('#fffbea'),'z')
   ring(dot1,0,0,.121,width*.854,.018,led(paint))
  }
  sections.push({g,dot1,theta,x,y,X,Y,len,paint})
 }
 return {root,seek(u,t=0){
  const p=cl(u)*total
  let e=sections[Math.min(Math.floor(p),total-1)]
  for(let i=0;i<total;i++){
   let {g,dot1,len}=sections[i],h=cl(p-i)
   g.visible=h>.001;g.scale.x=Math.max(.0001,len*h)
   dot1.visible=i<=p
  }
  let f=p-Math.min(total-1,Math.floor(p))
  let X=mix(e.x,e.X,f),Y=mix(e.y,e.Y,f)
  viewPose(dash,X,Y,.112,0,0,arrow?e.theta:0)
  if(tip){tip.color.set(e.paint);tip.color.lerp(new T.Color('#fff5af'),.09)}
  let k=fract(t*1.74)
  bloom.material.color.set(e.paint)
  spark.scale.x=.75+.57*cos(8*t)**2
  radiate.material.opacity=(1-k)*.78;radiate.scale.setScalar(.51+k*2.46)
  return [X,Y]
 }}
}
function marketVolume(parent,pts,baseline,colors){
 const root=group(parent),cols=[]
 let step=Math.abs(pts[1][0]-pts[0][0]),w=Math.min(.46,step*.57)
 for(let i=0;i<pts.length;i++){
  const [x,y]=pts[i],col=colors[Math.max(0,i-1)],h=y-baseline
  let p=group(root,x,baseline,-.28)
  let body=material(90,480,(g,W,H)=>{
   rr(g,0,0,W,H,0,gradient(g,0,0,0,H,'#ffffff',col,col+'a4',col+'42',col+'18'))
   rr(g,0,0,W,H,0,gradient(g,0,0,W,0,'#ffffff61','#03082455','#14172548','#00000000'))
   for(let j=3;j<H;j+=9)rr(g,0,j,W,1,0,'#0f08156b')
   rr(g,0,0,3,H,0,'#fff9fb91')
  },true);body.transparent=true;body.depthWrite=false
  plate(p,0,h/2,0,w,h,body)
  for(let j of [-1,1]){
   let edge=plate(p,j*(w/2),h/2,-.233,.47,h,body);edge.rotation.y=j*PI/2
  }
  box(p,0,h,-.22,w,.038,.47,led(col))
  box(p,0,h,.018,w,.026,.023,led('#fff5df'))
  haze(p,0,h,-.48,1.55,1.76,col,.73)
  haze(p,0,0,.029,1.37,.32,col,.75)
  let m=material(68,200,(g,w,h)=>rr(g,0,0,w,h,0,gradient(g,0,0,0,h,col+'81',col+'00')),true)
  m.transparent=true;m.depthWrite=false
  plate(p,0,-.59,-.16,w,1.18,m)
  cols.push(p)
 }
 return {root,seek(u){cols.forEach((o,i)=>{let a=sm(u*(cols.length-1),i-.99,.99);o.visible=a>.001;o.scale.y=Math.max(.001,a)})}}
}
