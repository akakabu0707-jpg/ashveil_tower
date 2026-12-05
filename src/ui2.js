// ================= item thumbnails (rendered once per item look, cached) + the richer HUD =================
{
const TR=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});TR.setPixelRatio(1);
const TS=new THREE.Scene();TS.add(new THREE.HemisphereLight(0xfff0dc,0x40342a,.85));const dl=new THREE.DirectionalLight(0xffffff,.85);dl.position.set(3,4,5);TS.add(dl);
const TC=new THREE.PerspectiveCamera(26,1,.01,60);const CACHE={};
function shoot(g,size,dir,key){TS.add(g);g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(g),c=bb.getCenter(new THREE.Vector3()),s=bb.getSize(new THREE.Vector3());
  const r=Math.max(s.x,s.y,s.z)*.62+.02,d=r/Math.tan(THREE.MathUtils.degToRad(13));TC.position.copy(c).addScaledVector(dir.clone().normalize(),d);TC.lookAt(c);TC.near=d*.2;TC.far=d*3;TC.updateProjectionMatrix();
  TR.setSize(size,size);TR.setClearColor(0,0);TR.clear();TR.render(TS,TC);const url=TR.domElement.toDataURL();TS.remove(g);return url;}
function thumb(it,size=128){if(!it)return'';const id=it.kind==='weapon'?(it.base||it.id):it.set;const key=it.kind+':'+id+':'+(it.slot||'')+':'+size;if(CACHE[key])return CACHE[key];let url='';
  try{if(it.kind==='weapon'){const g=new THREE.Group(),w=new THREE.Group();g.add(w);window.__gear.weaponMesh(w,id,(...a)=>new THREE.MeshPhongMaterial({color:0x888888}),null);
      w.rotation.z=-.78;url=shoot(g,size,new THREE.Vector3(0,.15,1),key);}
    else if(it.kind==='armor'){const st=buildHero({[it.slot]:mkA(it.set,it.slot),weapon:mkW('rustgs')},{only:it.slot});url=shoot(st.g,size,it.slot==='shield'?new THREE.Vector3(-1,.2,.3):new THREE.Vector3(.55,.25,1),key);}}catch(e){console.error(e);}
  return CACHE[key]=url;}
function thumbHero(size=256){const eq=player.eq;const key='hero:'+['head','body','legs'].map(k=>eq[k]?eq[k].set:'-').join(',')+':'+(eq.weapon&&eq.weapon.id)+':'+size;if(CACHE[key])return CACHE[key];
  let url='';try{const st=buildHero(eq);const P=CATSTANCE[st.cat]&&CATSTANCE[st.cat].idle;if(P){st.pose=P;st.poseW=1;}st.anim(.016,false,0);url=shoot(st.g,size,new THREE.Vector3(.5,.18,1),key);}catch(e){console.error(e);}
  return CACHE[key]=url;}
window.__thumb=thumb;window.__thumbHero=thumbHero;
// ---------------- HUD icons (pixel-ish SVGs) and the ult ring ----------------
const SV=p=>`<svg class="ic2" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="currentColor" d="${p}"/></svg>`;
const ICON={
  flask:SV('M6 1h4v1H9v2h1v1h1v1h1v1h1v6h-1v1H3v-1H2V7h1V6h1V5h1V4h1V2H6zM4 8v5h8V8z'),
  flame:SV('M8 1h1v2h1v1h1v2h1v1h1v4h-1v2h-1v1h-1v1H6v-1H5v-1H4v-2H3V8h1V6h1v2h1V6h1V4h1zM7 9v1H6v2h1v1h2v-1h1v-2H9V9z'),
  sword:SV('M13 1h2v2h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H8v1H7v1l1 1v1H7v-1H6v1H5v1H4v1H2v-2h1v-1h1v-1h1V9H4V8h1v1h1V8h1V7h1V6h1V5h1V4h1V3h1V2h1z'),
  bag:SV('M5 1h6v1h1v2h2v11H2V4h2V2h1zm1 1v2h4V2zM4 7v1h8V7z')};
function hudIcons(){const f=document.querySelector('#flask .ic');if(f&&!f.dataset.v){f.dataset.v=1;f.innerHTML=ICON.flask;}
  const u=document.querySelector('#ultBtn .ic');if(u&&!u.dataset.v){u.dataset.v=1;u.innerHTML=ICON.flame;const r=document.createElement('i');r.className='ring';u.parentNode.insertBefore(r,u);}
  const a=document.getElementById('aIc');if(a&&a.querySelector('pre')){a.innerHTML=ICON.sword;}
  const b=document.getElementById('runInv');if(b&&!b.dataset.v){b.dataset.v=1;b.innerHTML=ICON.bag+'<span>装備</span>';}}
hudIcons();setInterval(()=>{hudIcons();const u=document.getElementById('ultBtn');if(u&&window.__party)u.style.setProperty('--p',Math.min(100,__party.ult||0));},120);
}
// ---------------- inventory stage: the knight (or the chosen item) turning slowly ----------------
{const SR=new THREE.WebGLRenderer({antialias:true,alpha:true});SR.setPixelRatio(Math.min(2,devicePixelRatio||1));SR.domElement.className='stagecv';
 const SS=new THREE.Scene();SS.add(new THREE.HemisphereLight(0xfff0dc,0x40342a,.9));const L=new THREE.DirectionalLight(0xffffff,.8);L.position.set(2,3,4);SS.add(L);
 let R0=1;const SC=new THREE.PerspectiveCamera(26,1,.01,60);const turn=new THREE.Group();SS.add(turn);let cur=null,key='',run=false,last=0;
 function frame(o){const b=new THREE.Box3().setFromObject(o),c=b.getCenter(new THREE.Vector3()),s=b.getSize(new THREE.Vector3());o.position.sub(c);
   R0=Math.max(s.y*.55,Math.hypot(s.x,s.z)*.55)+.02;}
 function show(it){const k=it?(it.kind+':'+(it.base||it.set)+':'+(it.slot||'')):('hero:'+JSON.stringify(['head','body','legs','shield'].map(s=>player.eq[s]&&player.eq[s].set))+(player.eq.weapon&&player.eq.weapon.id));
   const st=document.getElementById('hsStage');if(st&&SR.domElement.parentNode!==st){st.appendChild(SR.domElement);}if(st)st.style.backgroundImage='none';
   if(k===key)return;key=k;if(cur){turn.remove(cur);}cur=null;
   try{if(!it){const h=buildHero(player.eq);const P=CATSTANCE[h.cat]&&CATSTANCE[h.cat].idle;if(P){h.pose=P;h.poseW=1;}h.anim(.016,false,0);cur=h.g;cur.scale.setScalar(1);}
     else if(it.kind==='weapon'){cur=new THREE.Group();const w=new THREE.Group();cur.add(w);__gear.weaponMesh(w,it.base||it.id,()=>new THREE.MeshPhongMaterial(),null);w.rotation.z=-.5;}
     else if(it.kind==='armor'){const h=buildHero({[it.slot]:mkA(it.set,it.slot),weapon:mkW('rustgs')},{only:it.slot});cur=h.g;cur.scale.setScalar(1);}}catch(e){console.error(e);}
   if(cur){const holder=new THREE.Group();holder.add(cur);cur.updateMatrixWorld(true);frame(cur);turn.add(holder);cur=holder;}
   if(!run){run=true;last=performance.now();requestAnimationFrame(loop);}}
 function loop(now){const ov=document.getElementById('hsInv'),st=document.getElementById('hsStage');if(!ov||!ov.classList.contains('on')||!st){run=false;key='';return;}
   const w=st.clientWidth,h=st.clientHeight;if(SR.domElement.width!==Math.round(w*SR.getPixelRatio()))SR.setSize(w,h,false);SC.aspect=w/Math.max(1,h);{const t=Math.tan(THREE.MathUtils.degToRad(13)),d=R0/Math.min(t,t*SC.aspect)*1.05;SC.position.set(0,R0*.2,d);SC.lookAt(0,0,0);SC.near=d*.2;SC.far=d*3;}SC.updateProjectionMatrix();
   turn.rotation.y+=(now-last)/1000*.7;last=now;SR.render(SS,SC);requestAnimationFrame(loop);}
 window.__stage=show;}
