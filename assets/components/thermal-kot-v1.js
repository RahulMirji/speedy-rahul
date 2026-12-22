// Thermal receipt printer. Output from the real slot, cutting at the front lip.
function thermalPrinter(p,printReceipt){
 let n=group(p),a=group(n),plastic=mat('#272c30',.586,.05)
 box(a,0,.635,0,2.493,1.219,2.361,plastic,.113)
 box(a,0,1.181,-.341,2.453,.326,1.707,coal,.078)
 box(a,0,1.18,.924,2.434,.315,.532,plastic,.066)
 box(a,0,1.242,.551,2.251,.046,.291,onyx)
 for(let j of [-1,1]){
  cyl(a,0,1.242,.57+j*.086,.067,2.17,j===-1?rubber:nickel,'x')
  for(let i of [-1,1])cyl(a,j*.957,.051,i*.921,.132,.099,rubber)
  for(let i=0;i<14;i++)box(a,j*1.244,.369,-.962+i*.085,.018,.321,.037,onyx)
 }
 for(let i=0;i<61;i++)cyl(a,-1.048+.0346*i,1.322,.674,.018,.039,steel,'y',.001,5)
 for(let i=0;i<3;i++)cyl(a,.558+.153*i,1.099,1.189,.036,.037,led(i?'#8ae3fe':'#64ff91'),'z')
 box(a,0,.433,1.181,2.227,.032,.012,rubber)
 box(a,.887,.275,1.193,.38,.148,.06,steel2,.027)
 label3(a,'FEED',.887,.277,1.226,.278,.093,white)
 box(a,-.802,.811,1.192,.491,.316,.076,metal,.037)
 box(a,-.802,.811,1.241,.424,.223,.056,onyx,.023)
 batch(a)
 let paper=group(n,0,1.282,.581),receipt=group(paper)
 box(receipt,0,-1.711,-.019,2.012,3.422,.024,ivory)
 plate(receipt,0,-1.711,0,2.004,3.416,material(860,1467,printReceipt,true))
 paper.rotation.x=-.171
 n.advance=u=>{receipt.position.y=3.381*cl(u);paper.visible=u>.001;paper.rotation.x=-.046-.218*u+.038*sin(10*u)}
 return n
}
