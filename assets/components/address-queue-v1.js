// Y-up model. The rollers carry separate, programmable jobs toward +Z.
// supply 'render' to paint the job surfaces and set changeover time in the host.
function addressQueue(p,render,keys0){
 let root=group(p),still=group(root),rollers=[],jobs=[]
 let rubber0=mat('#121c28',.729,.23)
 for(let i=-16;i<=16;i++){
  let a=group(root,0,0,i*.476)
  cyl(a,0,0,0,.222,4.481,steel2,'x')
  box(a,0,.216,0,4.38,.009,.063,metal)
  for(let j of [-1,1]){cyl(a,j*2.255,0,0,.209,.14,coal,'x');cyl(still,j*2.47,0,i*.476,.112,.066,alloy,'x',.106,6)}
  batch(a);rollers.push(a)
 }
 for(let j of [-1,1]){
  box(still,j*2.37,-.061,0,.187,.479,15.9,metal,.071)
  box(still,j*2.38,.18,0,.19,.041,15.83,nickel,.02)
  box(still,j*2.301,.244,0,.036,.047,15.58,led('#71bfff'))
  for(let k=-2;k<=2;k++){
   let z=3.27*k
   box(still,2.34*j,-1.32,z,.211,2.32,.22,steel,.032)
   rod(still,[2.34*j,-.218,z-.694],[2.34*j,-.967,z],.055,alloy)
   cyl(still,j*2.34,-2.466,z,.221,.131,rubber0)
  }
 }
 for(let k=-2;k<=2;k++)box(still,0,-1.64,3.27*k,4.61,.113,.144,alloy,.04)
 batch(still)
 for(let [j,key0] of keys0.entries()){
  let a=group(root),b=group(a),m=material(976,344,(g,w,h)=>render(g,w,h,key0,j),true)
  box(b,0,.358,0,3.82,.255,1.441,steel,.079)
  box(b,0,.354,0,3.856,.064,1.461,mat('#a9bcd1',.37,.42),.028)
  plate(b,0,.492,0,3.733,1.327,m).rotation.x=-PI/2
  jobs.push(a)
 }
 return {root,jobs,seek(distance){for(let [j,q] of jobs.entries()){q.position.z=distance-2.194*j;q.visible=Math.abs(q.position.z)<7.87}for(let a of rollers)a.rotation.x=distance/.222}}
}
