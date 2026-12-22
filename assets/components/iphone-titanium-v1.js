function glassBody(a,w,h,d,r,mat,z){
 let sh=new T.Shape(),x=w/2,y=h/2
 sh.moveTo(-x+r,-y);sh.lineTo(x-r,-y);sh.absarc(x-r,-y+r,r,-PI/2,0);sh.lineTo(x,y-r);sh.absarc(x-r,y-r,r,0,PI/2)
 sh.lineTo(-x+r,y);sh.absarc(-x+r,y-r,r,PI/2,PI);sh.lineTo(-x,-y+r);sh.absarc(-x+r,-y+r,r,PI,1.5*PI)
 return mesh(a,geo('ip'+[w,h,d,r],()=>new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.008,bevelThickness:.01,curveSegments:13})),mat,0,0,z-d)
}
function iphone18(p,screen){
 let a=group(p)
 glassBody(a,3.174,6.682,.327,.514,mat('#b8bcc6',.24,.82),.127)
 glassBody(a,3.136,6.646,.043,.491,onyx,.169)
 for(let i of [1,-1]){
 for(let y of [2.38,-2.36])box(a,i*1.588,y,-.023,.022,.048,.307,metal)
 for(let y of (i<0?[1.776,1.096,.507]:[.947,-1.823]))box(a,i*1.6,y,-.027,.055,i>0?.686:y>1.64?.264:.433,.117,nickel,.022)
 }
 let m=material(1320,2868,()=>{},true);m.transparent=true;m.alphaTest=.47;m.map.generateMipmaps=false;m.map.minFilter=T.LinearFilter
 let el=m.map.image,g=el.getContext('2d')
 plate(a,0,0,.186,2.992,6.501,m)
 glassBody(a,.848,.232,.016,.115,lit('#050507'),.199).position.y=2.962
 cyl(a,.303,2.962,.218,.074,.018,mat('#15182e',.11,.6),'z');cyl(a,.303,2.962,.232,.048,.01,led('#171e33'),'z')
 let prev=-1
 a.show=(...args)=>{
 let id=args.join()
 if(prev===id)return
 prev=id;g.clearRect(0,0,1320,2868);g.save();g.scale(3,3);g.beginPath();g.roundRect(0,0,440,956,60);g.clip()
 screen(g,...args)
 g.restore();m.map.needsUpdate=true
 }
 return a
}
