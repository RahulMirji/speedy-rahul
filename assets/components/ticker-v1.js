// Green and red interval bodies each connect two consecutive observations.
// Node positions are linear in price. The spacing of observations is ordinal.
function tapeSeries(p,values,x0,x1,y0,y1,z,style={}){
 let q=group(p,0,0,z),lo=style.low??Math.min(...values),hi=style.high??Math.max(...values),w=(x1-x0)/(values.length-1)
 let pts=values.map((v,i)=>[x0+i*w,y0+(v-lo)/(hi-lo||1)*(y1-y0)])
 let bars=[],dots=[],glow=style.fine?.05:.14
 for(let i=0;i<pts.length;i++){
  let [x,y]=pts[i],a=pts[i-1]||[x-w*.63,y],equal=a[1]===y,up=a[1]<y
  let col=equal?'#ffc864':up?'#05fa9f':'#ff2343'
  const shine=new T.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.62,metalness:.28,roughness:.2})
  let hist=group(q,x,0,-.21)
  let v=box(hist,0,0,0,Math.min(w*.4,.52),1,.32,shine,.033)
  let body=box(hist,0,0,-.29,Math.min(w*.39,.52),1,.06,new T.MeshBasicMaterial({color:col,transparent:true,opacity:.103,depthWrite:false}))
  let d=group(q,x,y,.087),knob=ball(d,0,0,0,.066,.066,.066,led('#fffdf5'))
  ring(d,0,0,0,.083,.026,led(col))
  let h=haze(d,0,0,-.11,.78,.78,col,.8)
  dots.push(d)
  let track=group(q,a[0],a[1],.01)
  let dist=Math.hypot(x-a[0],y-a[1])
  track.rotation.z=Math.atan2(y-a[1],x-a[0])
  let lineCore=box(track,dist/2,0,0,dist+.01,.052,.064,led(col),.015)
  let brighter=box(track,dist/2,.004,.034,dist,.014,.006,led('#fff7e6'))
  bars.push({hist,track,v,body,h,d,a,x,y,dist})
 }
 let tracer=group(q,0,0,.24)
 ball(tracer,0,0,0,.099,.099,.099,led('#fffdfa'));ring(tracer,0,0,0,.151,.02,led('#ffffff'));haze(tracer,0,0,-.1,.82,.82,'#ffffff',.68)
 return {root:q,pts,seek(u){
 let f=cl(u)*(values.length-1)
 bars.forEach(({hist,track,v,body,h,d,a,x,y},i)=>{
 let r=i===0?1:cl(f-i+1),vis=r>.001
 hist.visible=vis;hist.position.y=mix(a[1],y,r*.5)
 v.scale.y=Math.max(.07,Math.abs(y-a[1])*r);body.scale.y=Math.max(.02,mix(a[1],y,r)-y0+.39)
 body.position.y=(mix(a[1],y,r)+y0-.39)/2-hist.position.y
 track.visible=i>0&&vis;track.scale.x=Math.max(.0001,r);d.visible=f>=i;d.scale.setScalar(.92+.35*Math.exp(-((f-i)**2)*7))
 if(f>=i-1&&f<=i)tracer.position.set(mix(a[0],x,r),mix(a[1],y,r),.24)
 })
 }}
}
