// Programmable rigid page with a recessed live canvas. Y up, +Z front.
function webSheet(p,w,h,paint0,edge='#607389',depth=.113,pixels=1024){
 let n=group(p),chassis=group(n),rim=Math.min(w,h)*.014
 box(chassis,0,0,-depth*.54,w+rim*2,h+rim*2,depth,mat(edge,.243,.56),Math.min(rim,depth*.42))
 box(chassis,0,0,-depth*.19,w+rim*.7,h+rim*.7,depth*.31,onyx,.014)
 let m=material(pixels,Math.round(pixels*h/w),()=>{},true),g=m.map.image.getContext('2d')
 m.transparent=true;m.alphaTest=.421
 let panel=plate(n,0,0,0,w,h,m)
 let lastKey
 n.show=(...args)=>{
  let id=JSON.stringify(args);if(lastKey===id)return
  lastKey=id;let W0=g.canvas.width,H0=g.canvas.height
  g.clearRect(0,0,W0,H0);g.save();g.beginPath();g.roundRect(0,0,W0,H0,Math.min(W0,H0)*.018);g.clip()
  paint0(g,W0,H0,...args);g.restore();m.map.needsUpdate=true
 }
 n.screen=panel
 return n
}
