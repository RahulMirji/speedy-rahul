// Deterministic canvas overlay. Time is relative to the spoken click in seconds.
// Instagram counts for 45 frame intervals at 30 fps. The final value is a goal.
window.CreatorCards=(()=>{
 const unit=n=>Math.min(1,Math.max(0,n)),smooth=n=>(n=unit(n),n*n*(3-2*n)),back=n=>(n=unit(n)-1,1+2.55*n*n*n+1.55*n*n);
 const count=t=>t<-.20+1e-7?15:t>=1.30-1e-7?100:Math.max(16,Math.min(99,Math.round(15+85*smooth((t+.20)/1.5))));
 function paint(c,kind,t,pic,opt={}){
  const yt=kind==='youtube',exit=yt?.72:1.66,start=yt?-1.31:-.70;
  if(t<=start||t>=exit+.27)return false;
  const into=(t-start)/.39,leave=smooth((t-exit)/.27),pop=back(into)*(1-leave);
  const click=Math.exp(-Math.pow((t+.02)/.066,2)),x=yt?960:540,y=yt?(opt.y??724):(opt.y??1120);
  const W=yt?950:792,H=yt?140:414,scale=(.8+.2*pop)*(yt?1:1.19);
  const buttonY=H-71,following=t>=3/30-1e-7; // Keep Follow blue through pointer contact.
  c.save();c.globalAlpha*=Math.min(1,Math.max(0,into*2))*(1-leave);
  c.translate(x,y+(1-pop)*(yt?36:195));c.scale(scale,scale);c.translate(-W/2,-H/2)
  function block(x,y,w,h,r,col,edge){
    c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();if(edge){c.lineWidth=2;c.strokeStyle=edge;c.stroke()}
  }
  function label(s,x,y,size=22,weight=500,fill='#101115',align='left',italic=false){
    c.fillStyle=fill;c.font=(italic?'italic ':'')+weight+' '+size+'px Jakarta,Arial,sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y);return c.measureText(s).width
  }
  function avatar(x,y,r){
    c.save();c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.clip()
    if(pic?.naturalWidth){const d=Math.min(pic.naturalWidth,pic.naturalHeight);c.drawImage(pic,(pic.naturalWidth-d)/2,(pic.naturalHeight-d)/2,d,d,x-r,y-r,r*2,r*2)}
    else {block(x-r,y-r,2*r,2*r,r,'#ebeeff');label('RM',x,y,r*.72,800,'#233569','center')}
    c.restore()
  }
  c.shadowColor='#0c1b3740';c.shadowBlur=48;c.shadowOffsetY=18;
  block(0,0,W,H,yt?12:23,'white',yt?'#e9ebef':'#dedfe4');c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0;
  if(yt){
    avatar(92,70,47);label('Rahul Mirji',170,69,51,800,'#121214','left',true)
    c.save();c.translate(750,70);c.scale(1-click*.10,1-click*.10)
    block(-144,-35,288,70,10,t<0?'#f62f2c':'#eceef2');label(t<0?'Subscribe':'Subscribed',0,69-70,39,800,t<0?'white':'#171a21','center');c.restore()
  }else{
    avatar(125,127,93);label('rahul_mirji.ai',245,50,34,800);label('Rahul Mirji',245,87,22)
    function stat(v,s,x,g=false){let w=label(v,x,128,21,800,g?'#108c62':'#151519');label(s,x+w+6,128,21)}
    stat('44','posts',245);stat(count(t)+'K','followers',387,true);stat('58','following',601);
    label('Education',245,171,20,500,'#69727e')
    ;['🖥️ Help vibe coders build Efficiently with AI.','🚀 Vibe Code like an Engineer.','📍 Bengaluru.'].forEach((s,i)=>label(s,245,201+i*30,19.6,500))
    block(403,buttonY-40,357,80,19,'#edf0f4');label('Message',581,buttonY,27,800,'#101115','center')
    c.save();c.translate(210,buttonY);c.scale(1-.065*click,1-.065*click);block(-178,-40,356,80,19,following?'#edf0f4':'#1876fa');label(following?'✓  Following':'Follow',0,0,27,800,following?'#101115':'white','center');c.restore()
  }
  let bx=yt?815:306,by=yt?77:buttonY+11;
  if(t>=0&&t<.4){c.save();c.globalAlpha*=1-t/.4;c.strokeStyle=yt?'#ff6c60':'#479bfe';c.lineWidth=4;c.beginPath();c.arc(bx,by,12+54*smooth(t/.4),0,Math.PI*2);c.stroke();c.restore()}
  c.save();c.globalAlpha*=smooth((t+.68)/.16)*(1-smooth((t-.18)/.26));const r=1-smooth((t+.62)/.55)+smooth((t-.16)/.32)
  c.translate(bx+86*r,by+66*r);c.scale(1-click*.22,1-click*.22);c.rotate(-.21)
  c.fillStyle='black';c.strokeStyle='white';c.lineWidth=2.6;c.lineJoin='round';const ptr=new Path2D('M0 0L3 37L12 28L21 46L29 42L20 24L34 24Z');c.stroke(ptr);c.fill(ptr);c.restore();c.restore();return true
 }
 return {paint,count}
})();
