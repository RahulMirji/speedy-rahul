function shotNext(t){
 const s=Q('b21_2')
 iphone(60,700,360,g=>screenFeed(g,'v5',null,0,t,0,.9))
 circuit([[420,900],[460,900]],T2(t,s-.3,.4),WIRE);token([[420,900],[460,900]],cl((t-s)/.5),'GET next 10')
 const rows=NEXT.map((id,i)=>({id,pos:i,alpha:cl((t-s-.4-i*.08)/.25),hot:t>Q('b21_4')&&id!=='v6'&&FEEDV[id]&&['v9','v12','v11','v2'].includes(id)?'top':''}))
 listPanel(460,640,580,rows,t,'NEXT LIST · VIDEO 9 OF 10',{rh:76})
 if(t>Q('b21_4'))mt('4 of 10 are dogs',750,1560,24,CY,'center')
 EVI='PROPOSED DESIGN'
}
function shotCrash(t){
 const crash=Q('b22_2'),dead=612,back=Q('b24_3')
 panel(60,620,960,560,'TRAINING PARAMETER SERVERS · 1,000 SHARDS')
 for(let i=0;i<1000;i++){const x=84+(i%25)*37.2,y=690+Math.floor(i/25)*12,isDead=i===dead&&t>crash&&t<back+.3
  c.fillStyle=isDead?'#3a0d14':'#303034';c.fillRect(x,y,33,10);c.fillStyle='#45454a';c.fillRect(x,y,33,1);c.fillStyle='#151517';for(let j=0;j<5;j++)c.fillRect(x+3+j*4,y+3,2,4);c.fillStyle=isDead?(Math.floor(t*6)%2?'#ff2a4a':'#5a0d18'):(((i*37+Math.floor(t*3))%97)?LEDG:'#ffffff');c.fillRect(x+26,y+3,4,4)}
 if(t>crash&&t<back+.3){const x=84+(dead%25)*37.2,y=690+Math.floor(dead/25)*12;c.save();c.strokeStyle=RD;c.lineWidth=2.4;c.beginPath();c.arc(x+16,y+4,22+4*Math.sin(t*9),0,tau);c.stroke();c.restore();mt('shard 612 down',x+60,y-26,22,RD,'left',700)}
 // Snapshot timeline.
 const k=T2(t,A('b23_0')+.2,.5)
 if(k>0){c.save();c.globalAlpha=k;panel(60,1210,960,230,'SNAPSHOT TIMELINE · SHARD 612')
  const x0=110,x1=970,y=1340;c.fillStyle='#3a3a3a';c.fillRect(x0,y,x1-x0,3)
  for(const [f,s] of [[0,'MON 00:00'],[.5,'TUE 00:00'],[1,'WED 00:00']]){const x=mix(x0,x1,f);c.fillStyle='#777';c.fillRect(x,y-10,2,23);mt(s,x,y+36,16,'#8a8a8a','center',700)}
  const snap=mix(x0,x1,.5),cr=mix(x0,x1,.5+.45*.9);rr(c,snap-34,y-58,68,36,6,'#fff',CY,2);mt('SNAP',snap,y-40,16,CY,'center',700)
  if(t>crash){c.fillStyle=RD;c.fillRect(cr-1.5,y-26,3,52);mt('CRASH 21:40',cr,y-40,16,RD,'center',700)}
  const lost=T2(t,Q('b23_3'),.6);if(lost>0){c.save();c.globalAlpha=.85*lost;c.fillStyle='#ff2a4a33';c.fillRect(snap,y-14,(cr-snap),31);c.restore();mt('lost: updates since the snapshot',(snap+cr)/2,y+70,18,RD,'center',700)}
  c.restore()}
 DOCQ.push(['monoSnap',A('b23_0')+.05,Q('b23_3')-.25])
 if(t>A('b24_0')){const k2=T2(t,A('b24_0'),.4);c.save();c.globalAlpha=k2;c.fillStyle='#f7f4edf4';c.fillRect(60,1210,960,380)
  mt('1,000 SERVERS · 0.01% FAIL PER DAY · 15M DAILY USERS',540,1250,19,DIM,'center',700)
  odo(15000*T2(t,Q('b24_1')-.1,.9),540,1360,120,INK,'center',0,'')
  mt('users lose a day of learning',540,1450,24,DIM,'center',600)
  if(t>Q('b24_2'))mt('every 10 days',540,1500,30,RD,'center',700)
  if(t>Q('b24_4'))mt('judged acceptable in the paper',540,1550,22,CY,'center',700)
  c.restore()}
 EVI='MONOLITH PAPER · ILLUSTRATIVE CALCULATION'
}
