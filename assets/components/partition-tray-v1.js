// A physical teaching model for a logical partition. It is not a claim about physical shard boundaries.
function partitionTray(parent,index){
 let a=group(parent),shell=group(a)
 box(shell,0,0,0,3.01,.931,1.431,metal,.081)
 box(shell,0,0,.694,2.91,.842,.18,onyx,.049)
 for(let sign of [-1,1]){
  box(shell,1.392*sign,0,.779,.122,.759,.145,alloy,.035)
  for(let h of [-1,1])cyl(shell,1.391*sign,.236*h,.862,.034,.024,coal,'z')
 }
 for(let i=0;i<16;i++)box(shell,0,.471,-.58+i*.075,2.433,.013,.031,steel)
 batch(shell)
 caption3(a,'P'+index,-.894,.022,.794,.683,.425,'#e5f2ff','Plex',750)
 let colorBar=box(a,0,-.323,.808,2.432,.035,.035,led(ice))
 let m=material(372,155,(g,w,h,n=0,col=ice)=>{
   rr(g,0,0,w,h,0,'#071426')
   textUI(g,n.toLocaleString('en-IN'),w*.5,h*.484,130,col,800,w*.958,'center','Plex')
 },true)
 plate(a,.466,.036,.799,1.449,.57,m)
 let prev=''
 a.setValue=(n,col)=>{
  if(prev===n+' '+col)return
  prev=n+' '+col;m.update(n,col);colorBar.material=led(col)
 }
 return a
}
