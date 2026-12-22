// The country markers are geographical anchor points. No political borders.
function tradeEarth(s,land){
 const axis=group(s),globe=group(axis),atmos=group(s)
 const skin=material(4096,2048,(g,w,h)=>{
  rr(g,0,0,w,h,0,'#062044')
  for(let j=-85;j<90;j+=5)line(g,[[0,(j+90)*h/180],[w,(j+90)*h/180]],'#2f729386',1.7)
  for(let i=0;i<360;i+=5)line(g,[[i*w/360,0],[i*w/360,h]],'#41899e65',1.7)
  for(let item of land.features){
   let sections=item.geometry.type==='MultiPolygon'?item.geometry.coordinates:[item.geometry.coordinates]
   for(let section of sections){
    g.beginPath()
    for(let ring of section){
     for(let j=0;j<ring.length;j++){let [lon,lat]=ring[j],x=(lon+180)*w/360,y=(90-lat)*h/180
      j===0?g.moveTo(x,y):g.lineTo(x,y)
     }
     g.closePath()
    }
    g.save()
    g.fillStyle=gradient(g,0,223,0,1600,'#6f9db5','#52b9c3','#1f5967','#297385')
    g.fill('evenodd');g.strokeStyle='#97eaff';g.lineWidth=2.2;g.stroke()
    g.clip('evenodd')
    const bounds=item.bbox||[-180,-90,180,90]
    for(let j=Math.floor((90-bounds[3])*h/180/8)*8;j<(90-bounds[1])*h/180;j+=8)
     for(let i=Math.floor((bounds[0]+180)*w/360/8)*8;i<(bounds[2]+180)*w/360;i+=8)dot(g,i,j,1.32,'#b7e2ed86')
    g.restore()
   }
  }
  for(let i=0;i<45300;i++){let x=w*rnd(i),y=h*rnd(i+3111);rr(g,x,y,2,2,0,i%2?'#ffffff21':'#11080031')}
 },true)
 let orb=mesh(globe,new T.SphereGeometry(4.04,144,94),skin);orb.castShadow=false
 let shell=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{},vertexShader:'varying float edge;void main(){vec4 v=modelViewMatrix*vec4(position,1.0);edge=clamp(dot(normalize(normalMatrix*normal),normalize(-v.xyz)),0.,1.);gl_Position=projectionMatrix*v;}',fragmentShader:'varying float edge;void main(){float q=pow(1.-edge,2.1);gl_FragColor=vec4(mix(vec3(.01,.023,.075),vec3(.19,.72,1.),pow(1.-edge,4.4)),.08+.84*q);}'})
 mesh(atmos,new T.SphereGeometry(4.055,144,94),shell).castShadow=false
 haze(s,0,0,-2.52,16.52,16.52,'#117ffe',.83)
 const xyz=(x,y,r=4.096)=>{let u=x*PI/180,v=y*PI/180;return vec(r*cos(v)*sin(u),r*sin(v),r*cos(v)*cos(u))}
 // SphereGeometry's meridian at u = 0.5 points to local +X.
 orb.rotation.y=-PI/2
 const marks=[],paths=[],dots=[]
 for(let [lng,lat] of [[78.4,21.9],[105.9,34.3]]){
  let q=group(globe,...xyz(lng,lat).toArray());q.quaternion.setFromUnitVectors(vec(0,0,1),q.position.clone().normalize())
  ball(q,0,0,.01,.064,.064,.064,led('#fff0b2'))
  let halo=haze(q,0,0,.02,.85,.85,'#ff980c',.91)
  let rings=[0,1].map(()=>ring(q,0,0,.041,.128,.009,new T.MeshBasicMaterial({color:'#ffda64',transparent:true})))
  marks.push({q,rings,halo})
  for(let j of [[121.5,25.1],[103.85,1.34],[55.3,25.23],[139.69,35.68],[126.8,37.5]]){
   let a=xyz(...j),b=q.position.clone(),mid=a.clone().add(b).normalize().multiplyScalar(5.22+a.distanceTo(b)*.13)
   let curve=new T.QuadraticBezierCurve3(a,mid,b)
   let route=mesh(globe,new T.TubeGeometry(curve,50,.008,6,false),new T.MeshBasicMaterial({color:'#ffda93',transparent:true,opacity:.58}))
   let point=ball(globe,0,0,0,.033,.033,.033,led('#fff7d1'))
   haze(point,0,0,0,6,6,'#ffb73e',.98)
   paths.push({curve,route,point,q})
  }
 }
 for(let i=0;i<541;i++)dots.push((rnd(i+52)-.5)*30,(rnd(i+17)-.5)*36,-7.5*rnd(i)-4)
 const stars=new T.BufferGeometry();stars.setAttribute('position',new T.Float32BufferAttribute(dots,3))
 const dust=new T.Points(stars,new T.PointsMaterial({color:'#9ac9eb',size:.031,transparent:true,opacity:.6}));s.add(dust)
 return {globe,seek(t,k,isChina){
  let lat=isChina?34.3:21.9,lon=isChina?105.9:78.4
  const shift=(1-k)*66
  axis.rotation.x=(lat-6+8*k)*PI/180;globe.rotation.y=(-lon+shift+4*sin(t*1.16))*PI/180
  dust.rotation.z=t*.032
  marks.forEach(({q,rings,halo},i)=>{
   q.visible=i===Number(isChina);rings.forEach((o,j)=>{let u=fract(t*1.74+j*.5);o.scale.setScalar(.68+2.6*u);o.material.opacity=1-u})
  })
  paths.forEach(({curve,route,point,q},i)=>{
   route.visible=point.visible=q.visible
   point.position.copy(curve.getPoint(fract(t*1.31+i*.137)))
  })
 }}
}
function silkFlag(p,china=false){
 const a=group(p),cloth=material(900,600,(g,w,h)=>{
  if(china){
   rr(g,0,0,w,h,0,'#de2116')
   for(let [x,y,r] of [[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]]){
    let phase=x===5?-PI/2:Math.atan2(5-y,5-x)
    poly(g,Array.from({length:10},(_,i)=>[30*(x+r*(i%2?.382:1)*cos(phase+i*PI/5)),30*(y+r*(i%2?.382:1)*sin(phase+i*PI/5))]),'#ffde00')
   }
  }else{
   for(let [i,k] of ['#ff9933','#ffffff','#138808'].entries())rr(g,0,200*i,w,200,0,k)
   const wheel='#000080';dot(g,450,300,91,wheel);dot(g,450,300,83,'#fff');dot(g,450,300,16,wheel)
   for(let j=0;j<24;j++){
    let t=j*PI/12
    poly(g,[[0,0],[37,3.36],[85,0],[37,-3.36]].map(([x,y])=>[450+x*cos(t)-y*sin(t),300+x*sin(t)+y*cos(t)]),wheel)
    dot(g,450+83*cos(t+PI/24),300+83*sin(t+PI/24),3,wheel)
   }
  }
  for(let x=0;x<w;x+=3)line(g,[[x,0],[x,h]],'#361b160f',1)
  for(let y=0;y<h;y+=3)line(g,[[0,y],[w,y]],'#ffffff15',1)
 })
 cloth.side=T.DoubleSide;cloth.roughness=.84
 let geo=new T.PlaneGeometry(3,2,80,32),o=mesh(a,geo,cloth);o.castShadow=false
 const uv=geo.attributes.uv,v=geo.attributes.position
 cyl(a,-1.535,-.32,.009,.028,2.85,silver)
 ball(a,-1.535,1.126,0,.062,.081,.062,brass)
 return {root:a,seek(t){for(let i=0;i<v.count;i++){
   let u=uv.getX(i),y=uv.getY(i),angle=u*9.8-t*4.7+y*.84
   v.setXYZ(i,(u-.5)*3-.067*u*sin(angle),2*y-1+u*.074*sin(4*u-t*4.7)-.051*u,.146*sin(angle)*Math.sqrt(u)+u*.057*cos(angle*2-t))
  }v.needsUpdate=true;geo.computeVertexNormals()}}
}
