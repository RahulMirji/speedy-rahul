// Level crossing in metres, pivot on driver's left. Opening angle normalized 0–1.
function railBoom(parent){
 let q=group(parent),post=group(q),boom=group(q,0,1.171,0),yellow0=mat('#ffbb0e',.34,.255),dark0=mat('#11161d'),lamps=[]
 box(post,0,.104,0,.849,.208,.789,mat('#797775'),.036)
 box(post,0,.728,0,.559,1.055,.464,yellow0,.065)
 box(post,0,.699,.24,.483,.817,.031,dark0,.014)
 for(let j=-3;j<=3;j++)box(post,0,.682+j*.094,.271,.394,.025,.05,steel)
 cyl(post,0,1.174,.144,.192,.353,metal,'z')
 cyl(post,0,1.174,.314,.129,.05,nickel,'z')
 cyl(post,0,1.174,.342,.068,.04,ebony,'z')
 box(boom,3.158,0,0,8.414,.126,.117,dark0,.017)
 for(let j=-3;j<22;j+=2)box(boom,j*.322+.159,0,0,.328,.137,.121,yellow0,.008)
 for(let j=1;j<7;j++)box(boom,j+.16,0,.064,.113,.08,.007,led('#fee8b1'))
 box(boom,-.765,0,0,.563,.396,.278,metal,.042)
 for(let i=0;i<3;i++)box(boom,-.763,.108*i-.105,0,.598,.02,.295,nickel)
 cyl(boom,3.643,0,.075,.33,.056,porcelain,'z')
 cyl(boom,3.643,0,.111,.301,.038,led('#d61424'),'z')
 caption3(boom,'STOP',3.643,0,.134,.506,.176,'#ffffff')
 box(post,7.228,.536,0,.185,1.071,.169,yellow0,.017)
 for(let i=0;i<3;i++)box(post,7.228,.212+.299*i,0,.19,.113,.176,onyx)
 cyl(post,0,1.645,-.25,.069,3.23,nickel)
 for(let k of [-1,1]){
  box(post,0,3.161,-.17*k,1.482,.168,.038,porcelain,.018).rotation.z=k*.526
  for(let i of [-1,1])box(post,i*.492,3.161+i*k*.282,.218,.296,.169,.028,mat('#e11320')).rotation.z=k*.526
  cyl(post,k*.245,2.328,0,.216,.191,rubber,'z')
  cyl(post,k*.245,2.328,.111,.167,.056,mat('#880e14'),'z')
  let lit0=group(q,k*.245,2.328,.153)
  cyl(lit0,0,0,0,.146,.034,led('#ff422c'),'z');aura(lit0,0,0,.035,1.448,'#ff3a1e',1)
  lamps.push(lit0)
 }
 batch(post);batch(boom)
 q.set=(amt,t)=>{boom.rotation.z=amt*1.374;lamps[0].visible=Math.sin(t*14)>0;lamps[1].visible=!lamps[0].visible}
 return q
}
