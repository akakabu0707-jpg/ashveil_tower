// ================= voxel bits: small cubes for hits, kills, experience and loot =================
{
const N=1600;
const box=new THREE.BoxGeometry(1,1,1),G=new THREE.InstancedBufferGeometry();
G.index=box.index;G.setAttribute('position',box.attributes.position);G.setAttribute('normal',box.attributes.normal);
const aP=new Float32Array(N*3),aR=new Float32Array(N*3),aC=new Float32Array(N*4);
const bP=new THREE.InstancedBufferAttribute(aP,3),bR=new THREE.InstancedBufferAttribute(aR,3),bC=new THREE.InstancedBufferAttribute(aC,4);
[bP,bR,bC].forEach(b=>b.setUsage(THREE.DynamicDrawUsage));G.setAttribute('iPos',bP);G.setAttribute('iRS',bR);G.setAttribute('iCol',bC);G.instanceCount=0;
const M=new THREE.ShaderMaterial({vertexShader:`attribute vec3 iPos;attribute vec3 iRS;attribute vec4 iCol;varying vec3 vC;varying float vG;varying vec3 vN;
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
void main(){mat3 R=ry(iRS.y)*rx(iRS.z);vec3 p=R*(position*iRS.x)+iPos;vN=R*normal;vC=iCol.rgb;vG=iCol.a;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:`varying vec3 vC;varying float vG;varying vec3 vN;void main(){vec3 n=normalize(vN);float l=.5+.32*max(dot(n,normalize(vec3(-.4,1.,.55))),0.)+.18*n.y;
  vec3 c=mix(vC*l,vC*1.25+vec3(.12),vG);gl_FragColor=vec4(c,1.);}`});
const mesh=new THREE.Mesh(G,M);mesh.frustumCulled=false;mesh.renderOrder=4;fxScene.add(mesh);
const L=[];
const R=(a,b)=>a+Math.random()*(b-a);
function add(o){if(L.length>=N)L.shift();L.push(Object.assign({t:0,life:.8,s:.08,grav:14,bounce:.35,drag:.6,ry:R(0,6),rx:R(0,6),vr:R(-9,9),glow:0},o));}
const mix=(c,k)=>[c[0]*k,c[1]*k,c[2]*k];
// a blow lands: chips fly out the far side, a couple of bright flecks
function hit(e,nx,nz,heavy){const col=e.c.splat||[.85,.8,.7],y=e.hitY||1,x=e.x-nx*e.r*.6,z=e.z-nz*e.r*.6,n=heavy?16:9;
  for(let i=0;i<n;i++){const a=Math.atan2(nx,nz)+R(-1.1,1.1),v=R(2.5,heavy?7:5);
    add({x,y:y+R(-.25,.25),z,vx:Math.sin(a)*v,vy:R(1,4.5),vz:Math.cos(a)*v,s:R(.05,heavy?.13:.1),life:R(.5,.9),col:mix(col,R(.65,1.1))});}
  for(let i=0;i<(heavy?6:3);i++){const a=Math.atan2(nx,nz)+R(-.6,.6),v=R(5,9);add({x,y,z,vx:Math.sin(a)*v,vy:R(.5,3),vz:Math.cos(a)*v,s:R(.035,.06),life:R(.18,.3),grav:4,col:[1,.85,.55],glow:1});}}
// it falls apart
function kill(e){const col=e.c.splat||[.85,.8,.7],y=(e.hitY||1),big=e.T.boss?3:e.elite?1.6:1;
  for(let i=0;i<Math.round(26*big);i++){const a=R(0,6.28),v=R(1.5,5.5)*Math.sqrt(big);
    add({x:e.x+R(-.2,.2),y:R(.2,y*1.6),z:e.z+R(-.2,.2),vx:Math.cos(a)*v,vy:R(1.5,5),vz:Math.sin(a)*v,s:R(.07,.17),life:R(.9,1.6),col:mix(col,R(.45,1.05))});}}
// experience: embers burst out, hang a moment, then stream into you
const XP=[];
function xp(e,n){const k=Math.max(4,Math.min(16,Math.round(3+n/12))),per=n/k;
  for(let i=0;i<k;i++){const a=R(0,6.28),v=R(1.5,3.8);const o={x:e.x,y:(e.hitY||1),z:e.z,vx:Math.cos(a)*v,vy:R(3,6),vz:Math.sin(a)*v,s:R(.09,.14),life:99,grav:9,bounce:.45,drag:1.4,
    col:pick([[1,.72,.25],[1,.85,.4],[1,.58,.18]]),glow:.8,xp:per,wait:R(.55,.95),sp:0};add(o);XP.push(o);}}
function flush(){for(const o of XP)if(!o.done){o.done=true;o.t=o.life;gainXp(o.xp);}XP.length=0;}
// a little column of the rarity's colour over a drop
function spark(x,y,z,col){add({x:x+R(-.25,.25),y,z:z+R(-.25,.25),vx:0,vy:R(1,2.2),vz:0,s:R(.04,.08),life:R(.5,.9),grav:0,bounce:0,drag:0,col,glow:1});}
// a slow mote drifting down, for cold air
function mote(x,y,z,col){add({x,y,z,vx:R(-.15,.15),vy:R(-.35,-.15),vz:R(-.15,.15),s:R(.025,.05),life:R(3,5),grav:0,bounce:0,drag:0,col,glow:.6});}
function puff(x,y,z,col,n=10){for(let i=0;i<n;i++){const a=R(0,6.28),v=R(1,3);add({x,y,z,vx:Math.cos(a)*v,vy:R(.5,2.5),vz:Math.sin(a)*v,s:R(.04,.08),life:R(.3,.5),grav:3,col,glow:1});}}
function tick(dt){let n=0;const px=player.x,pz=player.z;
  for(let i=L.length-1;i>=0;i--){const o=L[i];o.t+=dt;if(o.t>=o.life){L.splice(i,1);continue;}
    if(o.xp!==undefined&&o.t>o.wait&&!player.dead){const dx=px-o.x,dy=1.1-o.y,dz=pz-o.z,d=Math.hypot(dx,dy,dz);o.sp=Math.min(26,o.sp+dt*30);
      const k=Math.min(1,dt*6);o.vx+=(dx/d*o.sp-o.vx)*k;o.vy+=(dy/d*o.sp-o.vy)*k;o.vz+=(dz/d*o.sp-o.vz)*k;
      if(d<.45){o.done=true;L.splice(i,1);gainXp(o.xp);puff(o.x,o.y,o.z,[1,.8,.4],3);continue;}}
    else{o.vy-=o.grav*dt;const f=Math.max(0,1-o.drag*dt);o.vx*=f;o.vz*=f;}
    o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;o.ry+=o.vr*dt;
    if(o.y<o.s/2&&o.vy<0&&o.bounce){o.y=o.s/2;o.vy=-o.vy*o.bounce;o.vx*=.55;o.vz*=.55;o.vr*=.5;if(Math.abs(o.vy)<.6)o.vy=0;}}
  for(let i=XP.length-1;i>=0;i--)if(XP[i].done)XP.splice(i,1);
  for(const o of L){const k=o.life-o.t,sc=k<.25?o.s*k/.25:o.s;
    aP[n*3]=o.x;aP[n*3+1]=o.y;aP[n*3+2]=o.z;aR[n*3]=sc;aR[n*3+1]=o.ry;aR[n*3+2]=o.rx+o.t*o.vr*.5;aC[n*4]=o.col[0];aC[n*4+1]=o.col[1];aC[n*4+2]=o.col[2];aC[n*4+3]=o.glow;n++;}
  G.instanceCount=n;bP.needsUpdate=bR.needsUpdate=bC.needsUpdate=true;}
// the item itself, small and turning on the floor
function itemModel(it){const g=new THREE.Group();let h;
  if(it.unid&&!it.known){// an unknown bundle: cloth wrapped round something, tied with cord
    const P=(c)=>new THREE.MeshBasicMaterial({color:c}),cl=P(0x6a5440),dk=P(0x3e3024),cd=P(0xb08a50);
    const bx=(w,h,d,m,x,y,z)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);g.add(b);};
    bx(.5,.36,.4,cl,0,0,0);bx(.42,.12,.32,dk,0,.22,0);bx(.12,.16,.12,cl,0,.33,0);bx(.52,.05,.42,cd,0,.02,0);bx(.05,.38,.42,cd,0,0,0);bx(.2,.06,.06,cd,.08,.4,.02);return g;}
  if(it.kind==='ring'){const m=new THREE.MeshBasicMaterial({color:0xd8a848});for(let i=0;i<8;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.09,.09,.09),m),a=i/8*6.28;b.position.set(Math.cos(a)*.18,Math.sin(a)*.18,0);g.add(b);}return g;}
  try{h=it.kind==='weapon'?buildHero({weapon:mkW(it.base)},{only:'weapon'}):buildHero({[it.slot]:mkA(it.set,it.slot),weapon:mkW('rustgs')},{only:it.slot});}catch(e){console.error(e);return g;}
  const m=h.g;m.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(m),c=bb.getCenter(new THREE.Vector3()),sz=bb.getSize(new THREE.Vector3());
  const k=Math.min(1.1,(it.kind==='weapon'?1.15:.75)/Math.max(sz.x,sz.y,sz.z,.01));m.position.sub(c);const piv=new THREE.Group();piv.add(m);piv.scale.setScalar(k);g.add(piv);
  if(it.kind==='weapon')piv.rotation.z=.35;return g;}
let last=performance.now();const _vt=window.__vfxTick;
window.__vfxTick=function(){const t=performance.now(),dt=Math.min(.05,(t-last)/1000);last=t;if(_vt)_vt();if(!paused)tick(dt);};
window.VOXFX={hit,kill,xp,flush,spark,puff,mote,itemModel};
// leaving a floor or dying: whatever experience is still in the air is yours
const _ef=enterFloor;enterFloor=function(...a){flush();L.length=0;return _ef(...a);};
}
