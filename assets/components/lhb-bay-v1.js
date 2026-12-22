// A lower berth in one standard LHB 3A compartment. Metres, +X toward window, +Y up.
// Requires the Speedy Rahul freeform scene helpers. Structural cutaway open to the aisle.
function lhbBay(parent,{first=25}={}){
 let a=group(parent),fixed=group(a),seat=mat('#235487',.67,.04),pale=mat('#bbc9cc',.54,.04),wall=mat('#ecdec2',.61,.02),trim=mat('#718697',.24,.68)
 const vinyl=material(768,512,(g,w,h)=>{
 rr(g,0,0,w,h,0,gradient(g,0,0,0,h,'#204e78','#3174a8','#22588c','#28558b'))
 for(let i=0;i<32000;i++)rr(g,rnd(i)*w,rnd(i+76)*h,1.6,1.6,0,i%2?'#fbfaff22':'#1123402d')
 for(let y of [18,493])line(g,[[8,y],[758,y]],'#a4d4e894',1.6,[6,6])
 })
 vinyl.roughness=.61
 for(let i=0;i<16;i++)box(fixed,0,.001,-.5+i*.225,5,.004,.004,steel)
 box(fixed,0,-.055,.54,6,.102,5,mat('#434e5a',.73,.1))
 box(fixed,0,1.26,-.253,6.3,2.52,.12,wall,.03)
 box(fixed,0,1.251,-.178,2.02,2.44,.031,pale,.012)
 box(fixed,0,2.41,1.04,4,.12,4,wall)
 for(let q of [0,1.25]){box(fixed,0,2.337,q,.918,.048,.158,trim,.022);box(fixed,0,2.305,q,.845,.027,.128,led('#fffbdc'),.012)}
 for(let i=0;i<15;i++)box(fixed,-.745+i*.102,2.331,.48,.045,.031,.195,mat('#656b73'))
 box(fixed,1.024,1.154,1,.097,2.4,3,wall)
 for(let i=0;i<2;i++){
 let v=group(fixed, .957,.988,.792+1.55*i);v.rotation.y=-PI/2
 box(v,0,0,0,1.17,.88,.102,trim,.05)
 box(v,0,0,.05,1.119,.811,.05,rubber,.022)
 const pane=material(600,456,(g,w,h)=>{
 rr(g,0,0,w,h,0,gradient(g,0,0,0,h,'#74adce','#fff3bf','#ec9941','#b57243'))
 for(let j=0;j<160;j++){let height=58+Math.floor(58*rnd(j));rr(g,j*5,465-height,7,height,0,'#aa7355');if(j%13===0)rr(g,j*5,0,7,h,0,'#665457')}
 for(let j=0;j<4;j++)line(g,[[0,160+j*23],[600,78+23*j]],'#72534c',3)
 rr(g,0,0,w,h,0,gradient(g,0,0,w,0,'#ffe6af1d','#fffcceaa','#ffffff12'))
 },true)
 plate(v,0,0,.081,1.028,.722,pane)
 box(v,0,-.434,.081,1.18,.05,.149,ivory,.019)
 for(let j of [-1,1]){cyl(v,j*.62,0,.087,.019,.83,trim);for(let z of [-.34,.34])cyl(v,j*.62,z,.05,.024,.1,trim,'z')}
 }
 box(fixed,.774,.55,.815,.346,.039,.536,ivory,.019)
 box(fixed,.916,.398,.815,.064,.265,.19,trim,.012)
 for(let j=0;j<3;j++){
 let y=.459+.681*j
 box(fixed,0,y-.073,.106,1.89,.083,.619,trim,.035)
 box(fixed,0,y+.002,.111,1.89,.111,.62,vinyl,.051)
 for(let b of [-1,1])box(fixed,.917*b,y-.086,.115,.047,.135,.598,trim,.021)
 for(let x of [-.841,-.55,.55,.841])cyl(fixed,x,y-.069,.421,.011,.011,steel2,'z')
 box(fixed,0,y-.068,.421,.162,.075,.01,mat('#12274a'),.004)
 caption3(fixed,String(first+j),0,y-.068,.428,.138,.077,white)
 box(fixed,-.958,y-.064,.095,.015,.079,.173,navy,.006)
 caption3(fixed,String(first+j),-.968,y-.064,.095,.158,.081).rotation.y=-PI/2
 box(fixed,.827,y+.202,-.136,.167,.168,.044,ivory,.014)
 for(let k of [-1,1])cyl(fixed,.832+k*.027,y+.196,-.108,.009,.01,coal,'z')
 box(fixed,.827,y+.273,-.113,.118,.02,.019,led('#ffc969'))
 if(j){
  let folded=group(fixed,.58,y+.1,.134);box(folded,0,0,0,.455,.093,.395,ivory,.044);box(folded,.012,.049,0,.445,.031,.388,white,.013);box(folded,-.073,.069,.015,.229,.006,.059,seat)
  for(let k of [-1,1])box(folded,k*.122,.069,0,.005,.004,.38,seat)
  box(fixed,0,y-.04,.418,1.841,.009,.016,led('#fe795e'))
  let grab=balustrade(fixed,-.265,y+.162,.417,.86,.185);grab.children.forEach(k=>k.castShadow=false)
  for(let x of [-.663,.147])cyl(fixed,x,y+.071,.415,.013,.19,trim)
  if(j===1)for(let x of [-.793,.528]){
    for(let k=0;k<16;k++){let n=ring(fixed,x,y+.045*k,.426,.024,.005,steel2,k%2?'z':'x');n.scale.x=.7}
  }
 }else{
  box(fixed,0,.79,-.122,1.862,.457,.077,seat,.035)
  for(let v of [-.774,.774])box(fixed,v,.181,.076,.058,.352,.516,trim,.021)
  box(fixed,.028,.205,-.106,1.38,.05,.03,trim)
 }
 }
 for(let x of [-.935,-.728]){
 cyl(fixed,x,.997,.445,.018,1.962,trim);ball(fixed,x,1.98,.445,.025,.026,.026,trim)
 }
 for(let i=0;i<5;i++)cyl(fixed,-.833,.285+.354*i,.445,.016,.212,trim,'x')
 for(let i=0;i<4;i++)box(fixed,-.53+i*.302,.306,-.099,.01,.1,.034,brass)
 batch(fixed)
 const shine=box(a,0,.523,.118,1.852,.008,.585,lit('#58ffb2'),.004)
 shine.material.transparent=true;shine.material.depthWrite=false;shine.castShadow=false
 const edge=box(a,0,.467,.426,1.843,.011,.009,lit('#6affd0'))
 const lamp=place(a,new T.PointLight('#66ffc3',0,1.3),-.007,.725,.37)
 const ledge=shade(a,0,.01,.19,2.21,1.4,.81)
 function focus(v){lamp.intensity=.27*v;shine.visible=v>.002;shine.material.opacity=.24*v;edge.visible=v>.09}
 focus(0)
 return {root:a,focus}
}
