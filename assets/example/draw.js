// One order. No presenter, clocks, random positions, global mutable state or CSS transitions.
const milk='media/milk.jpg',logo='media/blinkit-app-icon.png', key='ck_42', order='BK1042';
const icon=(p,size=44,c='currentColor')=>'<svg width="'+size+'" height="'+size+'" fill="none" viewBox="0 0 24 24" stroke="'+c+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+p+'"/></svg>';
const tick='M4 12l5 5L20 6',wifi='M2 8Q12 0 22 8M5 12q7-6 14 0M9 16q3-3 6 0M12 20h.01';
const fingerprint=tag=>'<span style="font:400 46px Plex;letter-spacing:-1.5px;color:var(--blue)">'+esc(tag)+'</span>';
const mark=(yes,size=88)=>'<div style="display:grid;place-items:center;background:'+(yes?'#18863e':'#fff0eb')+';color:'+(yes?'white':'#d35635')+';width:'+size+'px;height:'+size+'px;border-radius:50%">'+icon(yes?tick:'M6 6l12 12M6 18L18 6',size*.63)+'</div>';
const row=(x,y,w,a,b,sz=32,style='')=>box(x,y,w,'<span>'+a+'</span><span>'+b+'</span>','display:flex;align-items:center;justify-content:space-between;font-size:'+sz+'px;'+style);
const glassHead=(lost=false)=>row(34,19,472,'9:41','<span style="display:flex;gap:12px;align-items:center">'+icon(lost?'M4 4l16 16M4 9l2-2M8 15l3-2M12 19h.01M14 5q4 0 7 3':wifi,27,lost?'#cd3b23':'#111')+'<i style="display:block;width:39px;height:17px;border-radius:5px;border:3px solid #14151a;background:linear-gradient(90deg,#111 76%,white 76%)"></i></span>',24,'font-weight:800')+box(259,20,22,'','height:22px;background:#0b0f12;border-radius:50%');
const milkRow=()=>box(29,229,482,htmlImg(milk,118,'border-radius:15px;border:1px solid #ddd')+'<div style="font-size:28px;line-height:1.45;letter-spacing:-.6px"><b>Amul Taaza Milk</b><br><span style="font-size:25px;color:#6a6e79">500 ml</span></div><b style="margin-left:auto;font-size:28px">₹80</b>','display:flex;gap:16px;align-items:center');
function checkout(s,success=false){
  const t=s.t, a=cue('pay'), r=cue('again'), paid=t>=a, second=t>=r, offline=t>cue('lost')&&t<r, fail=t>=a+.26&&!second;
  const press=at=>Math.exp(-(((t-at)/.075)**2)),touch=press(a)+press(r), k=s.p(cue('confirmed')-.17,.34);
  let content=glassHead(!success&&offline);
  if(success){
    content+=row(32,87,476,'Order confirmation',htmlImg(logo,62,'border-radius:15px'),32,'font-weight:800')+
      box(196,211,148,(k>=.5?mark(true,148):'<div style="height:148px;border-radius:50%;border:13px solid #d9ebde;border-top-color:#168238;transform:rotate('+Math.round(415*(t-cue("confirmed")))+'deg)"></div>'),'transform:scale('+(1+.068*Math.sin(k*Math.PI))+')')+
      box(15,400,510,'<b>'+(k>=.5?'Order placed!':'Checking payment')+'</b><div style="margin-top:16px;color:#707581;font-size:30px">'+(k>=.5?'Payment confirmed':'Waiting for confirmation…')+'</div>','text-align:center;font-size:48px;letter-spacing:-1.6px')+
      box(216,620,150,htmlImg(milk,120))+row(37,793,468,'Order ID','<b>'+order+'</b>',34)+row(37,864,468,k>=.5?'Total paid':'Grand total','<b>₹84</b>',34)+
      box(30,958,480,k>=.5?'Track order':'Processing…','background:'+(k>=.5?'#168238':'#606c72')+';border-radius:19px;padding:26px;color:white;text-align:center;font-size:34px;font-weight:800');
  }else{
    const cta=second?'Checking…':fail?'Retry payment':paid?'Paying…':'Pay';
    content+=row(26,88,486,icon('M20 12H4m6-6-6 6 6 6',38)+'<span style="position:relative;top:-6px;margin-left:12px">Checkout</span>',htmlImg(logo,59,'border-radius:15px'),35,'font-weight:800')+
      box(29,176,482,'Delivery in 12 minutes','font-size:30px;font-weight:800')+milkRow()+
      box(0,391,540,'','height:15px;background:#f2f4f7')+box(31,439,460,'Bill details','font-size:32px;font-weight:800')+
      row(31,510,478,'Items total','₹80',28)+row(31,564,478,'Handling charge','₹4',28)+row(31,618,478,'Delivery fee','<b style="color:#168238">FREE</b>',28)+
      row(31,691,478,'Grand total','₹84',33,'border-top:2px dashed #cacdd3;padding-top:20px;font-weight:800')+
      '<div style="position:absolute;inset:0;transform:scale('+(1+.105*s.p(cue('pay')-.56,.45))+');transform-origin:50% 100%">'+box(28,810,484,fail?'Connection lost. Try again.':second?'Checking your order…':'Deliver to Home','font-size:29px;letter-spacing:-.6px;border-radius:16px;padding:22px;background:'+(fail?'#ffede8;color:#c33218':second?'#ecf6ed;color:#19783b':'#f4f5f8;color:#222')+';font-weight:800')+
      row(25,948,490,'₹84',cta+' ›',32,'color:white;font-weight:800;letter-spacing:-1px;background:#128333;border-radius:19px;padding:29px;transform:scale('+(1-.045*touch)+')');
    for(const at of [a,r]){
      const p=s.p(at-.09,.32);
      if(p>0&&p<1)content+=box(422-63*p,999-63*p,126*p,'','border-radius:50%;background:#ffffff42;border:5px solid #fff;opacity:'+(1-p)+';height:'+126*p+'px')
    }
  }
  const dock=success?0:s.p(cue('lost')-.6,.47);
  return phone(258-185*dock,532,564,1134,content+(success?'':'</div>'));
}
function attempts(s){
  const u=s.p(cue('each',0)-.43,.54), dim=s.p(cue('id')-.22,.44), start=cue('pay'), retry=cue('again');
  const fade=1-s.p(cue('each',0)-.55,.24), dock=s.p(cue('lost')-.6,.47);
  let h=fade>0?'<div style="opacity:'+fade+'">'+checkout(s)+'</div>':'';
  if(dock>0&&fade>0){
    const down=s.t>=cue('lost')&&s.t<retry;
    const state=s.t>=retry?'Restored':s.t>=start+.26?'Reply lost':down?'Unstable':'Online';
    h+=box(672,694,330,'<div style="font-size:36px;margin-bottom:12px;color:#555963">Connection</div><b style="font-size:49px;color:'+(down?'#a9402b':'#307343')+'">'+state+'</b>','text-align:center;opacity:'+fade*dock+';transform:translateY('+10*(1-dock)+'px)','',true);

  }
  for(let i=0;i<2;i++){
    const time=i?retry:start,p=s.p(time,.29);
    if(s.t<time) continue;
    const y=lerp(963+i*258+(1-p)*102,590+i*436,u);
    const x=lerp(837,540,u), scale=lerp(.38,1,u);
    const top=lerp(0,i?-40:46,dim);
    let body=row(39,28,784,i?'02   RETRY':'01   FIRST TRY',i?'Same checkout':'Reply lost',28,'font-weight:800;color:'+(i?'var(--blue)':'#b65735'))+
      box(39,105,770,'<span style="color:var(--accent)">POST</span>  /orders','font:600 42px Plex;opacity:'+(1-dim))+
      box(39,178,770,'amount = ₹84     ·     1 × milk','font:34px Plex;color:var(--muted);opacity:'+(1-dim))+
      row(28,lerp(254,115,dim),800,'Checkout key','<b style="font:600 50px Plex">'+key+'</b>',40,'color:var(--blue);padding:18px 11px;letter-spacing:-1px');
    if(u<.2)body=box(0,0,854,'<b>'+(i?'02 &nbsp; RETRY':'01 &nbsp; PAY')+'</b><div style="margin-top:37px;font:76px Plex;color:var(--blue)">'+key+'</div>','font-size:75px;text-align:center;padding:70px 0');
    h+=box(x-430,y+top,860,body,'height:'+lerp(386,266,dim)+'px;transform-origin:center top;transform:scale('+scale+');opacity:'+Math.min(1,.15+p*2.5),'',true);
  }
  if(dim>.08)h+=receipt('Matching keys','2 of 2',dim);
  return {html:h,value:s.t>=retry?'02':s.t>=start?'01':'00',unit:s.t>=start&&s.t<retry?'request':'requests'}
}
function lookup(s){
  const find=s.p(cue('retry')-.1,.49), show=s.p(cue('result')-.14,.31), back=s.p(cue('avoid')-.31,.54), one=s.p(cue('once')-.28,.37);
  let h='';
  for(let i=0;i<2;i++){
    const x=82+490*i;
    h+=box(x,577,426,'<div style="font-size:27px;margin-bottom:32px;letter-spacing:2px;color:var(--muted)">'+(i?'02   RETRY':'01   FIRST TRY')+'</div>'+fingerprint(key),'text-align:center;padding:32px 20px 46px','',true);
    h+=route([x+213,781],[x+213,938],i?find:1,'var(--blue)');
  }
  const data=row(38,34,836,'<b style="font-size:34px;letter-spacing:-.6px">Saved orders</b>','1 row',28,'color:var(--muted)')+
    row(38,126,830,'CHECKOUT KEY','ORDER ID',30,'font-family:Plex;color:var(--muted)')+
    row(24,196,860,'<b>'+key+'</b>','<b style="opacity:'+show+'">'+order+'</b>',55,'font-family:Plex;letter-spacing:-1px;padding:28px 14px;color:var(--accent);transform:scale('+(1+.02*Math.sin(Math.PI*show))+')');
  h+=box(84,938,912,data,'height:355px','',true);
  if(show>.1)for(let i=0;i<2;i++){
    const p=i?back:show;
    if(p>0)h+=box(84+i*489,1372-55*(1-p),420,'<span style="color:var(--muted);font-size:27px">'+(i?'RETRY':'FIRST')+'</span><b class="mono">'+order+'</b>','display:flex;align-items:baseline;justify-content:center;gap:24px;opacity:'+p+';font-size:44px;','',true)
  }
  h+=receipt('Two requests','one order',one);
  return {html:h,value:'01',unit:'saved order'}
}
function store(s){
  const p=s.p(cue('dispatch')-.08,.36), feed=s.p(cue('ticket')-.34,.66);
  let h=p<1?'<div style="position:absolute;inset:0;clip-path:inset(0 0 '+100*p+'% 0)">'+checkout(s,true)+'</div>':'';
  if(p>0){
    let ticket=box(0,0,742,'<b>blinkit</b><span style="float:right;color:#555;font:32px Plex">STORE   01</span>','font-size:48px;letter-spacing:-2px;border-bottom:3px dashed #bdbbb4;padding:40px 45px 32px')+
      box(46,172,651,'<div style="font-size:29px;letter-spacing:2px">PICK LIST &nbsp; / &nbsp; 01</div><b style="font:600 84px Plex">'+order+'</b>','line-height:1.4')+
      box(48,374,644,htmlImg(milk,162)+'<div style="font-size:34px"><b>Amul Taaza Milk</b><br><span style="color:#646666;font-size:30px">500 ml &nbsp; · &nbsp; 1 unit</span></div>','display:flex;align-items:center;gap:33px;border-top:3px dashed #bbb;padding-top:34px')+
      box(56,650,630,'','height:90px;background:repeating-linear-gradient(90deg,#111 0 3px,white 3px 11px,#111 11px 20px,white 20px 28px,#111 28px 30px,white 30px 34px,#111 34px 39px,white 39px 43px)')+
      row(49,790,643,'PAID  ₹84','01 / 01',32,'font-family:Plex');
    const body=box(55,126,744,ticket,'height:875px;background:#fff;color:#161618;box-shadow:0 22px 32px #0002;transform:translateY('+(-890*(1-feed))+'px);border:1px solid #ddd')+
      box(0,0,854,'<div style="height:18px;background:#0f1113;border-radius:10px;position:absolute;bottom:13px;left:40px;width:774px"></div>'+row(46,35,755,'Store queue','<b style="color:#8cf3b5">● &nbsp; ONLINE</b>',30,'color:#f4f5f6;letter-spacing:1px'),'height:148px;border-radius:30px;background:linear-gradient(180deg,#545a5a,#2a2d32 20%,#25292c 85%,#080b0f);border:3px solid #575e61');
    h+=box(113,457,854,body,'overflow:hidden;height:1050px;clip-path:inset('+Math.max(0,1920*(1-p)-457)+'px 0 0);transform:translateY('+(1-p)*75+'px)')+receipt('Picking queue','1 order',feed)
  }
  return {html:h,value:'01',unit:'order'}
}
function shot(s){
  if(s.b.chapter<2)return attempts(s);
  if(s.b.chapter===2)return lookup(s);
  return store(s);
}
