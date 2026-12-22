import * as T from 'three'
import { RoundedBoxGeometry } from './package/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from './package/examples/jsm/environments/RoomEnvironment.js'
import { mergeGeometries } from './package/examples/jsm/utils/BufferGeometryUtils.js'
const vec=(...a)=>new T.Vector3(...a), PI=Math.PI, tau=2*PI, cl=x=>Math.min(1,Math.max(0,x)), mix=(a,b,p)=>a+(b-a)*p, smooth=p=>(p=cl(p),p*p*(3-2*p)), C='#f7f4ed', ink='#101b31', blue='#153fbf', gray='#58647a', green='#08795e', red='#be3629', gold='#ffb425';
const canvas=document.querySelector('#film'), c=canvas.getContext('2d',{alpha:false}), W=1080,H=1920,TOP=0;
const renderer=new T.WebGLRenderer({alpha:true, antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
renderer.setSize(W,H,false);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const pm=new T.PMREMGenerator(renderer),env=pm.fromScene(new RoomEnvironment(),0.045).texture;
const camera=new T.PerspectiveCamera(36,W/H,.03,650);
function setup(size,amb=0.39,light=1.34){
 let s=new T.Scene();s.environment=env;s.environmentIntensity=amb;
 let sun=new T.DirectionalLight(0xfff2dd,light);sun.position.set(-size*.62,size*1.18,size*.68);
 sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
 Object.assign(sun.shadow.camera,{left:-size,right:size,bottom:-size,top:size,near:.04,far:size*4});
 sun.shadow.normalBias=size*.001;sun.shadow.bias=-.00016;s.add(sun);
 let fill=new T.DirectionalLight(0xbad8ff,.74);fill.position.set(2,5,-4);s.add(fill,new T.HemisphereLight(0xfffaff,0xffdfbe,.41)); s.sun=sun;return s;
}
function cam(x,y,z,width,az,el,sy=960,sx=540,fov=32){
 const rad=PI/180;camera.fov=fov;az*=rad;el*=rad;
 let d=width/(2*Math.tan(fov*rad/2)*W/H);
 camera.position.set(x+d*Math.sin(az)*Math.cos(el),y+d*Math.sin(el),z+d*Math.cos(az)*Math.cos(el));
 camera.near=Math.max(.45,d*.07);camera.far=Math.max(100,d*7);
 camera.lookAt(x,y,z);camera.setViewOffset(W,H,W/2-sx,H/2+TOP-sy,W,H);camera.updateProjectionMatrix();camera.updateMatrixWorld();
}
function pt(x,y,z){let v=vec(x,y,z).project(camera);return [W*(v.x+1)/2,TOP+H*(1-v.y)/2]}
const mats=new Map(),geoms=new Map();
function mat(m,roughness=.45,metalness=.12){
 if(m.isMaterial)return m;
 const k=m+':'+roughness+':'+metalness;
 if(!mats.has(k))mats.set(k,new T.MeshStandardMaterial({color:m,roughness,metalness}));
 return mats.get(k);
}
function lit(color){return new T.MeshBasicMaterial({color})}
function geo(k,mk){if(!geoms.has(k))geoms.set(k,mk());return geoms.get(k)}
function place(parent,o,x=0,y=0,z=0){o.position.set(x,y,z);parent.add(o);return o}
function group(p,...a){return place(p,new T.Group(),...a)}
function mesh(p,g,m,...a){let n=place(p,new T.Mesh(g,mat(m)),...a);n.castShadow=!n.material.transparent;n.receiveShadow=true;return n}
function box(p,x,y,z,w,h,d,m,r=0){let g=geo(['b',w,h,d,r].join(),()=>r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d));return mesh(p,g,m,x,y,z)}
function ball(p,x,y,z,a,b,d,m){let o=mesh(p,geo('ball',()=>new T.SphereGeometry(1,24,16)),m,x,y,z);o.scale.set(a,b,d);return o}
function cyl(p,x,y,z,r,h,m,axis='y',r2=r,segments=32){let o=mesh(p,geo(['c',r,h,r2,segments].join(),()=>new T.CylinderGeometry(r2,r,h,segments)),m,x,y,z);if(axis==='z')o.rotation.x=PI/2;if(axis==='x')o.rotation.z=-PI/2;return o}
function rod(p,a,b,r,m){let A=vec(...a),B=vec(...b),mid=A.clone().lerp(B,.5);let n=cyl(p,...mid.toArray(),r,A.distanceTo(B),m,'y',r,12);n.quaternion.setFromUnitVectors(vec(0,1,0),B.sub(A).normalize());return n}
function ring(p,x,y,z,r,d,m,axis='z'){let o=mesh(p,geo(['r',r,d].join(),()=>new T.TorusGeometry(r,d,12,60)),m,x,y,z);if(axis==='x')o.rotation.y=PI/2;if(axis==='y')o.rotation.x=PI/2;return o}
function plate(p,x,y,z,w,h,m){let o=mesh(p,geo(['p',w,h].join(),()=>new T.PlaneGeometry(w,h)),m,x,y,z);o.castShadow=false;return o}
function material(w,h,paint,glow=false){
 let el=document.createElement('canvas');el.width=w;el.height=h;let ctx=el.getContext('2d');
 const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 let m=glow?new T.MeshBasicMaterial({map}):new T.MeshStandardMaterial({map,roughness:.38,metalness:.1});
 m.update=(...args)=>{ctx.save();ctx.clearRect(0,0,w,h);paint(ctx,w,h,...args);ctx.restore();map.needsUpdate=true};m.update();return m;
}
function batch(p){
 let sets=new Map();p.updateWorldMatrix(true,true);let q=new T.Matrix4().copy(p.matrixWorld).invert();
 p.traverse(n=>{if(n.isMesh){if(!sets.has(n.material))sets.set(n.material,[]);sets.get(n.material).push(n)}});
 for(let [m,ns] of sets)if(ns.length>1){
 let gs=ns.map(n=>{let g=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();return g.applyMatrix4(new T.Matrix4().multiplyMatrices(q,n.matrixWorld))});
 let a=mesh(p,mergeGeometries(gs),m);a.castShadow=ns[0].castShadow;ns.forEach(n=>n.removeFromParent());gs.forEach(g=>g.dispose())
 }}
const blob=material(128,128,(g,w,h)=>{let q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'#101731cc');q.addColorStop(.49,'#13172b68');q.addColorStop(1,'#25305800');g.fillStyle=q;g.fillRect(0,0,w,h)},true);
function shade(p,x,y,z,w,d,a=.5){let m=blob.clone();m.transparent=true;m.depthWrite=false;m.opacity=a;let o=plate(p,x,y,z,w,d,m);o.rotation.x=-PI/2;return o}
function gradient(g,x,y,a,b,...colors){let q=g.createLinearGradient(x,y,a,b);colors.forEach((v,i)=>q.addColorStop(i/(colors.length-1),v));return q}
function rr(g,x,y,w,h,r,color,stroke=null,lw=2){g.beginPath();g.roundRect(x,y,w,h,r);if(color){g.fillStyle=color;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}}
function label(g,s,x,y,size,col=ink,align='left',weight=800,font='Jakarta',max=1500,ls=0){g.save();g.font=weight+' '+size+'px '+font;g.letterSpacing=ls+'px';g.fillStyle=col;g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y,max);g.restore()}
function poly(g,points,color){g.beginPath();for(let pair of points)g.lineTo(...pair);g.closePath();g.fillStyle=color;g.fill()}
function line(g,points,color,lw=3,dash=[]){g.save();g.beginPath();g.setLineDash(dash);g.lineCap='round';g.lineJoin='round';for(let pair of points)g.lineTo(...pair);g.strokeStyle=color;g.lineWidth=lw;g.stroke();g.restore()}
function dot(g,x,y,r,m){g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=m;g.fill()}
function barcode(g,x,y,w,h){for(let i=0;i<99;i+=1+(i%3)){let d=(i%5===0?.9:.42)*w/100;g.fillStyle='#141923';g.fillRect(x+w*i/100,y,d,h)}}
function shadow(g,blur=40,dy=14,a=.19){g.shadowColor='rgba(22,32,54,'+a+')';g.shadowBlur=blur;g.shadowOffsetY=dy}
function paint(s){renderer.render(s,camera);c.drawImage(renderer.domElement,0,TOP)}
const B=Object.fromEntries(SCORE.beats.map(b=>[b.id,b])),cue=(k,i)=>i===undefined?B[k].at:B[k].words[i].start;
export {T,vec,PI,tau,cl,mix,smooth,C,ink,blue,gray,green,red,gold,canvas,c,W,H,TOP,renderer,camera,setup,cam,pt,mat,lit,geo,place,group,mesh,box,ball,cyl,rod,ring,plate,material,batch,shade,gradient,rr,label,poly,line,dot,barcode,shadow,paint,B,cue};
