// 11 inch tablet scaled in world units. 249.7 by 177.5 mm body, front camera on wide side.
function landscapeTab(p,drawPanel){
 const a=group(p),slab=group(a)
 glassBody(slab,7.491,5.325,.159,.34,nickel,.055)
 glassBody(slab,7.454,5.294,.018,.325,onyx,.072)
 for(let i of [-1,1]){
   for(let j of [-1,1]){
    for(let k=-4;k<=4;k++)cyl(slab,3.743*i,1.737*j+.065*k,-.024,.02,.014,rubber,'x')
   }
   box(slab,-3.073+.262*i,2.664,-.029,.397,.051,.089,alloy,.021)
   box(slab,3.743*i,0,-.014,.023,.274,.077,onyx,.01)
   box(slab,3.74*i,-1,-.029,.023,.03,.167,alloy)
 }
 box(slab,-3.748,2.011,-.013,.035,.405,.09,alloy,.015)
 cyl(slab,0,2.529,.083,.057,.008,ebony,'z')
 cyl(slab,0,2.529,.09,.032,.009,led('#122949'),'z')
 batch(slab)
 const m=material(1936,1334,()=>{},true),g=m.map.image.getContext('2d')
 m.transparent=true;m.alphaTest=.4
 plate(a,0,0,.099,7.046,4.857,m)
 let last=''
 a.show=(...args)=>{
  const key=args.join()
  if(last===key)return
  last=key
  g.clearRect(0,0,1936,1334);g.save();g.scale(1936/696,1334/480)
  g.beginPath();g.roundRect(0,0,696,480,24);g.clip();drawPanel(g,696,480,...args);g.restore()
  m.map.needsUpdate=true
 }
 return a
}
