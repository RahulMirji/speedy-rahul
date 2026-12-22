// Metres. The centre line runs along Z. Night cricket bowl with two stands, an LED scoreboard and animated fans.
function nightCricketV2(parent,scorePaint){
 let root=group(parent),park=group(root),stad=group(park)
 let grass=material(1536,1536,(g,w,h)=>{
  for(let i=0;i<23;i++)rr(g,0,i*70,w,70,0,i%2?'#296339':'#387941')
  for(let i=1;i<153000;i++)rr(g,rnd(i*3)*w,rnd(51896+i)*h,1,2,0,i%2?'#cbe85941':'#10230d40')
  let light=g.createRadialGradient(771,796,112,760,769,762)
  light.addColorStop(0,'#cdd76219');light.addColorStop(.587,'#0619120d');light.addColorStop(.899,'#020e2439');light.addColorStop(1,'#05112f80')
  rr(g,0,0,w,h,0,light)
  for(let k=0;k<1160;k++)rr(g,0,rnd(k+260)*h,w,1,0,k%3===0?'#97c6590c':'#0a1a1809')
  g.strokeStyle='#ffffffcc';g.lineWidth=2.97;g.setLineDash([13,10]);g.beginPath();g.roundRect(464,354,608,828,302);g.stroke()
  for(let i=-2;i<=2;i++)rr(g,748+38*i,639,35,258,0,i===0?'#d6ab6b':i%2?'#a4a365':'#afad75')
 })
 grass.metalness=.001;grass.roughness=.972
 let disk=mesh(park,new T.CircleGeometry(69,128),grass,0,-.014,0);disk.rotation.x=-PI/2
 let cord=ring(park,0,.061,0,64,.094,ivory,'y')
 let clay=material(224,1536,(g,w,h)=>{
  rr(g,0,0,w,h,0,'#c49159')
  for(let i=0;i<69031;i++)rr(g,rnd(i)*w,rnd(3*i+847)*h,1.34,1.91,0,i%3?'#fcde8c4a':'#5d35193c')
 })
 clay.roughness=.922;clay.metalness=0
 box(park,0,.006,0,3.069,.012,22.445,clay)
 for(let d of [-1,1]){
  for(let u of [-1,1])box(park,u*1.317,.023,d*9.908,.046,.012,2.253,porcelain)
  for(let z of [8.838,10.058])box(park,0,.024,z*d,z===8.838?4.039:2.673,.012,.051,porcelain)
  for(let x of [-.096,0,.096]){
   cyl(park,x,.381,10.058*d,.019,.71,mat('#354dab'))
   for(let i=0;i<4;i++)cyl(park,x,.186+i*.133,10.058*d,.02,.067,i%2?ivory:led('#d91f51'))
  }
  for(let u of [-1,1])cyl(park,u*.049,.748,10.058*d,.014,.098,brass,'x')
 }
// Each spectator uses one indexed mesh. Coordinates are in metres. Front is local +Z.
 const clock={value:0},shout={value:0},flags=[],sparkles=[],spotGroups=[]
 const jersey=['#ffca13','#f3ab09','#ffe042','#edbb16','#ffc000','#ffc928','#d4a215','#e4ecfc','#305c97','#e8dbce','#2454a8','#132647','#f58200','#167c92','#e03e29','#233448']
 function person(pose){
  const pos=[],colors=[],tri=[],segs=6
  function form(profile,col,n=segs){
   const off=pos.length/3,baseColor=new T.Color(col)
   for(let j=0;j<profile.length;j++){
    let [x,y,z,w,d,ao=1]=profile[j]
    for(let i=0;i<n;i++){
     const a=tau*i/n,v=ao*(.77+.16*sin(a)+.19*cos(a))
     pos.push(x+w*sin(a),y,z+d*cos(a))
     colors.push(...(col===-1?[-v,-v,-v]:[v*baseColor.r,v*baseColor.g,v*baseColor.b]))
     if(j){let k=off+(j-1)*n+i,m=off+(j-1)*n+(i+1)%n;tri.push(k,m,m+n,k,m+n,k+n)}
    }
   }
  }
  const skin=['#a55d37','#844426','#d89563','#b06a3e','#cc8659'][pose%5]
  const seated=pose===1||pose===5||pose===9
  const dy=seated?-.369:0,h=1.33+dy,reach=pose%4
  for(let dir of [-1,1]){
   let x=.104*dir,z=seated?.327:.051
   form([[x,.025,.101+z,.071,.12,.36],[x,.113,z,.061,.066,.51],[x,.487,z,.098,.106,.65],[x,.948+dy,0,.108,.132,.189]],pose%3?'#142038':'#435075',5)
   const up=(!seated&&reach===0)||(dir===-1&&reach===2)||(dir===1&&reach===3)
   let X=dir*(up?.357:.256),endY=h+(up?.691:seated?-.293:-.093),endZ=up?.13:.462
   let elbowY=h+(up?.263:-.218),elbowZ=up?.113:.181
   form([[x,h-.035,.011,.076,.081],[dir*.231,h+.011,.034,.097,.091],[X*.881,(elbowY+h)*.5,.069,.078,.08,.659]],-1,5)
   form([[X*.881,(elbowY+h)*.5,.069,.069,.07,.525],[X,elbowY,elbowZ,.053,.06,.845],[X*.906,endY-(up?.113:0),endZ,.044,.043],[X*.862,endY,endZ+.029,.056,.069],[X*.85,endY+.071,endZ+.038,.02,.021]],skin,5)
  }
  form([[0,.765+dy,0,.197,.125,.219],[0,.914+dy,0,.202,.147,.378],[0,h-.14,.016,.224,.151,.842],[0,h,.009,.242,.123,1.05],[0,h+.058,0,.103,.079,.644]],-1,7)
  form([[0,h,.024,.071,.062,.478],[0,h+.118,.044,.061,.055,.72],[0,h+.128,.069,.076,.08,.649],[0,h+.224,.054,.116,.12,.811],[0,h+.321,.047,.096,.116,.619]],skin,7)
  form([[0,h+.204,-.024,.106,.096,.558],[0,h+.306,.032,.123,.147],[0,h+.386,.036,.09,.106],[0,h+.403,.04,.01,.012]],pose%3?'#211919':-1,7)
  if(pose%3===0)form([[0,h+.305,.158,.125,.099,.792],[0,h+.33,.122,.127,.103]],-1,6)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(tri);return geo
 }
 const crowdMat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{moment:clock,cheer:shout},
 vertexShader:`attribute vec3 color;
 varying vec3 v;uniform float moment,cheer;
 void main(){
  vec3 q=position; vec3 origin=instanceMatrix[3].xyz;
  float phase=dot(origin,vec3(22.12,4.4,6.73));
  float a=sin(moment*5.+phase)+.216*sin(moment*9.1+phase*.77);
  float u=smoothstep(.4,1.8,position.y);
  q.x+=.045*u*a+.133*smoothstep(1.53,2.1,q.y)*cos(moment*5.+phase);
  q.y+=u*(.018+.082*cheer)*a;
  vec3 textile=color.r<0.?-color*instanceColor:color;
  float shadow=origin.y>11.?.54:.84;
  v=textile*shadow*(.61+.145*cos(phase)+.177*sin(origin.x*.235+origin.z*.087)) + vec3(.002,.005,.012);
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(q,1.);
 }`,
 fragmentShader:`varying vec3 v; void main(){gl_FragColor=vec4(v,1.);
 #include <colorspace_fragment>
 }`})
 const people=Array.from({length:12},(_,j)=>person(j))
 const rail=mat('#84909c',.41,.59),deck=mat('#182335',.743,.08),step=mat('#394353',.91,.037)
 const pennant=material(384,248,(g,w,h)=>{
  rr(g,0,0,w,h,0,'#ffcd12')
  for(let j=0;j<3;j++){g.fillStyle=j===1?'#ffde24':'#f79a00';g.beginPath();g.moveTo(0,42*j);g.lineTo(384,145+j*45);g.lineTo(0,44*j+28);g.fill()}
  g.save();g.font='italic 800 212px Arial';g.textAlign='center';g.fillStyle='#112f66';g.fillText('6',189,208);g.restore()
 },false)
 pennant.side=T.DoubleSide;pennant.roughness=.91
 const flagGeo=new T.PlaneGeometry(1.39,.887,12,4);flagGeo.translate(.695,-.444,0)
 pennant.onBeforeCompile=s=>{
  s.uniforms.moment=clock
  s.vertexShader='uniform float moment;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   float phase=moment*7.9+modelMatrix[3].x*1.4;
   transformed.z+=position.x*(.19*sin(position.x*5.2+phase)+.061*cos(position.y*5.+phase));
   transformed.y+=position.x*(.104*sin(position.x*4.3+phase)-.121);
  `)
 }
 function raiseFlag(parent,x,y,z,az,seed){
  const pole=group(parent,x,y,z);pole.rotation.y=az
  const holder=group(pole)
  const stick=cyl(holder,0,.927,0,.021,2.098,rail,'y',.021,7)
  const cloth=mesh(holder,flagGeo,pennant,0,1.957,0)
  cloth.castShadow=false;stick.castShadow=false
  flags.push({holder,seed})
 }
 const ticker=material(1024,94,(g,w,h)=>{
  rr(g,0,0,w,h,0,gradient(g,0,0,w,0,'#03154f','#1d42a2','#091174','#183b99'))
  for(let x=0;x<w;x+=514){
   g.fillStyle='#ffce19';g.font='italic 800 63px Arial';g.textAlign='center';g.fillText('CHENNAI',x+216,70)
   for(let j=0;j<3;j++){g.fillStyle=j===1?'#9dafff':'#fdfdff';g.beginPath();g.moveTo(x+419+j*20,11);g.lineTo(x+437+j*20,11);g.lineTo(x+410+j*20,82);g.lineTo(x+392+j*20,82);g.fill()}
  }
 },true)
 let scratch=new T.Object3D(),cs=new T.Color()
 const arc=tau/48
 for(let block=0;block<48;block++){
  let mid=arc*block,section=group(stad);section.rotation.y=mid
  let sector=group(root);sector.rotation.y=mid
  let bank=Array.from({length:12},()=>[])
  for(let tier of [0,1]){
   const start=tier?79.748:68.087,y=tier?13.373:1.88,rows=tier?15:14
   let width=2*start*Math.tan(arc*.5)
   box(section,0,y-.864,-start,width+.092,1.83,.566,deck)
   box(section,0,y-.172,-start+.193,width+.022,.112,.471,nickel)
   plate(section,0,y-.872,-start+.297,width,.951,ticker)
   box(section,0,y-1.412,-start+.281,width,.065,.035,led('#70c0ff'))
   for(let j=0;j<rows;j++){
    let r=start+.736+j*.805,ht=y+j*.492,span=2*r*Math.tan(arc/2)
    box(section,0,ht-.314,-r,span+.041,.59,.927,deck)
    if(block%2===1){
     box(section,span/2-.614,ht-.017,-r,1.218,.087,.869,step)
     box(section,span/2-.614,ht-.002,-r+.417,1.215,.038,.091,brass)
    }
    const count=tier?17:15
    for(let i=0;i<count;i++){
     let seed=tier*50000+block*630+j*24+i
     if(block%2===1&&i>=count-2)continue
     if(rnd(seed+79)<.038)continue
     let u=(i+.51+.13*(rnd(seed+23)-.5))/count-.5,x=u*span
     if(tier===1&&Math.abs(x*cos(mid)-r*sin(mid))<12.1&&cos(mid)>.8&&j<11)continue
     let z=-r+.129*(rnd(seed+91)-.5),h=ht-.031
     let pose=Math.floor(12*rnd(seed+8))
     let size=.858+.143*rnd(seed+2)
     scratch.position.set(x,h,z);scratch.rotation.set(0,-arc*u+.58*(rnd(seed+13)-.5),0)
     scratch.scale.set(size*(.953+.111*rnd(seed+4)),size,size);scratch.updateMatrix()
     let tone=jersey[Math.floor(16*rnd(seed*3+71)**1.61)]
     bank[pose].push([scratch.matrix.clone(),cs.set(tone).clone()])
     if(rnd(seed+110)<.024)sparkles.push(x*cos(mid)+z*sin(mid),ht+1.496,z*cos(mid)-x*sin(mid)+.25)
     if(rnd(seed+434)<.011&&j<rows-2&&!(tier===0&&j>8&&Math.abs(sin(mid))<.19&&cos(mid)>.5))raiseFlag(sector,x,h+1.249,z+.286,.799*(rnd(seed+45)-.5),seed)
    }
   }
   for(let j=-2;j<=2;j++)box(section,width*j*.238,y+.509,-start+.146,.037,.99,.04,rail)
   for(let j=0;j<=2;j++)box(section,0,y+.398+j*.292,-start+.144,width,.037,.039,rail)
   if(tier===0){
    box(section,0,10.729,-80.171,10.716,3.277,.931,steel)
    for(let j=-3;j<=3;j++){
     box(section,j*1.416,10.479,-79.611,1.366,1.34,.166,led(j%2?'#50535a':'#817564'))
     box(section,j*1.416,11.09,-79.44,1.255,.049,.166,led('#ffd787'))
    }
    box(section,0,9.612,-79.163,10.515,.411,2.444,deck)
   }
  }
  for(let j=0;j<bank.length;j++){
   let data=bank[j];if(!data.length)continue
   let q=new T.InstancedMesh(people[j],crowdMat,data.length)
   for(let i=0;i<data.length;i++){q.setMatrixAt(i,data[i][0]);q.setColorAt(i,data[i][1])}
   q.computeBoundingSphere();sector.add(q)
  }
  // Concrete cantilever, steel truss and translucent roof edge.
  let beam=box(section,0,24.643,-84.772,11.613,.397,18.68,mat('#66707d',.58,.252))
  beam.rotation.x=.112
  for(let j=0;j<2;j++){
   let x=j*5.02-4.937
   rod(section,[x,23.109,-75.61],[x,25.01,-93.46],.077,steel2)
   rod(section,[x,21.94,-91.574],[x,23.107,-75.61],.112,steel)
   for(let n=0;n<5;n++){
    let a=[x,23.089+n*.334,-75.95-3.314*n],b=[x,23.103-(n+1)*.18,-78.871-3.314*n]
    rod(section,a,b,.048,rail);rod(section,b,[x,23.364+n*.327,-79.175-3.314*n],.046,rail)
   }
  }
  box(section,0,23.419,-75.622,10.011,.379,.49,steel)
  box(section,0,23.306,-75.351,9.613,.061,.114,led('#e1f1ff'))
  box(section,0,23.044,-92.128,.416,7.713,.638,rail)
  for(let j=0;j<8;j++)box(section,j*1.146-4.114,22.849,-76.073,.737,.121,.219,led('#fff3da'))
 }
// Keep the scoring LED modules physically inside their bezel. The deck sits above the first stand.
 let gantry=group(stad,0,15.34,-76.368)
 const edge=mat('#222731',.388,.656)
 box(gantry,0,0,-.257,24.273,12.107,1.015,edge,.186)
 box(gantry,0,0,.245,24.142,12.027,.263,onyx,.081)
 for(let side of [-1,1]){
  for(let j of [-1,1]){
   let x=side*(12.306+.605*j)
   box(gantry,x,0,-.647,.122,13.349,.151,rail)
   box(gantry,x,0,.042,.113,13.349,.159,rail)
   box(gantry,side*8.336,-7.471,-.66+j*.48,.281,4.45,.226,steel)
  }
  box(gantry,0,side*5.978,.441,24.119,.086,.217,nickel)
  box(gantry,side*12.041,0,.421,.056,11.976,.142,rail)
  for(let i=0;i<13;i++){
   let y=-6.536+i
   bar(side*(12.326+(i%2?1:-1)*.562),y,side*(12.326-(i%2?1:-1)*.562),y+1)
   box(gantry,side*12.3,y,-.146,1.361,.042,.038,rail)
  }
  for(let i=0;i<15;i++)box(gantry,side*11.891,i*.81-5.663,.43,.091,.542,.134,edge)
 }
 function bar(x,y,x1,y1){rod(gantry,[x,y,.026],[x1,y1,.026],.054,rail)}
 box(gantry,0,-6.439,-.021,26.466,.432,2.061,steel)
 for(let i=-12;i<=12;i++)box(gantry,i*.962,6.27,-.644,.037,.771,.05,steel2)
 box(gantry,0,6.634,-.664,23.177,.048,.063,rail)
 box(gantry,0,6.373,-.664,23.177,.042,.063,rail)
 for(let j=-1;j<=1;j++)box(gantry,0,-6.411+j*.09,1.017,26.426,.035,.073,rail)
 // Pitch-facing LED banks, louvres, truss and luminous spill above the scoreboard.
 for(let d of [-1,1]){
  let mount=group(stad,d*9.67,24.93,-78.039);mount.rotation.y=-.171*d;mount.rotation.x=.208
  box(mount,0,0,0,5.647,1.799,.34,steel)
  for(let n of [-1,1])rod(mount,[1.81*n,-.45,-.113],[1.8*n,-2.189,-.534],.067,rail)
  for(let j=0;j<12;j++)for(let k=-1;k<=1;k++){
   let x=(j-5.5)*.449
   box(mount,x,.523*k,.197,.433,.469,.133,nickel)
   box(mount,x,.523*k,.271,.354,.391,.023,led('#f7ffff'))
  }
  let glow=aura(root,d*9.67,24.929,-77.211,17.221,'#85bdfe',.528)
  for(let j=0;j<3;j++)aura(root,d*9.67+1.68*(j-1),24.921,-77.312,6.67,'#d5f4ff',.724)
  let bloom=aura(root,d*9.67,24.95,-77.217,21.766,'#8dbfff',.289)
  bloom.scale.y=1.04
 }
 for(let i=0;i<10;i++){
  const az=(i+.395)*tau/10
  const rig=group(stad);rig.rotation.y=az
  for(let d of [-1,1]){
   rod(rig,[d*1.289,1.21,-87],[d*.638,33.893,-87],.139,metal)
   for(let j=0;j<12;j++)rod(rig,[d*.988,3*j,-87],[-d*.883,3*j+2.88,-87],.051,rail)
  }
  let flood=group(rig,0,33,-87);flood.rotation.x=.441
  box(flood,0,0,-.093,10.112,4.202,.672,steel)
  for(let j=-6;j<=6;j++)for(let k=-2;k<=2;k++){
   box(flood,.749*j,.776*k,.343,.714,.728,.158,steel2)
   box(flood,.749*j,.776*k,.461,.568,.592,.166,led((k+j)%2?'#faffff':'#fffadf'))
  }
  let group0=group(root);group0.rotation.y=az
  spotGroups.push(aura(group0,0,33.117,-85.6,33,'#9bd9ff',.856))
  for(let j=-1;j<=1;j++)aura(group0,3.34*j,33,-85.196,12.113,'#d4eeff',.876)
 }
 for(let i=0;i<48;i++){
  let n=group(stad);n.rotation.y=arc*i
  box(n,0,.335,-65.44,8.611,.598,.38,steel)
  plate(n,0,.341,-65.22,8.543,.556,ticker)
 }
 batch(park)
 let screen=material(2048,1024,(g,w,h)=>scorePaint(g,w,h,0),true)
 plate(root,0,15.34,-75.876,23.533,11.766,screen)
 let fieldG=new T.BufferGeometry();fieldG.setAttribute('position',new T.Float32BufferAttribute(sparkles,3))
 const blink=new T.ShaderMaterial({uniforms:{moment:clock},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`uniform float moment;varying float power;
   void main(){
     float a=moment*2.7+position.x*17.4+position.z*7.357;
     power=pow(abs(sin(a)),14.);
     vec4 v=modelViewMatrix*vec4(position,1.);
     gl_PointSize=clamp(370./-v.z,2.,15.)*(.67+power);gl_Position=projectionMatrix*v;
   }`,
  fragmentShader:`varying float power;void main(){
   float s=length(gl_PointCoord-.5);
   gl_FragColor=vec4(.7,.857,1.,(1.-smoothstep(.01,.49,s))*power);
  }`})
 root.add(new T.Points(fieldG,blink))
 let prev=0
 root.pulse=(t,state=0,intensity=.45)=>{
  if(prev!==state){prev=state;scorePaint(screen.map.image.getContext('2d'),2048,1024,state);screen.map.needsUpdate=true}
  clock.value=t;shout.value=intensity
  for(const {holder,seed} of flags){
   holder.rotation.z=.167*sin(seed*1.879)+.248*sin(t*4.63+seed)
   holder.rotation.x=.077*sin(t*3.18+seed)
  }
  for(let i=0;i<spotGroups.length;i++)spotGroups[i].material.opacity=.831+.056*sin(t*2.366+i)
 }
 return root
}
