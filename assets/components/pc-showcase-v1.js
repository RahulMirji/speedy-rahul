// Smoked side glass, visible power supply shroud, air-cooled GPU and wired AIO.
function sideTower(parent){
 let a=group(parent),chassis=group(a),spin=[]
 const body=mat('#16191f',.45,.55),al=mat('#7b8b9b',.27,.71),fins=mat('#253441',.48,.64)
 let windowM=new T.MeshPhysicalMaterial({color:'#89b3dd',roughness:.13,metalness:.4,transparent:true,opacity:.105,depthWrite:false})
 const vent=material(372,792,(g,w,h)=>{
  rr(g,0,0,w,h,0,'#222730')
  for(let j=0;j<92;j++)for(let i=0;i<35;i++)dot(g,5+10.61*i+5*(j%2),j*9.4,3.85,'#000207')
 })
 function fan(p,x,y,z,r,k,ry=0,rx=0){
  const frame=atom(p,x,y,z,r);frame.rotation.y=ry;frame.rotation.x=rx
  let cage=group(frame)
  box(cage,0,0,-.182,2,2,.267,body,.134)
  cyl(cage,0,0,-.035,.974,.06,onyx,'z')
  ring(cage,0,0,.038,.94,.052,metal)
  ring(cage,0,0,.075,.937,.026,led(k))
  ring(cage,0,0,.07,.842,.017,led('#b5fffc'))
  for(let i of [-1,1])for(let j of [-1,1])cyl(cage,i*.87,j*.87,.008,.052,.033,nickel,'z',.052,8)
  batch(cage)
  let rotor=group(frame);spin.push(rotor)
  const shape=new T.Shape();shape.moveTo(0,.175);shape.bezierCurveTo(-.071,.44,-.075,.72,.26,.77);shape.quadraticCurveTo(.47,.68,.51,.551);shape.bezierCurveTo(.29,.54,.22,.25,.114,.17);shape.closePath()
  let blade=geo('case-blade',()=>new T.ExtrudeGeometry(shape,{depth:.023,bevelEnabled:true,bevelThickness:.004,bevelSize:.004,bevelSegments:1,curveSegments:5}))
  for(let j=0;j<9;j++){
   let bladeAxis=group(rotor);bladeAxis.rotation.z=j*tau/9
   mesh(bladeAxis,blade,al,0,0,.033).rotation.y=.196
  }
  cyl(rotor,0,0,.093,.252,.14,steel,'z');cyl(rotor,0,0,.172,.176,.017,alloy,'z')
  ring(rotor,0,0,.168,.221,.009,led(k));batch(rotor)
  haze(frame,0,0,.199,2.67,2.67,k,.4)
 }
 box(chassis,0,0,-1.5,6.54,6.8,.117,body,.05)
 for(let j of [-1,1]){
  box(chassis,0,3.31*j,0,6.62,.228,3.241,body,.049)
  box(chassis,j*3.21,0,0,.172,6.62,3.2,body,.04)
  box(chassis,j*3.211,0,1.624,.173,6.8,.156,steel,.023)
  for(let i of [-1,1]){
   box(chassis,2.59*j,-3.536,i*.98,.911,.27,.512,onyx,.06)
   cyl(chassis,j*3.15,i*3.18,1.736,.071,.034,nickel,'z',.071,10)
  }
 }
 let front=plate(chassis,3.313,0,0,3.14,6.42,vent);front.rotation.y=PI/2
 box(chassis,0,0,1.647,6.38,6.59,.044,windowM,.019)
 box(chassis,-.247,-2.536,.027,5.802,1.27,3.034,body,.04)
 for(let i=0;i<47;i++)box(chassis,-2.91+i*.111,-1.901,.11,.052,.031,2.1,metal)
 box(chassis,-.6,.619,-1.304,4.891,4.837,.17,mat('#0d211e'))
 for(let j=0;j<17;j++){
  box(chassis,-2.917+.231*j,2.68,-1.092,.158,.441,.148,steel)
  box(chassis,-2.917+.231*j,2.47,-1.041,.098,.113,.121,nickel)
 }
 for(let j=0;j<4;j++){
  box(chassis,.18+.297*j,1.252,-.977,.117,2.169,.62,onyx,.031)
  box(chassis,.18+.297*j,1.252,-.65,.067,2.077,.032,led(j%2?'#5bf4f9':'#baa7ff'))
 }
 box(chassis,-.41,-.684,.034,5.41,.754,2.398,steel,.055)
 box(chassis,-.41,-.643,1.246,5.29,.52,.081,onyx,.022)
 for(let i=0;i<91;i++)box(chassis,-3.01+i*.057,-.759,1.301,.018,.21,.05,al)
 box(chassis,-.36,-.501,1.312,5.21,.031,.025,led('#57e9f9'))
 cyl(chassis,-1.089,1.23,-.74,.668,.953,steel,'z')
 cyl(chassis,-1.089,1.23,-.241,.554,.09,onyx,'z')
 ring(chassis,-1.089,1.23,-.147,.534,.028,led('#a675ff'))
 ring(chassis,-1.089,1.23,-.14,.441,.014,led('#89edff'))
 for(let j of [0,1])tube(chassis,[[-1.31,1.74,-.34],[-1.61-j*.21,1.92,.216],[-1.42-j*.39,2.346,.768],[.84-j*.4,2.48,.84],[1.4-j*.31,2.9,.64]],.076,onyx)
 for(let j=0;j<5;j++)tube(chassis,[[1.26+j*.09,-.567,1.316],[1.26+j*.09,-1.1,1.457],[1.58+j*.114,-1.711,.706],[1.53+j*.12,-1.943,.28]],.039,rubber)
 batch(chassis)
 for(let j=0;j<3;j++){
  fan(a,3.36,2.118*(1-j),0,1.048,['#7a95ff','#48edff','#7bffdf'][j],PI/2)
  fan(a,-2.13+j*2.124,2.975,.05,1.026,'#578dff',0,PI/2)
 }
 fan(a,-2.58,1.708,-.84,.697,'#76cfff',1.08)
 return {root:a,seek(t){spin.forEach((rotor,i)=>rotor.rotation.z=(9.91+i*.487)*t)}}
}
