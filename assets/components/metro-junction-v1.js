// Left-driving junction. Y up, road surface at zero. Main approach is north (-Z).
function metroJunction(s){
 const block=group(s),structure=group(s),train=group(s),foliage=group(s)
 const curb=mat('#bdc0b7',.91,0),cement=mat('#929b9f',.77,.07),dark=mat('#172a37',.7,.11),yellow=mat('#eeb648',.51,.13),paint0=mat('#f9e8c8',.92,0)
 const gravel=material(512,512,(g,w,h)=>{rr(g,0,0,w,h,0,'#37414f');for(let i=0;i<38000;i++){rr(g,rnd(i+100)*w,rnd(i+73823)*h,1+rnd(i)*2,1,0,i%2?'#101a282a':'#e8eaff17')}})
 gravel.map.wrapS=gravel.map.wrapT=T.RepeatWrapping;gravel.map.repeat.set(28,28)
 box(s,0,-.179,0,214,.35,214,gravel)
 for(let j of [-1,1])for(let k of [-1,1]){
  box(block,j*54.08,.042,k*53.23,94,.16,96,curb)
  box(block,j*55.01,.069,k*54.93,91,.172,92,mat('#668079',.97,0))
  for(let i=0;i<40;i++){
   box(block,j*7.12,.158,k*(5.78+i*1.132),.196,.263,1.123,i%2?dark:yellow)
   box(block,j*(7.67+1.121*i),.158,k*5.27,1.11,.263,.19,i%2?dark:yellow)
  }
  for(let i=0;i<26;i++){
   box(block,j*3.52,.012,k*(8+i*3.37),.099,.019,1.864,paint0)
   box(block,j*(10+i*3.21),.013,k*2.63,1.692,.02,.088,paint0)
  }
  for(let i=0;i<9;i++)box(block,j*(.493+.735*i),.013,k*6.49,.363,.024,1.746,paint0)
  for(let i=0;i<7;i++)box(block,j*8.75,.013,k*(.47+i*.703),1.91,.021,.356,paint0)
  for(let o=0;o<2;o++){
   box(block,j*.146,.008,k*53,.06,.022,90,yellow)
   box(block,j*55,.01,k*.141,90,.017,.053,yellow)
   box(block,j*6.55,.012,k*53,.122,.02,92,paint0)
   box(block,j*55,.01,k*4.829,92,.017,.134,paint0)
  }
  for(let b=0;b<3;b++)for(let n=0;n<4;n++){
   if(j<0&&k>0&&n===0)continue
   let i=1000+120*j+27*k+b*95+n*213,h=(b===0&&n<2?4:6)+rnd(i)*13,x=(15.43+b*13.837)*j,z=(15.568+14.5*n)*k
   let w=9.325+rnd(i+70)*2,d=10.24+rnd(i+28)
   let wall=mat(['#cbbca0','#5a7789','#ce9672','#b7b9b2','#60979c'][Math.floor(rnd(i+845)*5)],.68,.04)
   let windows=mat('#254859',.225,.47)
   box(block,x,h*.5,z,w,h,d,wall)
   box(block,x,h+.126,z,w+.46,.241,d+.45,cement)
   box(block,x,h+.58,z,2.9,.92,3.7,wall)
   for(let u of [-1,1]){
    box(block,x+u*2.7,h+.59,z+1.83,1.4,1.12,1.5,curb)
    cyl(block,x+u*2.7,h+1.16,z+1.83,.481,.082,dark,'y',.481,8)
   }
   for(let m=1;m<h-.694;m+=2.03){
    box(block,x,m+.5,z,w+.04,1.04,d+.039,windows)
    box(block,x,m-.213,z,w+.32,.151,d+.32,wall)
    for(let n=-2;n<=2;n++){
     box(block,x+n*1.91,m+.5,z-k*d*.501,.137,1.148,.18,wall)
     box(block,x-j*w*.501,m+.5,z+n*1.89,.18,1.148,.137,wall)
     if(rnd(i*m+n)>.68)box(block,x+n*1.91+.91,m+.44,z-k*(d/2+.024),1.56,.93,.045,led('#ffce8c'))
    }
   }
   for(let n of [-1,0,1])box(block,x+n*(w*.468),h/2,z,.298,h,d+.39,wall)
  }
 }
 for(let x of [-5.23,-1.73]){
  let j=x<-3?-1:1
  for(let z of [13.86,31.1]){
   box(block,x,.019,z,.191,.02,2.44,paint0)
   box(block,x+j*.472,.019,z-1.12,1.14,.02,.212,paint0)
   for(let m of [-1,1])box(block,x+j*.83,.02,z-1.125+m*.201,.762,.018,.182,paint0).rotation.y=m*j*.62
  }
 }
 function light(x,z,j){
  cyl(block,x,2.57,z,.092,5.136,steel)
  cyl(block,x,.536,z,.172,1.09,coal)
  rod(block,[x,5,z],[x-5.6*j,5,z],.079,metal)
  let set=group(s,x-5.5*j,4.47,z)
  if(j===1)set.rotation.y=PI
  box(set,0,0,0,.683,1.768,.317,onyx,.124)
  for(let k=0;k<3;k++){
   cyl(set,0,.521-k*.515,.207,.202,.13,metal,'z')
   cyl(set,0,.521-k*.515,.28,.161,.012,led(k?'#263844':'#ff353c'),'z')
  }
  aura(set,0,.52,.311,1.8,'#ff2c14',.61)
 }
 light(-7.35,5.56,-1);light(7.35,-5.56,1)
 const greens=['#306854','#3e8362','#7ca85d','#589461','#214840'].map(x=>mat(x,.85,.02))
 for(let i=0;i<66;i++){
  let x=(i%2?1:-1)*(i<32?8.98:11.6+(i-32)*1.19),z=(i%4<2?-1:1)*(i<32?9.37+Math.floor(i/4)*6.89:8.61)
  if(x<-10&&x>-22&&z>0||x>12&&x<19&&z<0)continue
  let h=2.18+rnd(i)*1.687
  cyl(foliage,x,h*.5,z,.105,h,oak,'y',.069,7)
  for(let n=0;n<7;n++){
   let o=mesh(foliage,geo('canopy',()=>new T.DodecahedronGeometry(1,1)),greens[(i+n)%5],x+cos(n*2.4)*.873,h+sin(1.315*n)*.65,z+sin(n*2.4)*.937)
   o.scale.set(.895+rnd(83+i+n)*.693,1.158,1.126)
  }
 }
 for(let j of [-1,1])for(let i=0;i<7;i++){
  let x=7.97*j,z=(i-3)*13.89+j*3.1;if(Math.abs(z)<8)continue
  cyl(block,x,2.428,z,.063,4.856,metal,'y',.044,10)
  rod(block,[x,4.787,z],[x-1.05*j,5.06,z],.048,metal);box(block,x-1.312*j,5.063,z,.754,.129,.335,steel)
  box(block,x-1.31*j,4.984,z,.706,.032,.29,led('#fff4b4'))
 }
 // Entrance and the purple line on a separate grade.
 for(let x of [-44,-32,-20,-10]){
  box(structure,x,3.468,14.54,1.26,6.94,1.64,cement)
  box(structure,x,6.19,14.54,1.737,.86,4.3,curb)
 }
 box(structure,-30,6.92,14.54,44,1.155,4.96,cement)
 box(structure,-30,7.221,12.011,44,.425,.118,'#633397')
 for(let i=0;i<4;i++){
  box(structure,-19.03+2.166*i,1.721,10.693,.242,3.444,.26,steel)
 }
 for(let j=0;j<9;j++)box(structure,-15.779,.095+.095*j,9.22+.314*j,5.861,.182,.36,cement)
 box(structure,-15.77,3.832,10.792,7.855,.271,4.06,silver,.089)
 box(structure,-15.77,3.397,8.826,7.64,.862,.161,'#512097')
 faceText(structure,'M   METRO    /    GATE 2',6.9,.582,-15.77,3.392,8.72,white,800,'Jakarta').rotation.y=PI
 for(let j=0;j<3;j++){
  let x=j*8.78
  box(train,x,8.999,14.417,8.592,2.843,2.945,porcelain,.286)
  box(train,x,8.521,12.939,8.436,.252,.081,'#9939c3')
  for(let n=-3;n<=3;n++)box(train,x+n*1.148,9.327,12.944,.969,1.046,.094,mat('#193447',.181,.31),.042)
 }
 batch(block);batch(structure);batch(foliage);batch(train)
 return {move(t){train.position.x=-49.4+9.29*sin(t*.547)},train,structure,block}
}
