// Hinged hardback. Right-hand leaves are subdivided strips and bend around the gutter.
// The page path uses arc length so a turning leaf cannot stretch.
function boundIndex(p,paintEntry,paintCover){
 let root=group(p),board=group(root),fixed=group(root),leaves=[]
 const w=3.215,h=4.552,cloth=mat('#0c4e54',.671,.069),binding=mat('#21382e',.445,.26),stock=mat('#f5ecd1',.8,0),lineMat=mat('#cfbfa1',.81,.08)
 box(fixed,0,0,-.282,.336,h+.198,.632,binding,.144)
 for(let i of [-1,1]){
  let a=i===1?fixed:board
  box(a,i*(w*.51+.062),0,-.55,w+.167,h+.192,.153,cloth,.063)
  box(a,i*(w*.51+.061),0,-.446,w+.086,h+.081,.059,ivory,.019)
  box(a,i*(w*.5+.077),0,-.236,w,h,.38,stock,.034)
  for(let j=0;j<13;j++){
   let z=-.399+j*.0271
   box(a,i*(w+.079),0,z,.014,h-.015,.005,lineMat)
   for(let q of [-1,1])box(a,i*(w*.5+.071),q*h*.5,z,w-.042,.012,.005,lineMat)
  }
  for(let q of [-1,1])box(a,i*1.717,q*(h*.5+.059),-.622,w+.115,.023,.024,brass,.011)
 }
 let cover=material(768,1082,(g,width,height)=>paintCover(g,width,height),true)
 let front=plate(board,-1.71,0,-.632,w+.096,h+.095,cover);front.rotation.y=PI
 function paperPlane(a,dir){
  const m=material(864,1216,()=>{},true),o=plate(a,dir*1.686,0,-.027,w,h,m)
  o.castShadow=false;let prev=-1
  return (stage0)=>{
   if(stage0===prev)return;prev=stage0
   const g=m.map.image.getContext('2d')
   g.save();paintEntry(g,g.canvas.width,g.canvas.height,dir,stage0);g.restore()
   const grad=g.createLinearGradient(dir===1?0:864,0,dir===1?156:708,0)
   grad.addColorStop(0,'#321f0c58');grad.addColorStop(.2,'#804a1824');grad.addColorStop(1,'#d6c49800')
   rr(g,0,0,864,1216,0,grad);m.map.needsUpdate=true
  }
 }
 let left=paperPlane(board,-1),right=paperPlane(fixed,1)
 for(let k=0;k<2;k++){
  let m=material(256,356,(g,W0,H0)=>{
   rr(g,0,0,W0,H0,0,k?'#faf4dd':'#f9f5e9')
   for(let j=0;j<25;j++)rr(g,25,42+j*11,115+rnd(j+32*k)*90,j%5===0?3:2,0,j%5===0?'#4c6962':'#b7b29f')
  })
  m.side=T.DoubleSide
  for(let j=k;j<10;j+=2){
    let g0=new T.PlaneGeometry(w,h,36,6),a=mesh(root,g0,m)
    a.frustumCulled=false
    leaves.push({a,g:g0,offset:j})
  }
 }
 let bookmark=group(fixed)
 box(bookmark,2.66,-2.37,-.241,.267,.546,.012,mat('#e9ac2b',.641,.193))
 const seek=(open,turn,focus=0)=>{
  let angle=cl(open)*PI
  board.rotation.y=PI-angle
  board.position.z=.018*(1-open)
  board.position.x=.098*sin(angle)
  left(focus);right(focus)
  for(let {a,g,offset} of leaves){
    let f=cl(turn*1.868-offset*.096)
    a.visible=f>0&&f<1
    if(!a.visible)continue
    let pos=g.attributes.position
    for(let j=0;j<=6;j++){
     let x=.076,z=.028+offset*.006
     for(let i=0;i<=36;i++){
      let rad=PI*smooth(f)+sin(f*PI)*((.526+.044*j)*cos(i/36*PI)-.089)
      if(i){x+=w/36*cos(rad);z+=w/36*sin(rad)}
      pos.setXYZ(i+37*j,x,(.5-j/6)*h,z)
     }
    }
    pos.needsUpdate=true;g.computeVertexNormals()
  }
 }
 seek(0,0)
 return {root,seek,board,leaves}
}
