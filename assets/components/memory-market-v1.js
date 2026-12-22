// Full-size DDR5 in a 133.35 mm local coordinate system. +Z is the component side.
function memoryStick(parent,variant='server',logo=null){
 const server=variant==='server',root=group(parent),g=atom(root,0,0,0,1/13.335)
 const solder=mat('#aebab9',.22,.87),mask=mat(server?'#145438':'#101519',.41,.18),cer=mat('#14191e',.56,.04)
 const finger=mat('#ffbe47',.25,.78),via=mat('#a9945e',.35,.64),h=server?15.625:16.125
 let shape=new T.Shape()
 const pts=[[-66.67,-h+.46],[-4.2,-h],[-4.2,-h+3.65],[-3.94,-h+3.92],[-2.82,-h+3.92],[-2.57,-h+3.65],[-2.57,-h],[66.67,-h+.46],[66.67,-7],[65.2,-6.5],[65.2,-4.95],[66.67,-4.45],[66.67,11.5],[65.55,11.94],[65.55,13.4],[66.67,13.9],[66.67,h],[-66.67,h],[-66.67,13.9],[-65.55,13.4],[-65.55,11.94],[-66.67,11.5],[-66.67,-4.45],[-65.2,-4.95],[-65.2,-6.5],[-66.67,-7]]
 pts.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath()
 mesh(g,new T.ExtrudeGeometry(shape,{depth:1.28,bevelEnabled:true,bevelSize:.043,bevelThickness:.025,bevelSegments:2}),mask,0,0,-.64)
 const silkscreen=material(2400,410,(q,w,h)=>{
 q.fillStyle=server?'#125638':'#121414';q.fillRect(0,0,w,h)
 for(let i=0;i<146;i++){
 let x=(i+1)*w/147,y=(i%5)*6+17,y2=h*.72+23*sin(i*.3)
 line(q,[[x,h],[x,y2],[x+(i%7-3)*10,y2-28],[x+(i%7-3)*10,y]],i%3?'#447856':'#2f7047',2.2)
 for(let j=0;j<4;j++){let yy=12+Math.floor(rnd(i*5+j)*25)*15;dot(q,x,yy,2.75,'#8a955d');dot(q,x,yy,1.9,'#032d22')}
 }
 for(let x=15;x<w-38;x+=102){label(q,'C'+(28+Math.round(x/10)),x,19,13,'#bdd4be','left',700,'Plex')}
 label(q,'DDR5   •   RDIMM    32GB      2Rx8     PC5-5600      1.1V',w*.5,h-13,17,'#dbf2e7','center',700,'Plex')
 },false)
 const cprint=material(284,298,(q,w,h)=>{
 q.fillStyle='#222629';q.fillRect(0,0,w,h)
 for(let i=0;i<2700;i++){q.fillStyle='#ffffff0d';q.fillRect(rnd(i)*w,rnd(i*2+142)*h,1.6,1.3)}
 for(let [j,l] of ['5LD  426','D8   16G','2G × 8'].entries())label(q,l,143,95+j*30,19,'#949694','center',700,'Plex')
 dot(q,25,272,8,'#0b0c10');dot(q,25,272,5,'#25282e')
 })
 for(let sign of [1,-1]){
  let p=group(g);if(sign<0)p.rotation.y=PI
  for(let i=0;i<144;i++){
   let x=(i<68?-65.85+i*.907:-1.64+(i-68)*.899)*sign
   let y=-h+.47*Math.abs(x/67)
   box(p,x,y+2.11,.702,.689,3.9,.086,finger)
   if(i%3!==0)box(p,x,y+4.36,.702,.21,.63,.06,via)
  }
  if(!server)continue
  plate(p,0,1.75,.68,129.5,22.2,silkscreen)
  for(let side of [-1,1])for(let i=0;i<5;i++){
   let x=side*(12+i*11.35)
   box(p,x,1.7,.835,10.7,13.7,.29,mat('#090f12',.56,.04),.13)
   box(p,x,1.7,1.535,10.31,13.1,1.22,cer,.22)
   plate(p,x,1.7,2.15,10.05,12.83,cprint)
   for(let j=0;j<5;j++){
    let xp=x-4+j*2.01,yp=j%2===0?-6.82:10.2
    box(p,xp,yp,.92,1.31,.67,.39,solder);box(p,xp,yp,1.04,.8,.7,.41,j%2?cer:mat('#c8aa78',.48,.2))
   }
  }
  box(p,0,-1.4,1.3,9.85,11.45,1.19,cer,.38);plate(p,0,-1.4,1.91,9.21,10.68,cprint)
  box(p,0,9,1.21,6.6,5.92,1.08,cer,.22)
  for(let a of [-1,1])for(let j=0;j<3;j++)box(p,a*5.01,6.44+j*2.57,1.02,2.01,1.93,.76,solder,.1)
  for(let i=0;i<18;i++){let x=-61.5+7.1*i;box(p,x,13.35,1.12,3.85,1.05,.68,solder);box(p,x,13.35,1.18,2.89,1.07,.79,cer)}
  for(let a of [1,-1]){
   box(p,63*a,3.1,1.1,2,8.42,.64,cer,.15)
   for(let j=0;j<8;j++)box(p,a*61.54,j*1.1-.73,1,.8,.47,.56,solder)
  }
 }
 if(server){
 const sticker=material(902,284,(q,w,h)=>{
 q.fillStyle='#f5f7e9';q.fillRect(0,0,w,h)
 label(q,'32GB   2Rx8     PC5-5600B',32,54,45,'#121516','left',700,'Plex')
 label(q,'DDR5   RDIMM   ECC   1.1V',32,115,31,'#1c272b','left',700,'Plex')
 barcode(q,34,152,608,72);label(q,'R5   032   •   48   2608    09',38,249,24,'#0f171f','left',700,'Plex')
 for(let i=0;i<21;i++)for(let j=0;j<21;j++)if(rnd(i*51+j)>.43)q.fillRect(690+8*i,82+8*j,8.15,8.15)
 })
 box(g,-33.8,2.49,2.255,39.4,12.56,.16,mat('#e2e1cd',.89,.04),.07);plate(g,-33.8,2.49,2.35,39.2,12.45,sticker)
 }else{
 const body=mat('#33353b',.32,.72),ringMat=mat('#797c81',.245,.86)
 const surface=material(2224,452,(q,w,h)=>{
 q.fillStyle=gradient(q,0,0,w,h,'#252832','#49494c','#242528','#3c3c40','#151820');q.fillRect(0,0,w,h)
 for(let j=0;j<7;j++)for(let i=-1;i<42;i++){
 let x=i*58+(j%2)*29,y=j*68
 let v=i%2===0?1:-1
 poly(q,[[x-24,y-v*21],[x+24,y-v*21],[x,y+v*18]],i%3?'#0c101250':'#14161787')
 line(q,[[x-23,y-v*21],[x+24,y-v*21],[x,y+v*18]],'#b3b4bc45',1.7)
 }
 for(let i=0;i<750;i++){q.fillStyle=i%3?'#daddea11':'#07080822';q.fillRect(0,h*rnd(i),w,.65)}
 })
 surface.roughness=.36;surface.metalness=.63
 const med=material(1400,340,(q,w,h)=>{
 q.fillStyle=gradient(q,0,0,w,150,'#17191b','#48494e','#27282d','#37383a','#17191d');q.fillRect(0,0,w,h)
 for(let i=0;i<500;i++){q.fillStyle=i%2?'#f0f4fa16':'#0e0e0d38';q.fillRect(0,rnd(i)*h,w,1.2)}
 label(q,'VENGEANCE',w/2,153,156,'#f6f6f7','center',800,'Tight',1250,9)
 label(q,'D D R 5',w/2,273,50,'#ffd04b','center',700,'Plex')
 })
 for(let a of [-1,1]){
 let p=group(g);p.rotation.y=a<0?PI:0
 box(p,0,3.9,1.73,131.5,26.3,2.18,body,.68)
 plate(p,0,3.9,2.83,129.9,25.6,surface)
 for(let i of [-1,1]){
   for(let j=0;j<4;j++){
    let x=i*(41+j*6.28)
    box(p,x,13.41,3,6.48,.49,.5,ringMat).rotation.z=-.87*i
    box(p,x,-5.67,3,6.48,.49,.5,ringMat).rotation.z=.87*i
   }
   box(p,i*62,3.95,3.17,1.05,25.24,.9,body,.32)
 }
 box(p,0,3.95,3.1,63.61,16.83,.68,ringMat,.33)
 box(p,0,3.95,3.52,62.91,16.1,.3,onyx,.14)
 plate(p,0,3.95,3.69,62.71,15.8,med)
 if(logo)texLetters(p,-49,4,3.04,22,7,(q,w,h)=>q.drawImage(logo,0,0,w,h),999,318)
 for(let j=0;j<15;j++)box(p,0,16.1-j*.061,2.88,.1,.07,.04,body)
 }
 box(g,0,16.79,0,130.14,1.24,5.53,body,.48)
 for(let i=0;i<42;i++)box(g,-62+i*3,17.28,0,1.52,.43,5.29,ringMat)
 }
 batch(g)
 return root
}
