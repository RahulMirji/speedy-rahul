// Each chapter is one continuous shot. Caption changes never reset the camera.
window.noCreatorPhoto=!SCORE.creatorPhoto;
const stage=import('./studio.js');
async function shot(s){
  const {paint}=await stage;
  const shots=SCORE.visuals, groups=shots.map((v,i)=>SCORE.beats.filter(b=>b.chapter===i));
  let i=s.b.chapter, t=s.t;
  // Continue the first camera move across replay, using consecutive frames.
  const tail=groups.at(-1), end=tail.at(-1), cut=Math.max(end.at+.16,SCORE.duration-.42);
  if(t>=cut && ![shots[0].mode,shots.at(-1).mode].some(m=>['proof','phone'].includes(m))){
    i=0;t-=SCORE.duration;
  }
  const v=shots[i], start=i?groups[i][0].start:0, stop=groups[i].at(-1).end;
  const age=t-start, dt=t-cue(v.cue), p=age/Math.max(.1,stop-start);
  if(v.mode==='proof'||v.mode==='phone'){
    const f=Math.max(0,Math.floor(age*30+.00001));
    if(v.count && f>=v.count)throw Error('Source too short. Extend shot '+(i+1));
    const file=v.count?v.src+'/'+String(f).padStart(5,'0')+'.jpg':v.src;
    if(v.mode==='phone'){
      // Both layers sample the same frame. Only a clipped duplicate of the control moves.
      const h=1038,w=h*v.iw/v.ih,[lx,ly,rw,rh]=v.region;
      const x=lx*w,y=ly*h,bw=rw*w,bh=rh*h;
      const amount=ease((dt+.075)/.27)*(1-ease((age-(stop-start-.24))/.24));
      const target=Math.min(1.75,(w-32)/bw,(h*.70)/bh);
      const zoom=1+amount*(Math.max(1,target)-1);
      const move=(pos,len,limit,pad)=>Math.max(pad,Math.min(limit-pad-len*zoom,pos-len*(zoom-1)/2));
      const left=move(x,bw,w,10),top=move(y,bh,h,h*.06);
      const img=(a,b)=>'<img src="'+esc(file)+'" style="'+pos(a,b,w,h)+'" alt="">';
      const content=img(0,0)+box(left,top,bw,img(-x,-y),
        'overflow:hidden;height:'+bh+'px;transform-origin:0 0;transform:scale('+zoom+');');
      return {html:phone((1080-w-24)/2,406,w+24,h+24,content),ink:false,vignette:'ui'};
    }
    const [x,y]=v.anchor??[.5,.5];
    const crop=portrait(file,{iw:v.iw,ih:v.ih,cx:x*v.iw,cy:y*v.ih,sw:v.iw*(v.width??1)});
    return {html:crop.html,ink:true,vignette:'footage'};
  }
  const canvas=await paint(v,{t,age,dt,p,first:i===0,duration:stop-start,at:cue(v.cue)-start});
  const illustrative=v.illustration ? 'Illustration' : '';
  const tag=illustrative?box(96,1590,888,illustrative,'color:#adbccc;font-size:38px;text-align:center;z-index:199;'):'';
  return {canvas,html:'<span></span>'+tag,ink:true,vignette:'stage'};
}
