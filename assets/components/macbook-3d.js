// Three.js adapter for Speedy Rahul. The canvas callback receives a 1200 × 750 panel.
// Origin at the hinge. Deck extends toward +Z. Set lid.rotation.x for opening shots.
function macbook3D(parent,paintScreen,{group,box,cyl,mat,batch,face,plate,material}){
 const root=group(parent),deck=group(root),lid=group(root),keys=[]
 const al=mat('#b8c0cc',.51,.45),black=mat('#0b0e13',.37,.17),cap=mat('#181d23',.48,.26),trim=mat('#5d646f',.39,.5)
 box(deck,0,-.106,2.437,7.785,.216,4.998,al,.108)
 box(deck,0,-.039,4.915,1.378,.043,.055,trim,.02)
 box(deck,0,.004,3.791,3.329,.031,1.865,trim,.014)
 box(deck,0,.027,3.791,3.286,.02,1.826,al,.009)
 box(deck,0,.008,1.484,6.701,.056,2.569,black,.022)
 cyl(deck,0,.034,.046,.114,6.413,black,'x')
 for(let j of [-1,1]){
  box(deck,j*3.896,-.093,.585,.013,.075,.243,black,.005)
  box(deck,j*3.896,-.093,1.02,.013,.075,.243,black,.005)
  let grille=material(76,630,(g,w,h)=>{
   for(let x=3;x<w;x+=5)for(let y=3;y<h;y+=5){g.fillStyle='#25272b';g.fillRect(x,y,2.7,2.7)}
  },true);grille.transparent=true
  plate(deck,j*3.602,.014,1.46,.31,2.503,grille).rotation.x=-Math.PI/2
 }
 const rows=['`1234567890-=⌫','↹QWERTYUIOP[]|','⇪ASDFGHJKL;’↵','⇧ZXCVBNM,./⇧','⌃⌥⌘ ⌘⌥‹˄›']
 for(let i=0;i<6;i++){
  let row=i?rows[i-1]:'              ',n=row.length
  let widths=[...row].map((u,j)=>i===5&&u===' '?5.53:i>0&&i<5&&(j===0||j===n-1)?1+i*.18:1)
  let x=-3.3,z=.439+.413*i
  for(let j=0;j<n;j++){
   let w=6.6*widths[j]/widths.reduce((a,b)=>a+b)
   let key=group(root,x+w*.5,.089,z)
   box(key,0,0,0,w-.038,.098,.367,cap,.046)
   if(i&&row[j]!==' '){
    let glyph=material(62,62,g=>{g.font='500 24px -apple-system, Arial';g.textAlign='center';g.fillStyle='#e9eef4';g.fillText(row[j],31,41)},true)
    glyph.transparent=true;plate(key,0,.052,0,.293,.293,glyph).rotation.x=-Math.PI/2
   }else if(!i)box(key,0,.048,0,.079,.006,.029,trim)
   keys.push({node:key,letter:row[j]});x+=w
  }
 }
 batch(deck)
 box(lid,0,2.526,-.063,7.78,5.04,.126,al,.062)
 box(lid,0,2.537,-.008,7.726,4.978,.052,black,.026)
 const screen=face(lid,7.474,4.671,paintScreen,24)
 screen.shadow.visible=false;screen.position.set(0,2.582,.046)
 box(lid,0,4.81,.055,.956,.221,.027,black,.013)
 cyl(lid,0,4.806,.072,.043,.021,mat('#202f43',.19,.35),'z')
 lid.rotation.x=-.178
 return {root,lid,keys,screen}
}
