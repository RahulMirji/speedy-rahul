// Folded kraft takeout bag. Width 2.12, print callback receives a square physical front panel.
function takeawayBag(parent,brand,ticket){
 let a=group(parent),body=group(a)
 let kraft=material(768,768,(g,w,h)=>{
  g.fillStyle='#c89154';g.fillRect(0,0,w,h)
  for(let i=0;i<55060;i++) {g.fillStyle=i%3?'#5a2c0922':'#f9da9c55';g.fillRect(rnd(i)*w,rnd(i+11)*h,.7+rnd(17+i)*1.5,1.6+rnd(37+i)*1.4)}
 })
 kraft.roughness=.918;kraft.metalness=.012;kraft.side=T.DoubleSide
 let levels=[[.02,.99,.592],[.07,1.036,.64],[.286,1.044,.649],[1.281,1.032,.664],[1.77,1.02,.601],[2.01,1.041,.478],[2.42,1.064,.134],[2.475,1.057,.071]]
 let shell0=new T.BufferGeometry(),xyz=[],uv=[],indices=[]
 levels.forEach(([y,w,d],i)=>{
  let pinch=.39*cl((y-1.25)/1.21)
  let pts=[[-w,-d],[w,-d],[w-pinch,0],[w,d],[-w,d],[-w+pinch,0],[-w,-d]]
  pts.forEach(([x,z],j)=>{
   xyz.push(x,y,z);uv.push(j/2,y/2.5)
   let k=i*7+j
   if(i&&j)indices.push(k-8,k-1,k-7,k-7,k-1,k)
  })
 })
 shell0.setAttribute('position',new T.Float32BufferAttribute(xyz,3));shell0.setAttribute('uv',new T.Float32BufferAttribute(uv,2));shell0.setIndex(indices)
 mesh(body,shell0.toNonIndexed(),kraft).geometry.computeVertexNormals()
 box(body,0,.035,0,1.995,.05,1.192,kraft,.011)
 let crease=mat('#916132',.79,.03)
 for(let j of [-1,1]){
  rod(body,[j*1.048,.236,.654],[j*1.033,1.79,.605],.007,crease)
  rod(body,[j*1.042,.06,.64],[j*.811,.285,.66],.006,crease)
  box(body,j*.751,2.392,.209,.042,.099,.023,nickel,.009)
 }
 box(body,0,2.385,.182,2.149,.244,.068,kraft,.03).rotation.x=-.419
 box(body,0,2.284,.255,2.143,.021,.042,crease,.006)
 for(let side of [-1,1]){
  let pts=[[-.51,2.415,.053*side],[-.49,2.781,.12*side],[-.33,3.058,.107*side],[.04,3.13,.064*side],[.379,3.049,.107*side],[.519,2.721,.109*side],[.51,2.412,.043*side]]
  mesh(body,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(t=>vec(...t))),48,.034,8,false),mat('#ab7437',.85,.02))
 }
 batch(body)
 if(brand){
  let m=material(864,317,brand,true);m.transparent=true;m.alphaTest=.491
  plate(a,0,.586,.677,1.846,.677,m)
 }
 if(ticket){
  let m=material(733,479,ticket,true);let b=group(a,.013,1.403,.689)
  box(b,0,0,-.012,1.604,1.047,.018,ivory,.007)
  plate(b,0,0,0,1.586,1.035,m)
  b.rotation.z=-.043;b.rotation.x=-.062
  box(b,0,.493,.008,.236,.022,.016,nickel,.006)
 }
 let seal=group(a)
 for(let [ya,z,h,rot] of [[2.389,.232,.254,-.416],[2.109,.418,.446,-.661],[1.929,.539,.184,-.46]])box(seal,0,ya,z,.281,h,.031,mat('#cd141d',.469,.155),.009).rotation.x=rot
 a.seal=seal;return a
}
