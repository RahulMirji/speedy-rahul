// Socket frame, pivot, latch lever, four keyed edges, substrate and pin field.
export function fixture(parent){
 const pcb=group(parent),tray=group(pcb),substrate=mat('#063637',.353,.316),resin=mat('#125b5a',.467,.24)
 box(tray,0,0,-.261,11.9,12.284,.09,substrate,.023)
 for(let k=0;k<4;k++){
   const row=rot(tray,0,0,0,k*PI/2)
   for(let i=-8;i<=8;i++){
     let x=.145*i
     const track=[[x,1.195,-.186],[x,1.54,-.186],[x*1.553,1.95,-.186],[x*1.553,2.92,-.186]]
     for(let j=0;j<3;j++)rod(row,track[j],track[j+1],.009,i%3?brass:emerald)
     disk(row,x*1.553,2.922,-.18,.031,.021,gild)
     if(i%2===0){
       box(row,x,1.626,-.129,.164,.163,.092,steel,.014)
       box(row,x,1.625,-.098,.105,.164,.092,carbon,.012)
       box(row,x*1.62,2.712,-.105,.384,.429,.186,carbon,.033)
       for(let j=0;j<6;j++)box(row,x*1.62+.049*(j-2.5),2.944,-.177,.019,.103,.043,nick)
     }
   }
   for(let j of [-1,1])for(let i=0;i<2;i++){
     disk(row,j*1.529,1.267-i*.289,-.139,.107,.155,gun);disk(row,j*1.529,1.267-i*.289,-.031,.097,.103,chrome)
   }
   box(row,0,1.111,-.094,2.432,.213,.177,gun,.026)
   box(row,0,1.128,.004,2.232,.12,.041,nick,.013)
   for(let j of [-1,1])box(row,j*.727,1.013,-.072,.074,.129,.097,steel)
   disk(row,1.08,1.082,.008,.084,.066,gun)
   box(row,1.08,1.082,.047,.104,.017,.007,steel)
 }
 box(tray,0,0,-.14,2.121,2.13,.133,iron,.064)
 for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++)if(Math.abs(i)>3||Math.abs(j)>3)box(tray,i*.084,j*.084,-.043,.039,.052,.046,goldM,.007)
 cyl(tray,0,1.229,.156,.091,1.981,chrome,'x')
 batch(tray)
 const cpu=group(pcb),chip=group(cpu)
 box(chip,0,0,.012,1.91,1.909,.108,resin,.052)
 box(chip,0,0,.081,1.486,1.487,.087,iron,.064)
 box(chip,0,0,.128,1.448,1.448,.091,nick,.035)
 box(chip,0,0,.174,1.386,1.386,.052,mat('#a0b2cd',.336,.722),.023)
 for(let i=0;i<4;i++){
   const a=rot(chip,0,0,0,i*PI/2)
   for(let k=-6;k<=6;k++)box(a,k*.113,.81,.081,.076,.057,.025,gild,.008)
 }
 batch(chip)
 const lid=group(pcb,0,1.229,.156)
 for(let j of [-1,1]){
  box(lid,.891*j,-1.222,.021,.223,2.098,.066,chrome,.027)
  box(lid,0,-1.222+.913*j,.021,1.706,.251,.066,chrome,.027)
  box(lid,j*.316,-.175,.014,.275,.394,.069,edge,.014)
  cyl(lid,j*.316,0,0,.102,.304,gun,'x')
 }
 batch(lid)
 const lever=group(pcb,1.21,1.201,.159)
 path(lever,[[0,0,0],[.05,-.192,0],[.05,-2.27,.001],[.077,-2.546,.084],[.291,-2.619,.105]],.034,edge,64)
 const trace=group(pcb),leds=[]
 for(let i=0;i<17;i++){
   const m=box(trace,-.813+.102*i,-1.467,-.068,.079,.089,.093,iceL,.012)
   leds.push(m)
 }
 return {pcb,cpu,leds,set(p,angle,lock,fail,t){
    cpu.position.z=.633*(1-p);cpu.rotation.z=.136*(1-p)
    lid.rotation.x=-1.76*(1-angle)
    lever.rotation.x=-1.106*(1-lock)
    for(let [i,k] of leds.entries())k.material=fail?electric:i<Math.floor((t*16)%18)?aqua:gun
 }}
}
