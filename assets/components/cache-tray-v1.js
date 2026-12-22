// Logical edge cache on a detailed shelf. State changes show an object inserted, served or absent.
function cacheTray(parent,content){
 let root=group(parent),body=group(root)
 box(body,0,0,0,3.94,1.541,1.58,metal,.128)
 box(body,0,0,.764,3.764,1.443,.145,onyx,.067)
 box(body,0,0,.836,2.28,1.327,.059,alloy,.026)
 box(body,0,0,.864,2.186,1.253,.041,rubber,.018)
 for(let i of [-1,1]){
  for(let j=0;j<3;j++){
   box(body,i*1.447,.43*(j-1),.846,.488,.367,.111,steel,.031)
   for(let k=0;k<5;k++)box(body,i*1.447+.071*(k-2),.43*(j-1)+.025,.907,.034,.178,.034,onyx)
   box(body,i*1.447,.43*(j-1)-.121,.909,.271,.02,.024,led(azure))
  }
  box(body,i*1.854,0,.9,.157,1.37,.17,nickel,.037)
  for(let h of [-1,1])cyl(body,i*1.854,h*.512,.99,.045,.02,onyx,'z')
  for(let h=0;h<18;h++)box(body,i*1.965,.019,-.64+h*.073,.022,1.064,.027,steel)
 }
 batch(body)
 let holder=group(root,0,0,.916)
 box(holder,0,0,0,2.11,1.191,.062,porcelain,.026)
 let mat0=material(678,382,(g,w,h)=>{rr(g,0,0,w,h,0,white);g.drawImage(content,0,0,w,h)},true)
 plate(holder,0,0,.032,2.043,1.153,mat0)
 let note=caption3(root,'EMPTY',0,0,.895,1.798,.55,white)
 let strip=box(root,0,-.71,.864,3.277,.029,.041,led(azure))
 root.fill=k=>{
  holder.visible=k>.001;holder.scale.setScalar(.001+.999*k);holder.position.z=.916+.39*(1-k)
  note.visible=k<.2;strip.material=led(k>.65?'#55ffc5':'#ffa43c')
 }
 return root
}
