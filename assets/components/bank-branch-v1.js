// Y-up limestone banking hall. Width 4.4, front faces +Z. The apron sits at y=0.
function bankBranch(parent,name,paintColor='#3860b2',accent='#76bfff'){
 let root=group(parent),q=group(root),stone=mat('#e6e3da',.66,.02),stone2=mat('#aea999',.75,.04),paint0=mat(paintColor,.35,.16),window0=mat('#172631',.159,.66),ins=mat('#535e67',.28,.63)
 for(let i=0;i<4;i++){
  box(q,0,.049+i*.097,0,4.36-i*.163,.109,2.901-i*.212,stone2,.026)
  box(q,0,.092+i*.097,.006,4.38-i*.163,.044,2.935-i*.207,stone,.014)
 }
 box(q,0,1.28,-.321,3.59,1.786,1.658,stone2,.026)
 box(q,0,1.345,.523,3.491,1.695,.06,window0)
 for(let k of [-1,1]){
  box(q,k*.319,1.017,.597,.601,1.18,.064,ins,.011)
  box(q,k*.319,1.073,.645,.478,.939,.035,window0)
  box(q,k*.103,1.009,.703,.026,.281,.054,brass,.01)
  for(let l=0;l<4;l++){
   let x=k*(.833+l*.278)
   box(q,x,1.273,.575,.041,1.612,.052,nickel)
   box(q,k*1.803,1.19,l*.358-.862,.039,1.361,.25,window0)
  }
  box(q,k*1.205,1.279,.603,1.01,.033,.041,ins)
  for(let i=0;i<4;i++){
   let x=k*(.46+i*.323)
   box(q,x,1.893,.626,.292,.238,.036,mat('#eac984',.24,.59))
  }
 }
 for(let i=0;i<6;i++){
  let x=(i-2.5)*.638
  box(q,x,.466,.866,.411,.125,.422,stone,.013)
  cyl(q,x,1.255,.866,.159,1.31,stone,'y',.127,24)
  for(let j=0;j<13;j++){
   let t=tau*j/13
   rod(q,[x+.158*cos(t),.616,.866+.158*sin(t)],[x+.127*cos(t),1.882,.866+.127*sin(t)],.009,stone)
  }
  for(let [y,r,h] of [[.546,.193,.061],[.601,.17,.049],[1.906,.152,.039],[1.966,.192,.082]])
   cyl(q,x,y,.866,r,h,stone)
  box(q,x,2.053,.866,.416,.101,.431,stone,.014)
 }
 box(q,0,2.121,0,4.015,.123,2.41,stone2,.027)
 box(q,0,2.321,0,3.947,.306,2.396,paint0,.039)
 box(q,0,2.53,0,4.149,.128,2.582,stone,.035)
 box(q,0,2.16,1.201,3.933,.029,.016,led(accent))
 for(let k of [-1,1]){
  rod(q,[k*2.118,2.573,1.258],[0,3.322,1.258],.073,stone)
  rod(q,[k*1.853,2.593,1.285],[0,3.212,1.285],.021,brass)
 }
 let tri=new T.Shape()
 tri.moveTo(-2.047,0);tri.lineTo(2.047,0);tri.lineTo(0,.721);tri.closePath()
 mesh(q,geo('branch-roof',()=>new T.ExtrudeGeometry(tri,{depth:2.392,bevelThickness:.044,bevelSize:.051,bevelSegments:3})),stone,0,2.583,-1.165)
 cyl(q,0,2.849,1.287,.229,.089,brass,'z',.229,48)
 cyl(q,0,2.849,1.337,.18,.018,paint0,'z',.18,48)
 for(let k of [-1,1])box(q,k*1.806,2.321,1.209,.062,.189,.031,brass)
 batch(q)
 label3(root,name,0,2.322,1.212,2.972,.302,white,false)
 label3(root,'₹',0,2.846,1.355,.265,.349,white,false)
 return root
}
