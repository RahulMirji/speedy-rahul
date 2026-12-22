// Schematic berth inventory, shown on the 72 berth LHB shell. Each 3A bay has two facing stacks of three plus side lower and side upper.
function cutaway(t,p){
 const {s,body,stack,dots,island}=reuse('layout',()=>{
 let s=space(1),body=group(s),shell=group(body),stack=[],dots=[],island
 const wall=mat('#a8282c',.42,.29),mattress=mat('#365880',.52,.06)
 box(shell,0,-.052,0,3.246,.193,22.561,steel2,.072)
 box(shell,0,.069,0,3.116,.077,22.249,paleSteel(),.021)
 for(let end of [-1,1]){
 box(shell,0,.674,11.157*end,3.223,1.342,.109,wall)
 box(shell,0,.64,11.263*end,1.293,1.229,.176,coal)
 for(let side of [-1,1]){
  box(shell,side*1.563,.321,5.56*end,.145,.516,11.142,wall)
  box(shell,side*1.62,.194,5.56*end,.038,.055,11.171,ivory)
  box(shell,side*.944,.472,9.561*end,.936,.742,1.65,paleSteel(),.07)
  for(let k of [6.412,8.401])cyl(shell,0,-.425,k*end,.416,2.823,rubber,'x')
 }
 }
 function paleSteel(){return mat('#afc4d2',.36,.5)}
 for(let j=0;j<9;j++){
 let center=(j-4)*1.91
 for(let m of [-1,1]){
 box(shell,-1.559,.815,center+.906*m,.062,1.098,.053,nickel)
 box(shell,1.559,.815,center+.906*m,.062,1.098,.053,nickel)
 }
 box(shell,-.558,.864,center-.947,1.862,1.507,.067,mat('#8392a1'),.029)
 for(let i=0;i<8;i++){
 let side=i>5,floor=side?i-6:i%3,seat=group(body)
 let z=center+(side?0:i<3?-.611:.611),x=side?1.225:-.562,num=8*j+i+1
 seat.position.set(x,.385+floor*(side?.97:.596),z)
 let yes=num===25
 if(yes)island=seat
 if(side)seat.rotation.y=PI/2
 let w=side?1.711:1.781,d=side?.491:.565
 box(seat,0,-.065,0,w,.114,d,metal,.039)
 box(seat,0,.029,0,w,.132,d,yes?mat('#1dc290'):mattress,.05)
 box(seat,-.649,.122,0,.386,.094,d*.852,ivory,.043)
 box(seat,.766,.067,0,.052,.066,d,yes?led(pine):led('#ff7656'))
 box(seat,.642,.101,0,.179,.028,d-.064,yes?led('#30ebae'):led('#e25040'))
 if(yes){ring(seat,0,.173,0,.243,.033,led(pine),'y');aura(seat,0,.22,0,1.281,pine)}
 stack.push({seat,floor,yes,j,i})
 }
 }
 for(let k of [-1,1]){box(shell,k*.844,-.845,0,.103,.138,34,metal)}
 for(let k=-21;k<=21;k++) box(shell,0,-.984,.78*k,2.775,.115,.183,rubber)
 batch(shell)
 return {s,body,stack,dots,island}
 })
 let u=sm(p,.021,.804)
 // Float upper levels laterally for a clear view of the free bunk.
 for(let {seat,floor,yes,j,i} of stack){
  let v=sm(p,.055+j*.017,.41)
  if(i<6)seat.position.x=-.562-floor*v*2.122;else seat.position.x=1.225+floor*v*.89
  if(yes)seat.position.y=.385+1.303*u
 }
 body.rotation.y=-.159+.208*u
 let w=15.529-10.809*u
 finish(s,-.4-.239*u,.66+u,-1.5*u,w,17-11*u,63-27*u,977)
 title('B2    /    AC 3 TIER',444,39,white)
 let [x,y]=projection(island,0,.32,0)
 afterShade(()=>{let v=sm(p,.32,.294)
 fade(v,()=>{glowStar(t,x,y,130,pine);c.save();c.shadowColor='#010c16';c.shadowBlur=14;let m=cl(x/1080)*1020;let b=Math.min(822,Math.max(270,m+160));stroke([[x,y],[x+51,y-91],[b,y-91]],pine,4);spot(x,y,9,pine);txt('25',b,y-156,88,white,'center');c.restore()})})
 tag2('1 of 72 berths left',1493,white,61)
 title('ILLUSTRATIVE CUTAWAY',1575,31,mint)
}
