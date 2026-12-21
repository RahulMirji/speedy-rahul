// Reusable macro product stage. All movement is a pure function of the narrated frame.
import * as T from 'three';
import {RoundedBoxGeometry} from './engine/RoundedBoxGeometry.js';
import {RoomEnvironment} from './engine/RoomEnvironment.js';
const wide=window.SCORE?.kit==='youtube-kit', W=wide?1920:1080,H=wide?1080:1920, rad=Math.PI/180;
const sat=x=>Math.max(0,Math.min(1,x)), smooth=x=>(x=sat(x),x*x*(3-2*x));
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
R.setSize(W,H,false); R.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%';
R.shadowMap.enabled=true; R.shadowMap.type=T.PCFSoftShadowMap;
const camera=new T.PerspectiveCamera(32,W/H,.1,100);
const env=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.045).texture;
const geo=new Map(), mats=new Map(), rigs=new Map();
const memo=(m,k,f)=>{if(!m.has(k))m.set(k,f());return m.get(k)};
const finish=(color,roughness=.4,metalness=.22)=>memo(mats,[color,roughness,metalness].join(),()=>new T.MeshStandardMaterial({color,roughness,metalness}));
const lit=color=>memo(mats,'lit'+color,()=>new T.MeshBasicMaterial({color}));
const steel=finish('#a6b2c3',.29,.88), black=finish('#121b28',.38,.55),copper=finish('#e9a058',.32,.77), ivory=finish('#e4e2d9',.42,.04);
const color=v=>({ok:'#63ffbe',fail:'#ff5640',neutral:'#75d9ff'})[v.state];
function group(parent,x=0,y=0,z=0){
  let o=new T.Group();parent.add(o);o.position.set(x,y,z);return o;
}
function mesh(o,g,m,x,y,z,shadow=true){
  const b=new T.Mesh(g,m);o.add(b);b.position.set(x,y,z);
  b.castShadow=shadow;b.receiveShadow=true;return b;
}
function slab(o,x,y,z,w,h,d,r,m){
  const g=memo(geo,[w,h,d,r].join(),()=>r?new RoundedBoxGeometry(w,h,d,3,r):new T.BoxGeometry(w,h,d));
  return mesh(o,g,m,x,y,z);
}
function pin(o,x,y,z,r,h,m){
  const g=memo(geo,'pin'+[r,h].join(),()=>new T.CylinderGeometry(r,r,h,32));
  return mesh(o,g,m,x,y,z);
}
function wire(o,pts,r,m){
  const path=new T.CatmullRomCurve3(pts.map(p=>V(...p)));
  mesh(o,new T.TubeGeometry(path,36,r,8,false),m,0,0,0,false);return path;
}
function marking(o,text,x,y,z,w,h,ink='#f4f7ff',front=false){
  const mat=memo(mats,'mark'+[text,ink,w,h].join(),()=>{
    const cv=document.createElement('canvas');cv.width=768;cv.height=Math.max(64,Math.round(768*h/w));
    const q=cv.getContext('2d');q.fillStyle=ink;q.font='800 '+cv.height*.78+'px Jakarta';
    q.textAlign='center';q.textBaseline='middle';q.fillText(text,384,cv.height*.46,746);
    const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    return new T.MeshBasicMaterial({map,transparent:true,depthWrite:false});
  });
  const plane=mesh(o,new T.PlaneGeometry(w,h),mat,x,y,z,false);
  if(!front)plane.rotation.x=-Math.PI/2;
}
function bolt(o,x,y,z){
  pin(o,x,y,z,.077,.025,steel);
  slab(o,x,y+.015,z,.115,.006,.024,.002,black).rotation.y=(x+z)*3;
}
function set(){
  const s=new T.Scene();s.background=new T.Color('#101a2c');
  s.environment=env;s.environmentIntensity=.64;s.fog=new T.FogExp2(0x111a2b,.007);
  let key=new T.DirectionalLight(0xfff0df,2.12);
  key.position.set(-4,8,5);key.castShadow=true;
  key.shadow.mapSize.set(2048,2048);
  Object.assign(key.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.2,far:30});
  key.shadow.normalBias=.009;key.shadow.bias=-.00012;s.add(key);
  const rim=new T.DirectionalLight(0x7badff,2.38);rim.position.set(4,3,-4);
  s.add(rim,new T.HemisphereLight(0xd3eeff,0x514354,.58));
  slab(s,0,-.2,0,62,.34,62,0,finish('#101828',.64,.27));
  // Continuous, finely etched work surface and a soft pool of task light.
  for(let i=-7;i<=7;i++){
    slab(s,i*1.15,-.027,0,.009,.004,20,0,finish('#2b364a',.51,.45)).castShadow=false;
    slab(s,0,-.027,i*1.15,20,.004,.009,0,finish('#2b364a',.51,.45)).castShadow=false;
  }
  const light=new T.PointLight(0x9ab9ff,8,11);light.position.set(-3,2.7,-3);s.add(light);
  return s;
}
// Width is a world-space span at the plane of interest. Do not guess camera distance.
function frame(x,y,z,width,az,el,cy=963){
  if(wide){
    const ratio={part:1,key:1.51,terminal:1.79,chip:1.89,request:1.44,reply:1.44};
    width*=ratio[activeMode];
    cy=H*.44; // Balance the subject above landscape captions.
  }
  const a=az*rad,b=el*rad,d=width/(2*Math.tan(camera.fov*rad*.5)*W/H);
  camera.position.set(x+d*Math.sin(a)*Math.cos(b),y+d*Math.sin(b),z+d*Math.cos(a)*Math.cos(b));
  camera.lookAt(x,y,z);camera.setViewOffset(W,H,0,H*.5-cy,W,H);camera.updateProjectionMatrix();
}
// Only the pinned module for the selected shot loads. Camera framing stays in the destination kit.
function partRig(v,build,view){
  const part=build({T,RoundedBoxGeometry},v.options||{});
  const s=new T.Scene();
  s.background=new T.Color('#06090e');
  s.fog=new T.FogExp2(0x05090e,.004);
  s.environment=env;s.environmentIntensity=.47;
  const k=7/part.wide[3];
  part.root.scale.setScalar(k);s.add(part.root);
  const key=new T.DirectionalLight(0xffefd9,2.43);
  key.position.set(-5,8,4);key.castShadow=true;key.shadow.mapSize.set(2048,2048);
  Object.assign(key.shadow.camera,{left:-5,right:5,bottom:-5,top:5,near:.1,far:32});
  key.shadow.normalBias=.002;key.shadow.bias=-.00005;
  const rim=new T.DirectionalLight(0xc7deff,1.45);rim.position.set(4,3,-5);
  s.add(key,rim,new T.HemisphereLight(0xe6f3ff,0x52483c,.48));
  const floor=new T.MeshStandardMaterial({color:'#060a0e',metalness:0,roughness:1,envMapIntensity:.13});
  slab(s,0,-.105,0,500,.20,500,0,floor);
  return [s,({dt})=>{
    const p=sat((dt-v.travel[0])/v.travel[1]);
    part.seek(p);
    const [x,y,z,w,az,el]=view(part,p);
    frame(x*k,y*k,z*k,w*k*(wide?(part.landscape||1.52):1),az,el,wide?479:949);
  }];
}
function keyRig(v){
  const s=set(), board=group(s);
  slab(board,0,.26,0,10.8,.55,7.12,.2,steel);
  slab(board,0,.52,0,10.42,.24,6.84,.12,black);
  const cap=group(board), a=color(v);
  let names=['1','2','3','4','5','6','7','Q','W','E','R','T','Y','U','A','S','D','F','G','H','J','Z','X','C','V','B','N','M','⌃','alt','cmd','–','cmd','alt','fn'];
  for(let row=-2;row<=2;row++)for(let col=-3;col<=3;col++){
    const hero=!row&&!col;
    if(!row&&Math.abs(col)===1)continue;
    const x=col*1.44,z=row*1.32, w=hero?4.08:1.31, o=hero?cap:board;
    const m=hero?finish(v.state==='fail'?'#fa482b':v.state==='ok'?'#25d7a3':'#ff8337',.37,.14):
      (row===1||row===-1?ivory:finish('#3a485e',.5,.06));
    slab(board,x,.73,z,w*.65,.38,.67,.07,black);
    slab(o,x,.975,z,w,.58,1.197,.115,m);
    slab(o,x,1.245,z,w-.106,.102,1.068,.05,m);
    marking(o,hero?v.label:names[((row+2)*7+col+3)%35],x,1.299,z,hero?3.5:.78,hero?.68:.51,
      hero||row===1||row===-1?'#11182a':'#f0f0e9');
  }
  const led=new T.PointLight(a,0,3);led.position.set(0,1.2,.5);s.add(led);
  return [s,({p,dt})=>{
    const down=smooth((dt+.13)/.13)*(1-smooth((dt-.035)/.16));
    cap.position.y=-.248*down+.012*Math.exp(-Math.max(0,dt-.195)*25)*Math.sin((dt-.195)*61)*(dt>.195);
    led.intensity=down*2.3;
    if(wide)frame(0,1.12,0,6.47-.6*p-.2*down,-21+16*p,51+8*p,974);
    else frame(0,1.12,0,6.47-.6*smooth((dt+.52)/.46),-21+16*smooth((dt+.52)/.46),55,974);
  }];
}
function screenFace(rows,accent,illustration){
  const cv=document.createElement('canvas');cv.width=1536;cv.height=1140;
  const q=cv.getContext('2d'),gr=q.createLinearGradient(0,0,900,1200);
  gr.addColorStop(0,'#192537');gr.addColorStop(1,'#090f1b');q.fillStyle=gr;q.fillRect(0,0,1536,1140);
  ['#f76965','#f1bd57','#60c86f'].forEach((col,i)=>{
    q.fillStyle=col;q.beginPath();q.arc(89+i*65,80,19,0,7);q.fill();
  });
  q.fillStyle='#a6b9d0';q.font='50px Plex';q.fillText(illustration?'notes':'terminal',654,99);
  const size=Math.min(125,Math.floor(2310/Math.max(...rows.map(r=>r.length),1)));
  const line=Math.min(173,size*1.68);
  q.font=size+'px Plex';
  rows.forEach((row,i)=>{q.fillStyle=i===rows.length-1?accent:'#f4f8ff';q.fillText(row,68,676-(rows.length-1)*line/2+i*line,1400)});
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
  return new T.MeshBasicMaterial({map});
}
function terminalRig(v){
  const s=set(),o=group(s,0,2.54,0);
  slab(s,0,.11,0,3.72,.28,2.05,.13,steel);
  slab(s,0,.84,-.32,1.14,1.66,.54,.17,steel);
  slab(o,0,0,0,5.48,4.44,.61,.24,steel);
  slab(o,0,.045,.29,5.34,4.24,.13,.064,black);
  const before=screenFace(v.before||(v.illustration?['▌']:v.rows.slice(0,-1).concat(['▌'])),'#dbe5f2',v.illustration),after=screenFace(v.rows,color(v),v.illustration);
  s.userData.screens=[before,after];
  const panel=mesh(o,new T.PlaneGeometry(5,3.71),before,0,.12,.364,false);
  for(let x=-11;x<=11;x++)slab(o,x*.177,-1.91,.365,.089,.032,.021,.008,finish('#526074'));
  const lamp=slab(o,2.29,-1.91,.365,.17,.045,.012,.006,lit(color(v)));
  wire(s,[[1,.1,-.6],[2,.06,-1.4],[3,.05,-1.2],[4.5,.05,.1],[8,.1,-.8]],.07,black);
  return [s,({p,dt})=>{
    panel.material=dt<0?before:after;lamp.visible=dt>=0;
    const focus=smooth((dt+.44)/.4);
    if(wide)frame(0,2.54,0,6.64-.52*smooth((dt+.24)/.42)-.18*p,9-12*p,7-6*p,965);
    else frame(0,2.54,0,6.64-.7*focus,9-9*focus,7-6*focus,965);
  }];
}
function chipRig(v){
  const s=set(),o=group(s);
  const pcb=finish('#154249',.34,.37),gold=finish('#ecad54',.25,.76);
  slab(o,0,.15,0,12,.25,11,.13,pcb);
  for(let k=0;k<4;k++){
    const side=group(o);side.rotation.y=Math.PI*.5*k;
    for(let j=-8;j<=8;j++){
      const x=j*.19;
      wire(side,[[x,.279,1.71],[x,.279,2.42],[x*1.32,.279,2.98],[x*1.58,.279,4.5]],.013,gold);
      pin(side,x*1.58,.28,4.5,.055,.023,gold);
      slab(side,x,.48,1.883,.11,.13,.285,.018,gold);
    }
    for(let j=-3;j<=3;j++){
      slab(side,j*.52,.39,3.52,.38,.21,.53,.035,black);
      for(const z of [3.257,3.783])slab(side,j*.52,.394,z,.32,.16,.073,.014,steel);
    }
    bolt(side,2.65,.28,2.65);
  }
  slab(o,0,.42,0,3.85,.26,3.85,.09,black);
  const layer=group(o),lid=group(o);
  slab(layer,0,.59,0,3.52,.09,3.52,.04,copper);
  slab(layer,0,.655,0,3.45,.09,3.45,.04,pcb);
  for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
    const x=i*.592,z=j*.592;
    slab(layer,x,.733,z,.551,.064,.551,.025,finish((i+j)%2?'#234c72':'#325f80',.15,.68));
    for(let k=-2;k<3;k++)slab(layer,x+k*.092,.767,z,.028,.004,.443,0,lit((i+j)%2?'#3696ab':'#82d4d9'));
  }
  slab(lid,0,.926,0,3.65,.305,3.65,.13,steel);
  slab(lid,0,1.081,0,3.18,.04,3.18,.02,finish('#879ab1',.27,.68));
  marking(lid,v.label,0,1.105,0,2.44,.75,'#112233');
  const glow=new T.PointLight(color(v),1,4);s.add(glow);
  return [s,({p,dt})=>{
    const rise=smooth((dt+.20)/.57);
    lid.position.y=rise*2.36;layer.position.y=smooth((dt-.015)/.43)*.78;
    glow.position.set(.35,.81+rise*1.13,.4);glow.intensity=rise*3;
    if(wide)frame(0,.63+rise*1.11,0,6.67+.09*rise,24+16*p,45-23*rise+3*p,963);
    else frame(0,.63+rise*1.11,0,6.67+.09*rise,24+16*smooth((dt+.52)/.48),45-20*rise,963);
  }];
}
function routeRig(v){
  const s=set(),accent=color(v),reverse=v.mode==='reply';
  for(const sign of [-1,1]){
    const x=sign*2.52,z=-sign*1.57;
    const o=group(s,x,0,z);
    slab(o,0,.06,0,2.42,.18,2.36,.085,black);
    for(const a of [-1,1])for(const b of [-1,1])bolt(o,a*1.05,.16,b*1.02);
    for(let n=-2;n<=2;n++)wire(s,[[x+n*.2,.028,z-1],[x+n*.2,.028,z-1.9],[x+sign*.7+n*.2,.028,z-2.7],[x+sign*.7+n*.2,.028,z-8]],.023,n%2?copper:steel);
    for(const a of [-1,1])for(let j=-3;j<=3;j++)slab(o,.97*a,1.04,j*.19,.045,1.46,.059,.019,black);
    for(let j=0;j<2;j++)slab(o,0,2.044,.63+j*.093,1.49,.016,.032,0,black);
    slab(o,0,1,0,1.94,2.07,1.8,.145,steel);
    for(let n=0;n<3;n++){
      const y=.405+n*.596;
      slab(o,0,y,.897,1.78,.52,.14,.067,black);
      for(let k=0;k<11;k++)slab(o,-.74+.102*k,y,.972,.047,.302,.021,.009,finish('#404958'));
      for(let k=0;k<2;k++)slab(o,.63,y-.106+.2*k,.976,.215,.062,.023,.009,lit(k?'#53ffab':'#ffd176'));
    }
    marking(o,sign<0?v.from||'APP':v.to||'API',0,2.039,0,1.62,.67,'#112233');
    slab(o,-sign*.986,1.26,0,.085,.66,.68,.034,black);
  }
  // Quadratic path. Control offset is 2 * the desired peak of 30% of the span.
  const a=V(-1.53,1.26,1.57),b=V(1.53,1.26,-1.57);
  const path=new T.QuadraticBezierCurve3(a,V(0,a.y+.60*a.distanceTo(b),0),b);
  mesh(s,new T.TubeGeometry(path,60,.032,8,false),steel,0,0,0);
  wire(s,[[-1.53,1.26,1.57],[-1.17,.49,1.57],[-.95,.064,1.05],[0,.065,0],[.95,.064,-1.05],[1.17,.49,-1.57],[1.53,1.26,-1.57]],.083,black);
  const packs=Array.from({length:v.count||1},()=>{
  const pack=group(s);
  slab(pack,0,0,0,.51,.51,.51,.10,lit(accent));
  for(let i=-1;i<=1;i+=2)slab(pack,.13*i,0,0,.045,.546,.546,.02,steel);
  const lamp=new T.PointLight(accent,2,2.4);pack.add(lamp);return {pack,lamp};});
  const result=new T.PointLight(accent,0,3.8);s.add(result);result.position.set(reverse?-1.76:1.76,1.2,reverse?2.38:-.82);
  return [s,({p,dt,at,duration})=>{
    let intensity=0;
    packs.forEach(({pack,lamp},i)=>{
    const [launch,land]=v.flights[i];
    const u=smooth((dt-launch)/(land-launch));
    pack.visible=dt>=launch && (i===packs.length-1 || u<1);
    pack.position.copy(path.getPointAt(reverse?1-u:u));pack.rotation.x=u*Math.PI;
    intensity+=4*smooth((u-.88)/.12)*(1-smooth((dt-land)/.32));
    lamp.intensity=1+u;
    });
    result.intensity=intensity;
    if(wide)frame(0,1.24,0,8.54-.11*p,-2+6*p,40+3*p,954);
    else frame(0,1.24,0,8.54,0,42,954);
  }];
}
// Release shot-specific shadow maps, wire meshes and text textures during long stories.
let activeMode;
function retire(key){
  const [scene]=rigs.get(key);
  const sharedGeometry=new Set(geo.values()), sharedMaterials=new Set(mats.values());
  scene.traverse(o=>{
    o.shadow?.dispose();
    if(o.geometry&&!sharedGeometry.has(o.geometry))o.geometry.dispose();
    if(o.isInstancedMesh)o.dispose();
    for(const mat of [o.material].flat()){
      if(mat&&!sharedMaterials.has(mat)&&!scene.userData.screens?.includes(mat)){
        mat.map?.dispose();mat.roughnessMap?.dispose();mat.dispose();
      }
    }
  });
  for(const m of scene.userData.screens||[]){m.map.dispose();m.dispose()}
  rigs.delete(key);
}
export async function paint(v,time){
  await Promise.all([document.fonts.load('800 54px Jakarta'),document.fonts.load('48px Plex')]);
  let rig={key:keyRig,chip:chipRig,terminal:terminalRig,request:routeRig,reply:routeRig}[v.mode];
  if(v.mode==='part'){
    if(!/^[a-z][a-z0-9-]{1,60}$/.test(v.component))throw Error('Invalid component ID');
    if(!rigs.has(v)){
      const [{build},{view}]=await Promise.all([import('./components/'+v.component+'.js'),import('./components/workbench-v1.js')]);
      rig=()=>partRig(v,build,view);
    }else rig=()=>rigs.get(v);
  }
  if(!rig)throw Error('Unknown 3D preset '+v.mode);
  activeMode=v.mode;
  if((wide||v.mode==='part') && rigs.size>=3 && !rigs.has(v))retire(rigs.keys().next().value);
  const [scene,animate]=memo(rigs,v,()=>rig(v));
  animate(time);
  R.render(scene,camera);
  if(R.getContext().isContextLost())throw Error('WebGL context lost');
  return R.domElement;
}
