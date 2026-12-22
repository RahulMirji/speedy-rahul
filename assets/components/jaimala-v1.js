// Instanced rosettes around a suspended loop. One movable coordinate for every bloom.
export function roses(p,count){
 const palette=['#cf0326','#fff4d3','#ff8410','#a10720','#ff5261','#ffd065']
 const obj=new T.Object3D(),geoP=new T.SphereGeometry(1,6,4)
 const lightM=new T.MeshStandardMaterial({roughness:.62,metalness:.01})
 const petals=place(p,new T.InstancedMesh(geoP,lightM,count*9)),parts=[]
 petals.frustumCulled=false;petals.castShadow=count<120;petals.receiveShadow=true
 const v=new T.Vector3(),up=vec(0,0,1),q=new T.Quaternion(),b=new T.Quaternion()
 const tones=palette.map(a=>new T.Color(a))
 for(let i=0;i<9;i++){
   const k=i*tau/8
   parts.push({x:i===8?0:.587*Math.cos(k),y:i===8?0:.587*Math.sin(k),z:i===8?.291:i%2?.199:-.133,s:i===8?[.52,.52,.527]:[.455,.418,.599],q:new T.Quaternion().setFromEuler(new T.Euler(.217,.404,k,'ZXY'))})
 }
 const colorCache=[]
 function put(idx,x,y,z,r,color=0,roll=0){
   q.setFromEuler(new T.Euler(.513*Math.sin(idx*53),.428*Math.cos(idx*24),roll))
   for(let i=0;i<9;i++){
     const d=parts[i];v.set(d.x*r,d.y*r,d.z*r).applyQuaternion(q)
     obj.position.set(x+v.x,y+v.y,z+v.z);obj.quaternion.copy(q).multiply(d.q)
     obj.scale.set(...d.s).multiplyScalar(r);obj.updateMatrix()
     const id=idx*9+i
     petals.setMatrixAt(id,obj.matrix)
     if(colorCache[idx]!==color)petals.setColorAt(id,i===8?tones[[3,5,5,0,0,2][color]]:tones[color])
   }
   colorCache[idx]=color
 }
 function sync(n){petals.count=n*9;petals.instanceMatrix.needsUpdate=true;petals.instanceColor.needsUpdate=true}
 return {put,sync,petals}
}
export function weddingLoop(p,giver,time,take){
 const flowers=roses(p,60),golden=group(p)
 const drop=group(golden)
 ball(drop,0,-.069,0,.051,.071,.049,goldM)
 ring(drop,0,-.094,.009,.063,.009,goldF)
 for(let j of [-1,0,1]){
   cyl(drop,.031*j,-.168,0,.015,.097,goldF)
   ball(drop,.031*j,-.224+.015*Math.abs(j),0,.019,.03,.019,silk)
 }
 batch(drop)
 const dir=-giver
 // The grip rises first. The back strand crosses above the crown before the long loop settles.
 return function(t,host,wearer,stare){
   const u=(t-time)/take,lift=E(u,-.112,.347),pass=E(u,.192,.631),land=E(u,.608,.945),settle=E(u,.83,1.083)
   const returnArm=E(u,.954,1.319)
   const idle=E(u,-.216,.057)
   const resting=host.root.position.x-giver*.414
   const x=mix(mix(resting,-dir*.017,lift),wearer.root.position.x,pass)
   const height=mix(mix(.031,1.006,idle),1.607,lift)-.928*land
   const zRadius=mix(.304,.421,lift)-.157*land
   const rotY=wearer.torso.rotation.y
   const front=vec(Math.sin(rotY),0,Math.cos(rotY)),side=vec(Math.cos(rotY),0,-Math.sin(rotY))
   const gCenter=wearer.root.position.clone().add(vec(0,.703,0))
   const headTurn=wearer.neck.rotation.y
   const handCurve=k=>{
     let h=vec(x+giver*k*(.285-.144*pass),height-.129*k*(1-pass)-.082*k*pass*(1-land),k*zRadius+.117*(1-pass))
     h.lerp(gCenter.clone().addScaledVector(side,k*dir*.222).addScaledVector(front,.083),settle)
     return h
   }
   const h1=handCurve(-1),h2=handCurve(1)
   for(const z of [-1,1]){
     // Inward facing performers have opposite hand order at camera right.
     const j=z*giver
     const h=handCurve(z).sub(host.root.position)
     h.lerp(vec(-giver*.255*(1-stare)+j*.078*stare,.101+stare*.209,z*.311*(1-stare)+.419*stare),returnArm)
     host.put(j,h.toArray(),.54,.96*j)
   }
   const len=.767-.061*land-.219*(1-idle),pct=Math.max(0,u-.946)
   for(let i=0;i<60;i++){
      const lower=i<40,k=lower?i/40:1-(i-40)/20,pathU=Math.sin(k*PI)
      const wobble=pathU*.037*Math.sin(13*pct)*Math.exp(-5*pct)
      const v=h1.clone().lerp(h2,(1-Math.cos(PI*k))*.5)
      const backLift=lift*(1-land)
      const span=lower?-.277:.393
      v.x+=dir*span*pathU*(.47+.53*lift)
      v.y+=lower?-len*pathU:-(.163-.257*backLift)*pathU
      v.z+=pathU*(lower?.243:-.117)*(1-land);v.x-=dir*.054*Math.cos(k*3.14)*phase(u,.34,.218)
      const lat=dir*.266*(-Math.cos(PI*k))*(1-.481*pathU)
      const behind=gCenter.clone().addScaledVector(side,lat).addScaledVector(front,lower?.093+.232*pathU:-.139*pathU+.066)
      behind.y+=lower?-.648*pathU+wobble:.013*pathU
      behind.z+=wobble
      v.lerp(behind,land)
      const pattern=lower?Math.floor((i+3)/6):i%6
      const color=lower?(i===20||i%13===0?2:pattern%2?1:0):i%5<2?1:0
      flowers.put(i,v.x,v.y,v.z,(lower?.071:.052)*(i===20?1.3:1),color,i*.379+t*.15)
      if(i===20)drop.position.copy(v)
   }
   drop.rotation.z=dir*(.241*phase(u,.34,.17)-.226*phase(u,.84,.116)-.097*Math.sin(19*pct)*Math.exp(-5*pct))
   flowers.sync(60)
 }
}
