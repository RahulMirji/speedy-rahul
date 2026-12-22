// Waiting adult facing +Z. Shoulders and the screen move together, head tilts to read.
function curbRider(p,female=false,shirt='#008d86'){
 const a=group(p),torso=group(a),head0=group(a,0,1.526,0),arms=group(a,0,1.344,0)
 const hair=mat('#241b25',.82,.01),skin=mat(female?'#cb7950':'#a45e3f',.68,.03),cotton=mat(shirt,.82,.015),denim=mat('#23344c',.8,0)
 function limb(p,a,b,r,m){rod(p,a,b,r,m);for(let x of [a,b])ball(p,...x,r,r,r,m)}
 for(let j of [-1,1]){
  let x=j*.118,d=j*.087
  limb(torso,[j*.084,.863,0],[x,.511,d*.6+.029],.099,denim)
  limb(torso,[x,.49,d*.6+.029],[x,.13,d],.079,denim)
  box(torso,x,.074,d+.043,.169,.117,.288,ivory,.057)
  box(torso,x,.035,d+.051,.171,.053,.297,sole(),.024)
  for(let k=0;k<3;k++)box(torso,x,.131,d+.051+k*.026,.111,.007,.009,white)
  limb(arms,[j*.195,0,0],[j*.229,-.249,.112],.081,cotton)
  limb(arms,[j*.23,-.259,.115],[j*.081,-.174,.346],.055,skin)
  ball(arms,j*.066,-.157,.343,.052,.076,.035,skin)
  ball(arms,j*.093,-.198,.32,.06,.03,.05,steel)
  ball(arms,j*.047,-.136,.313,.024,.062,.021,skin).rotation.z=j*.3
 }
 function sole(){return mat('#b4bac2',.7,.15)}
 box(torso,0,1.114,0,.457,.59,.313,cotton,.125)
 ball(torso,0,1.307,0,.256,.123,.16,cotton)
 cyl(torso,0,1.45,0,.097,.205,skin)
 box(torso,0,1.146,-.193,.387,.505,.226,denim,.081)
 for(let j of [-1,1]){
  tube(torso,[[j*.156,1.01,-.196],[j*.172,1.402,-.122],[j*.164,1.397,.104],[j*.172,1.291,.145],[j*.2,1.093,.138]],.024,denim)
  box(torso,j*.18,1.2,.161,.057,.047,.018,metal,.009)
 }
 let face0=group(head0,0,.104,0);face0.scale.setScalar(.151)
 ball(face0,0,0,0,1,1.18,.978,skin)
 ball(face0,0,-.42,.225,.843,.803,.794,skin)
 ball(face0,0,.57,-.271,1.073,.872,1.07,hair)
 for(let j of [-1,1]){
  ball(face0,j*.937,-.1,0,.187,.31,.17,skin)
  ball(face0,j*.384,-.082,.921,.211,.106,.065,ivory)
  ball(face0,j*.376,-.117,.994,.078,.077,.039,hair)
  ball(face0,j*.376,.137,.922,.226,.043,.041,hair).rotation.z=j*.096
  ball(face0,j*.918,.345,-.115,.122,.553,.519,hair)
  if(female){ring(face0,j*.979,-.428,.171,.091,.026,brass);ball(face0,j*.896,-.317,-.472,.191,1.23,.459,hair)}
  else ring(face0,j*.379,-.074,1.022,.302,.027,coal).scale.y=.68
 }
 if(female){
  ball(face0,0,-.257,-.928,.915,1.609,.412,hair)
  ball(face0,.359,.782,.558,.738,.472,.372,hair).rotation.z=-.47
 }else{
  rod(face0,[-.087,-.046,1.05],[.087,-.046,1.05],.025,coal)
  ball(face0,0,-.845,.388,.744,.501,.626,hair)
  ball(face0,0,-.568,.708,.65,.37,.408,skin)
  for(let k=0;k<7;k++)ball(face0,(k-3)*.228,.842-.05*Math.abs(k-3),.562,.362,.426+.028*sin(k),.43,hair).rotation.z=-.39
 }
 ball(face0,0,-.354,1.005,.143,.155,.142,skin)
 tube(face0,[[-.21,-.616,1.068],[0,-.642,1.108],[.21,-.616,1.068]],.027,mat('#743736',.67,.06))
 let ph=group(arms,0,-.129,.356);ph.rotation.x=-.31
 box(ph,0,0,0,.123,.225,.017,steel2,.008)
 box(ph,0,0,-.011,.111,.216,.005,led('#beebff'))
 for(let [x,y] of [[-.032,.079],[-.032,.039],[.006,.059]])cyl(ph,x,y,.012,.016,.012,onyx,'z')
 batch(head0);batch(torso);batch(arms)
 shade(a,0,.009,0,1.21,.804,.75)
 a.read=(t,tap=0)=>{head0.rotation.set(.343+sin(t*2.91)*.031+tap*.117,.081*sin(t*1.77),-.036);arms.rotation.x=-.192+.035*sin(t*2.3)-tap*.09}
 a.read(0);return a
}
