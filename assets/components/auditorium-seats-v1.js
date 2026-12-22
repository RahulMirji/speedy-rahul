// Tiered seats. +Z faces the audience's stage. Each fold-up seat pivots at the rear axle.
function auditoriumSeats(parent,rows=10,cols=10){
 if(cols%2||rows%2)throw Error('Use even rows and columns for groups of four')
 let a=group(parent),staticParts=group(a),data=[]
 const deck=mat('#36405c',.79,.12),dark=mat('#171b2b'),idle=mat('#1abba2',.37,.09),taken=mat('#433f52',.77,.12),selected=mat('#f99c24',.57,.08)
 for(let j=0;j<rows;j++){
  let z=(j-(rows-1)/2)*.84,y=(rows-1-j)*.316
  let deckW=cols*.65+.92
  box(staticParts,0,y-.195,z,deckW,.368,.868,deck)
  box(staticParts,0,y-.048,z+.415,deckW,.031,.048,mat('#aab5ba'))
  for(let i=0;i<cols;i++){
   let x=.65*(i-(cols-1)/2)+(i>=cols/2?.131:-.131)
   for(let k of [-1,1]){
    box(staticParts,x+k*.265,y+.203,z-.086,.045,.416,.412,dark)
    box(staticParts,x+k*.265,y+.409,z,.063,.058,.51,alloy,.026)
   }
   cyl(staticParts,x,y+.241,z-.241,.048,.595,steel2,'x',.048,8)
   let back=box(a,x,y+.461,z-.31,.507,.464,.113,idle,.052);back.rotation.x=-.195
   let axis=group(a,x,y+.253,z-.229)
   let cushion=box(axis,0,0,.236,.465,.097,.489,idle,.048)
   let marker=box(a,x,y+.626,z-.203,.239,.034,.022,led('#afffee'))

   data.push({axis,back,cushion,marker,set:(v,litUp=false)=>{
    axis.rotation.x=-1.306*v
    let m=v>.4?taken:litUp?selected:idle
    back.material=cushion.material=m
    marker.material=led(v>.4?'#885264':litUp?'#ffee8d':'#befff1')
   }})
  }
 }
 batch(staticParts)
 return {a,data,quad:(q)=>Math.floor(q/(cols/2))*2*cols+(q%(cols/2))*2}
}
