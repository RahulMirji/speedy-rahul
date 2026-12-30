/* ---------- Monolith pipeline, followed by a panning camera ---------- */
const PX={phone:70,kafka:470,flink:1220,train:1800,serve:2440}
function logCells(x,y,w,title,events,t,colFn){
 panel(x,y,w,250,title)
 for(let r=0;r<3;r++){mt('p'+r,x+24,y+92+r*58,17,'#6b6b6b','left',700);for(let i=0;i<10;i++){const cx=x+56+i*54,cy=y+70+r*58;const e=events.find(e=>e.p===r&&e.slot===i&&t>=e.at)
  rr(c,cx,cy,46,44,5,e?colFn(e):'#efece4',e?null:'#dcd8ce',1.2);if(e){mt(String(e.off),cx+23,cy+22,14,'#0f0f0f','center',700)}}}
}
function shotPipe(t){
 const T0=A('b17_0'),Tm=A('b18_0'),Tk=Q('b19_1'),Tf=Q('b19_2'),Tj=Q('b19_3'),Tp=A('b20_0'),Tc=Q('b20_3'),Ts=Q('b20_5')
 const keys=[[T0,0],[Tk-.4,-240],[Tf-.1,-940],[Tp,-1520],[Tc+.2,-1560],[Ts-.4,-2110]]
 let ox=0;for(const [k,v] of keys)ox=mix(ox,v,T2(t,k,.9))
 c.save();c.translate(ox,0)
 iphone(PX.phone,690,300,g=>screenFeed(g,'v4',null,0,t,0,.25))
 const evs=[['skip 1s','v6',RD],['skip 1s','v3',RD],['skip 1s','v4',RD],['watch 2×','v1',CY],['like','v1',CY],['watch 2×','v2',CY]]
 // Events leave the phone, then land in the actions log at fixed offsets.
 const actions=evs.map((e,i)=>({p:i%3,slot:6+Math.floor(i/3),off:1041+i,at:Tk+.15*i,kind:e[2]}))
 const feats=evs.map((e,i)=>({p:i%3,slot:6+Math.floor(i/3),off:2207+i,at:Tf+.12*i,kind:'#ffd36b'}))
 const pre=[...Array(18)].map((_,i)=>({p:i%3,slot:Math.floor(i/3),off:1023+i,at:0,kind:'#d4d0c6'}))
 evs.forEach((e,i)=>token([[370,840+i*0],[440,840],[440,780+(i%3)*58],[526,780+(i%3)*58]],cl((t-T0-.25-i*.3)/.9),e[0],e[2]))
 logCells(PX.kafka,700,620,'KAFKA · USER ACTIONS',[...pre,...actions],t,e=>e.kind)
 logCells(PX.kafka,1010,620,'KAFKA · FEATURES AT RANKING TIME',[...pre.map(e=>({...e,off:e.off+1184})),...feats],t,e=>e.kind)
 if(t>Tk-.5&&t<Tf+2){c.save();c.globalAlpha=T2(t,Tk-.3,.3);logo(c,'kafka',PX.kafka+560,670,44,44,'#171922');c.restore()}
 circuit([[PX.kafka+620,825],[PX.flink-40,825],[PX.flink-40,930],[PX.flink,930]],T2(t,Tf-.2,.5),WIRE)
 circuit([[PX.kafka+620,1135],[PX.flink-40,1135],[PX.flink-40,990],[PX.flink,990]],T2(t,Tf,.5),WIRE)
 unit(PX.flink,870,520,180,{label:'flink joiner',kind:'screen',lw:180,screen:(x,y,w,h)=>{
  mt('JOIN ON request_id',x+8,y+26,19,'#8b8b8b','left',700)
  const m=Math.floor(cl((t-Tj)/1.4)*6);for(let i=0;i<Math.min(4,m);i++){mt('7f3a'+i+'  ✓ matched',x+8,y+60+i*28,20,CY,'left',700)}}})
 if(t>Tf-.3&&t<Tp+1){c.save();c.globalAlpha=T2(t,Tf-.2,.3);logo(c,'apache-flink',PX.flink+260,815,150,58);c.restore()}
 circuit([[PX.flink+460,960],[PX.train,960]],T2(t,Tp,.5),WIRE)
 for(let i=0;i<3;i++)token([[PX.flink+460,960],[PX.train,960]],cl((t-Tp-.2-i*.35)/.7),'example',CY)
 // Training parameter server: 40 cells, 7 change.
 panel(PX.train,760,520,420,'TRAINING PS · PARAMETERS')
 const touched=new Set([3,9,14,22,27,31,36])
 for(let i=0;i<40;i++){const x=PX.train+40+(i%8)*58,y=840+Math.floor(i/8)*60,on=touched.has(i)&&t>Tp+.6+(i%5)*.1;rr(c,x,y,44,44,6,on?CY:'#efece4',on?null:'#dcd8ce',1.2)}
 if(t>Q('b20_2')){mt('every few minutes',PX.train+260,1210,22,DIM,'center',600);odo(Math.min(3,1+cl((t-Q('b20_2'))/2.4)*2),PX.train+260,1260,40,INK,'center',0,' min')}
 if(t>Tc){mt('7 of 40 changed',PX.train+500,800,20,CY,'right',700)}
 circuit([[PX.train+520,960],[PX.serve,960]],T2(t,Q('b20_4'),.5),WIRE)
 token([[PX.train+520,960],[PX.serve,960]],cl((t-Q('b20_4')-.3)/.8),'Δ 7 params',CY)
 rackFrame(PX.serve,760,420,[{h:66,label:'serving ps',kind:'bays'},{h:66,label:'serving ps',kind:'bays'},{h:66,label:'ranking',kind:'vent',port:true},{h:66,label:'feed api',kind:'bays'}],'SERVES YOUR FEED')
 c.restore()
 DOCQ.push(['monoSync',Tm+.05,A('b19_0')-.1]);EVI='BYTEDANCE MONOLITH PAPER · NOT CONFIRMED FOR TIKTOK'
}
