// Dish on +Y, radius 1.35 units. A deep, rolled-rim copper pot.
function biryaniHandi(p,light=false){
 let pot=group(p),shell=group(pot),copper=mat('#c37539',.275,.766),brun=mat('#803a12',.447,.551)
 let lathe0=(parent,pts,m)=>mesh(parent,geo('dishL'+JSON.stringify(pts),()=>new T.LatheGeometry(pts.map(v=>new T.Vector2(...v)),78)),m)
 lathe0(shell,[[.05,.009],[.899,.009],[1.029,.052],[1.198,.198],[1.282,.341],[1.303,.469],[1.259,.611],[1.218,.703],[1.251,.752],[1.345,.793],[1.341,.827],[1.226,.824],[1.174,.713],[1.185,.21],[.051,.21]],copper)
 for(let [r,y,b,m] of [[1.331,.818,.042,nickel],[1.304,.769,.014,brass],[1.233,.659,.013,brun],[1.196,.213,.019,brun],[.97,.036,.046,brass]])ring(shell,0,y,0,r,b,m,'y')
 for(let d of [-1,1]){
  let knob=group(shell);knob.rotation.y=d*PI/2
  let curve=new T.CatmullRomCurve3([[-.272,.51,1.21],[-.31,.546,1.423],[0,.601,1.638],[.31,.546,1.423],[.272,.51,1.21]].map(t=>vec(...t)))
  mesh(knob,new T.TubeGeometry(curve,27,.057,9,false),brass)
  for(let e of [-1,1])cyl(knob,e*.266,.501,1.271,.084,.075,brass,'z')
 }
 batch(shell)
 function scatter(parent,g,m,n,cb,cast=false){
  let inst=new T.InstancedMesh(g,m,n),o=new T.Object3D()
  for(let i=0;i<n;i++){
   let [x,y,z,sx,sy,sz,a,b,d,col]=cb(i)
   o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(a,b,d,'YXZ');o.updateMatrix()
   inst.setMatrixAt(i,o.matrix);inst.setColorAt(i,new T.Color(col))
  }
  inst.receiveShadow=true;inst.castShadow=cast;parent.add(inst)
 }
 if(!light)scatter(shell,new T.SphereGeometry(1,9,6),mat('#ffffff',.296,.727),768,i=>{
  let j=i%128,a=tau*(j+.5*(Math.floor(i/128)%2))/128,y=.247+.067*Math.floor(i/128),r=1.298-(y-.441)**2*2.222
  return [r*sin(a),y,r*cos(a),.034,.033,.0065,0,a,0,i%6?'#ce8149':'#bb6336']
 })
 function grains(parent,r,base,high,N,key=0){
  let body=ball(parent,0,base-.036,0,r,.025+high,r,mat('#c57b28',.69,.05))
  const rice=new T.SphereGeometry(1,8,5)
  let attr=rice.attributes.position
  for(let j=0;j<attr.count;j++)attr.setY(j,attr.getY(j)+.358*attr.getX(j)**2)
  rice.computeVertexNormals()
  const saff=['#fff3bb','#fff7dc','#ffedb3','#feda76','#eba028','#ffb01e','#e8690b','#d77d09','#ffce46']
  scatter(parent,rice,mat('#ffffff',.554,.029),N,i=>{
   let a=rnd(i+key+21.6)*tau,v=Math.sqrt(rnd(3.19*i+17))*r,x=v*sin(a),z=v*cos(a),u=rnd(i+17.8)
   let y=base+high*Math.sqrt(1-(v/r)**2)+.045*sin(x*9+z*6.51)*cos(z*8.72)+.079*rnd(i+333)
   let factor=(sin(5.41*x+4*z)+sin(8.1*z-x)+sin(7.22*x-5*z))
   let c0=saff[Math.floor(rnd(i+153.473)* (factor<-.14?4:9))]
   return [x,y,z,.041+.022*u,.012+.005*u,.014+.007*u,rnd(14+i)*.664,tau*rnd(1.26*i+4),rnd(61+i)*1.16-.581,new T.Color(c0).multiplyScalar(.528+.521*rnd(i+77))]
  },!light)
 }
 grains(pot,1.212,.814,.347,light?1620:4880)
 function leg(x,y,z,yaw,sc){
  let a=group(pot,x,y,z);a.rotation.y=yaw;a.scale.setScalar(sc)
  let g=new T.SphereGeometry(1,43,28),v=g.attributes.position
  let col=[]
  for(let j=0;j<v.count;j++){
   let u=v.getX(j),k=v.getY(j),d=v.getZ(j),n=.054*sin(15*d+5*u)*sin(14*u+12*k)+.027*cos(31*(k-d))*sin(19*u)+.083*cos(k*7+u*6)*sin(d*9)
   let sz=.321*(1-.362*u)*(1+n)
   v.setXYZ(j,u*.523,k*sz-.022*u,d*sz*1.124)
   let c0=new T.Color(n<-.05?'#661e03':n>.032?'#cd620c':'#ac4309')
   col.push(c0.r,c0.g,c0.b)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals()
  mesh(a,g,new T.MeshStandardMaterial({vertexColors:true,roughness:.405,metalness:.045}))
  let m=mat('#b94911',.451,.03)
  cyl(a,.526,-.024,0,.188,.434,m,'x',.094)
  cyl(a,.806,-.025,0,.071,.203,ivory,'x')
  for(let u of [-1,1])ball(a,.904,-.025,u*.058,.088,.089,.072,ivory)
  scatter(a,new T.IcosahedronGeometry(1,0),mat('#ffffff',.48,.02),light?38:263,i=>{
   let ang=rnd(i+3.713)*tau,k=2*rnd(732.114+i)-1,r=Math.sqrt(1-k*k)*.322*(1-.358*k)
   return [k*.519,r*cos(ang)-.023*k,r*sin(ang)*1.122,.019,.016,.028,ang,ang*i,.23,['#662408','#491903','#fb9214','#a43408','#552801'][i%5]]
  })
  a.rotation.z=.14
 }
 leg(-.21,1.177,.348,-.319,1.018);leg(.348,1.091,-.454,2.807,.843)
 let garnish=group(pot)
 for(let i=0;i<(light?18:62);i++){
  let a=rnd(i+3.27)*tau,r=.16+.893*Math.sqrt(rnd(i+653))
  let x=r*cos(a),z=r*sin(a),y=.912+.347*Math.sqrt(1-(r/1.212)**2)
  let line0=Array.from({length:7},(_,j)=>vec(x+.092*sin(a+j*.731),y+.023*sin(i+2*j),z+.153*cos(i*.552+j*.869)))
  mesh(garnish,new T.TubeGeometry(new T.CatmullRomCurve3(line0),12,.011+.006*rnd(i+431),5,false),mat(i%3?'#702607':'#ad4814',.392,.067))
 }
 for(let i=0;i<(light?8:24);i++){
  let a=i*2.677,r=.305+rnd(i+2.111)*.791
  let sprig=group(garnish,r*cos(a),.917+.361*Math.sqrt(1-(r/1.212)**2),r*sin(a))
  if(i===0)sprig.position.set(-.269,1.497,.369)
  sprig.rotation.set(.045+.45*rnd(i+673),a*2,.217*sin(a))
  for(let j=-2;j<3;j++){let b=group(sprig);b.rotation.y=j*.965
   ball(b,.078,.011,.001,.086,.011,.044,mat(j%2?'#397415':'#62960d',.49,.03)).rotation.z=.197
   rod(b,[0,.007,0],[.118,.03,0],.004,mat('#9ca32b'))
  }
 }
 for(let i=0;i<3;i++){
  let a=group(garnish,-.731+i*.711,1.104+i*.032,-.443+i*.175);a.rotation.y=-1+i*1.408
  let path=new T.CatmullRomCurve3([[-.19,0,.1],[.018,.053,0],[.197,.091,-.114]].map(b=>vec(...b)))
  mesh(a,new T.TubeGeometry(path,16,.041,8,false),mat('#416006'))
  rod(a,[.165,.083,-.092],[.29,.135,-.15],.013,mat('#98b734'))
 }
 batch(garnish)
 pot.spoonful=(p)=>{let n=group(p);grains(n,.357,.071,.085,400,11);n.scale.z=.779;return n}
 return pot
}
