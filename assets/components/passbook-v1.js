// A leather-backed bank register with a replaceable, printed leaf.
function passbook3(parent,printPage){
 let a=group(parent),p=group(a),leather=mat('#174846',.653,.05),sheet=mat('#e9e3d6',.69,.015)
 box(p,0,0,-.162,5.471,3.379,.179,leather,.082)
 for(let i=0;i<6;i++)box(p,.025,-.006*i,-.059+.021*i,5.236,3.132,.021,i%2?sheet:stoneTone(),.01)
 function stoneTone(){return mat('#c6bdae',.54,.034)}
 box(p,-2.56,0,-.008,.26,3.303,.263,leather,.097)
 for(let i=0;i<43;i++)box(p,-2.524,-1.5+i*.071,.125,.017,.036,.009,brass)
 for(let y of [-1,1])for(let x of [-1,1])box(p,x*2.632,y*1.622,-.074,.17,.077,.031,brass,.021)
 batch(p)
 let layer=material(1350,825,(g,w,h,...rest)=>printPage(g,w,h,...rest),true)
 plate(a,.11,-.027,.067,5.046,3.087,layer)
 let last=''
 a.show=(...args)=>{if(last!==JSON.stringify(args)){last=JSON.stringify(args);layer.update(...args)}}
 return a
}
