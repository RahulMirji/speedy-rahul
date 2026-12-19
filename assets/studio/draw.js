// Each chapter is one continuous shot. Caption changes never reset the camera.
window.noCreatorPhoto=!SCORE.creatorPhoto;
const stage=import('./studio.js');
const wide=SCORE.kit==='youtube-kit',shots=SCORE.visuals;
const groups=shots.map(()=>[]);
for (const beat of SCORE.beats) groups[beat.chapter].push(beat);
async function shot(s){
  const {paint}=await stage;
  let i=s.b.chapter, t=s.t;
  // Continue the first camera move across replay, using consecutive frames.
  const tail=groups.at(-1), end=tail.at(-1), cut=Math.max(end.at+.16,SCORE.duration-.42);
  if(!wide && t>=cut && ![shots[0].mode,shots.at(-1).mode].some(m=>['proof','phone'].includes(m))){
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
      const h=wide?672:1038,w=h*1320/2868,[lx,ly,rw,rh]=v.region;
      // Fit the original recording without stretching. Use the same mapping for the focus.
      const fit=Math.min(w/v.iw,h/v.ih),sw=v.iw*fit,sh=v.ih*fit;
      const ox=(w-sw)/2,oy=(h-sh)/2;
      const x=ox+lx*sw,y=oy+ly*sh,bw=rw*sw,bh=rh*sh;
      const amount=ease((dt+.075)/.27)*(1-ease((age-(stop-start-.24))/.24));
      const target=Math.min(1.75,(w-32)/bw,(h*.70)/bh);
      const zoom=1+amount*(Math.max(1,target)-1);
      const move=(pos,len,limit,pad)=>Math.max(pad,Math.min(limit-pad-len*zoom,pos-len*(zoom-1)/2));
      const left=move(x,bw,w,10),top=move(y,bh,h,h*.06);
      const img=(a,b)=>'<img src="'+esc(file)+'" style="'+pos(a+ox,b+oy,sw,sh)+'" alt="">';
      const content=img(0,0)+box(left,top,bw,img(-x,-y),
        'overflow:hidden;height:'+bh+'px;transform-origin:0 0;transform:scale('+zoom+');');
      if(wide){
        const text=box(808,470,950,esc(v.aside||''),'opacity:'+ease(age/.3)+';','aside',true);
        return {html:phone(423-(w+24)/2,122,w+24,h+24,content)+text,ink:true,vignette:'ui'};
      }
      return {html:phone((1080-w-24)/2,406,w+24,h+24,content),ink:false,vignette:'ui'};
    }
    const [x,y]=v.anchor??[.5,.5];
    if(wide){
      // Default to a readable, uncropped source. Explicit normalized anchors select a detail.
      const maxW=v.aside?990:1752,h=700;
      const k=Math.min(maxW/v.iw,h/v.ih);
      const w=v.width?maxW:k*v.iw,dh=v.width?h:k*v.ih;
      const crop=portrait(file,{iw:v.iw,ih:v.ih,cx:x*v.iw,cy:y*v.ih,sw:v.iw*(v.width??1),
        x:(v.aside?571:960)-w/2,y:470-dh/2,w,h:dh});
      return {html:crop.html+(v.aside?box(1142,470,679,esc(v.aside),'','aside',true):''),ink:true,vignette:'footage'};
    }
    const crop=portrait(file,{iw:v.iw,ih:v.ih,cx:x*v.iw,cy:y*v.ih,sw:v.iw*(v.width??1)});
    return {html:crop.html,ink:true,vignette:'footage'};
  }
  const canvas=await paint(v,{t,age,dt,p,first:i===0,duration:stop-start,at:cue(v.cue)-start});
  const illustrative=!wide && v.illustration ? 'Illustration' : '';
  const tag=illustrative?box(96,1590,888,illustrative,
    'color:#c7d3e2;font-size:38px;text-align:center;z-index:199;'):'';
  return {canvas,html:'<span></span>'+tag,ink:true,vignette:'stage'};
}
