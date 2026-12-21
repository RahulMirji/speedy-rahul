// Local, deterministic Three.js tools. Model dimensions are in millimetres. +Y up, +Z towards camera.
export const ease=x=>(x=Math.max(0,Math.min(1,x)),x*x*x*(10+x*(-15+6*x)));
export const span=(p,a,b)=>ease((p-a)/(b-a));

export function bench({T,RoundedBoxGeometry}){
  const Geo=new Map(),root=new T.Group();
  const material=(color,roughness=.6,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
  const m={
    mask:material('#17583c',.47), edge:material('#837a43',.64), trace:material('#357956',.45),
    ceramic:material('#24262a',.83), ink:material('#c7c9c7',.72), matte:material('#0c1015',.74),
    gold:material('#edbc62',.31,1), tin:material('#c5c9cb',.29,1), steel:material('#88939c',.42,1),
    coat:material('#333b43',.46),dark:material('#171b1e',.51), rubber:material('#101214',.88),
    brass:material('#c59958',.38,1)
  };
  function group(parent=root,x=0,y=0,z=0){
    const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;
  }
  function mesh(parent,g,mat,x,y,z){
    const n=new T.Mesh(g,mat);n.position.set(x,y,z);n.castShadow=n.receiveShadow=true;
    parent.add(n);return n;
  }
  function box(p,x,y,z,w,h,d,mat,r=0){
    const k=[w,h,d,r].join('/');
    if(!Geo.has(k))Geo.set(k,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d));
    return mesh(p,Geo.get(k),mat,x,y,z);
  }
  function disc(p,x,y,z,r,h,mat,front=false,n=32){
    const k='d'+[r,h,n].join('/');
    if(!Geo.has(k))Geo.set(k,new T.CylinderGeometry(r,r,h,n));
    const b=mesh(p,Geo.get(k),mat,x,y,z);if(front)b.rotation.x=Math.PI/2;return b;
  }
  function ring(p,x,y,z,r,t,mat){
    return mesh(p,new T.TorusGeometry(r,t,10,80),mat,x,y,z);
  }
  function instances(parent,g,mat,coords){
    const n=new T.InstancedMesh(g,mat,coords.length),a=new T.Matrix4();
    coords.forEach(([x,y,z],i)=>n.setMatrixAt(i,a.makeTranslation(x,y,z)));
    n.castShadow=n.receiveShadow=true;parent.add(n);return n;
  }
  function screw(p,x,y,z,r){
    disc(p,x,y,z,r*1.32,r*.32,m.matte,true);
    disc(p,x,y,z+r*.18,r,r*.42,m.steel,true);
    for(let i=0;i<2;i++)box(p,x,y,z+r*.41,1.46*r,.25*r,.08*r,m.matte).rotation.z=i*Math.PI/2+.4;
  }
  // The print receives light. No emissive labels on paper, polymer or casing.
  function print(p,x,y,z,w,h,lines,top=false,paper=false){
    const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=Math.max(64,Math.round(1024*h/w));
    const c=canvas.getContext('2d'),height=canvas.height;
    if(paper){c.fillStyle='#e8e6dd';c.fillRect(0,0,1024,height)}
    const lh=height/(lines.length+(paper?1.4:.3));c.textBaseline='middle';
    c.fillStyle=paper?'#232522':'#c4c8c7';
    lines.forEach((line,i)=>{c.font=(i?'500 ':'700 ')+Math.round(.83*lh)+'px monospace';c.fillText(line,24,lh*(i+.65),973)});
    if(paper)for(let i=0;i<149;i++)c.fillRect(28+6*i,height-lh,1+((i*i+3*i)%5),.74*lh);
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    const mat=new T.MeshStandardMaterial({map,roughness:.83,alphaTest:.35});
    const n=mesh(p,new T.PlaneGeometry(w,h),mat,x,y,z);n.castShadow=false;
    if(top)n.rotation.x=-Math.PI/2;return n;
  }
  // Seeded scalar data, shared by close-up finishes. No downloaded maps.
  function grain(mat,amount=.12,stretch=1){
    const a=new Uint8Array(128*128*4);let state=13;
    for(let i=0;i<a.length;i+=4){
      state=(Math.imul(1664525,state)+1013904223)>>>0;
      a[i+1]=255-Math.floor(amount*(state>>>24));a[i+3]=255;
    }
    const t=new T.DataTexture(a,128,128);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1,stretch);
    t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;
    t.needsUpdate=true;mat.roughnessMap=t;return mat;
  }
  return {T,root,m,material,group,mesh,box,disc,ring,screw,instances,print,grain};
}

// Stop camera travel before contact. The model specifies a point and distance for both views.
export function view(part,p){
  const t=span(p,0,.34);
  return part.wide.map((a,i)=>a+(part.close[i]-a)*t);
}
