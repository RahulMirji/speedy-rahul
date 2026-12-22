function atom(p,x,y,z,k=1){let a=group(p,x,y,z);a.scale.setScalar(k);return a}
function coat(hex,r=.38,m=.7){return new T.MeshStandardMaterial({color:hex,roughness:r,metalness:m})}
function light(p,x,y,z,color,power,max=13){return place(p,new T.PointLight(color,power,max,2),x,y,z)}
function silk(x,y,z,k,w,pcol,fn){let m=material(k,w,fn);m.transparent=true;m.alphaTest=.11;m.depthWrite=false;return m}
function haze(parent,x,y,z,ww,hh,col,intensity){
 let q=haloTex.clone();q.transparent=true;q.blending=T.AdditiveBlending;q.color.set(col);q.opacity=intensity;q.depthWrite=false
 let obj=plate(parent,x,y,z,ww,hh,q);obj.receiveShadow=false;return obj
}
function setLight(s,color=0xc3e9ff,intensity=1.2){let l=new T.DirectionalLight(color,intensity);l.position.set(-1,-.6,2);s.add(l);return l}
function keySet(size=9){
 const s=setup(size,.72,2.16);s.sun.position.set(-5.2,10.1,7.7);s.sun.color.set('#fff6ee')
 const l=setLight(s,0xd4fcff,1.16);l.position.set(2,.4,-4)
 s.sun.shadow.normalBias=.0036;s.sun.shadow.bias=-.00015
 return s
}
function laser(p,x,y,z,w,h,col,strength=.25){
 let o=box(p,x,y,z,w,h,.018,led(col))
 haze(p,x,y,z-.005,w*1.6+.3,h*1.6+.3,col,strength)
 return o
}
function texLetters(p,x,y,z,w,h,fn,iw=1024,ih=256,em=false){
 let m=material(iw,ih,fn,em);m.transparent=true;m.alphaTest=.18;m.depthWrite=false
 return plate(p,x,y,z,w,h,m)
}
function viewPose(o,x,y,z,rx=0,ry=0,rz=0){
 o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');return o
}
