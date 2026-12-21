import {bench,span} from './workbench-v1.js';

// Inspection cutaway. Pad positions are schematic, never a wiring or repair diagram.
export function build(ctx){
  const {T,root,m,group,box,disc,instances,print,grain}=bench(ctx);
  const memory=group(root);
  box(root,0,.55,0,29,1.1,23,grain(m.mask,.15),.28);
  box(memory,0,.08,0,14,.16,12.4,m.dark,.06);
  box(memory,0,.34,0,13.92,.38,12.32,grain(m.ceramic,.22),.11);
  disc(memory,-6.05,.534,5.23,.23,.02,m.coat);
  print(memory,0,.54,0,9,3,['LPDDR5','WFBGA   /   SAMPLE'],true);
  print(root,0,1.14,10.15,8,.85,['U12   /   REV 04'],true);
  for(const [x,z,n] of [[-10,7,5],[10,-7,4],[-11,-7.6,3],[10,6.9,4]]){
    const side=Math.sign(z);
    for(let i=0;i<n;i++){
      const c=x+.92*(i-n/2);
      box(root,c,1.26,z,.51,.31,1.12,m.ceramic,.045);
      for(const y of [-.48,.48])box(root,c,1.27,z+y,.54,.34,.21,m.steel,.036);
      box(root,c,1.113,z+.83*side,.08,.02,.73,m.trace);
      disc(root,c,1.121,z+1.24*side,.117,.024,m.tin);
    }
  }
  const balls=[],pads=[];
  for(let i=0;i<26;i++)for(let j=0;j<22;j++){
    if(i>=8&&i<18&&j>=7&&j<15&&!(i===8&&j<11))continue;
    const x=(i-12.5)*.49,z=(j-10.5)*.5;
    balls.push([x,-.08,z]);pads.push([x,1.115,z]);
  }
  instances(memory,new T.SphereGeometry(.085,10,8),m.tin,balls);
  instances(root,new T.CylinderGeometry(.137,.137,.03,12),m.gold,pads);
  for(const side of [-1,1]){
    for(let j=0;j<14;j++){
      const z=.96*(j-6.5);
      box(root,side*8.2,1.115,z,3.9,.024,.075,m.trace);
      box(root,side*8.9,1.32,z,1.45,.44,.57,m.brass,.085);
      for(const d of [-1,1])box(root,side*8.9+d*.63,1.335,z,.26,.47,.6,m.tin,.044);
    }
    box(root,side*11.7,1.61,0,2.8,1,8.4,m.ceramic,.15);
    for(let i=-10;i<=10;i++){
      const dz=1.7+.11*((i+10)%5);
      box(root,i*.63,1.115,side*(5.75+dz/2),.084,.03,dz,m.trace);
      box(root,i*.63+.23,1.115,side*(5.98+dz),.084,.03,.68,m.trace).rotation.y=side*Math.PI/4;
      disc(root,i*.63+.46,1.126,side*(6.23+dz),.114,.035,m.tin);
    }
    for(const x of [-12,12]){
      disc(root,x,1.165,side*9,1.15,.13,m.brass);
      disc(root,x,1.24,side*9,.81,.04,m.matte);
    }
  }
  function seek(p){
    const reveal=span(p,.35,.8);
    memory.position.set(0,1.295+10.3*reveal,-8.1*reveal);
    memory.rotation.x=-2.19*reveal;
  }
  return {root,seek,landscape:2.12,wide:[0,1.6,0,38,-20,59],close:[0,5.8,-2.1,31,-7,45]};
}
