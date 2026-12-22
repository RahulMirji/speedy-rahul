// Compact four-door sedan, metres, front towards local -Z. Individual wheel pivots.
function cityCab(parent,colour='#eef4ff',detail=true){
 const a=group(parent),body=group(a),coat=mat(colour,.215,.35),tyre=mat('#0c1120',.76,.05),mirror=mat('#112b40',.13,.61),all=group(body)
 function loft(rows,m,k){
  let points=[],ix=[]
  for(const [z,w,lo,hi,roof] of rows){
   let y=hi-lo
   for(let [u,v] of [[-.8,0],[-.97,.06],[-1,.38],[-.97,.68],[-roof,.955],[0,1],[roof,.955],[.97,.68],[1,.38],[.97,.06],[.8,0]])points.push(w*u,lo+y*v,z)
  }
  let n=11
  for(let l=0;l<rows.length-1;l++)for(let i=0;i<n;i++){let q=l*n+i,r=l*n+(i+1)%n;ix.push(q,q+n,r,r,q+n,r+n)}
  for(let i=1;i<n-1;i++){let e=n*(rows.length-1);ix.push(0,i,i+1,e,e+i+1,e+i)}
  let geo1=geo('sedan'+k,()=>{let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(points.length*2/3),2));g.setIndex(ix);g.computeVertexNormals();return g})
  mesh(all,geo1,m)
 }
 loft([[-2.02,.56,.24,.65,.69],[-1.93,.792,.205,.748,.8],[-1.61,.867,.19,.859,.795],[-1,.852,.18,.923,.82],[-.58,.865,.184,.96,.839],[.55,.872,.18,.984,.85],[1.36,.86,.185,1.007,.833],[1.84,.825,.224,.976,.795],[2,.69,.282,.841,.74]],coat,0)
 loft([[-1.117,.757,.811,.922,.8],[-.394,.729,.88,1.403,.822],[-.13,.738,.91,1.467,.81],[.53,.74,.937,1.454,.82],[.795,.732,.925,1.373,.82],[1.459,.755,.896,.956,.87]],mirror,1)
 loft([[-.395,.613,1.373,1.418,.87],[-.21,.646,1.413,1.484,.84],[.4,.645,1.427,1.495,.85],[.672,.62,1.383,1.448,.9],[.807,.582,1.337,1.387,.76]],coat,2)
 box(all,0,.44,-1.997,1.01,.34,.057,tyre,.027)
 for(let k=0;k<4;k++)box(all,0,.341+.071*k,-2.031,.852+.04*k,.016,.017,metal)
 box(all,0,.241,-1.938,1.402,.041,.09,onyx,.019)
 for(let j of [-1,1]){
   box(all,0,.42,j*2.029,.47,.126,.02,led('#ffbf37'),.01)
   box(all,j*.575,.653,-1.936,.411,.141,.088,metal,.04).rotation.y=-j*.298
   box(all,j*.575,.677,-1.987,.386,.068,.033,led('#fffad9'),.016).rotation.y=-j*.293
   box(all,j*.588,.758,1.968,.412,.135,.065,led('#eb192c'),.032).rotation.y=j*.231
   rod(all,[j*.749,.896,-1.077],[j*.606,1.393,-.36],.047,coat)
   rod(all,[j*.744,.937,1.344],[j*.614,1.399,.667],.083,coat)
   rod(all,[j*.76,.913,.165],[j*.66,1.413,.147],.049,onyx)
   box(all,j*.874,.988,-.732,.208,.117,.164,coat,.052)
   box(all,j*.878,.992,-.644,.16,.078,.02,mirror)
   box(all,j*.812,.276,.02,.082,.094,2.06,onyx,.025)
   if(detail){
    for(let z of [-.024,.874])box(all,j*.845,.815,z,.032,.038,.186,nickel,.015)
    rod(all,[.829*j,.291,.128],[.861*j,.886,.179],.008,metal)
    rod(all,[.817*j,.883,-.914],[.828*j,.926,1.162],.016,nickel)
    for(let z of [-1.244,1.236])ring(all,.814*j,.325,z,.349,.034,tyre,'x')
   }
 }
 batch(all)
 let wheels=[],lights=[]
 for(let j of [-1,1]){
   for(let z of [-1.244,1.236]){
    let pivot=group(a,j*.812,.318,z),w=group(pivot)
    cyl(w,0,0,0,.318,.194,tyre,'x',.318,detail?34:14)
    cyl(w,j*.098,0,0,.228,.012,nickel,'x',.228,detail?32:14)
    cyl(w,j*.108,0,0,.191,.012,coal,'x')
    if(detail){
     for(let i=0;i<7;i++){let h=i*tau/7;box(w,j*.117,.109*cos(h),.109*sin(h),.023,.178,.044,nickel,.008).rotation.x=h}
     cyl(w,j*.127,0,0,.062,.024,steel2,'x')
     ring(w,j*.1,0,0,.259,.012,onyx,'x')
    }
    batch(w);wheels.push({pivot,w,front:z<0})
   }
   let blink=group(body)
   for(let z of [-1.923,1.93]){box(blink,j*.754,.705,z,.123,.089,.082,led('#ffb50d'),.03);if(detail)aura(blink,j*.76,.76,z,.78,'#ff9100',.85)}
   lights.push(blink)
 }
 let stop=group(body)
 for(let j of [-1,1]){box(stop,j*.596,.777,2.003,.326,.074,.044,led('#ff352b'),.017);if(detail)aura(stop,j*.586,.79,2,.8,'#ff3a20',.75)}
 shade(a,0,.021,0,3.01,5.58,.88)
 a.pose=(x,z,heading,travel=0,steer=0,brake=false,signal=0)=>{
  a.position.set(x,.012,z);a.rotation.y=heading
  for(let {w,pivot,front} of wheels){w.rotation.x=-travel/.318;pivot.rotation.y=front?steer:0}
  body.rotation.x=brake?-.012:0;body.rotation.z=-steer*.04;stop.visible=brake;lights[0].visible=signal<0;lights[1].visible=signal>0
 }
 a.pose(0,0,0);return a
}
