/* ---------- Opening: the official tile and its seven layers, under neutral studio light ---------- */
const LAYERS=['for you feed','prebuffer','manifest','diversity rule','ranking','retrieval','online training']
function neutralStage(){const s=new T.Scene();s.background=null;s.environment=null
 const key=new T.DirectionalLight('#ffffff',2.4);key.position.set(-3,7,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.1,far:30});key.shadow.bias=-.0002;s.add(key)
 const fill=new T.DirectionalLight('#ffffff',.55);fill.position.set(4,2,3);s.add(fill);const rim=new T.DirectionalLight('#ffffff',1.1);rim.position.set(0,3,-6);s.add(rim);s.add(new T.HemisphereLight('#ffffff','#222222',.55));return s}
const glassBlack=mat('#0b0b0c',.22,.35),edgeLit=lit('#d9d9d9'),edgeCy=lit(CY)
function photoPlate(p,id,w,h){const m=material(256,Math.round(256*h/w),(g,W0,H0)=>{const im=photo[id];cover(g,im,0,0,W0,H0,0,FEEDV[id].fx,FEEDV[id].fy,0)},true);return plate(p,0,0,0,w,h,m)}
function propFor(a,i){
 const g=group(a)
 if(i===0)['v1','v6','v3'].forEach((id,j)=>{const q=photoPlate(g,id,.46,.82);q.position.set(-.6+.6*j,.43,0)})
 if(i===1)for(let j=0;j<5;j++){box(g,-.8+.4*j,.24,0,.3,.46,.1,mat('#1c1c1e',.35,.4),.02);box(g,-.8+.4*j,.03,.056,.24,.04,.01,j?edgeLit:edgeCy)}
 if(i===2)for(let j=0;j<10;j++)box(g,-1.17+.26*j,.1,0,.19,.19,.19,mat(j?'#2a2a2d':'#d9d9d9',.4,.3),.03)
 if(i===3){const l=photoPlate(g,'v1',.4,.7),r=photoPlate(g,'v2',.4,.7);l.position.set(-.45,.37,0);r.position.set(.45,.37,0);box(g,0,.34,0,.05,.7,.4,edgeLit)}
 if(i===4)for(let j=0;j<6;j++)box(g,-.85+.34*j,.1+.08*j,0,.22,.2+.16*j,.22,j===5?edgeCy:mat('#2c2c30',.35,.4),.03)
 if(i===5){const f=mesh(g,geo('cone3',()=>new T.CylinderGeometry(.7,.1,.85,48,1,true)),mat('#9a9a9e',.25,.8),0,.43,0);f.material.side=T.DoubleSide;ring(g,0,.86,0,.7,.02,edgeLit,'y')}
 if(i===6)for(let x=0;x<6;x++)for(let z=0;z<3;z++)box(g,-.75+.3*x,.1,-.3+.3*z,.2,.2,.2,(x*3+z)%5===1?edgeCy:mat('#28282b',.35,.4),.02)
 return g
}
function noteLayers(p){const a=group(p),m={},Wn=2.3,Hn=Wn*643/551,o=[34/551*Wn,28/551*Wn]
 for(const [k,dx,dz] of [['cyan',-o[0],o[1]],['red',o[0],-o[1]],['white',0,0]]){const t0=material(551,643,(g,w,h)=>g.drawImage(mark['tiktok-note-'+k],0,0,w,h),true);t0.transparent=true;t0.depthWrite=false
  const n=plate(a,dx,0,dz,Wn,Hn,t0);n.rotation.x=-PI/2;n.renderOrder=k==='white'?3:k==='red'?2:1;m[k]=n}
 a.split=u=>{m.cyan.position.y=.012;m.red.position.y=.02+.4*u;m.white.position.y=.03+.8*u};return a}
function opening(t){
 const S=reuse('open',()=>{const s=neutralStage(),root=group(s),slabs=[]
  for(let i=0;i<7;i++){const a=group(root);box(a,0,0,0,3.3,.2,3.3,glassBlack,.08);box(a,0,-.102,0,3.24,.01,3.24,edgeLit);const pr=propFor(a,6-i);pr.position.y=.1;a.prop=pr;slabs.push(a)}
  const top=group(root);box(top,0,0,0,3.3,.24,3.3,mat('#050506',.16,.4),.3);const nl=noteLayers(top);nl.position.y=.125
  const floor=plate(s,0,-.01,0,40,40,new T.ShadowMaterial({opacity:.55}));floor.rotation.x=-PI/2;floor.receiveShadow=true
  return {s,root,slabs,top,nl}})
 const {s,root,slabs,top,nl}=S
 const open=t<60?smooth((t-Q('b0_0')+.05)/.75):1-smooth((t-A('b26_0')-.2)/(filmEnd-A('b26_0')-.35))
 slabs.forEach((a,i)=>{const k=cl(open*1.25-(6-i)*.04);a.position.y=.2*i+smooth(k)*(.62*i);a.prop.visible=k>.05;a.prop.scale.setScalar(.92*smooth(k))})
 // The highest glass slab lifts first. Keep the top slab above it, or it passes through mid-lift (seen on EP-02's light top).
 top.position.y=Math.max(.2*7+.02+smooth(open)*(.62*7+.25),slabs[6].position.y+.24);nl.split(smooth(open)*.85)
 root.rotation.y=-.62+.14*open
 // Thumbnail wall as the product backdrop, very low contrast.
 c.save();c.globalAlpha=.09;for(let y=-1;y<3;y++)for(let x=-1;x<3;x++)c.drawImage(wall,x*540-(t*6%540),y*960,540,960);c.restore()
 const g=c.createRadialGradient(540,1000,100,540,1000,900);g.addColorStop(0,'#f7f4ed00');g.addColorStop(1,'#f7f4edf0');c.fillStyle=g;c.fillRect(0,0,W,H)
 cam(0,mix(1.1,2.85,smooth(open)),0,mix(7.2,9.4,smooth(open)),0,mix(52,22,smooth(open)),mix(1000,930,open),540,29);paint(s)
 const op=cl((open-.55)/.35)
 if(op>0)slabs.forEach((a,i)=>{const side=i%2?1:-1,p0=pt(...a.localToWorld(vec(side*1.65,0,0)).toArray()),x1=side>0?950:130
  fade(op,()=>{c.save();c.strokeStyle='#171922aa';c.lineWidth=1.6;c.beginPath();c.moveTo(...p0);c.lineTo(mix(p0[0],x1,.6),p0[1]);c.lineTo(x1,p0[1]);c.stroke();c.restore();dot(c,...p0,5,'#171922');mt(LAYERS[6-i],x1+(side>0?-4:4),p0[1]-22,27,INK,side>0?'right':'left',700)})})
 logo(c,'tiktok-wordmark-black',540,1555,400,104)
}
