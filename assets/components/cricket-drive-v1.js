// Coordinates in metres. Striker at origin facing the bowler at +Z. Contact is t=0.
function cricketDrive(p){
 const root=group(p),whitePad=mat('#f6f9fb',.48,.045),trim=mat('#161d37'),jersey=mat('#0069df',.68,.05),navy0=mat('#04378c'),gold0=mat('#ff9230'),skin=mat('#894727',.78,.01),lid=mat('#0c2b68',.24,.25)
 const wicket=(z)=>{
  let w=group(root,0,0,z)
  for(let i of [-1,0,1]){
   cyl(w,i*.101,.355,0,.018,.71,ivory)
   for(let j=0;j<4;j++)cyl(w,i*.101,.165+j*.14,0,.0182,.089,navy0)
   for(let j=0;j<3;j++)cyl(w,i*.101,.213+j*.14,0,.0185,.012,gold0)
  }
  for(let i of [-1,1]){cyl(w,.05*i,.716,0,.009,.098,ivory,'x');cyl(w,.05*i,.716,0,.012,.06,led(white),'x')}
  batch(w)
 }
 wicket(-1.06);wicket(19.06)
 const f=group(root),body=group(f),helmet=group(body,0,.621,0)
 // Tailored kit, face guard and grille.
 cyl(body,0,.245,0,.175,.467,jersey,'y',.232).scale.z=.703
 ball(body,0,.447,0,.234,.098,.152,jersey)
 for(let i=0;i<3;i++){
   let mark=box(body,-.015,.28-i*.047,.146,.28,.018,.007,i==0?whitePad:navy0)
   mark.rotation.z=.16
 }
 ball(body,.096,.382,.134,.028,.028,.009,gold0)
 ball(body,0,.018,0,.19,.12,.143,navy0)
 cyl(body,0,.041,0,.182,.056,lid).scale.z=.78
 cyl(body,0,.495,0,.078,.133,skin)
 cyl(body,0,.49,0,.119,.04,gold0).scale.z=.84
 for(let i of [-1,1])rod(body,[i*.167,.082,0],[i*.217,.398,0],.016,gold0)
 ball(helmet,0,0,0,.117,.153,.126,skin)
 ball(helmet,0,-.044,.027,.119,.096,.098,mat('#231e22'))
 ball(helmet,0,.032,.069,.105,.063,.067,skin)
 ball(helmet,0,.086,-.012,.142,.131,.151,lid)
 ball(helmet,0,.061,.132,.138,.018,.113,lid)
 ball(helmet,0,.095,.139,.025,.021,.005,brass)
 for(let i of [-1,1]){
  ball(helmet,i*.042,.022,.131,.011,.008,.004,onyx)
  ball(helmet,i*.119,-.002,-.016,.023,.076,.071,lid)
  rod(helmet,[i*.128,.029,.03],[i*.113,-.097,.156],.006,steel2)
 }
 for(let j=0;j<3;j++)tube(helmet,[[-.132,-.01-j*.033,.05],[-.101,-.04-j*.033,.18],[.097,-.04-j*.033,.18],[.132,-.01-j*.033,.05]],.005,alloy)
 batch(helmet)
 const bat=group(f)
 cyl(bat,0,-.012,0,.019,.374,trim)
 for(let j=0;j<17;j++)cyl(bat,0,.141-.017*j,0,.02,.005,navy0)
 box(bat,0,-.455,0,.111,.602,.054,mat('#edc188',.55,.015),.015)
 box(bat,0,-.304,.027,.084,.225,.003,lid)
 box(bat,0,-.293,-.028,.087,.23,.003,gold0)
 for(let i=0;i<3;i++)box(bat,0,-.253-.04*i,.03,.071,.019,.002,led(i===1?white:citrus)).rotation.z=.23
 batch(bat)
 const limb=(a,b,r,m,ratio=1)=>{
   let n=cyl(f,0,0,0,r,1,m,'y',r*ratio)
   let update=(u,v)=>{const axis=v.clone().sub(u);n.scale.y=axis.length();n.position.copy(u).lerp(v,.5);n.quaternion.setFromUnitVectors(vec(0,1,0),axis.normalize())}
   return update
 }
 let sides=[-1,1].map(i=>{
  let pad=group(f),foot=group(f)
  ball(foot,0,.062,.034,.081,.07,.165,whitePad)
  box(foot,0,.027,.036,.161,.043,.312,gold0,.018)
  for(let j=-1;j<2;j++)box(foot,0,.114,.05+.033*j,.081,.013,.01,navy0)
  batch(foot)
  box(pad,0,0,.048,.174,.495,.113,whitePad,.052)
  for(let j=-2;j<=2;j++)box(pad,.031*j,-.031,.108,.026,.375,.034,whitePad,.012)
  box(pad,0,.198,.109,.162,.119,.057,whitePad,.024)
  box(pad,0,.198,.14,.071,.034,.006,navy0)
  for(let j of [-1,1])box(pad,0,j*.102,-.01,.151,.035,.125,ivory,.012)
  batch(pad)
  let hand=group(f);ball(hand,0,0,0,.065,.058,.071,whitePad)
  for(let n=-1;n<=1;n++)box(hand,.026*n,0,.054,.024,.067,.028,n?whitePad:gold0,.01)
  batch(hand)
  return {i,pad,foot,hand,thigh:limb(0,0,.087,navy0,1.18),shin:limb(0,0,.073,navy0),sleeve:limb(0,0,.066,jersey,1.19),arm:limb(0,0,.05,skin,.88),cuff:limb(0,0,.056,whitePad),knee:ball(f,0,0,0,.086,.093,.088,navy0),join:ball(f,0,0,0,.071,.072,.072,jersey),elbow:ball(f,0,0,0,.058,.057,.056,skin)}
 })
 const redBall=group(root)
 ball(redBall,0,0,0,.039,.039,.039,mat('#c30a24',.29,.07))
 for(let j of [-1,0,1])ring(redBall,0,0,.0023*j,.039,.00071,j?whitePad:gold0)
 redBall.rotation.z=.58
 const swing=t=>{
  const prep=sm(t,-.93,.63),bodyTime=sm(t,-.29,.49),carry=sm(t,.015,.392),drive=sm(t,-.265,.462)
  body.position.set(.164-.099*drive,.873-.076*prep+.074*carry,-.018+.212*drive)
  body.rotation.set(.143+.074*prep-.22*carry,.16-.695*prep+1.211*bodyTime,.13-.17*carry)
  helmet.rotation.set(.18-.57*carry,-body.rotation.y*.85,-body.rotation.z)
  bat.position.set(-.224+.067*carry,.83+.149*prep+.502*carry,.063-.192*prep+.724*drive-.067*carry)
  bat.rotation.set(.18+1.012*prep-3.64*sm(t,-.221,.481),0,.25-.26*prep+.521*carry)
  bat.updateMatrix();body.updateMatrix()
  for(let n of sides){
    let {i,pad,hand,foot}=n,hip=vec(.101*i,0,0).applyMatrix4(body.matrix)
    let ankle=vec(.196+i*.228,.109,-.33*i+(i===-1?.33*prep:0))
    let knee=ankle.clone().lerp(hip,.498);knee.z+=.19-.064*carry;knee.x-=.029
    foot.position.copy(ankle);foot.position.y=0;foot.rotation.y=-.45-.74*(i===1?1:0)
    pad.position.copy(ankle).lerp(knee,.485)
    pad.quaternion.setFromUnitVectors(vec(0,1,0),knee.clone().sub(ankle).normalize())
    n.thigh(knee,hip);n.shin(ankle,knee);n.knee.position.copy(knee)
    let shoulder=vec(i*.199,.438,0).applyMatrix4(body.matrix)
    let grip=vec(0,-i*.056,0).applyMatrix4(bat.matrix)
    let elbow=shoulder.clone().lerp(grip,.504),dir=grip.clone().sub(shoulder)
    let k=Math.sqrt(Math.max(.006,.34**2-dir.lengthSq()/4)),away=vec(i,-.6-.42*i,-.19)
    dir.normalize();elbow.addScaledVector(away.addScaledVector(dir,-away.dot(dir)).normalize(),k)
    n.join.position.copy(shoulder);n.sleeve(elbow,shoulder);n.arm(elbow,grip);n.elbow.position.copy(elbow);n.cuff(elbow.clone().lerp(grip,.675),grip);hand.position.copy(grip)
  }
  let point=vec(0,-.562,.067).applyMatrix4(bat.matrix)
  const d=t*2.66
  if(t<=0){
   let bounce=t+.431
   redBall.position.set(-.218-.16*t,bounce<0?.04-2.67*bounce-1.345*bounce*bounce:.04+1.444*bounce-.943*bounce*bounce,.595-8.61*t)
  }else redBall.position.set(-.218-d*2.9,.487+17.9*d-4.905*d*d,.595+23.2*d)
  redBall.rotation.y=t*18
 }
 swing(-.67);return {root,bat,redBall,swing}
}
