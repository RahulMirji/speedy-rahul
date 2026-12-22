// Original low-top trainer. Local X heelward, Y up, Z lateral. Ground at y=0.
function runningShoe(parent,{upper='#1362db',trim='#163974',lace='#ff901a'}={}){
 const a=group(parent),deep=mat(trim,.59,.07),foam=mat('#fbfcfa',.65,.025),tread=mat('#132039',.73,.09),cord=mat(lace,.47,.06),edge=mat('#6fcdff',.52,.04)
 let body=mat(upper,.76,.015).clone()
 const weave=material(768,384,(g,w,h)=>{
   g.fillStyle='#ffffff';g.fillRect(0,0,w,h)
   for(let i=0;i<128;i++)for(let j=0;j<48;j++){g.fillStyle=(i+j)%2?'#677993':'#97a7b6';g.beginPath();g.ellipse(6*i+3,8*j+4,1.6,3,.4,0,tau);g.fill()}
 },true)
 body.map=weave.map;body.bumpMap=weave.map;body.bumpScale=.012
 let profile=[[-2.03,.02,.42,.51],[-1.92,.379,.345,.638],[-1.69,.589,.292,.741],[-1.26,.702,.266,.82],[-.85,.694,.265,.909],[-.57,.641,.276,1.028],[-.24,.58,.315,1.234],[.14,.528,.35,1.472],[.39,.52,.37,1.516],[.63,.547,.378,1.275],[.98,.574,.401,1.146],[1.35,.59,.428,1.199],[1.692,.524,.46,1.34],[1.839,.36,.49,1.354],[1.945,.018,.51,1.197]]
 function sample(x){
   let i=Math.max(0,Math.min(profile.length-2,profile.findLastIndex(r=>r[0]<=x)))
   const [b,c]=[profile[i],profile[i+1]],u=cl((x-b[0])/(c[0]-b[0]))
   return b.map((v,k)=>mix(v,c[k],u))
 }
 function surface(fn,m,n=94,d=40){
   let v=[],uv=[],ix=[]
   for(let i=0;i<=n;i++)for(let j=0;j<=d;j++){
    let f=i/n,h=j/d,x=mix(-2.03,1.945,f)
    v.push(...fn(x,h*tau,sample(x)));uv.push(f,h)
    if(i<n&&j<d){let k=i*(d+1)+j;ix.push(k,k+1,k+d+1,k+1,k+d+2,k+d+1)}
   }
   let geo0=new T.BufferGeometry()
   geo0.setAttribute('position',new T.Float32BufferAttribute(v,3));geo0.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo0.setIndex(ix);geo0.computeVertexNormals()
   let o=mesh(a,geo0,m);o.material.side=T.DoubleSide
 }
 const sp=(v,e)=>Math.sign(v)*Math.abs(v)**e
 surface((x,k,[,w,b,h])=>[x,(h+b)/2-.009+((h-b)/2+.031)*sp(cos(k),.86),w*.958*sp(sin(k),.85)*(1-.093*cos(k))],body)
 const low=x=>.09+.252*cl((-x-1.27)/.8)**2+.168*cl((x-1.44)/.53)**2+.055*Math.exp(-((x-.187)**2)/.17)
 surface((x,k,[,w,b])=>[x*1.016,.5*(b+low(x))+.012+(.5*(b-low(x))+.028)*sp(cos(k),.31),w*1.055*sp(sin(k),.46)],foam)
 surface((x,k,[,w])=>[x*1.014,low(x)-.018+.041*sp(cos(k),.47),w*1.017*sp(sin(k),.5)],tread)
 for(let i=0;i<28;i++){
  let x=-1.925+.14*i,w=sample(x)[1]
  for(let j of [-1,1])box(a,x,low(x)-.046,j*w*.49,.112,.083,w*.91,i%7===1?cord:tread,.022).rotation.y=j*.22
 }
 function detail(xs,side,frac,m,r,pad=0){
  let pts=xs.map((x,i)=>{let [,w,b,h]=sample(x),f=typeof frac==='number'?frac:frac[i]
   return [x,b+f*(h-b),side*(w*.968*Math.pow(Math.max(.045,1-Math.abs(f*2-1)**2.3),.415)*(1-.09*(f*2-1))+pad)]})
  tube(a,pts,r,m)
 }
 for(let j of [-1,1]){
  detail([-1.98,-1.86,-1.56,-1.24,-1.02,-.913],j,[.49,.42,.36,.27,.194,.118],deep,.051,.008)
  detail([-1.88,-1.61,-1.28,-1.07],j,[.49,.44,.36,.248],edge,.009,.01)
  detail([.61,.89,1.27,1.59,1.82,1.899],j,[.15,.29,.39,.53,.54,.51],deep,.082,.002)
  detail([.95,1.34,1.66,1.824],j,[.38,.482,.621,.638],edge,.017,.004)
  detail([-.91,-.65,-.22,.21,.4],j,[.62,.836,.838,.885,.865],deep,.062,.006)
  for(let n=0;n<3;n++){
    let x=-.552+n*.27
    detail([x,x+.16,x+.34,x+.47],j,[.142,.31,.55,.739],n===1?cord:edge,.053,.014)
  }
  for(let i=0;i<17;i++){
   let x=-.84+i*.152,[,w,b]=sample(x)
   box(a,x,b-.054,j*w*1.032,.094,.013,.015,steel2,.004)
  }
 }
 ball(a,1.097,1.221,0,.658,.15,.443,tread)
 let rim=Array.from({length:35},(_,i)=>{let r=tau*i/34;return [1.108+.663*cos(r),1.26+.124*cos(2*r)-.052*cos(r),.425*sin(r)]})
 tube(a,rim,.084,deep);tube(a,rim.map(([x,y,z])=>[x,y+.058,z]),.022,edge)
 ball(a,1.096,1.299,0,.593,.066,.37,onyx)
 let tongue=box(a,.277,1.421,0,.69,.137,.572,deep,.068);tongue.rotation.z=.651
 box(a,.391,1.603,0,.232,.047,.305,cord,.02).rotation.z=.651
 box(a,1.781,1.364,0,.103,.361,.134,cord,.042).rotation.z=-.22
 for(let n=0;n<6;n++){
  let x=-.764+n*.2,[,w,b,h]=sample(x),z=.56*w
  for(let r of [-1,1]){
   let yp=h-.109*(h-b)+.012
   ring(a,x,yp,r*z,.052,.014,steel,'y')
   tube(a,[[x,yp,r*z],[x+.028,h+.024,r*z*.55],[x+.068,h+.079,0],[x+.139,h+.096,-r*z*.58],[x+.185,h+.103-(h-b)*.103,-r*z]],.031,cord)
  }
 }
 for(let r of [-1,1])tube(a,[[.341,1.545,0],[.376,1.71,.312*r],[.21,1.701,.487*r],[.205,1.571,.18*r],[.341,1.545,0],[.433,1.373,.485*r],[.669,1.088,.538*r]],.027,cord)
 batch(a)
 return a
}
