// Illustrated concert bowl. Axes +Y up, stage faces +Z. Distances in arbitrary world units.
function stadiumBowl(parent, marquee='LIVE'){
 const a=group(parent),fixed=group(a),lights=[],piles=[],pal=['#ff477d','#4af1f9','#ffac32','#ab7eff','#ffffff']
 const concrete=mat('#181941',.8,.14),shell=mat('#0c1023'),floorM=mat('#282346',.6,.33)
 cyl(fixed,0,-.32,0,11.8,.58,shell,'y',11.8,96)
 cyl(fixed,0,-.02,0,7.84,.075,floorM,'y',7.84,96)
 for(let j=0;j<16;j++){
  let r=7.28+.279*j,y=.125+.192*j+(j>7?.41:0)
  let g=new T.CylinderGeometry(r+.273,r+.11,.28,112,1,true)
  mesh(fixed,g,concrete,0,y-.16,0)
  let step=new T.RingGeometry(r-.043,r+.297,112)
  mesh(fixed,step,j%2?concrete:floorM,0,y-.023,0).rotation.x=-PI/2
  if(j===7||j===15)ring(fixed,0,y+.01,0,r,.047,led(j===7?'#f783ce':'#659df7'),'y')
 }
 for(let j=0;j<48;j++){
  let b=group(fixed);b.rotation.y=j*tau/48
  cyl(b,0,2.17,11.88,.081,4.98,steel2)
  rod(b,[0,4.6,11.85],[0,4.24,10.46],.04,alloy)
  for(let k=0;k<4;k++)box(b,(k-1.5)*.218,4.32,10.82,.175,.08,.11,led('#e1d8ff'))
  box(b,0,3.96,11.38,1.45,.048,1.58,concrete).rotation.x=-.131
 }
 ring(fixed,0,4.24,0,10.46,.063,steel2,'y')
 ring(fixed,0,4.59,0,11.86,.051,nickel,'y')
 box(fixed,0,.32,-4.5,8.8,.58,2.62,shell)
 box(fixed,0,.21,-.39,.83,.391,6.7,rubber)
 for(let f of [-1,1])box(fixed,f*.4,.415,-.4,.062,.05,6.69,led('#f373dd'))
 cyl(fixed,0,.209,2.7,1.15,.42,rubber);ring(fixed,0,.42,2.7,1.131,.057,led('#ffc484'),'y')
 for(let i of [-4,-3,3,4]){
  let b=group(fixed,i,.61,-5.08)
  for(let d of [-.13,.13])cyl(b,d,1.52,0,.046,3.32,steel2)
  for(let n=0;n<8;n++)rod(b,[n%2?.13:-.13,n*.4,0],[n%2?-.13:.13,n*.4+.4,0],.025,nickel)
  for(let n=0;n<7;n++)box(b,0,2.82-.221*n,.34,.47,.197,.27,ebony,.023)
 }
 for(let i=-48;i<=48;i++){
  let d=i*.0618;box(fixed,d,2.02,-5.47,.06,2.86,.08,led('#37285a'))
 }
 box(fixed,0,3.82,-5.21,8.42,.16,.27,steel2)
 caption3(a,marquee,0,2.09,-5.39,5.58,1.16,white,'Jakarta',800)
 for(let j of [-1,1]){
   cyl(fixed,3.62*j,2.15,-4.76,.8,.063,led('#fa4278'),'z')
   ring(fixed,3.62*j,2.15,-4.69,.81,.053,led('#ffebaa'))
   for(let i=0;i<15;i++)box(fixed,3.62*j+.08*(i-7),2.15,-4.68,.046,.063+.69*rnd(i+402),.032,led('#fffada'))
 }
 for(let j=-6;j<=6;j++){
  let x=j*.661,col=pal[(j+6)%5]
  box(fixed,x,3.975,-5.14,.266,.24,.274,metal,.052)
  let light=group(a,x,4.065,-5.02)
  let m=new T.MeshBasicMaterial({color:col,transparent:true,opacity:.11,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
  let beam=mesh(light,new T.CylinderGeometry(.44,.026,9,12,1,true),m,0,4.5,0)
  aura(light,0,.01,0,2.58,col,.91)
  ball(light,0,.062,0,.096,.095,.094,led(white));lights.push(light)
 }
 batch(fixed);fixed.traverse(n=>{n.castShadow=false})
 const pos=[],rgb=[]
 function point(x,y,z,j){
  let k=Math.floor(rnd(j+17)*5),col=new T.Color(pal[k]);col.multiplyScalar(.32+.93*rnd(j+19))
  pos.push(x,y,z);rgb.push(...col.toArray())
 }
 for(let i=0;i<16;i++)for(let j=0;j<510;j++){
   let angle=(j+.6*rnd(i*500+j))*tau/510,r=7.34+i*.279+.12*rnd(i*300+j)
   if(fract(angle*24/tau)<.09)continue
   point(r*sin(angle),.22+i*.192+(i>7?.41:0)+rnd(j+i*150)*.105,r*cos(angle),i*524+j)
 }
 for(let j=0;j<7900;j++){
   let x=rnd(j*3)*14-7,z=rnd(j*3+1)*14-7
   if(x*x+z*z>46||z<-3.32||Math.abs(x)<.71&&z<3||(z-2.7)**2+x*x<2.11||Math.abs(x-3.11)<.121)continue
   point(x,.12+.13*rnd(2*j),z,j*3)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 let pm=new T.PointsMaterial({size:.098,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,map:haloTex.map})
 a.add(new T.Points(g,pm));a.add(new T.Points(g,new T.PointsMaterial({size:.032,vertexColors:true})))
 a.animate=(t)=>{pm.size=.151+.025*sin(5*t);for(let [i,b] of lights.entries()){b.rotation.z=(6-i)*.156+.16*sin(1.45*t+i*.45);b.rotation.x=.73+.37*sin(.96*t+i*.51)}}
 return a
}
