// Generic network appliance. Front faces +Z. A switch represents the service in cutaways.
function netAppliance(parent,paintTop,tint='#65fcd1'){
 let root=group(parent),q=group(root),pc=mat('#304359',.368,.558),contacts=mat('#d39022',.234,.76)
 box(q,0,.024,-.136,5.113,.563,2.533,pc,.048)
 box(q,0,.315,-.121,5.11,.038,2.54,nickel,.024)
 box(q,0,-.232,0,5.147,.053,2.647,metal,.023)
 box(q,0,.038,1.148,5.209,.55,.066,steel,.016)
 for(let j of [-1,1]){
  box(q,j*2.639,.021,1.12,.207,.576,.106,alloy,.018)
  for(let y of [-.113,.171]){cyl(q,j*2.641,y,1.182,.068,.046,onyx,'z');cyl(q,j*2.64,y,1.212,.038,.03,nickel,'z',.038,6)}
  for(let l=0;l<2;l++)for(let i=0;i<21;i++)box(q,j*(2.066+l*.214),.337,-1.088+i*.092,.132,.009,.034,steel,.003)
  for(let i=0;i<21;i++)box(q,j*2.561,.04,-1.056+i*.086,.012,.254,.036,ebony)
 }
 for(let i=0;i<24;i++){
  let x=(i-11.5)*.193+.025*Math.floor(i/6)-.036
  for(let j of [-1,1]){
   let v=group(q,x,.041+j*.117,1.21)
   box(v,0,0,-.017,.164,.121,.019,onyx)
   for(let k of [-1,1]){
    box(v,k*.081,0,.021,.018,.159,.103,alloy)
    box(v,0,k*.073,.02,.173,.016,.103,nickel)
   }
   for(let k=-2;k<=2;k++)box(v,k*.022,-.038*j,.009,.008,.021,.051,contacts)
   box(v,0,.093*j,.019,.064,.012,.05,(i+2*j)%3?led(tint):coal)
  }
 }
 for(let j of [-1,1]){
  for(let i=0;i<3;i++){
   let x=j*(3.5+i)*.193-.012*j
   box(q,x,-.073,1.348,.151,.131,.274,steel2,.009)
   box(q,x,-.073,1.495,.171,.152,.114,mat(i===0?'#36bdae':i===1?'#447eec':'#ffac32'),.029)
   let r=1.585+i*.09
   let axis=new T.CatmullRomCurve3([[x,-.074,1.51],[x,-.089,r+.221],[x*1.32,-.481,r+.501],[j*(2.091+i*.216),-.621,r+.444],[j*(3.351+i*.186),-.291,.763],[j*3.925,.067,-.289],[j*3.801,.33,-2.51]].map(a=>vec(...a)))
   mesh(q,new T.TubeGeometry(axis,49,.048,9,false),mat(['#119a9e','#255abb','#fdaf39'][i],.44,.08))
  }
 }
 batch(q)
 if(paintTop)plate(root,0,.343,-.101,3.662,1.782,material(884,430,paintTop,true)).rotation.x=-PI/2
 const lights=[]
 for(let i=0;i<5;i++)lights.push(glint(root,-2.436,.202-i*.084,1.212,.026,tint))
 root.blink=t=>lights.forEach((l,i)=>l.set((Math.floor(t*11.12+i*3.1)%4)?tint:'#145961',true))
 return root
}
