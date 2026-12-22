// Four-antenna domestic router. Ports face the rear, LEDs face +Z.
function homeRadio(parent){
 const a=group(parent),q=group(a),front=mat('#243455',.254,.57)
 box(q,0,0,0,3.04,.462,1.762,onyx,.174)
 box(q,0,.117,0,3.085,.238,1.78,front,.106)
 box(q,0,.245,0,2.935,.051,1.604,steel,.025)
 for(let i=-17;i<=17;i++)box(q,i*.077,.277,0,.036,.022,1.264,rubber,.009)
 for(let side of [-1,1])for(let j=0;j<2;j++){
  let b=group(q,side*(1.324-.806*j),.13,-.726)
  b.rotation.z=-side*(j?.064:.319);b.rotation.x=-.134
  cyl(b,0,.167,0,.107,.492,steel);cyl(b,0,.36,0,.118,.081,nickel)
  box(b,0,1.205,0,.213,1.727,.139,front,.069)
  box(b,0,1.268,.067,.118,1.461,.011,onyx,.004)
  cyl(q,side*1.27,-.235,.682-j*1.346,.149,.12,rubber)
 }
 for(let i=-2;i<=2;i++)box(q,.394*i,0,-.887,.311,.158,.036,i===2?brass:steel)
 batch(q)
 let lamps=Array.from({length:9},(_,i)=>glint(a,(i-4)*.243,-.033,.887,.035,i===0?azure:mint))
 a.pulse=t=>lamps.forEach((l,i)=>l.set(i===0?azure:mint,!i||sin(11*t+i*6.77)>-.4))
 return a
}
