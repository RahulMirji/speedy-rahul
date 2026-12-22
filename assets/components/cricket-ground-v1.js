// Metres. The centre line runs along Z. Night match with geometric spectators and tiered stands.
function nightCricket(parent,scorePaint){
 let root=group(parent),park=group(root),stad=group(park)
 let grass=material(1536,1536,(g,w,h)=>{
  for(let i=0;i<23;i++)rr(g,0,i*70,w,70,0,i%2?'#40864c':'#529b50')
  for(let i=1;i<153000;i++)rr(g,rnd(i*3)*w,rnd(51896+i)*h,1,2,0,i%2?'#cbe85941':'#10230d40')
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
 let tiers=2,perRow=377,rows=11,nn=tiers*perRow*rows
 let crowd=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),mat('#ffffff',.76,.022),nn*2)
 let specks=[],lampSpots=[],o=new T.Object3D(),shade0=new T.Color(),idx=0
 for(let j=0;j<tiers;j++){
  let y=1.6+j*10.7,r=69+j*11.673
  cyl(stad,0,y+2.972,0,r,5.923,steel,'y',r+10.133,128).material=mat('#18263e')
  // A hollow bowl keeps the grass and wickets visible.
  let cone=stad.children.at(-1);cone.geometry=new T.CylinderGeometry(r+10.133,r,5.923,128,1,true)
  cone.material=mat('#1b2d48').clone();cone.material.side=T.DoubleSide
  for(let k=0;k<rows;k++){
   let h=y+.684*k,r0=r+k*.995
   ring(stad,0,h-.109,0,r0,.427,steel,'y')
   for(let i=0;i<perRow;i++){
    if(i%32<2)continue
    let a=tau*(i+.34*(k%2))/perRow,x=r0*sin(a),z=r0*cos(a)
    let n=j*3900+k*perRow+i
    for(let b=0;b<2;b++){
     o.rotation.y=a;o.position.set(x,h+.699+.493*b+.21*rnd(n),z)
     o.scale.set(...(b?[.218,.245,.212]:[.43,.568,.349]));o.updateMatrix()
     crowd.setMatrixAt(idx,o.matrix)
     let tint=b?['#9d5e3b','#d19560','#37241c','#65402d'][n%4]:['#fff09a','#f3b42d','#efc42c','#ffe53a','#65acfc','#f9e770','#263b72','#f6554a','#63227c'][Math.floor(rnd(n)*9)]
     crowd.setColorAt(idx++,shade0.set(tint))
    }
    if(rnd(n+98)<.06)specks.push(x*.991,h+1.466,z*.991)
   }
  }
  for(let s=0;s<72;s++){
   let seg=group(stad);seg.rotation.y=tau*s/72
   box(seg,0,y-.694,r,2*r*Math.tan(PI/72)+.11,1.613,.842,steel)
   box(seg,0,y-.374,r-.473,2*r*Math.tan(PI/72),.72,.041,led(['#273698','#3d6ccc','#b52077','#682ced'][Math.floor(s/4)%4]))
   box(seg,0,y-.777,r-.491,2*r*Math.tan(PI/72),.083,.029,led('#8fd9ff'))
   if(j===1){
    let canopy=box(seg,0,22.834,r+5.15,7.8,.46,14.082,alloy)
    canopy.rotation.x=-.144
    rod(seg,[0,22,r+1],[0,24.5,r+11],.071,steel2)
    rod(seg,[0,15.44,r+11],[0,24.5,r+11],.116,metal)
    box(seg,0,21.592,r-1.77,7.057,.101,.212,led('#fffacc'))
   }
  }
 }
 crowd.count=idx;root.add(crowd)
 let fieldG=new T.BufferGeometry();fieldG.setAttribute('position',new T.Float32BufferAttribute(specks,3))
 let flash=new T.Points(fieldG,new T.PointsMaterial({color:'#f8ffff',size:.372}));root.add(flash)
 for(let i=0;i<8;i++){
  let head=group(stad);head.rotation.y=tau*(i+.469)/8
  for(let q of [-1,1])rod(head,[1.172*q,.056,-87],[q*.501,37,-87],.216,steel2)
  let lamp=group(head,0,37,-87);lamp.rotation.x=.436
  box(lamp,0,0,0,10.02,4.416,.581,steel,.196)
  for(let k=-6;k<=6;k++)for(let m=-2;m<=2;m++)box(lamp,k*.749,m*.831,.398,.625,.685,.213,led('#fffee8'))
  let g=group(root);g.rotation.y=head.rotation.y
  lampSpots.push(aura(g,0,37,-85,38,'#b5e4ff',.688))
 }
 for(let i=0;i<24;i++){
  let f=group(stad);f.rotation.y=tau*i/24
  box(f,0,.326,64.922,16.85,.602,.331,mat(i%2?'#5831ad':'#155397'))
  for(let j=-3;j<=3;j++)box(f,j*2.3,.326,64.72,1.876,.102,.061,led(i%2?'#ffdc73':'#e0ecff'))
 }
 batch(park)
 let frame=group(root,0,10.852,-66.744)
 box(frame,0,0,0,22.85,11.891,.961,steel,.297)
 for(let i of [-1,1])cyl(frame,i*7.313,-7.83,-.14,.367,7.48,metal)
 let panel=material(1280,640,(g,w,h)=>scorePaint(g,w,h,0),true)
 plate(frame,0,0,.49,22.093,11.046,panel)
 let prev=-1
 root.pulse=(t,state=0)=>{
  if(prev!==state){prev=state;scorePaint(panel.map.image.getContext('2d'),1280,640,state);panel.map.needsUpdate=true}
  flash.material.size=.28+.149*sin(t*6.04)+.048*sin(t*12.11);flash.rotation.y=.012*sin(t*3)
 }
 return root
}
