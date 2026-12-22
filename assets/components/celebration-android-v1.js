// The pair share the same articulated industrial chassis. Their headgear, jewellery and drapery are independent meshes.
export function makeAgent(p,style='studio',emblem=blossom){
 const bride=style==='bride',groom=style==='groom',formal=bride||groom
 const root=group(p),lower=group(root),torso=group(root),chassis=group(torso)
 const ceramic=bride?mat('#fff7ee',.22,.241):por
 const metal=formal?gild:chrome
 const accent=bride?silk:groom?goldM:steel
 const half=bride?.315:.354
 box(lower,0,-.053,0,.49,.226,.341,carbon,.091)
 for(let j of [-1,1]){
   let leg=rot(lower,.148*j,-.172,0,.042*j)
   ball(leg,0,0,0,.132,.127,.145,gun)
   cyl(leg,0,-.342,0,.096,.62,carbon,'y',.134)
   loft(leg,[[-.635,.064,.09],[-.593,.092,.105],[-.308,.139,.152],[-.136,.144,.151],[-.093,.103,.106]],ceramic,32,.868)
   ball(leg,0,-.68,.006,.105,.134,.121,gun)
   cyl(leg,0,-1.01,0,.072,.583,iron)
   loft(leg,[[-1.231,.063,.075],[-1.176,.091,.099],[-.861,.111,.126],[-.776,.09,.108]],ceramic,28,.832)
   ball(leg,0,-1.28,.062,.109,.071,.176,carbon)
   ball(leg,0,-1.251,.129,.116,.071,.147,ceramic)
 }
 if(bride){
   loft(lower,[[-1.376,.534,.469],[-1.23,.488,.408],[-.694,.364,.323],[-.19,.303,.237],[.026,.256,.212]],velvet)
   for(let k=0;k<36;k++){
     const a=k*tau/36,X=Math.sin(a),Z=Math.cos(a)
     path(lower,[[.524*X,-1.363,.45*Z],[.418*X,-.905,.375*Z],[.339*X,-.456,.276*Z],[.232*X,.018,.184*Z]],k%3?.013:.022,k%3?maroon:goldM,16)
   }
   for(let i=0;i<3;i++)ring(lower,0,-1.34+i*.045,0,.534-i*.021,.016,goldF,'y').scale.y=.9
 }
 lower.scale.y=.891;batch(lower)
 for(let i=0;i<6;i++){
   const y=.026+i*.041
   cyl(chassis,0,y,0,.181+.009*i,.058,carbon).scale.z=.845
   cyl(chassis,0,y+.013,0,.19+.006*i,.009,iron).scale.z=.849
 }
 loft(chassis,[[.116,.199,.149],[.205,.209,.168],[.299,.265,.204],[.472,half,.231],[.589,half-.021,.2],[.668,.177,.148],[.683,.129,.134]],ceramic,40,.773)
 for(let i=0;i<6;i++)cyl(chassis,0,.683+.027*i,0,.124,.029,i%2?iron:carbon,'y',.12)
 for(let j of [-1,1]){
   let h=group(chassis);h.scale.x=j
   path(h,[[.113,.659,.133],[.247,.588,.162],[half-.023,.509,.133],[.284,.339,.142],[.197,.233,.152]],.008,steel,27)
   for(let i=0;i<3;i++)box(h,.252-i*.01,.414-.025*i,.192,.059,.008,.012,gun,.002)
   ball(h,half,.549,0,.123,.131,.136,carbon)
   cyl(h,half+.028,.549,0,.095,.123,metal,'x')
 }
 disk(chassis,0,.455,.214,.133,.052,carbon)
 ring(chassis,0,.455,.247,.126,.009,metal)
 if(formal){
   cyl(chassis,0,.027,0,.252,.101,groom?maroon:goldM).scale.z=.886
   for(let j of [-1,1])ring(chassis,0,.027+.046*j,0,.252,.011,goldF,'y').scale.y=.886
   const drape=group(chassis)
   const pts=bride?[[.289,.636,.096],[.221,.536,.194],[.162,.278,.208],[.021,.115,.197],[-.154,-.015,.166]]:[[-.229,.61,.15],[-.211,.498,.208],[-.186,.191,.198],[-.159,-.294,.178],[-.173,-.668,.168]]
   for(let i=-4;i<=4;i++)path(drape,pts.map(([x,y,z])=>[x+i*.012,y+i*(bride?.009:0),z+.029+.006*Math.cos(i)]),.013,Math.abs(i)===4?goldF:i%2?maroon:silk,28)
   for(let i=0;i<3;i++)path(drape,[[-.168,.648,.125],[-.105,.607-i*.015,.195],[0,.575-i*.015,.238],[.105,.607-i*.015,.195],[.168,.648,.125]],.009,i?goldM:ivory)
 }
 batch(chassis)
 emblem(torso,0,.455,.246,.196)
 const neck=group(torso,0,.777,0),head=group(neck,0,.245,.014),shell=group(head)
 // Polarised faceplate, dark back of skull, inset rings over each neck motor.
 loft(shell,[[-.315,.043,.061,.061],[-.275,.147,.128,.063],[-.188,.215,.216,.013],[-.011,.256,.243,-.008],[.176,.239,.233,-.01],[.266,.193,.183],[.313,.11,.11],[.334,.013,.011]],carbon,48,.918)
 const visor=loft(shell,[[-.302,.021,.026,.166],[-.271,.109,.055,.172],[-.191,.186,.085,.164],[-.054,.231,.113,.143],[.124,.236,.122,.132],[.206,.214,.123,.105],[.29,.14,.074,.089],[.311,.05,.059,.074]],glassFace,56,.787)
 for(let j of [-1,1]){
   const ear=group(shell);ear.scale.x=j
   path(ear,[[.101,-.267,.161],[.21,-.132,.126],[.246,.002,.109],[.248,.122,.105],[.197,.244,.065]],.009,metal)
   cyl(ear,.246,-.003,-.012,.102,.045,iron,'x')
   cyl(ear,.276,-.003,-.012,.085,.027,ceramic,'x')
   ring(ear,.293,-.003,-.012,.065,.008,metal,'x')
   cyl(ear,.295,-.003,-.012,.021,.009,accent,'x')
   if(bride){
     rod(ear,[.298,-.06,-.013],[.301,-.159,-.016],.012,gild)
     ball(ear,.304,-.159,-.016,.026,.036,.026,goldF)
     cyl(ear,.307,-.207,-.018,.066,.077,brass,'y',.021);ring(ear,.307,-.236,-.018,.061,.013,goldF,'y')
     for(let i=0;i<7;i++)ball(ear,.308+.055*Math.sin(tau*i/7),-.252,-.017+.055*Math.cos(tau*i/7),.015,.022,.015,ivory)
   }
 }
 if(groom){
   ball(shell,0,.327,-.033,.303,.168,.303,velvet)
   for(let i=0;i<7;i++){
     const q=rot(shell,0,.22+.032*i,-.008,(i<3?-.134:.12))
     let r=.284+.021*Math.sin(i*.55)-.006*Math.max(0,i-3)
     ring(q,0,0,0,r,.039,i%2?silk:velvet,'y')
     if(i%2===0)ring(q,0,-.012,0,r+.037,.006,goldM,'y')
   }
   ball(shell,.073,.392,.275,.036,.133,.019,ivory).rotation.z=-.544
   disk(shell,0,.263,.327,.079,.026,brass)
   ring(shell,0,.263,.352,.065,.013,goldF);disk(shell,0,.263,.354,.046,.014,jade)
   for(let i=0;i<9;i++)ball(shell,.066*Math.sin(i*tau/9),.263+.066*Math.cos(i*tau/9),.361,.009,.009,.012,ivory)
   for(let i=0;i<2;i++)rolls(shell,13,k=>[-.266*k,.248-.07*Math.sin(k*PI)-i*.02,.327-.139*k*k],ivory,.011)
 }else if(bride){
   // Beaded red veil. It opens away from the face and follows the shoulders.
   const v=[],inds=[]
   function coverAt(k,u){let a=(.34+.132*u+1.25*k)*PI,r=.286+.153*u+.008*Math.cos(12*PI*k)
    return [r*Math.sin(a),.223-.969*u+.045*Math.sin(k*PI),(.288+.113*u)*Math.cos(a)-.017-.018*u]}
   for(let j=0;j<=8;j++)for(let i=0;i<=40;i++){
     v.push(...coverAt(i/40,j/8))
     let n=j*41+i;if(i*j)inds.push(n,n-1,n-42,n,n-42,n-41)
   }
   const veilm=silk.clone();veilm.side=T.DoubleSide
   let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(inds);g.computeVertexNormals();mesh(head,g,veilm)
   for(let i of [0,1])path(shell,Array.from({length:9},(_,k)=>coverAt(i,k/8)),.018,gild)
   for(let k=0;k<=32;k++)ball(shell,...coverAt(k/32,.992),.019,.016,.013,goldF)
   ball(shell,0,.24,-.063,.288,.131,.304,silk)
   for(let k=0;k<3;k++){
     const arc=u=>[.284*Math.cos(u*PI),.177+.066*Math.sin(u*PI)+.022*k,.259*Math.sin(PI*u)+.04]
     path(shell,Array.from({length:32},(_,i)=>arc(i/31)),.013,k===1?maroon:gild)
     rolls(shell,24,arc,k===1?goldF:ivory,.013)
   }
   for(let i=0;i<6;i++)ball(shell,0,.359-i*.034,.039+.182*Math.sin(.224*i)+.09,.016,.015,.02,goldF)
   disk(shell,0,.178,.312,.054,.019,goldF);disk(shell,0,.178,.33,.032,.021,silk)
   ball(shell,0,.119,.319,.013,.023,.016,ivory)
 }
 batch(shell)
 // The unmodified artwork sits on the face behind the head ornaments.
 emblem(head,0,-.048,.267,.314)
 const arms=[]
 for(let j of [-1,1]){
   const upper=group(root),fore=group(root),hand=group(root),palm=group(hand)
   for(const [arm,a,b] of [[upper,.118,.088],[fore,.101,.069]]){
     cyl(arm,0,0,0,a*.77,1,carbon,'y',b*.84)
     cyl(arm,0,-.02,0,a,.62,ceramic,'y',b,28)
     for(let e of [-1,1])cyl(arm,0,.347*e,0,(e>0?b:a)*.935,.047,metal)
     box(arm,0,-.006,.086,.021,.589,.012,steel,.004)
   }
   ball(upper,0,-.388,0,.133,.25,.124,ceramic)
   ball(upper,0,.478,0,.094,.201,.099,carbon)
   cyl(upper,0,.49,0,.069,.196,gun,'x')
   if(formal)for(let i=0;i<(bride?7:3);i++)cyl(fore,0,.351-i*.053,0,.079+.002*i,.039,i%2?goldF:bride?silk:goldM)
   batch(upper);batch(fore)
   box(palm,0,-.049,0,.122,.124,.082,carbon,.027);box(palm,0,-.051,.043,.11,.099,.028,ceramic,.012)
   for(let i=0;i<4;i++){
     const x=(i-1.5)*.029
     roundedTube(palm,[x,-.022,0],[x,.027,.005],.014,steel)
     roundedTube(palm,[x,.029,.005],[x,.048,-.041],.013,ceramic)
     roundedTube(palm,[x,.049,-.041],[x,.028,-.073],.012,carbon)
   }
   roundedTube(palm,[-.052*j,-.063,0],[-.081*j,-.021,-.034],.022,ceramic)
   roundedTube(palm,[-.081*j,-.021,-.034],[-.053*j,.008,-.057],.017,gun)
   batch(palm);arms.push({upper,fore,hand,j})
 }
 function pose(yaw,tilt,dip,turn,lean=0){
    torso.rotation.x=lean;torso.rotation.y=yaw;torso.position.y=-dip
    neck.rotation.set(tilt,turn-yaw,0,'YXZ')
    torso.updateMatrixWorld(true)
 }
 function put(j,target,bend=.46,twist=0){
    const {hand,upper,fore}=arms[(j+1)/2]
    const A=vec(j*half,.548,0).applyEuler(torso.rotation).add(torso.position),H=vec(...target)
    const dir=H.clone().sub(A),d=dir.length();dir.normalize()
    const raw=vec(j*.47,-1,-.44).applyEuler(torso.rotation)
    raw.addScaledVector(dir,-raw.dot(dir)).normalize()
    const elbow=A.clone().lerp(H,.465).addScaledVector(raw,Math.min(.394,Math.sqrt(Math.max(.003,sq(bend)-sq(d*.5)))))
    taper(A.toArray(),elbow.toArray(),upper);taper(elbow.toArray(),H.toArray(),fore)
    hand.position.copy(H);hand.quaternion.setFromUnitVectors(vec(0,1,0),H.clone().sub(elbow).normalize());hand.rotateY(twist)
 }
 return {root,neck,head,torso,pose,put,arms}
}
