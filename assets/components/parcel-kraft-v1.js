function kraftParcel(parent,wordmark){
 let a=group(parent),kraft=material(850,572,(g,w,h)=>{
  rr(g,0,0,w,h,0,gradient(g,0,0,w,h,'#dca56a','#ce9156','#dcad72'))
  for(let i=0;i<21890;i++)rr(g,w*rnd(i*2),h*rnd(i*2+1),1+3*rnd(i+513),1,0,i%2?'#47270718':'#ffdcad3b')
 })
 box(a,0,0,0,3.42,2.64,2.489,kraft,.054)
 for(let i of [-1,1]){
   box(a,0,1.323,i*.629,3.39,.026,1.225,kraft,.01)
   box(a,1.707*i,-.148,0,.02,1.83,.516,steel,.009)
 }
 box(a,0,1.351,0,3.444,.021,.519,steel,.007)
 box(a,0,1.352,.847,2.91,.012,.016,metal)
 box(a,.671,1.353,-.789,1.142,.018,.698,porcelain,.008)
 for(let i=0;i<33;i++)box(a,.193+i*.0289,1.365,-.75,.007+.012*rnd(i),.014,.366,onyx)
 box(a,0,1.157,1.251,3.36,.063,.009,metal)
 const m=material(1024,310,(g,w,h)=>g.drawImage(wordmark,0,0,w,h),true)
 m.transparent=true;m.alphaTest=.25
 plate(a,0,.04,1.251,2.763,.836,m)
 for(let i of [-1,1]){let r=group(a,i*1.414,-.961,1.252)
  box(r,0,0,0,.04,.331,.019,onyx);for(let j of [-1,1])box(r,.044*j,.105,0,.033,.141,.02,onyx).rotation.z=j*.716
 }
 batch(a);return a
}
