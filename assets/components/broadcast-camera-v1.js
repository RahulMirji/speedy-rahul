// Long box lens, fluid head, counterweight, separate pan bars, tally, return monitor. +Z lens.
function cricketCamera(parent){
 const root=group(parent),pan=group(root),p=group(pan),base=group(root)
 const lens=mat('#0a1c3f',.071,.68),porc=mat('#dadde3',.388,.172)
 for(let i=0;i<3;i++){
  let a=group(base);a.rotation.y=tau*i/3
  for(let j of [-1,1])rod(a,[j*.182,-1.117,.133],[j*.137,-2.904,1.056],.071,steel)
  rod(a,[0,-2.761,.98],[0,-3.877,1.553],.084,nickel)
  box(a,0,-2.864,1.04,.436,.18,.248,onyx,.044)
  rod(a,[0,-3.364,0],[0,-3.812,1.523],.034,steel)
  ball(a,0,-3.864,1.558,.171,.081,.161,onyx)
 }
 for(let j=0;j<4;j++)cyl(base,0,-1.185+.143*j,0,.49-.054*j,.145,j===2?nickel:onyx)
 batch(base)
 box(p,0,-.491,.201,1.31,.261,2.621,steel,.098)
 box(p,0,.19,-.452,1.31,1.261,1.773,porc,.173)
 box(p,0,.18,1.256,1.734,1.523,1.968,porc,.132)
 for(let side of [-1,1]){
  box(p,side*.865,.163,1.261,.03,1.099,1.53,metal,.015)
  for(let i=0;i<18;i++)box(p,side*.893,.15,.668+.069*i,.041,.725,.031,onyx)
  for(let i=0;i<7;i++)cyl(p,side*.677,-.185+.322*(i%2),-.967+.164*i,.051,.069,steel,'x')
  rod(p,[side*.466,-.542,-.215],[side*.86,-.77,-2.189],.053,nickel)
  rod(p,[side*.83,-.743,-1.983],[side*.904,-.84,-2.544],.11,onyx)
 }
 for(let [z,r,m] of [[2.262,.741,steel],[2.31,.683,onyx],[2.386,.581,lens],[2.409,.418,mat('#261e58',.06,.691)],[2.44,.293,lens]]){
  cyl(p,0,.175,z,r,.106,m,'z',r,54);ring(p,0,.175,z+.055,r,.017,nickel)
 }
 for(let j of [-1,1]){box(p,j*.836,.171,2.499,.107,1.669,.586,onyx,.047);box(p,0,.17+j*.791,2.499,1.724,.115,.586,onyx,.042)}
 box(p,0,.977,-.515,.181,.463,.157,metal,.053)
 box(p,0,1.351,-.536,1.534,.92,.268,onyx,.078)
 box(p,0,1.36,-.394,1.316,.687,.04,steel,.016)
 box(p,0,1.327,-.681,1.382,.774,.024,rubber,.009)
 for(let j=-5;j<=5;j++)box(p,.086*j,1.334,-.349,.041,.352,.03,onyx)
 batch(p)
 let tally=glint(pan,0,1.769,-.335,.07,'#ff3752')
 root.pan=pan;root.record=on=>tally.set('#ff3752',on)
 return root
}
