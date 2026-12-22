function station(t,p,exit=false){
 let {s,train,ground,slant}=reuse('station',()=>{
 let s=setup(24,.43,2.11);s.sun.position.set(19,15,-7);s.sun.color.set('#ffca83')
 s.fog=new T.FogExp2('#ffbf89',.015)
 s.background=new T.Color('#ffcf98')
 let ground=group(s),train=group(s),coach=group(train)
 let carmine=mat('#c82125',.29,.38),skirt=mat('#8b949e',.41,.51),dark=mat('#111e26',.23,.31),glass=mat('#1b3744',.12,.67)
 box(coach,0,1.88,0,3.19,2.05,22.45,skirt,.144)
 box(coach,0,2.93,0,3.226,1.991,22.46,carmine,.13)
 box(coach,0,1.941,0,3.218,.059,22.24,mat('#f8e5c1'))
 box(coach,0,.928,0,2.687,.356,22.58,coal)
 box(coach,0,.93,0,1.8,1.22,6.64,metal,.056)
 box(coach,0,3.982,0,3.23,.373,22.62,skirt,.169)
 box(coach,0,2.369,-11.49,1.64,2.95,.6,rubber,.151)
 for(let i=-5;i<=5;i++)box(coach,i*.249,4.176,0,.052,.032,22.3,metal)
 for(let j of [-1,1]){
 let z=j*7.63
 box(coach,0,.623,z,2.7,.643,3.76,coal,.08)
 for(let dz of [-1,1]){
 cyl(coach,0,.514,z+dz*1.211,.484,2.02,rubber,'x')
 cyl(coach,0,.514,z+dz*1.211,.215,3,steel2,'x')
 }
 let k=j*7.12
 box(coach,0,4.254,k,2.229,.314,3.914,mat('#7a8a9c',.46,.47),.104)
 for(let o of [-.79,.79]){cyl(coach,0,4.42,k+o,.713,.026,dark);for(let v=1;v<6;v++)ring(coach,0,4.442,k+o,.11*v,.017,alloy,'y')}
 }
 for(let j of [-1,1]){
 let side=group(coach);side.rotation.y=j*PI/2
 for(let k=-4;k<=4;k++){
 let x=k*1.869
 box(side,x,2.68,1.614,1.372,.914,.082,dark,.041);box(side,x,2.68,1.66,1.259,.803,.031,glass,.014)
 box(side,x,2.993,1.681,1.156,.058,.008,led('#ffdfa9'))
 for(let v of [-1,1])box(side,x+v*.528,2.65,1.682,.078,.578,.009,mat('#595958'))
 }
 for(let v of [-1,1]){
 box(side,9.814*v,2.374,1.626,1.01,2.344,.047,mat('#942029'),.018)
 box(side,9.814*v,2.73,1.657,.551,.873,.06,ink,.025)
 for(let k of [-1,1])cyl(side,9.814*v+k*.573,2.041,1.67,.035,1.64,nickel)
 for(let k=0;k<3;k++)box(side,9.814*v,.585+k*.197,1.45,1,.047,.442,steel2)
 }
 box(side,.935,2.747,1.672,.404,.511,.039,mat('#ffd449'),.018)
 caption3(side,'B2',.935,2.75,1.697,.349,.329,'#18141f')
 caption3(side,'AC  THREE  TIER',3.5,3.524,1.631,2.57,.224,white)
 caption3(side,'भारतीय रेल',-3.566,3.51,1.636,2,.29,white,'Arial')
 caption3(side,'224 356/C',-7.5,3.534,1.635,1.53,.21,white)
 }
 batch(coach)
 for(let i=-3;i<=3;i++)if(i!==0){let n=coach.clone();n.traverse(k=>{if(k.isMesh && k.material.transparent && k.geometry.parameters?.width===.349)k.material=led('#ffd449')});n.position.z=23.24*i;train.add(n)}
 box(ground,0,-.364,0,190,.566,205,mat('#60605f'))
 for(let x of [0,5.4,-5]){
 for(let j of [-1,1])box(ground,x+.84*j,.09,0,.092,.166,170,nickel)
 for(let k=-98;k<=98;k++)box(ground,x,.003,k*.745,2.962,.124,.245,mat('#383838'))
 }
 box(ground,12.3,.35,0,9,.95,163,mat('#a79f91'))
 for(let j=0;j<2;j++)box(ground,8.1+j*.33,.831,0,.157,.029,150,j?white:'#ffbe00')
 for(let i=-15;i<16;i++){
 let z=i*5.44
 box(ground,12,3.19,z,.26,6.4,.26,'#324453');box(ground,12,5.694,z,7.62,.13,.26,steel)
 box(ground,13,6.177,z,6.19,.14,5.39,mat('#345b79'))
 box(ground,9.633,5.556,z,1.106,.069,.175,led('#fff4bf'))
 box(ground,8.496,.431,z,1.24,.083,.092,mat('#808288'))
 for(let v=0;v<3;v++)box(ground,10.431+v*.43,1.197,z,.421,.734,.402,'#764032')
 }
 for(let i=-6;i<=6;i++){
 let z=i*14.652
 for(let x of [2.66,-2.89]){
 box(ground,x,3.716,z,.137,7.432,.175,metal)
 box(ground,x*.5,6.642,z,3.665,.062,.086,steel)
 rod(ground,[x,7.28,z],[.1,6.61,z],.036,metal)
 }
 }
 for(let x of [0,-5,5.4])for(let y of [5.981,6.62])cyl(ground,x,y,0,.017,181,coal,'z',.017,7)
 for(let i=0;i<99;i++){
 let x=(i%2?-1:1)*(18+rnd(i)*38),z=90*rnd(i+222)-48,h=rnd(i+44)*12+3
 box(ground,x,h/2,z,4,h,5,['#ae765d','#d8c4a0','#869aa1','#92858a'][i%4])
 for(let j=0;j<6;j++)box(ground,x-Math.sign(x)*2,h*(.245+j*.123),z,.1,.354,3.89,mat('#435262'))
 }
 batch(ground)
 return {s,train,ground}
 })
 let f=exit?1-p:p
 train.position.z=(exit?1:-1)*(1-p)*9.6
 let v=smooth(f),z=train.position.z
 let xyz=mix2([7.55,15.4,21+z],[3.59,3.55,.63+z],v)
 if(exit)xyz=[4.05+12*p,3.1+p*17,z+1+18*p]
 look(s,xyz,[.85+v*.75,2.62,z-.76],exit?62:59,970)
 if(!exit)title('AC 3 TIER     /     B2',1462,39,white,700,'Plex',sm(p,.38,.32))
}
