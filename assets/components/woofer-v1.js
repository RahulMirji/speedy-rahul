import {bench,span} from './workbench-v1.js';

// Sectionless front view. Driver displacement follows an illustrative slowed pulse.
export function build(ctx){
  const {T,root,m,material,group,mesh,box,disc,print,ring,screw,grain}=bench(ctx);
  const wood=grain(material('#844528',.58),.42,12),fibre=grain(material('#353639',.78),.29);
  for(const x of [-83,83])for(const z of [-33,-159])
    disc(root,x,5,z,13,10,m.rubber);
  box(root,0,167,-118,218,314,160,wood,5);
  for(const sign of [-1,1]){
    box(root,sign*103,167,-21,12,314,51,wood,3);
    box(root,0,167+sign*151,-21,196,12,51,wood,3);
  }
  // Leave a genuine recess through both the baffle and the mounting flange.
  function panel(shape,depth,mat,z){
    const hole=new T.Path();hole.absarc(0,125,71,0,Math.PI*2,true);shape.holes.push(hole);
    mesh(root,new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:2,bevelSize:.4,bevelThickness:.4,curveSegments:60}),mat,0,0,z);
  }
  const baffle=new T.Shape();
  baffle.moveTo(-102,16);baffle.lineTo(102,16);baffle.lineTo(102,318);baffle.lineTo(-102,318);baffle.closePath();
  panel(baffle,12,grain(m.dark,.31),-8);
  const flange=new T.Shape();flange.absarc(0,125,92,0,Math.PI*2,false);panel(flange,2,m.matte,4.4);
  // Staggered, tapered grain along the visible side veneer.
  for(const sign of [-1,1]){
    const strands=[];
    for(let i=0;i<94;i++)strands.push([sign*109,167,-8-i*1.91]);
    instancesForWood(strands);
  }
  function instancesForWood(coords){
    const g=new T.BoxGeometry(.035,300,.32),strips=new T.InstancedMesh(g,material('#67391e',.62),coords.length);
    coords.forEach((c,i)=>strips.setMatrixAt(i,new T.Matrix4().makeScale(1,1,.5+Math.sin(i*14.71)*.3).setPosition(...c)));
    root.add(strips);
  }
  const face=group(root,0,125,5);

  for(const [r,t,mat] of [[91,1,m.steel],[88,1,m.coat],[79,1.2,m.brass]])ring(face,0,0,2,r,t,mat);
  for(let j=0;j<8;j++){
    const a=(j+.5)*Math.PI/4;screw(face,84*Math.sin(a),84*Math.cos(a),2.2,2.6);
  }
  // The outer roll stays attached to the basket. Flex only its inner lip.
  const roll=ring(face,0,0,3,71.8,6.8,m.rubber),attr=roll.geometry.attributes.position;
  const rest=attr.array.slice(), cone=group(face);
  const profile=[];
  for(let j=0;j<=56;j++){
    const p=j/56;
    profile.push(new T.Vector2(18+47*p,-17+20*Math.pow(p,1.35)+.13*Math.sin(j*Math.PI/2)));
  }
  fibre.side=T.DoubleSide;
  mesh(cone,new T.LatheGeometry(profile,96),fibre,0,0,0).rotation.x=Math.PI/2;
  const cap=mesh(cone,new T.SphereGeometry(22,48,24),grain(material('#181c1f',.47),.2),0,0,-16);
  cap.scale.z=.65;
  const tweeter=group(root,0,260,5);
  disc(tweeter,0,0,0,37,3,m.matte,true,64);
  ring(tweeter,0,0,2,34,.85,m.steel);
  for(let j=0;j<7;j++)ring(tweeter,0,0,2,15+j*2.8,1.14,m.coat);
  mesh(tweeter,new T.SphereGeometry(13,36,18),m.steel,0,0,2).scale.z=.75;
  print(root,0,20,4.58,47,6,['MONITOR    /    01']);
  function seek(p){
    const a=Math.max(0,p-.34);
    const z=5.8*Math.sin(a*28)*Math.exp(-a*5.4)*(1-span(p,.8,.94));
    cone.position.z=z;
    for(let i=0;i<attr.count;i++){
      const radius=Math.hypot(rest[3*i],rest[3*i+1]);
      attr.setZ(i,rest[3*i+2]+z*(1-span(radius,65,78.6)));
    }
    attr.needsUpdate=true;roll.geometry.computeVertexNormals();
  }
  return {root,seek,cone,landscape:2.48,wide:[0,155,-55,369,24,12],close:[0,140,0,265,15,7]};
}
