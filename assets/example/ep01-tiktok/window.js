// Each source appears as an editorial article page inside a real Chrome tab, with the original page as the figure.
DOC2.douyin.pages=11
const PUB={
 arxivDashlet:{pub:'arXiv',tag:'Cornell University · Computer Science › Networking and Internet Architecture',col:'#b31b1b',kicker:'NSDI 2023 · NETWORKING',date:'April 2022',head:'Dashlet: Taming Swipe Uncertainty for Robust Short Video Streaming',by:'Zhuqi Li, Yaxiong Xie, Ravi Netravali and Kyle Jamieson'},
 arxivMono:{pub:'arXiv',tag:'Cornell University · Computer Science › Information Retrieval',col:'#b31b1b',kicker:'BYTEDANCE · RECSYS 2022 WORKSHOP',date:'September 2022',head:'Monolith: Real Time Recommendation System With Collisionless Embedding Table',by:'Zhuoran Liu, Leqi Zou, Xuan Zou and colleagues at ByteDance'},
 arxivVQ:{pub:'arXiv',tag:'Cornell University · Computer Science › Information Retrieval',col:'#b31b1b',kicker:'BYTEDANCE · DOUYIN',date:'January 2025',head:'Real-time Indexing for Large-scale Recommendation by Streaming Vector Quantization Retriever',by:'Xingyan Bin, Jianfei Cui and colleagues at ByteDance'},
 newsroom:{pub:'TikTok Newsroom',tag:'Safety · Product',col:'#161823',kicker:'SAFETY',date:'16 December 2021',head:'An update on our work to safeguard and diversify recommendations',by:'TikTok'},
 register:{pub:'The Register',tag:'Biting the hand that feeds IT',col:'#e40c0c',kicker:'NETWORKS',date:'23 September 2025',head:'One of TikTok’s network boffins says it causes ‘massive data wastage’',by:'Simon Sharwood, quoting the SIGCOMM 2025 paper'}}
const DOCPUB={dashletList:'arxivDashlet',dashletPre:'arxivDashlet',monoSync:'arxivMono',monoSnap:'arxivMono',douyin:'arxivVQ',newsroom:'newsroom',register:'register'}
const QUOTE={dashletList:'each manifest file contains information for an ordered group of only 10 videos.',dashletPre:'it always pre-buffers the first chunk for the next five videos regardless of network conditions',monoSync:'with a minute-level time interval from the training PS to the online serving PS.',monoSnap:'Monolith snapshots all training PS every day.',douyin:'in Douyin they need to select thousands of candidates from billions of items',newsroom:'our systems won’t recommend two videos in a row made by the same creator or with the same sound.',register:'frequent user swipes lead to massive data wastage'}
const WHERE={dashletList:'§2.1 Short Video Streaming Primer',dashletPre:'§1 Introduction',monoSync:'§2.2.3 Parameter Synchronization',monoSnap:'§2.3 Fault Tolerance',douyin:'§1 Introduction',newsroom:'Diversifying recommendations',register:'Article body'}
const docImg={}
async function loadDocs(){await Promise.all(Object.keys(DOC2).map(async k=>{const a=new Image();a.src='media/docs/'+k+'.png';await a.decode();docImg[k]=a}))}
function chromeIcon(x,y,kind,col='#5f6368'){c.save();c.strokeStyle=col;c.fillStyle=col;c.lineWidth=2;c.lineCap='round';c.lineJoin='round';c.beginPath()
 if(kind==='back'){c.moveTo(x+7,y);c.lineTo(x-7,y);c.moveTo(x-1,y-6);c.lineTo(x-7,y);c.lineTo(x-1,y+6)}
 if(kind==='fwd'){c.moveTo(x-7,y);c.lineTo(x+7,y);c.moveTo(x+1,y-6);c.lineTo(x+7,y);c.lineTo(x+1,y+6)}
 if(kind==='reload'){c.arc(x,y,7,-.3,PI*1.55);c.moveTo(x+7,y-8);c.lineTo(x+7,y-2);c.lineTo(x+1,y-2)}
 if(kind==='lock'){c.strokeRect(x-5,y-1,10,8);c.moveTo(x-3,y-1);c.arc(x,y-4,3,PI,0)}
 if(kind==='dots'){c.stroke();c.restore();for(const d of [-6,0,6])dot(c,x,y+d,1.8,col);return}
 c.stroke();c.restore()}
function macLights(x,y){for(const [i,col,ring] of [[0,'#ff5f57','#e2463f'],[1,'#febc2e','#e1a116'],[2,'#28c840','#1aab29']]){dot(c,x+i*22,y,6.6,ring);dot(c,x+i*22,y,5.8,col)}}
function wrapF(s,w,font){c.save();c.font=font;const out=[];let row=[];for(const word of s.split(' ')){const tr=[...row,word].join(' ');if(c.measureText(tr).width>w&&row.length){out.push(row.join(' '));row=[word]}else row.push(word)}out.push(row.join(' '));c.restore();return out}
function lines(bx){const out=[];for(const b of bx){const l=out.find(q=>Math.abs(q[1]-b[1])<3);if(l){l[0]=Math.min(l[0],b[0]);l[2]=Math.max(l[2],b[2]);l[3]=Math.max(l[3],b[3])}else out.push([...b])}return out}
function marker(rects,u,col='#ffe14d'){if(u<=0)return;const total=rects.reduce((s,r)=>s+r[2],0);let left=u*total
 c.save();c.globalCompositeOperation='multiply';for(const [x,y,w,h] of rects){if(left<=0)break;const ww=Math.min(w,left);left-=w;c.fillStyle=col;c.beginPath();c.roundRect(x,y,ww,h,4);c.fill()}c.restore()}
// The original page around the quote, used as the article figure.
function figure(key,x,y,w,h,u){
 const d=DOC2[key],img=docImg[key]
 let sx,sy,sw,sh,rects
 if(d.kind==='pdf'){const k=img.naturalWidth/d.w,L=lines(d.boxes),x0=Math.min(...L.map(l=>l[0])),x1=Math.max(...L.map(l=>l[2])),y0=Math.min(...L.map(l=>l[1])),y1=Math.max(...L.map(l=>l[3]))
  const cw=Math.max(250,x1-x0+30),cx=(x0+x1)/2;sw=cw*k;sh=sw*h/w;sx=(cx-cw/2)*k;sy=((y0+y1)/2)*k-sh/2;rects=L.map(([a,b,e,f])=>[(a-3)*k,(b-1.5)*k,(e-a+6)*k,(f-b+3)*k])}
 else{const k=img.naturalWidth/d.css[0],R=d.rects,x0=Math.min(...R.map(r=>r[0])),x1=Math.max(...R.map(r=>r[0]+r[2])),y0=Math.min(...R.map(r=>r[1])),y1=Math.max(...R.map(r=>r[1]+r[3]))
  const cw=Math.min(d.css[0],Math.max(700,x1-x0+80)),cx=Math.max(cw/2,Math.min(d.css[0]-cw/2,(x0+x1)/2));sw=cw*k;sh=sw*h/w;sx=(cx-cw/2)*k;sy=((y0+y1)/2)*k-sh/2;rects=R.map(([a,b,e,f])=>[(a-2)*k,(b-1)*k,(e+4)*k,(f+2)*k])}
 const s=w/sw
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle='#fff';c.fillRect(x,y,w,h)
 c.drawImage(img,sx,sy,sw,sh,x,y,w,h)
 marker(rects.map(([a,b,e,f])=>[x+(a-sx)*s,y+(b-sy)*s,e*s,f*s]),u,'#ffe45c')
 c.restore();c.save();c.strokeStyle='#d9d4c8';c.lineWidth=1.5;c.strokeRect(x+.5,y+.5,w-1,h-1);c.restore()
}
function docPage(t,key,a,b){
 if(t<a||t>b||!DOC2[key])return
 const d=DOC2[key],P=PUB[DOCPUB[key]],inK=eo((t-a)/.45),outK=ez((t-(b-.3))/.3),alpha=1-outK
 const X=40,Wd=1000,Y=CT+(1-inK)*120+outK*30,Hd=CB-CT,TB=46,TL=50
 c.save();c.globalAlpha=alpha;c.translate(540,Y+Hd/2);const sc=.96+.04*inK;c.scale(sc,sc);c.translate(-540,-(Y+Hd/2))
 c.save();c.shadowColor='rgba(16,18,26,.45)';c.shadowBlur=80;c.shadowOffsetY=36;rr(c,X,Y,Wd,Hd,14,'#fff');c.restore()
 c.save();c.beginPath();c.roundRect(X,Y,Wd,Hd,14);c.clip()
 c.fillStyle='#dee1e6';c.fillRect(X,Y,Wd,TB);macLights(X+24,Y+23)
 const tx=X+96,tw=360;c.fillStyle='#fff';c.beginPath();c.moveTo(tx-10,Y+TB);c.quadraticCurveTo(tx,Y+TB,tx,Y+TB-10);c.lineTo(tx,Y+14);c.quadraticCurveTo(tx,Y+7,tx+8,Y+7);c.lineTo(tx+tw-8,Y+7);c.quadraticCurveTo(tx+tw,Y+7,tx+tw,Y+14);c.lineTo(tx+tw,Y+TB-10);c.quadraticCurveTo(tx+tw,Y+TB,tx+tw+10,Y+TB);c.closePath();c.fill()
 if(P.pub==='arXiv'){rr(c,tx+14,Y+18,16,16,3,'#b31b1b');label(c,'a',tx+22,Y+26,12,'#fff','center',800,'Playfair',20,0)}else if(key==='register'){rr(c,tx+14,Y+18,16,16,3,'#e40c0c');label(c,'R',tx+22,Y+27,11,'#fff','center',800,UI,20,0)}else logo(c,'tiktok-note-colour',tx+22,Y+27,13,15)
 label(c,P.head,tx+40,Y+27,14,'#202124','left',500,UI,tw-74,0);label(c,'×',tx+tw-18,Y+26,17,'#5f6368','center',400,UI,20,0);label(c,'+',tx+tw+26,Y+26,20,'#5f6368','center',400,UI,20,0)
 c.fillStyle='#fff';c.fillRect(X,Y+TB,Wd,TL);chromeIcon(X+28,Y+TB+25,'back');chromeIcon(X+62,Y+TB+25,'fwd','#bdc1c6');chromeIcon(X+96,Y+TB+25,'reload')
 rr(c,X+122,Y+TB+8,Wd-212,34,17,'#f1f3f4');chromeIcon(X+144,Y+TB+25,'lock')
 const dom=d.url.split('/')[0],rest=d.url.slice(dom.length);label(c,dom,X+162,Y+TB+25,15.5,'#202124','left',500,UI,600,0);c.save();c.font='500 15.5px '+UI;const dw=c.measureText(dom).width;c.restore();label(c,rest,X+162+dw,Y+TB+25,15.5,'#5f6368','left',400,UI,Wd-340-dw,0)
 dot(c,X+Wd-62,Y+TB+25,13,'#c2e7ff');label(c,'R',X+Wd-62,Y+TB+25,13,'#0b57d0','center',700,UI,20,0);chromeIcon(X+Wd-28,Y+TB+25,'dots')
 c.fillStyle='#dadce0';c.fillRect(X,Y+TB+TL-1,Wd,1)
 // The article: masthead, rules, kicker, headline, byline, figure, pull quote.
 const top=Y+TB+TL,scroll=(1-ez((t-a-.1)/.9))*70,L=X+56,R=X+Wd-56,CW=R-L
 c.save();c.beginPath();c.rect(X,top,Wd,Hd-TB-TL);c.clip();c.fillStyle='#fffdf8';c.fillRect(X,top,Wd,Hd);c.translate(0,scroll)
 let y=top+70
 if(key==='register'){label(c,'The',540-142,y,40,P.col,'center',900,'Playfair',200,-1);label(c,'Register',540+40,y,60,P.col,'center',900,'Playfair',400,-1.5);label(c,'®',540+176,y-18,16,P.col,'center',700,UI,30,0)}
 else if(key==='newsroom'){logo(c,'tiktok-wordmark-black',540-70,y,240,60);label(c,'Newsroom',540+128,y+4,40,'#161823','center',700,'Jakarta',300,-.8)}
 else label(c,P.pub,540,y,72,P.col,'center',800,'Playfair',600,-1.5)
 y+=48;label(c,P.tag,540,y,19,'#6a6458','center',600,'Jakarta',CW,.6)
 y+=26;c.fillStyle='#171922';c.fillRect(L,y,CW,3);c.fillRect(L,y+7,CW,1)
 y+=40;label(c,P.kicker,L,y,19,P.col==='#161823'?'#fe2c55':P.col,'left',800,'Jakarta',CW*.6,1.2);label(c,P.date,R,y,19,'#6a6458','right',600,'Jakarta',CW*.4,.4)
 y+=24;c.fillStyle='#d9d4c8';c.fillRect(L,y,CW,1)
 const hl=wrapF(P.head,CW,'700 50px Playfair');y+=66;hl.slice(0,3).forEach(l=>{label(c,l,L,y,50,'#141414','left',700,'Playfair',CW,-.6);y+=60})
 y+=4;label(c,'By '+P.by,L,y,21,'#4b4f58','left',600,'Jakarta',CW,0)
 const hu=cl((t-a-1.0)/Math.max(.55,Math.min(1.1,(b-a-1.5))))
 y+=34;figure(key,L,y,CW,250,hu);y+=268;label(c,'The original page · '+WHERE[key],L,y,17,'#7a7466','left',500,'Jakarta',CW,0)
 y+=56
 const ql=wrapF('“'+QUOTE[key]+'”',CW-40,'italic 600 46px News')
 c.fillStyle=P.col==='#161823'?'#fe2c55':P.col;c.fillRect(L,y-30,6,ql.length*60+10)
 const total=ql.reduce((s,l)=>s+l.length,0);let done=0
 ql.forEach(l=>{c.save();c.font='italic 600 46px News';const lw=c.measureText(l).width;c.restore();const f=cl((hu*total-done)/l.length);if(f>0){c.save();c.globalCompositeOperation='multiply';c.fillStyle='#ffe45c';c.beginPath();c.roundRect(L+24,y-34,(lw+16)*f,56,6);c.fill();c.restore()}
  label(c,l,L+32,y,46,'#141414','left',600,'News',CW,0);y+=60;done+=l.length})
 c.restore()
 c.restore()
 c.save();c.strokeStyle='#00000026';c.lineWidth=1;c.beginPath();c.roundRect(X+.5,Y+.5,Wd-1,Hd-1,14);c.stroke();c.restore()
 c.restore()
}
