// Pallet racks, roller conveyor, lift stop and packed DDR5 stock.
function stockLane(s){
 const backdrop=group(s)
 s.background=new T.Color('#142433');s.fog=new T.FogExp2('#102335',.015)
 let uprights=mat('#105177',.49,.6),rails=mat('#eb6513',.38,.47)
 let word=ctx(920,278)
 rr(word,0,0,920,278,2,'#e6e3d9')
 label(word,'DDR5',39,90,122,'#121922','left',700,'Tight',470,-3)
 label(word,'MEMORY   /   DIMM',43,211,42,'#121922','left',700,'Plex')
 barcode(word,523,48,350,131);label(word,'1   4208  5531  03',526,211,34,'#131823','left',400,'Plex')
 const pack=kraftParcel(s,word.canvas)
 const b=group(backdrop)
 for(let x of [-4,0,4]){
  for(let z of [0,-2.85]){
   box(b,x,0,z,.17,17,.2,uprights)
   box(b,x-.07,0,z+.1,.025,17,.03,alloy)
   for(let i=-23;i<24;i++)box(b,x,i*.36,z+.103,.065,.126,.025,onyx)
  }
  for(let i=-4;i<=3;i++)rod(b,[x,i*2,0],[x,i*2+1.81,-2.85],.047,uprights)
 }
 for(let k=-3;k<4;k++){
  for(let z of [0,-2.8])box(b,0,k*2.8,z,7.92,.25,.19,rails)
  box(b,0,k*2.8-.07,-1.4,7.91,.16,2.66,metal)
  for(let j=0;j<6;j++){
   if((j*8+k+23)%13===0)continue
   let el=pack.clone();b.add(el);el.scale.setScalar(.365);el.position.set(-3.29+1.318*j,k*2.8+.505,-.61)
   if((j*5+k+25)%5!==0){let r=el.clone();r.position.y+=1.01;b.add(r)}
  }
 }
 // Instancing keeps the original carton UVs on every shelf.
 function combine(root){
  let pools=new Map();root.updateWorldMatrix(true,true)
  root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;let k=o.geometry.uuid+o.material.uuid;if(!pools.has(k))pools.set(k,[]);pools.get(k).push(o)})
  let inverse=root.matrixWorld.clone().invert()
  for(let ms of pools.values())if(ms.length>1){
   let n=new T.InstancedMesh(ms[0].geometry,ms[0].material,ms.length)
   ms.forEach((m,i)=>{n.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inverse,m.matrixWorld));m.removeFromParent()})
   root.add(n);n.castShadow=ms[0].castShadow;n.receiveShadow=true
  }
 }
 combine(b)
 viewPose(b,0,-3.64,-7.4)
 for(let i of [-2,-1,1,2]){
  const a=b.clone();backdrop.add(a);a.position.x=8.13*i
 }
 for(let sign of [-1,1]){
  let edge=b.clone();backdrop.add(edge);viewPose(edge,sign*8.58,-3.64,-2.95,0,-sign*PI*.5,0)
  laser(backdrop,sign*3.4,4.4,-6.85,4.95,.085,'#e9f8ff',.6)
 }
 box(backdrop,0,-3.8,0,25,.21,31,mat('#445468',.48,.57))
 const frame=group(s)
 for(let side of [-1,1]){
  let z=side*1.58
  box(frame,0,-1.94,z,21,.45,.193,steel,.043)
  box(frame,0,-1.767,z+.094,21,.041,.016,rails)
  for(let i=-5;i<=5;i++)box(frame,i*1.94,-2.77,z,.23,1.69,.191,uprights)
  for(let j=-28;j<=28;j++)cyl(frame,j*.365,-1.941,z+.13,.058,.09,nickel,'z',.058,8)
 }
 for(let j=-28;j<=28;j++)cyl(frame,j*.365,-1.672,0,.169,3.04,nickel,'z',.169,20)
 batch(frame)
 let stop=group(s,3,-2,0)
 box(stop,0,.18,0,.17,1.24,3.41,rails,.048)
 for(let j=-1;j<=1;j++)box(stop,.0,.809,j*1.157,.18,.04,.4,onyx)
 let beacon=laser(stop,0,.623,1.726,.162,.15,'#ff3c20',.81)
 const packages=[pack],pallets=group(s)
 for(let j=1;j<6;j++){let o=pack.clone();s.add(o);packages.push(o)}
 for(let i=0;i<7;i++)for(let j=0;j<3;j++){
  if(j>1&&i%3===1)continue
  let o=pack.clone();pallets.add(o);o.position.set((i-3)*2.318,-2.793+1.762*j,-3.28);o.scale.setScalar(.65)
 }
 let q=light(s,-3.8,3,2,'#ffc48a',46),r=light(s,2.1,3.2,-3.47,'#94ddff',83)
 return {s,pallets,packages,stop,q,r,seek(distance,halt,level){
  stop.position.y=-2.69+1.26*halt
  packages.forEach((o,i)=>{viewPose(o,1.45+distance-i*3.024,-.375,0,0,.018*sin(3*i),0);o.scale.setScalar(.833)})
  pallets.children.forEach((o,i)=>{let u=cl(level*21-i)
   o.visible=u>0;o.position.y=-2.793+1.762*[0,1,2,0,1,0,1,2][i%8]+2.42*(1-u*u)})
  q.position.x=-.96+distance;r.intensity=46+34*level
 }}
}
