// Macro electronics. The backplane is XY with the component side facing +Z.
function routedBoard(p,size=21){
 const a=group(p)
 let traces=material(2048,2048,(g,w,h)=>{
 rr(g,0,0,w,h,0,'#081817')
 for(let k=0;k<4;k++){
  g.save();g.translate(1024,1024);g.rotate(k*PI/2)
  for(let i=0;i<152;i++){
   let x=(i-76)*7,y=244+Math.floor(i/12)*22%110,s=404+Math.abs(x)*.59,b=x*1.76,d=s+Math.abs(x-b)
   let col=['#526251','#2c4a41','#2b6f5a','#876b40'][i%4]
   line(g,[[x,y],[x,s],[b,d],[b,Math.max(d,996-rnd(i+70*k)*103)]],col,1.7)
   dot(g,b,d,3.4,'#aab199');dot(g,b,d,1.9,'#192a30')
  }
  for(let i=0;i<55;i++){
   let x=(i-27)*18;for(let j of [0,1,2]){dot(g,x,363+j*11,4,'#d6bf77');dot(g,x,363+j*11,1.9,'#0c1a1b')}
  }
  for(let i=0;i<17;i++)label(g,'R'+(k+2)+(238+i),-717+i*85,824,12,'#96acb0','left',700,'Plex')
  g.restore()
 }
 })
 traces.roughness=.58; traces.metalness=.5
 box(a,0,0,-.17,size,size,.3,mat('#0d463e',.5,.26))
 plate(a,0,0,0,size,size,traces)
 const detail=group(a)
 for(let k=0;k<4;k++){
  let h=group(detail);h.rotation.z=k*PI/2
  for(let i=-10;i<=10;i++){
   let x=i*.618
   box(h,x,5.2,.145,.54,.79,.27,onyx,.029)
   for(let j of [-1,1])box(h,x,5.2+j*.393,.07,.46,.071,.07,silver)
   for(let j=0;j<3;j++){
    let y=4.05+j*.19
    box(h,x,y,.061,.38,.136,.108,nickel)
    box(h,x,y,.071,.235,.143,.117,mat('#776152'))
   }
   if(i%2===0){
    cyl(h,x,6.34,.2,.424,.36,metal,'z',.424,16)
    cyl(h,x,6.34,.41,.369,.082,nickel,'z',.369,16)
    box(h,x,6.34,.453,.614,.022,.006,steel)
   }
  }
  for(let i=0;i<4;i++)box(h,0,7.28+i*.28,.39,13,.13,.78,steel)
 }
 batch(detail)
 return a
}
function etchedSurface(hue=0){
 let film=material(768,768,(g,w,h)=>{
 rr(g,0,0,w,h,0,gradient(g,0,0,w,h,...(hue?['#301336','#9366a2','#265894','#84d8d0','#202e53']:['#161028','#076880','#66aaba','#353675','#662353','#2d1125'])))
 for(let j=0;j<16;j++)for(let i=0;i<12;i++){
  const x=i*64+1,y=j*48+1
  rr(g,x,y,62,46,0,(i%3===0?'#050c2755':'#0e14213b'),'#8fdef454',1)
  for(let l=0;l<6;l++)rr(g,x+4+l*9,y+3,7,40,0,(l+j)%3?'#00001f44':'#dae2ff3a')
  if(i%3===1)rr(g,x+4,y+6,53,34,1,'#121d3b62')
 }
 for(let i=0;i<5;i++)rr(g,5+i*4,5+i*4,758-i*8,758-i*8,1,null,i%2?'#ccb982':'#132d4b',2)
 })
 film.metalness=.59;film.roughness=.31
 return film
}
function aiPackage(p){
 const a=group(p),b=group(a)
 const edge=mat('#d0b379',.28,.7),dark=mat('#152737',.31,.5),gpu=etchedSurface(),hbm=etchedSurface(1)
 box(b,0,0,.171,7.43,7.43,.31,mat('#085246',.43,.24),.086)
 box(b,0,0,.368,7.09,7.09,.11,edge,.064)
 box(b,0,0,.433,6.91,6.91,.15,dark,.052)
 box(b,0,0,.52,6.18,5.58,.09,metal,.044)
 for(let k=0;k<4;k++){
  let side=group(b);side.rotation.z=k*PI/2
  box(side,0,3.37,.565,6.92,.278,.198,nickel,.045)
  for(let i=-16;i<=16;i++){
   box(side,i*.188,3.612,.332,.095,.104,.033,brass)
   if(k%2===0){
    box(side,i*.164,2.97,.566,.111,.279,.079,nickel)
    box(side,i*.164,2.97,.593,.117,.163,.071,mat('#875a42'))
   }
  }
 }
 for(let i of [-1,1])for(let j of [-1,1]){
  cyl(b,i*3.32,j*3.32,.677,.123,.024,metal,'z')
  box(b,i*3.32,j*3.32,.694,.14,.034,.01,onyx).rotation.z=.55
 }
 function die(x,y,w,h,m){
 box(b,x,y,.65,w+.048,h+.048,.21,edge,.031)
 box(b,x,y,.74,w,h,.093,dark,.012)
 plate(b,x,y,.789,w-.014,h-.014,m)
 }
 die(0,0,3.42,4.67,gpu)
 for(let x of [-2.403,2.403])for(let y of [-1.72,0,1.72])die(x,y,1.094,1.512,hbm)
 batch(b)
 return a
}
function highStack(p){
 const root=group(p)
 const bottom=group(root),layers=[],foil=etchedSurface(1),core=mat('#1d2536',.18,.73)
 box(bottom,0,0,0,4.66,.26,4.02,mat('#144135',.36,.42),.072)
 box(bottom,0,.16,0,4.58,.096,3.99,brass,.022)
 box(bottom,0,.267,0,4.31,.144,3.72,steel,.026)
 let slab=group(root)
 for(let j=0;j<8;j++){
  let a=group(root);layers.push(a)
  if(!j){
   box(slab,0,0,0,4.16,.111,3.58,core,.015)
   box(slab,0,.058,0,4.151,.022,3.578,silver)
   plate(slab,0,.071,0,4.114,3.552,foil).rotation.x=-PI/2
   for(let i=0;i<24;i++)for(let k=0;k<19;k++){
    if(i>1&&i<22&&k>1&&k<17&&(i%5!==1&&k%5!==1))continue
    cyl(slab,(i-11.5)*.17,-.102,(k-9)*.184,.042,.101,brass,'y',.039,8)
   }
   batch(slab)
  }
  a.add(j?slab.clone():slab)
 }
 return {root,seek(u){layers.forEach((a,i)=>{a.position.y=.49+i*.222+(.48+i*.472)*smooth(u);a.rotation.y=.014*(i-3)*u})}}
}
function siliconDisc(p){
 const a=group(p)
 let wafer=material(1536,1536,(g,w,h)=>{
  rr(g,0,0,w,h,0,gradient(g,0,20,1290,1150,'#2d2a44','#467cb0','#63dcba','#c79c60','#af577a','#4c449b','#203763','#377dc4','#b99ad6','#e89c77','#3e376d'))
  for(let j=0;j<33;j++)for(let i=0;i<26;i++){
   const x=i*60,y=j*47
   rr(g,x,y,60,47,0,rnd(j+i*23)>.5?'#05032c29':'#1037561f','#101331',1.75)
   for(let k=0;k<5;k++)rr(g,x+4+k*11,y+4,8,39,0,'#11132938','#e3ffff66',.72)
   rr(g,x+3,y+21,54,5,0,'#07081d5c')
  }
  let v=g.createConicGradient(-.4,764,764)
  for(let i=0;i<=16;i++)v.addColorStop(i/16,['#c2eeff02','#e4f5ff98','#20043d00','#1f204765'][i%4])
  rr(g,0,0,w,h,0,v)
 })
 wafer.roughness=.34;wafer.metalness=.52
 cyl(a,0,0,-.047,2,.088,silver,'z',2,144)
 mesh(a,new T.CircleGeometry(1.99,144),wafer,0,0,.002)
 ring(a,0,0,.003,1.994,.009,alloy)
 return a
}
