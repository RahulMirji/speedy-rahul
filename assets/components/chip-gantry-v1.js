// SMT pick-and-place carriage with Z-axis vacuum nozzle, X rails and PCB stage.
function placementCell(s){
 const area=group(s),frame=group(area),slider=group(area),zDrive=group(slider)
 let cabinet=mat('#b3c2cd',.31,.58),bolt=mat('#272d34',.41,.69),panel=mat('#16445a',.37,.63)
 let pad=routedBoard(area,14.78);pad.rotation.x=-PI/2
 box(frame,0,-.8,0,18,.88,14,steel,.061)
 for(let side of [1,-1]){
  let y=side*3.43
  box(frame,0,.27,y,22,.21,.25,alloy)
  box(frame,0,.29,y+.14,.016+21,.086,.091,metal)
  for(let k=-7;k<=7;k++)cyl(frame,k,.38,y,.063,.045,steel,'y',.064,8)
  box(frame,side*6.66,3.7,-3,.61,9,1.04,cabinet,.076)
  for(let j=0;j<4;j++)box(frame,side*6.66+(j-1.5)*.108,3.7,-2.474,.049,8.3,.048,steel)
  box(frame,side*4.96,3.02,-5.34,.18,8.13,.324,led('#c9f4ff'))
 }
 for(let j=0;j<3;j++){
  box(frame,0,4.2+j*.5,-1.15,18,.42,.53,metal,.032)
  cyl(frame,0,4.36+j*.5,-.811,.121,18,nickel,'x')
 }
 box(frame,0,2.6,-6.13,24,12,.27,panel)
 for(let j=-26;j<=26;j++)box(frame,j*.41,2.6,-5.84,.13,11,.08,steel)
 for(let i=-4;i<=4;i++){
  box(frame,0,i*1.313,-5.51,17.9,.096,.096,nickel)
  if(i===0||i===3)laser(frame,0,i*1.313+.15,-5.43,17,.056,'#aef4ff',.82)
 }
 box(slider,0,4.66,-.34,2.4,2.09,.84,cabinet,.071)
 for(let i of [-1,1]){
  cyl(slider,i*.906,3.78,.059,.11,3.24,nickel)
  box(slider,i*.918,4.876,.08,.26,.513,.55,steel,.039)
  tube(slider,[[i*.712,4.9,-.23],[i*.893,6.46,-.09],[i*1.95,6.65,.52],[i*3.85,6.18,-2.65]],.112,mat('#245777'))
 }
 box(zDrive,0,3.24,.02,1.54,2.68,1.04,mat('#536577',.29,.54),.082)
 box(zDrive,0,3.43,.52,1.36,2.12,.15,onyx,.024)
 for(let i=0;i<13;i++)box(zDrive,0,3.54+.067*i,.612,1.09,.032,.087,metal)
 for(let i of [-1,1])for(let h of [2.5,4.28])cyl(zDrive,i*.571,h,.64,.056,.034,nickel,'z',.058,8)
 laser(zDrive,0,2.81,.619,.81,.041,'#34ffb4',.81)
 for(let [y,rad,h,m] of [[1.87,.654,.347,metal],[1.59,.528,.32,nickel],[1.39,.55,.066,brass],[1.175,.376,.387,metal],[.79,.203,.44,nickel],[.507,.244,.126,brass],[.39,.146,.135,rubber]]){
  cyl(zDrive,0,y,0,rad,h,m)
 }
 for(let j=0;j<17;j++)ring(zDrive,0,1.035+.05*j,0,j<6?.38:.519,.018,bolt,'y')
 const bg=group(s)
 for(let i of [-1,1])for(let j=0;j<2;j++){
   let offset=group(bg,(2.464+j*1.96)*i,.31,0)
   box(offset,0,.112,0,1.517,.251,2.21,onyx,.054)
   plate(offset,0,.245,0,1.334,1.93,etchedSurface(j)).rotation.x=-PI/2
 }
 let component=group(area)
 box(component,0,0,0,1.79,.218,2.336,mat('#1b1f28',.47,.18),.035)
 for(let i of [-1,1])for(let j=0;j<16;j++){
  box(component,i*.918,-.072,(j-7.5)*.132,.238,.052,.074,nickel)
  box(frame,i*.978,.064,(j-7.5)*.132,.33,.065,.098,brass)
 }
 let marking=texLetters(component,0,.111,0,1.57,2.08,(g,w,h)=>{
   label(g,'DDR5',300,222,141,'#bcc5c5','center',700,'Plex')
   label(g,'16Gb   /   DRAM',300,356,56,'#a7b3b8','center',400,'Plex')
   barcode(g,74,461,437,120)
   dot(g,54,712,24,'#d4d9de')
 },600,810);marking.rotation.x=-PI/2
 batch(frame);batch(slider.children[0]);batch(zDrive);batch(component)
 let glow=haze(area,0,.173,0,4.01,4.4,'#61ffee',.12);glow.rotation.x=-PI/2
 let l=light(area,-3,3.4,1.36,'#64e6ff',39),r=light(area,3,3.05,2.39,'#ffaf4b',26)
 return {area,seek(u){
  let move=sm(u,0,.37),down=sm(u,.32,.31),up=sm(u,.665,.292),v=.028+1.06*(1-down)+1.16*up
  slider.position.x=-3.65*(1-move)+1.56*sm(u,.777,.25)
  zDrive.position.y=v
  component.position.set(Math.min(0,slider.position.x),.247+1.06*(1-down),0)
  glow.material.opacity=.084+.93*Math.exp(-(((u-.647)/.045)**2))
  l.position.x=-4+6.4*u;r.position.x=3.9-4.3*u
 }}
}
