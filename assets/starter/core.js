// All geometry is in 1080 × 1920 design pixels. Only seekFrame advances time.
const root=document.getElementById("canvas"), byId=new Map(SCORE.beats.map(b=>[b.id,b]));
const esc=v=>String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const clamp=x=>Math.min(1,Math.max(0,x)), ease=x=>{x=clamp(x);return x*x*(3-2*x)}, out=x=>1-(1-clamp(x))**3;
const lerp=(a,b,k)=>a+(b-a)*k;
const pos=(x,y,w,h)=>'position:absolute;left:'+x+'px;top:'+y+'px;width:'+w+'px;'+(h==null?'':'height:'+h+'px;');
const box=(x,y,w,html,style='',cls='',guard=false)=>'<div class="'+cls+'" '+(guard?'data-guard':'')+' style="'+pos(x,y,w)+style+'">'+html+'</div>';
const htmlImg=(src,size,style='')=>'<img src="'+esc(src)+'" width="'+size+'" height="'+size+'" style="object-fit:contain;'+style+'" alt="">';
const cue=(id,index)=>{const b=byId.get(id);if(!b)throw Error('Missing beat '+id);return index==null?b.at:b.words[index].start};
// Place a centered, aspect-preserving crop. Source anchors are in original image pixels.
function portrait(src,{iw=1920,ih=1080,cx=iw/2,cy=ih/2,sw=iw,x=0,y=0,w=1080,h=1920}={}){
  if(![x,y,w,h,iw,ih,sw,cx,cy].every(Number.isFinite)||Math.min(w,h,iw,ih,sw)<=0||x<0||y<0||x+w>1080||y+h>1920)
    throw Error('Invalid portrait frame or source dimensions');
  const width=Math.min(iw,sw,ih*w/h),height=width*h/w,scale=w/width;
  const sx=Math.min(iw-width,Math.max(0,cx-width/2)),sy=Math.min(ih-height,Math.max(0,cy-height/2));
  return {
    html:box(x,y,w,'<img alt="" data-source="'+iw+'x'+ih+'" src="'+esc(src)+'" style="'+pos(-sx*scale,-sy*scale,iw*scale,ih*scale)+'">','height:'+h+'px;overflow:hidden;'),
    point:(px,py)=>[x+(px-sx)*scale,y+(py-sy)*scale],
    source:[sx,sy,width,height]
  };
}
// Place only the selected component inside this layer. Keep status bars and navigation as siblings.
function detail(x,y,w,h,content,{zoom=1,fx=.5,fy=.5}={}){
  if(![x,y,w,h,zoom,fx,fy].every(Number.isFinite)||Math.min(w,h)<=0||zoom<1)throw Error('Invalid detail focus');
  return box(x,y,w,content,'height:'+h+'px;transform:scale('+zoom+');transform-origin:'+clamp(fx)*100+'% '+clamp(fy)*100+'%;z-index:3');
}
function phone(x,y,w,h,content,{zoom=1,fx=.5,fy=.5}={}){
  if(w>=h||zoom<1)throw Error('Use portrait dimensions and a valid inner focus');
  const dx=(1-zoom)*(w-24)*clamp(fx),dy=(1-zoom)*(h-24)*clamp(fy);
  return '<div class="shell" data-guard style="'+pos(x,y,w,h)+'"><div class="glass"><div class="inside" style="transform:translate('+dx+'px,'+dy+'px) scale('+zoom+')">'+content+'</div></div></div>';
}
function route(a,b,p,color,curve=0,token=''){
  const x=lerp(a[0],b[0],p), y=lerp(a[1],b[1],p)-curve*4*p*(1-p);
  const d='M '+a.join(' ')+' Q '+(a[0]+b[0])/2+' '+((a[1]+b[1])/2-2*curve)+' '+b.join(' ');
  return '<svg width="1080" height="1920" style="position:absolute;inset:0"><path d="'+d+'" stroke="var(--line)" stroke-width="5" fill="none" stroke-dasharray="11 11"/><path d="'+d+'" stroke="'+color+'" stroke-width="6" pathLength="1" stroke-dasharray="'+p+' 1" fill="none" stroke-linecap="round"/></svg>'+box(x,y,1,token||'<div style="width:25px;height:25px;border-radius:50%;background:'+color+'"></div>','width:max-content;transform:translate(-50%,-50%)');
}
// Use the scene's quiet space. Let spacing and weight carry the hierarchy.
function receipt(title,value,p=1){
  const label='<span style="font-weight:500;font-size:48px">'+esc(title)+'</span>';
  const result='<b style="font-weight:800;font-size:64px">'+esc(value)+'</b>';
  return box(76,1530,928,label+result,
    'z-index:199;display:flex;align-items:baseline;justify-content:center;gap:24px;letter-spacing:-.032em;white-space:nowrap;line-height:1.2;color:var(--fg);opacity:'+p+';transform:translateY('+(1-p)*10+'px);','annotation',true)
}
function follow(progress,action='Follow',profile='media/profile.png',y=1450){
  const pressed=progress>.54;
  const scale=1-.055*Math.exp(-(((progress-.5)/.085)**2));
  const word=pressed?(action==='Follow'?'Following':'Subscribed'):esc(action);
  const picture=window.noCreatorPhoto?'':htmlImg(profile,96,'object-fit:cover;border-radius:50%;flex:none');
  const handle='<b style="font-weight:800">rahul_mirji.ai</b>';
  const response='<span style="display:inline-block;width:265px;margin-left:12px;text-align:center;font-weight:600;color:'+(pressed?'var(--fg)':'var(--blue)')+';transform:scale('+scale+')">'+word+'</span>';
  return box(76,y,928,picture+handle+response,
    'display:flex;align-items:center;justify-content:center;gap:26px;z-index:199;font-size:49px;letter-spacing:-.032em;color:var(--fg);','invitation',true)
}
function invitation(b,t){
  if(b.follow!==true)return '';
  const progress=clamp(.54+(t-b.at)/.34);
  const alpha=Math.min(ease((t-b.start+.02)/.12),ease((b.end-t)/.12));
  return '<div style="position:absolute;inset:0;z-index:199;opacity:'+alpha+'">'+
    follow(progress,'Follow','media/profile.png',b.followY??1450)+'</div>';
}
function caption(s){
  const {b,t}=s, q=b.focus, i=q?b.cap.indexOf(q):-1;
  const words=b.cap.trim().split(/\s+/);
  const map=b.capWords??(words.length===b.words.length?words.map((_,j)=>j):null);
  const a=i<0?-1:b.cap.slice(0,i).trim().split(/\s+/).filter(Boolean).length;
  const end=a<0?-1:a+q.trim().split(/\s+/).length;
  const reveal=j=>!map||b.reveal===false||j===0?1:ease((t-b.words[map[j]].start+.052)/.102);
  let html=words.map((word,j)=>{
    const k=reveal(j);
    const open=j===a?'<b class="selection"><i aria-hidden="true" style="opacity:'+k+'"></i>':'';
    const close=j===end-1?'</b>':'';
    return open+'<span class="spoken" style="opacity:'+k+';transform:translateY('+(1-k)*6+'px)">'+esc(word)+'</span>'+close;
  }).join(' ');
  return '<div class="caption'+(b.hero?' hero':'')+(words.length>=5?' balance':'')+'" data-guard data-timed><div>'+html+'</div></div>';
}
function fitCaption(){
  const row=root.querySelector('.caption[data-timed]>div');
  if(!row)return;
  const cap=row.parentElement;
  let size=parseFloat(getComputedStyle(cap).fontSize);
  const overflows=()=>row.offsetHeight>Math.ceil(2*size*1.33)||row.scrollWidth>row.clientWidth;
  if(overflows())cap.classList.remove('balance');
  while(overflows()&&size>44){
    size-=2;
    cap.style.fontSize=size+'px';
  }
  if(overflows())throw Error('Break this caption into shorter phrases: '+row.textContent);
  for(const box of row.querySelectorAll('.selection')){
    const start=box.getBoundingClientRect().left;
    let width=0;
    for(const word of box.querySelectorAll('.spoken')){
      const right=word.getBoundingClientRect().right-start;
      width+=(right-width)*Number(word.style.opacity);
    }
    box.querySelector('i').style.width='calc('+width+'px + .32em)';
  }
}
function checkFrame(f){
  const rect=root.getBoundingClientRect();
  for(const img of root.querySelectorAll('img[data-source]')){
    if(img.dataset.source!==img.naturalWidth+'x'+img.naturalHeight)throw Error('Use actual footage dimensions at frame '+f);
  }
  for(const e of root.querySelectorAll('[data-guard]')){
    const r=e.getBoundingClientRect();
    if(r.left<rect.left-1||r.right>rect.right+1||r.top<rect.top-1||r.bottom>rect.bottom+1||e.scrollWidth>e.clientWidth+3||e.scrollHeight>e.clientHeight+3)throw Error('Bounds at '+f+' in '+e.className+' '+e.textContent.slice(0,44))
  }
  const caption=root.querySelector('.caption>div');
  if(caption&&(caption.offsetHeight>caption.parentElement.clientHeight||caption.scrollWidth>caption.clientWidth))throw Error('Break the caption into shorter phrases at '+f);
  for(const el of root.querySelectorAll('.shell')){
    const g=el.querySelector('.glass');
    if(!g||getComputedStyle(g).overflow!=='hidden'||getComputedStyle(g).clipPath==='none'||getComputedStyle(el).transform!=='none')throw Error('Phone mask or camera error at '+f);
  }
}
window.seekFrame=async f=>{
  const t=f/SCORE.fps, b=SCORE.beats.findLast(a=>a.start<=t+.5/SCORE.fps)||SCORE.beats[0];
  const s={b,t,f,cue,elapsed:t-b.start,p:(time,d=.4)=>ease((t-time)/d),move:(id,d=.4,offset=0)=>ease((t-cue(id)-offset)/d)};
  const scene=await shot(s);
  if(!scene||!scene.html)throw Error('No shot for '+b.id);
  root.className=(scene.ink??b.ink)?'ink':'';
  const invite=invitation(b,t);
  const brand=scene.hideBrand||invite?'':'<div class="brand">rahul_mirji.ai</div>';
  root.innerHTML=scene.html+rahulVignette.html(scene.vignette)+brand+invite+(scene.caption??caption(s));
  if(scene.canvas)root.prepend(scene.canvas);
  await Promise.all([...document.images].map(im=>im.decode()));
  await document.fonts.ready;
  fitCaption();
  checkFrame(f);
};
window.loadedFrame=window.seekFrame(Number(new URLSearchParams(location.search).get("frame")||0));
