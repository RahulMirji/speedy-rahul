import {bench,span} from './workbench-v1.js';

// Front service view of an illustrative 1U server. All lengths in mm.
export function build(ctx,{bay=5}={}){
  if(!Number.isInteger(bay)||bay<1||bay>8)throw Error('Choose bay 1 to 8');
  const {T,root,m,group,box,screw,disc,instances,print,grain}=bench(ctx);
  grain(m.steel,.22,8);
  m.steel.roughness=.64;
  const body=group(root,0,6,0);
  box(body,0,1,-379,438,2,758,m.steel,.65);
  box(body,0,21,-757,438,40,2,m.coat);
  for(const side of [-1,1]){
    box(body,side*218,21,-379,2,40,758,m.steel);
    box(body,side*227,21,-382,12,30,745,m.coat,1);
    box(body,side*229.5,21,-4,23,42,8,m.steel,1.5);
    // A rail has empty holes between its crosspieces.
    for(const x of [221,240])box(root,side*x,71,-12,6,142,6,m.coat,.64);
    for(let j=0;j<10;j++)box(root,side*230.5,6+j*14,-12,14,6,6,m.coat,.35);
    for(const y of [8,34])screw(body,side*230,y,.8,3.2);
    box(root,side*230,3,-35,37,6,73,m.dark,1.2);
  }
  // Thin lid around a perforated opening. Individual slats cast into the recess.
  box(body,0,41.8,-474,438,2,568,m.steel,.65);
  box(body,0,41.8,-17,438,2,34,m.steel,.65);
  for(const sign of [-1,1])box(body,sign*206,41.8,-112,26,2,156,m.steel);
  box(body,0,32,-112,390,1,166,m.matte);
  instances(body,new T.BoxGeometry(2,2,156),m.steel,
    Array.from({length:78},(_,i)=>[-192.5+i*5,41.8,-112]));
  instances(body,new T.BoxGeometry(386,2,2),m.steel,
    Array.from({length:16},(_,i)=>[0,41.8,-37-i*10]));
  print(body,-123,42.84,-16,126,22,['1U   /   08   SAS','LAB    REV  02'],true,true);
  const x0=-118;
  box(body,0,21,-137,325,35,2,m.matte);
  for(const x of [-194,194]){
    box(body,x,21,-9,48,38,11,m.matte,.6);
    const ribs=[];
    for(let i=0;i<22;i++)ribs.push([x+i*2-21,21,-2]);
    instances(body,new T.BoxGeometry(.82,34,2),m.coat,ribs);
    for(let y=6;y<38;y+=4)box(body,x,y,-2,44,.73,2,m.coat);
  }
  for(let i=0;i<=4;i++)box(body,x0-39+i*78,21,-66,2,39,132,m.steel,.34);
  box(body,0,21.25,-66,314,1.5,132,m.steel);
  const trays=[];
  for(let i=0;i<8;i++){
    const x=x0+(i%4)*78,y=i<4?11.3:31.5;
    const tray=group(body,x,y,0);tray.name='bay '+(i+1);
    box(tray,0,0,-61,74,16,117,m.steel,.95);
    box(tray,0,0,-2,75,17,6,m.dark,.72);
    box(tray,0,0,1,71,14,2,m.matte,.7);
    print(tray,-5,8.1,-52,51,40,['SAS     /    SSD','SAMPLE   0'+(i+1),'2.5 IN   12G'],true,true);
    box(tray,0,8.12,-90,54,.24,12,m.dark,.12);
    for(const sign of [-1,1])for(const z of [-16,-109])
      disc(tray,sign*31,8.14,z,1.82,.54,m.coat);
    const handle=group(tray,-33,0,3);
    for(const sign of [-1,1])box(handle,26,sign*5.6,0,55,1.85,3,m.coat,.45);
    for(let j=0;j<17;j++)box(handle,j*3.24,0,0,.94,10,1.18,m.steel,.18);
    box(handle,51,0,.5,5,13,4,m.coat,.54);
    box(tray,26,0,3,8,11,3,m.steel,.75);
    print(tray,26,0,4.56,7,5,['0'+(i+1)]);
    disc(tray,33,2.5,2,1.03,1,m.gold,true);
    const led=disc(tray,33,-2.5,2,1.11,1,m.trace,true);
    const signal=m.trace.clone();signal.emissive.set('#36e986');led.material=signal;led.position.z=3.75;
    for(const sign of [-1,1])for(let j=0;j<3;j++)
      box(tray,sign*36,8.14,-24-j*37,1.55,.34,6,m.dark);
    trays.push({tray,handle,signal});
  }
  function seek(p){
    const selected=trays[bay-1];
    selected.handle.rotation.y=-1.02*span(p,.34,.52);
    selected.tray.position.z=85*span(p,.52,.85);
    selected.signal.emissiveIntensity=1-span(p,.34,.38);
  }
  return {root,seek,trays,wide:[0,58,-105,650,13,19],
    close:[trays[bay-1].tray.position.x,32,52,221,13,22]};
}
