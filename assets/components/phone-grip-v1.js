function phoneGrip(parent,jacket=mat('#046359',.84,.02)){
let grip=group(parent),skin=mat('#b26a45',.6,.018),nails=mat('#e9a17d',.654,.025),cuff=mat('#0c3742',.78,.082)
function digit(parent,coords,radii,color){
 const path=new T.CatmullRomCurve3(coords.map(p=>vec(...p))),n=36,m=18
 const g=new T.TubeGeometry(path,n,1,m,false)
 for(let i=0;i<=n;i++){
  const a=path.getPointAt(i/n),f=i/n*(radii.length-1),k=Math.min(radii.length-2,Math.floor(f)),r=mix(radii[k],radii[k+1],smooth(f-k))
  for(let j=0;j<=m;j++){
   const id=i*(m+1)+j,v=vec().fromBufferAttribute(g.attributes.position,id).sub(a).multiplyScalar(r).add(a)
   g.attributes.position.setXYZ(id,v.x,v.y,v.z)
  }
 }
 g.computeVertexNormals()
 const obj=mesh(parent,g,color)
 for(let i of [0,coords.length-1]){let r=radii[i];ball(parent,...coords[i],r,r,r,color)}
 return obj
}
digit(grip,[[-4.6,-5.3,1.61],[-2.98,-3.71,.1],[-1.82,-2.63,-.912]],[1.11,.86,.71],jacket)
digit(grip,[[-2.06,-2.835,-.54],[-1.74,-2.416,-.951]],[.773,.699],cuff)
ball(grip,-.53,-1.22,-.986,1.61,1.893,.711,skin).rotation.z=-.43
ball(grip,-1.577,-1.197,-.54,.464,1.38,.48,skin).rotation.z=.169
for(let j=0;j<4;j++){
 const y=.576-.505*j,x=1.461-j*.015,r=.208-j*.012
 digit(grip,[[.06,y-.144,-.71],[1.04,y+.021,-.526],[x,y,-.232],[x-.021,y-.06,.011]],[r*.92,r,r,.91*r],skin)
 ball(grip,x-.006,y-.084,.022+r*.832,.102-j*.005,.107-j*.006,.042,nails).rotation.y=.15
}
digit(grip,[[-1.67,-1.521,-.329],[-1.695,-.62,.084],[-1.567,.008,.306],[-1.347,.32,.341]],[.32,.284,.239,.206],skin)
ball(grip,-1.356,.284,.521,.115,.139,.042,nails).rotation.z=-.41

let tapper=group(parent)
digit(tapper,[[.02,0,.205],[.422,-.582,.441],[.944,-.926,.677],[1.821,-1.56,.993]],[.205,.227,.253,.437],skin)
ball(tapper,.095,-.103,.416,.136,.157,.035,nails).rotation.z=.576
for(let i=0;i<3;i++)digit(tapper,[[.947+i*.293,-1.412-i*.089,.462],[1.338+i*.278,-1.69-i*.192,.66],[1.71,-1.739,.774]],[.201,.242,.327],skin)
digit(tapper,[[2.104,-1.987,1.015],[2.581,-2.611,.821],[3.599,-4.288,.83]],[.617,.793,.964],jacket)
batch(grip);batch(tapper)
return (v,x=0,y=-2.56)=>{tapper.visible=v>.002;tapper.position.set(x+2.34*(1-v),y-1.52*(1-v),.199+.574*(1-v))}
}
