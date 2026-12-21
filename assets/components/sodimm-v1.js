import {bench,span} from './workbench-v1.js';

// Generic service-bench SO-DIMM. The outline follows the dimensioned drawing in the card.
// The host is illustrative. This is neither a MacBook interior nor a phone module.
export function build(ctx){
  const {T,root,m,group,mesh,box,disc,instances,print,grain}=bench(ctx);
  const pivot=group(root,0,4.8,14),board=group(pivot);
  const shape=new T.Shape();
  const outline=[[-34.8,0],[-1.75,0],[-1.75,4],[-.75,4],[-.75,0],[34.8,0],
    [34.8,21.5],[33.3,21.5],[33.3,24.1],[34.8,24.1],[34.8,30],
    [-34.8,30],[-34.8,24.1],[-33.3,24.1],[-33.3,21.5],[-34.8,21.5]];
  shape.moveTo(...outline[0]);
  for(const [x,y] of outline.slice(1))shape.lineTo(x,y);
  shape.closePath();
  for(const x of [-33.4,33.4]){
    const hole=new T.Path();hole.absarc(x,4,.61,0,Math.PI*2,true);shape.holes.push(hole);
  }
  const pcb=mesh(board,new T.ExtrudeGeometry(shape,{depth:1.1,bevelEnabled:false}),[grain(m.mask),m.edge],0,0,-.55);
  pcb.name='keyed substrate';
  const pads=[];
  for(const z of [-.575,.575]){
    for(let i=0;i<63;i++)pads.push([-33.25+i*.5,1.46,z]);
    for(let i=0;i<68;i++)pads.push([-.2+i*.5,1.46,z]);
  }
  instances(board,new T.BoxGeometry(.37,2.84,.05),m.gold,pads);
  const tiny=[],vias=[];
  for(let i=0;i<8;i++){
    const x=(i-3.5)*7.98;
    box(board,x,16.2,.65,7.3,13.9,.2,m.matte);
    box(board,x,16.2,1.15,7.22,13.8,.88,m.ceramic,.13);
    disc(board,x-2.75,21.98,1.61,.29,.06,m.coat,true);
    print(board,x,17.3,1.61,5.8,2.6,['D5  2G×8','FBGA  '+(i+1)]);
    for(let j=0;j<4;j++){
      const a=x-2.8+1.82*j;
      tiny.push([a,6.75,.79],[a,25.7,.79]);
      vias.push([a,5,.57],[a,27,.57]);
      box(board,a,4,.56,.095,2.2,.017,m.trace);
      for(const y of [6.75,25.7])for(const sign of [-1,1])
        box(board,a+sign*.49,y,.79,.22,.58,.49,m.tin);
    }
  }
  instances(board,new T.BoxGeometry(.88,.54,.44),m.brass,tiny);
  instances(board,new T.BoxGeometry(.28,.28,.05),m.tin,vias);
  box(board,-4,15.8,1.64,43,9,.08,m.ink);
  print(board,-4,15.8,1.69,43,9,['16 GB   1Rx8   DDR5   5600','SAMPLE  /  SO-DIMM     262'],false,true);
  box(root,0,.72,0,83,1.44,41,m.mask,.35);
  for(const sign of [-1,1]){
    for(let j=0;j<36;j++){
      const x=sign*(.85+j*.86);
      const run=3+1.25*(j%5);
      box(root,x,1.456,11-run/2,.11,.025,run,m.trace);
      box(root,x-sign*.42,1.456,10.6-run,.11,.025,1.17,m.trace).rotation.y=sign*Math.PI/4;
      disc(root,x-sign*.84,1.47,10.18-run,.14,.044,m.tin);
    }
    for(const z of [-16,16]){
      disc(root,sign*38.5,1.51,z,1.97,.17,m.brass);
      disc(root,sign*38.5,1.69,z,1.59,.26,m.steel);
      for(let j=0;j<2;j++)box(root,sign*38.5,1.84,z,2.46,.09,.37,m.dark).rotation.y=.21+j*Math.PI/2;
    }
  }
  print(root,0,1.5,18.76,28,1.56,['DIMM   A1   /   DDR5'],true);
  const mount=group(root,0,4.8,14);
  box(mount,0,-2.37,0,73,1.98,6,m.dark,.2);
  box(mount,0,.02,1,73,3.3,1.5,m.ceramic,.2);
  box(mount,0,1.83,-.43,73,.69,2.45,m.coat,.14);
  box(mount,-1.25,0,-1.34,.78,2.3,3.1,m.ink,.09);
  instances(mount,new T.BoxGeometry(.34,.23,3.4),m.tin,
    pads.slice(0,131).map(([x])=>[x,-.81,2.86]));
  const tabs=[];
  for(const side of [-1,1]){
    const tab=group(root,side*35.47,2.55,-8.8);tabs.push(tab);
    box(tab,0,0,0,2.4,2.2,5,m.matte,.12);
    box(tab,side*.16,1.52,0,.57,3.1,2.18,m.steel,.11);
    box(tab,-side*.72,2.95,0,2.15,.51,1.92,m.tin,.12);
    box(root,side*31.7,2.85,-9.7,3.6,2.82,3,m.dark,.16);
    for(let j=0;j<5;j++)box(root,side*38.7,1.97,5-j*3,2.3,1.1,1.22,m.ceramic,.14);
  }
  function seek(p){
    board.position.y=9*(1-span(p,.13,.49));
    pivot.rotation.x=-Math.PI/2+.41*(1-span(p,.49,.82));
    tabs.forEach((tab,j)=>tab.position.x=(j?1:-1)*(35.47+1.45*(span(p,.59,.74)-span(p,.82,.89))));
  }
  return {root,seek,wide:[0,9,-2,100,-16,52],close:[0,5,1,89,-4,62]};
}
