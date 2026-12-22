// Metres. Faces local -Z. Supply an optional decal(parent,x,y,z,width).
function deliveryMoto(parent,body='#ede8df',helmet='#df162f',decal=null){
 const root=group(parent),b=group(root),h=group(root,0,1.48,-.088),cloth=mat('#d9182d',.66,.01),polar=mat(helmet,.182,.29),paint0=mat(body,.22,.374),carrier=mat('#c91730',.63,.029),denim=mat('#173354',.849,.02),skin=mat('#9c5432',.735,.012),glass=mat('#132131',.119,.381),boots=mat('#382e28',.741,.013),beam=led('#fff7d0'),wheels=[]
 function limb(n,u,v,r,m,rs=r){
  let a=vec(...u),e=vec(...v),d=e.clone().sub(a),l=d.length(),p=a.add(e).multiplyScalar(.5)
  cyl(n,p.x,p.y,p.z,rs,l,m,'y',r,16).quaternion.setFromUnitVectors(vec(0,1,0),d.normalize())
  ball(n,...u,r,r,r,m);ball(n,...v,rs,rs,rs,m)
 }
 for(let i of [-1,1]){
  let w=group(root,0,.241,i*.637)
  ring(w,0,0,0,.182,.06,rubber,'x');ring(w,0,0,0,.136,.015,nickel,'x')
  cyl(w,0,0,0,.092,.071,steel2,'x')
  for(let j=0;j<8;j++)rod(w,[0,0,0],[0,.137*Math.cos(j*PI/4),.137*Math.sin(j*PI/4)],.017,metal)
  cyl(w,0,0,0,.043,.154,steel,'x')
  batch(w);wheels.push(w)
  for(let j of [-1,1]){
   rod(b,[j*.083,.238,i*.637],[j*.083,.563,i*.526],.023,nickel)
   rod(b,[j*.083,.339,i*.601],[j*.083,.59,i*.516],.032,steel)
   cyl(b,j*.105,.239,i*.637,.025,.017,nickel,'x')
   ring(b,j*.023,.241,i*.637,.211,.005,ebony,'x')
  }
 }
 box(b,0,.268,-.036,.45,.092,.924,rubber,.045)
 box(b,0,.483,.381,.462,.364,.866,paint0,.124)
 ball(b,0,.604,.346,.235,.141,.451,paint0)
 box(b,0,.738,.31,.448,.134,.893,boots,.066)
 box(b,0,.612,.802,.376,.124,.062,mat('#c10023'),.031)
 let tail=box(root,0,.626,.841,.244,.056,.018,led('#ff152b'),.007)
 box(b,0,.466,.801,.211,.082,.028,led('#fbf7ce'),.009)
 for(let j=0;j<8;j++)box(b,(j-3.5)*.023,.466,.819,.013,.036,.006,steel)
 cyl(b,-.152,.264,.559,.073,.542,metal,'z',.057)
 cyl(b,-.152,.264,.83,.054,.013,onyx,'z')
 ball(b,0,.482,-.638,.122,.076,.256,paint0)
 let fair=group(b,0,.633,-.521);fair.rotation.x=-.184
 box(fair,0,0,0,.465,.659,.167,paint0,.081)
 ball(fair,0,.052,-.084,.225,.312,.081,paint0)
 box(fair,0,.048,-.164,.062,.272,.023,nickel,.01)
 ball(b,0,1.006,-.484,.294,.119,.138,paint0)
 box(b,0,1.019,-.594,.303,.113,.071,nickel,.034)
 box(b,0,1.019,-.611,.277,.088,.057,beam,.028)
 rod(b,[-.34,1.003,-.482],[.34,1.003,-.482],.022,rubber)
 // Footboard, bent knees, shoulders, grips and fingers share contact points.
 for(let i of [-1,1]){
  ball(b,i*.177,.789,-.666,.034,.075,.018,led('#ffbb34'))
  rod(b,[i*.168,1.082,-.489],[i*.316,1.243,-.54],.009,nickel)
  ball(b,i*.327,1.239,-.536,.073,.047,.031,steel)
  ball(b,i*.327,1.239,-.526,.069,.041,.026,silver)
  limb(b,[i*.109,.852,.081],[i*.168,.698,-.277],.119,denim,.086)
  limb(b,[i*.168,.698,-.277],[i*.155,.416,-.181],.085,denim,.06)
  box(b,i*.152,.383,-.226,.124,.108,.279,boots,.049)
  box(b,i*.152,.341,-.226,.126,.039,.282,ivory,.018)
  for(let j=0;j<4;j++)box(b,i*.152,.431,-.23-j*.016,.074,.009,.007,ivory)
  limb(b,[i*.191,1.302,-.042],[i*.253,1.039,-.176],.084,cloth,.061)
  limb(b,[i*.254,1.042,-.168],[i*.271,1.019,-.465],.063,skin,.039)
  limb(b,[i*.228,1.154,-.112],[i*.245,1.092,-.136],.074,cloth,.07)
  ball(b,i*.271,1.022,-.481,.063,.041,.054,skin)
  for(let j=0;j<4;j++)ball(b,i*(.241+.021*j),1.011,-.525,.012,.027,.014,skin)
 }
 ball(b,0,.838,.083,.223,.137,.172,denim)
 let a=group(b,0,1.105,.018);a.rotation.x=-.222
 cyl(a,0,0,0,.234,.438,cloth,'y',.18).scale.z=.664
 ball(a,0,.174,0,.246,.101,.15,cloth)
 ring(a,0,.235,0,.117,.034,cloth,'y');cyl(a,0,.275,0,.082,.163,skin)
 for(let i=0;i<3;i++)ball(a,0,.084+i*.04,-.154,.008,.008,.008,ivory)
 if(decal){let f=group(a,-.105,.142,-.147);f.rotation.y=PI;decal(f,0,0,.002,.115)}
 // Full-face helmet with rubber seal, tinted face shield and hinge caps.
 ball(h,0,.041,.009,.163,.186,.18,polar)
 ball(h,0,.013,-.075,.158,.116,.137,rubber)
 ball(h,0,.016,-.091,.155,.102,.127,glass)
 box(h,0,-.085,-.068,.282,.1,.263,polar,.049)
 box(h,0,-.081,-.193,.111,.031,.021,steel,.009)
 for(let i of [-1,1]){
  cyl(h,i*.154,.011,-.031,.037,.018,metal,'x')
  cyl(h,i*.166,.011,-.031,.018,.008,nickel,'x')
  box(h,i*.049,.058,.179,.062,.019,.009,ivory,.004)
 }
 // Removable insulated box, piping, rain flap, zipper, support rack.
 box(b,0,.793,.576,.551,.033,.542,metal,.012)
 box(b,0,1.061,.564,.583,.51,.506,carrier,.045)
 box(b,0,1.292,.565,.598,.07,.522,cloth,.028)
 for(let j of [-1,1]){
  for(let k of [-1,1])rod(b,[j*.28,.857,.564+k*.245],[j*.28,1.25,.564+k*.245],.011,boots)
  box(b,0,1.252,.565+j*.255,.561,.021,.012,rubber)
  box(b,0,.864,.565+j*.255,.569,.016,.011,ivory)
  box(b,j*.294,1.253,.565,.012,.02,.492,rubber)
  box(b,j*.294,.864,.565,.012,.016,.47,ivory)
  if(decal){let side=group(b,j*.294,1.067,.565);side.rotation.y=j*PI/2;decal(side,0,0,.004,.446)}
 }
 if(decal)decal(b,0,1.067,.82,.515)
 batch(b);batch(h)
 root.ride=(travel,turn=0,brake=false)=>{for(let w of wheels)w.rotation.x=-travel/.241;h.rotation.y=turn;tail.visible=brake}
 return root
}
