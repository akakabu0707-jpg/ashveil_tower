// ================= VFX: textured billboard sprites (fire, smoke, frost, sparks), ground decals, bolts, ice shards, light flashes =================
{
// ---- atlas: 4x2 cells drawn once on a canvas ----
const AT=document.createElement('canvas');AT.width=512;AT.height=256;const X=AT.getContext('2d');
const cell=(i,f)=>{X.save();X.translate((i%4)*128,Math.floor(i/4)*128);X.beginPath();X.rect(0,0,128,128);X.clip();f(X);X.restore();};
const rg=(x,y,r,stops)=>{const g=X.createRadialGradient(x,y,0,x,y,r);stops.forEach(([o,c])=>g.addColorStop(o,c));return g;};
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
cell(0,c=>{c.fillStyle=rg(64,64,62,[[0,'rgba(255,255,255,1)'],[.25,'rgba(255,255,255,.55)'],[1,'rgba(255,255,255,0)']]);c.fillRect(0,0,128,128);});
const flame=(c,k)=>{c.filter='blur(5px)';for(let i=0;i<26;i++){const t=i/25,y=112-t*92,w=(1-t)*30*(0.75+.5*R())+4,x=64+Math.sin(t*6+k)*10*t+(R()-.5)*8;
    c.fillStyle=`rgba(255,255,255,${.4+.4*(1-t)})`;c.beginPath();c.ellipse(x,y,w,w*1.25,0,0,6.283);c.fill();}c.filter='none';};
cell(1,c=>flame(c,0));cell(2,c=>flame(c,2.1));
cell(3,c=>{c.filter='blur(7px)';for(let i=0;i<14;i++){const a=R()*6.283,d=R()*26;c.fillStyle=`rgba(255,255,255,${.18+.2*R()})`;c.beginPath();c.arc(64+Math.cos(a)*d,64+Math.sin(a)*d,18+R()*16,0,6.283);c.fill();}c.filter='none';});
cell(4,c=>{c.fillStyle=rg(64,64,30,[[0,'rgba(255,255,255,1)'],[.3,'rgba(255,255,255,.7)'],[1,'rgba(255,255,255,0)']]);c.fillRect(0,0,128,128);});
cell(5,c=>{c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=5;c.lineCap='round';for(let i=0;i<3;i++){const a=i*Math.PI/3;c.beginPath();c.moveTo(64-Math.cos(a)*46,64-Math.sin(a)*46);c.lineTo(64+Math.cos(a)*46,64+Math.sin(a)*46);c.stroke();
    for(const s of[-1,1])for(const d of[22,34]){c.beginPath();c.moveTo(64+Math.cos(a)*d*s,64+Math.sin(a)*d*s);c.lineTo(64+Math.cos(a)*d*s+Math.cos(a+s*.9)*10*s,64+Math.sin(a)*d*s+Math.sin(a+s*.9)*10*s);c.stroke();}}
  c.globalCompositeOperation='destination-over';c.fillStyle=rg(64,64,50,[[0,'rgba(255,255,255,.35)'],[1,'rgba(255,255,255,0)']]);c.fillRect(0,0,128,128);});
cell(6,c=>{c.strokeStyle='rgba(255,255,255,1)';c.filter='blur(2px)';c.lineWidth=7;c.beginPath();c.arc(64,64,54,0,6.283);c.stroke();c.filter='blur(6px)';c.lineWidth=10;c.globalAlpha=.5;c.stroke();});
cell(7,c=>{for(let i=0;i<40;i++){const a=R()*6.283,d=Math.pow(R(),.7)*52;c.fillStyle=`rgba(0,0,0,${.06+.08*R()})`;c.filter='blur(4px)';c.beginPath();c.arc(64+Math.cos(a)*d,64+Math.sin(a)*d,6+R()*14,0,6.283);c.fill();}
  c.filter='none';c.fillStyle=rg(64,64,60,[[0,'rgba(0,0,0,.55)'],[.6,'rgba(0,0,0,.35)'],[1,'rgba(0,0,0,0)']]);c.fillRect(0,0,128,128);});
for(let i=0;i<8;i++){if(i===5||i===6)continue;X.save();X.translate((i%4)*128,Math.floor(i/4)*128);X.beginPath();X.rect(0,0,128,128);X.clip();X.globalCompositeOperation='destination-in';
  X.fillStyle=rg(64,64,64,[[0,'rgba(0,0,0,1)'],[.62,'rgba(0,0,0,1)'],[1,'rgba(0,0,0,0)']]);X.fillRect(0,0,128,128);X.restore();}
const TEX=new THREE.CanvasTexture(AT);TEX.minFilter=THREE.LinearMipmapLinearFilter;TEX.generateMipmaps=true;
// ---- one instanced quad layer per blend mode ----
const VS=`attribute vec3 iPos;attribute vec4 iCol;attribute vec3 iSRF;varying vec2 vUv;varying vec4 vC;
void main(){float s=iSRF.x,r=iSRF.y,f=iSRF.z;vec2 q=position.xy;vec2 rq=vec2(q.x*cos(r)-q.y*sin(r),q.x*sin(r)+q.y*cos(r))*s;
  vec4 mv=viewMatrix*vec4(iPos,1.);mv.xy+=rq;gl_Position=projectionMatrix*mv;
  vUv=(vec2(mod(f,4.),floor(f/4.))+vec2(position.x+.5,.5-position.y))/vec2(4.,2.);vUv.y=1.-vUv.y;vC=iCol;}`;
const FS=`uniform sampler2D map;varying vec2 vUv;varying vec4 vC;void main(){vec4 t=texture2D(map,vUv);gl_FragColor=vec4(vC.rgb*t.rgb,vC.a*t.a);if(gl_FragColor.a<.004)discard;}`;
function layer(N,blend){const g=new THREE.InstancedBufferGeometry();const b=new THREE.PlaneGeometry(1,1);g.index=b.index;g.attributes.position=b.attributes.position;
  const P=new Float32Array(N*3),C=new Float32Array(N*4),S=new Float32Array(N*3);
  g.setAttribute('iPos',new THREE.InstancedBufferAttribute(P,3));g.setAttribute('iCol',new THREE.InstancedBufferAttribute(C,4));g.setAttribute('iSRF',new THREE.InstancedBufferAttribute(S,3));
  g.instanceCount=0;const m=new THREE.ShaderMaterial({uniforms:{map:{value:TEX}},vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,blending:blend});
  const mesh=new THREE.Mesh(g,m);mesh.frustumCulled=false;mesh.renderOrder=blend===THREE.AdditiveBlending?3:2;fxScene.add(mesh);return{N,g,P,C,S,list:[]};}
const ADD=layer(1400,THREE.AdditiveBlending),NRM=layer(900,THREE.NormalBlending);
// particle: {x,y,z,vx,vy,vz,ax,ay,az,drag,life,t,s0,s1,r,vr,f,c0:[r,g,b,a],c1:[r,g,b,a],fin,fout,anim}
function P(L,o){if(L.list.length>=L.N)L.list.shift();L.list.push(Object.assign({vx:0,vy:0,vz:0,ax:0,ay:0,az:0,drag:0,t:0,r:Math.random()*6.28,vr:0,fin:.08,fout:1.4,s1:null},o));}
function tickLayer(L,dt){const keep=[];let n=0;
  for(const p of L.list){p.t+=dt;if(p.t>=p.life)continue;keep.push(p);const k=p.t/p.life,dr=Math.exp(-p.drag*dt);
    p.vx=(p.vx+p.ax*dt)*dr;p.vy=(p.vy+p.ay*dt)*dr;p.vz=(p.vz+p.az*dt)*dr;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.r+=p.vr*dt;
    const a=Math.min(1,k/p.fin)*Math.pow(1-k,p.fout),c0=p.c0,c1=p.c1||c0;
    L.P[n*3]=p.x;L.P[n*3+1]=p.y;L.P[n*3+2]=p.z;
    L.C[n*4]=c0[0]+(c1[0]-c0[0])*k;L.C[n*4+1]=c0[1]+(c1[1]-c0[1])*k;L.C[n*4+2]=c0[2]+(c1[2]-c0[2])*k;L.C[n*4+3]=(c0[3]+(c1[3]-c0[3])*k)*a;
    L.S[n*3]=p.s0+((p.s1??p.s0)-p.s0)*k;L.S[n*3+1]=p.r;L.S[n*3+2]=p.anim?(p.f+Math.floor(p.t*p.anim)%2):p.f;n++;}
  L.list=keep;L.g.instanceCount=n;for(const k of['iPos','iCol','iSRF'])L.g.attributes[k].needsUpdate=true;}
// ---- ground decals (scorch, frost, shock rings) ----
const DEC=[];const dgeo=new THREE.PlaneGeometry(1,1);dgeo.rotateX(-Math.PI/2);
function decal(f,x,z,size,col,life,o={}){const m=new THREE.ShaderMaterial({uniforms:{map:{value:TEX},f:{value:f},c:{value:new THREE.Vector4(...col)}},transparent:true,depthWrite:false,
    blending:o.add?THREE.AdditiveBlending:THREE.NormalBlending,
    vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform sampler2D map;uniform float f;uniform vec4 c;varying vec2 vUv;void main(){vec2 u=(vec2(mod(f,4.),floor(f/4.))+vec2(vUv.x,1.-vUv.y))/vec2(4.,2.);u.y=1.-u.y;vec4 t=texture2D(map,u);gl_FragColor=vec4(c.rgb*(t.a>0.?t.rgb:vec3(1.)),c.a*t.a);}`});
  const me=new THREE.Mesh(dgeo,m);me.position.set(x,(o.y||.09)+DEC.length*.0004,z);me.scale.setScalar(size);me.rotation.y=Math.random()*6.28;me.renderOrder=1;fxScene.add(me);
  DEC.push({me,t:0,life,s0:size,s1:o.s1??size,a0:col[3],fin:o.fin||.05});}
function tickDec(dt){for(let i=DEC.length-1;i>=0;i--){const d=DEC[i];d.t+=dt;const k=d.t/d.life;if(k>=1){fxScene.remove(d.me);d.me.material.dispose();DEC.splice(i,1);continue;}
  d.me.scale.setScalar(d.s0+(d.s1-d.s0)*(1-Math.pow(1-k,3)));d.me.material.uniforms.c.value.w=d.a0*Math.min(1,k/d.fin)*(k<.6?1:1-(k-.6)/.4);}}
// ---- light flashes: one shared point light ----
const FL=new THREE.PointLight(0xff8a3a,0,8,1.6);objScene.add(FL);let flT=0,flD=1,flI=0;
function flash(x,y,z,col,inten,rad,dur){FL.position.set(x,y,z);FL.color.setRGB(...col);FL.distance=rad;flI=inten;flD=dur;flT=0;}
// ---- bolts: jagged ribbons ----
const BOLTS=[];
function bolt(a,b,col=[.75,.85,1],w=.06,life=.14){const n=9,pts=[];for(let i=0;i<=n;i++){const t=i/n,j=i&&i<n?.18:0;pts.push(new THREE.Vector3(a.x+(b.x-a.x)*t+(Math.random()-.5)*j,a.y+(b.y-a.y)*t+(Math.random()-.5)*j,a.z+(b.z-a.z)*t+(Math.random()-.5)*j));}
  const g=new THREE.BufferGeometry(),pos=[];for(let i=0;i<n;i++){const p=pts[i],q=pts[i+1];pos.push(p.x-w,p.y,p.z, p.x+w,p.y,p.z, q.x-w,q.y,q.z, p.x+w,p.y,p.z, q.x+w,q.y,q.z, q.x-w,q.y,q.z,
    p.x,p.y-w,p.z, p.x,p.y+w,p.z, q.x,q.y-w,q.z, p.x,p.y+w,p.z, q.x,q.y+w,q.z, q.x,q.y-w,q.z);}
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));const m=new THREE.MeshBasicMaterial({color:new THREE.Color(...col),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const me=new THREE.Mesh(g,m);fxScene.add(me);BOLTS.push({me,t:0,life});P(ADD,{x:b.x,y:b.y,z:b.z,life:.15,s0:.5,s1:.2,f:0,c0:[col[0],col[1],col[2],.9]});}
function tickBolts(dt){for(let i=BOLTS.length-1;i>=0;i--){const b=BOLTS[i];b.t+=dt;if(b.t>b.life){fxScene.remove(b.me);b.me.geometry.dispose();b.me.material.dispose();BOLTS.splice(i,1);continue;}
  b.me.material.opacity=(1-b.t/b.life)*(Math.random()<.3?.4:1);}}
// ---- ice shards: little crystals that grow out of the ground, then shrink away ----
const ICE=[];const igeo=new THREE.OctahedronGeometry(1,0);igeo.scale(.05,.26,.05);igeo.translate(0,.2,0);
const imat=new THREE.MeshPhongMaterial({color:0xa8d8ff,emissive:0x2a5a80,flatShading:true,transparent:true,opacity:.9,shininess:1,specular:0});
function shards(x,z,n,R,life=1.6){for(let i=0;i<n;i++){const a=Math.random()*6.28,d=R*Math.sqrt(Math.random()),me=new THREE.Mesh(igeo,imat);
    me.position.set(x+Math.cos(a)*d,0,z+Math.sin(a)*d);me.rotation.set((Math.random()-.5)*.9,Math.random()*6.28,(Math.random()-.5)*.9);me.scale.setScalar(0);objScene.add(me);
    ICE.push({me,t:-Math.random()*.08,life,s:.9+Math.random()*1.1});}}
function tickIce(dt){for(let i=ICE.length-1;i>=0;i--){const c=ICE[i];c.t+=dt;if(c.t<0)continue;const k=c.t/c.life;if(k>=1){objScene.remove(c.me);ICE.splice(i,1);continue;}
  c.me.scale.setScalar(c.s*(k<.1?k/.1:k>.75?1-(k-.75)/.25:1));}}
// ================= recipes =================
const rnd2=(a,b)=>a+Math.random()*(b-a);
const FIRE0=[1.8,1.0,.42,.95],FIRE1=[1.0,.22,.03,0],EMB=[1,.6,.2,1];
const V={
  flame(x,y,z,s=1,up=1.6){P(ADD,{x:x+rnd2(-.08,.08)*s,y,z:z+rnd2(-.08,.08)*s,vy:up*rnd2(.7,1.2),vx:rnd2(-.2,.2),vz:rnd2(-.2,.2),drag:1.5,life:rnd2(.4,.7),s0:.55*s,s1:.2*s,f:1+(Math.random()<.5?1:0),r:rnd2(-.25,.25),vr:rnd2(-1,1),
      c0:[1.7,.95,.42,.95],c1:[1.0,.2,.03,.4],fin:.1,fout:1.1});},
  smoke(x,y,z,s=1){P(NRM,{x,y,z,vy:rnd2(.5,1),vx:rnd2(-.3,.3),vz:rnd2(-.3,.3),drag:.8,life:rnd2(1.2,2),s0:.4*s,s1:1.2*s,f:3,vr:rnd2(-.6,.6),c0:[.16,.14,.13,.55],c1:[.1,.09,.09,0],fin:.25,fout:1.2});},
  ember(x,y,z,v=3){const a=Math.random()*6.28;P(ADD,{x,y,z,vx:Math.cos(a)*v*rnd2(.4,1),vy:rnd2(1,3.5),vz:Math.sin(a)*v*rnd2(.4,1),ay:-6,drag:1.2,life:rnd2(.5,1.1),s0:.07,s1:.03,f:4,c0:EMB,c1:[1,.25,.05,.7],fout:1});},
  glow(x,y,z,s,col,life=.25){P(ADD,{x,y,z,life,s0:s,s1:s*1.4,f:0,c0:[...col,1],c1:[...col,0],fin:.02,fout:1});},
  // a rolling fireball: hot core, licking flames that climb, then soot, a ring on the floor, scorch, embers, a burst of light
  fireball(x,z,R){flash(x,1.2,z,[1,.55,.2],6,R*3.2,.7);V.glow(x,.9,z,R*1.2,[1.2,.6,.2],.35);V.glow(x,.6,z,R*.6,[1.5,1.1,.6],.18);
    for(let i=0;i<44;i++){const a=Math.random()*6.28,d=R*.75*Math.sqrt(Math.random()),sp=rnd2(1.2,3.4);
      P(ADD,{x:x+Math.cos(a)*d*.3,y:rnd2(.2,.8),z:z+Math.sin(a)*d*.3,vx:Math.cos(a)*sp,vy:rnd2(1.5,4.5),vz:Math.sin(a)*sp,drag:2.6,ay:1.5,life:rnd2(.7,1.25),s0:rnd2(.5,.85)*R,s1:rnd2(.25,.45)*R*.6,
        f:1+(i&1),r:rnd2(-.4,.4),vr:rnd2(-1.5,1.5),c0:FIRE0,c1:FIRE1,fin:.06,fout:1.1});}
    for(let i=0;i<22;i++){const a=Math.random()*6.28,d=R*.6*Math.random();P(NRM,{x:x+Math.cos(a)*d,y:rnd2(.6,1.6),z:z+Math.sin(a)*d,vx:Math.cos(a)*rnd2(.4,1.4),vy:rnd2(.7,1.6),vz:Math.sin(a)*rnd2(.4,1.4),drag:.9,
        life:rnd2(1.6,2.6),s0:R*.35,s1:R*.85,f:3,vr:rnd2(-.5,.5),c0:[.13,.11,.1,.0],c1:[.07,.06,.06,.0],fin:.3,fout:1});const p=NRM.list[NRM.list.length-1];p.c0=[.13,.11,.1,.6];p.c1=[.07,.06,.06,0];p.t=-.25;}
    for(let i=0;i<34;i++)V.ember(x,rnd2(.3,1),z,R*1.6);
    decal(6,x,z,R*.6,[1,.55,.2,.9],.45,{add:true,s1:R*2.3,y:.12});decal(7,x,z,R*1.9,[1,1,1,.85],7,{fin:.02});
    // the ground keeps burning for a while
    const pts=[];for(let i=0;i<9;i++){const a=Math.random()*6.28,d=R*.85*Math.sqrt(Math.random());pts.push([x+Math.cos(a)*d,z+Math.sin(a)*d,rnd2(2.2,3.6)]);}
    BURN.push(...pts.map(([px,pz,l])=>({x:px,z:pz,t:0,life:l})));},
  // a jet of fire from a point toward another (the palm)
  jet(a,dir,len){for(let i=0;i<22;i++){const sp=rnd2(5,11);P(ADD,{x:a.x,y:a.y,z:a.z,vx:dir.x*sp+rnd2(-.8,.8),vy:rnd2(-.3,.6),vz:dir.z*sp+rnd2(-.8,.8),drag:3.2,life:rnd2(.25,.45),
      s0:rnd2(.25,.4),s1:rnd2(.5,.8),f:1+(i&1),vr:rnd2(-2,2),c0:FIRE0,c1:FIRE1,fin:.05,fout:1.3});}V.glow(a.x,a.y,a.z,.9,[1,.75,.4],.18);},
  frost(x,y,z,R=1){flash(x,1,z,[.55,.8,1],3,R*3,.4);V.glow(x,y,z,R*1.6,[.6,.85,1.3],.5);
    for(let i=0;i<18;i++){const a=Math.random()*6.28,sp=rnd2(.6,2.2)*R;P(NRM,{x,y:rnd2(.2,1.2),z,vx:Math.cos(a)*sp,vy:rnd2(-.1,.4),vz:Math.sin(a)*sp,drag:1.6,life:rnd2(.8,1.4),s0:.35*R,s1:.9*R,f:3,vr:rnd2(-.6,.6),c0:[.8,.92,1,.85],c1:[.85,.95,1,0],fin:.08});}
    for(let i=0;i<14;i++){const a=Math.random()*6.28,sp=rnd2(1.5,4);P(ADD,{x,y,z,vx:Math.cos(a)*sp,vy:rnd2(0,2.5),vz:Math.sin(a)*sp,ay:-5,drag:1.5,life:rnd2(.4,.8),s0:.14,s1:.08,f:5,vr:rnd2(-4,4),c0:[.7,.9,1,1],c1:[.5,.75,1,0]});}
    decal(3,x,z,R*2.2,[.75,.9,1,.6],3.5,{fin:.05});shards(x,z,Math.round(9*R),R*.9,2.2);},
  chillOn(e,dt){if(Math.random()<dt*7)P(NRM,{x:e.x+rnd2(-.35,.35),y:rnd2(.2,e.T.top*.6),z:e.z+rnd2(-.35,.35),vy:-.15,vx:rnd2(-.2,.2),vz:rnd2(-.2,.2),drag:1,life:rnd2(.7,1.1),s0:.25,s1:.5,f:3,c0:[.8,.92,1,.6],c1:[.85,.95,1,0]});
    if(Math.random()<dt*5)P(ADD,{x:e.x+rnd2(-.4,.4),y:rnd2(.3,e.T.top*.7),z:e.z+rnd2(-.4,.4),vy:-.25,life:rnd2(.5,.9),s0:.1,s1:.05,f:5,vr:2,c0:[.7,.9,1,.9],c1:[.6,.8,1,0]});},
  burnOn(e,dt){const s=e.T.boss?1.5:1;if(Math.random()<dt*22*s)V.flame(e.x+rnd2(-.25,.25)*s,rnd2(.2,e.T.top*.55),e.z+rnd2(-.25,.25)*s,.8*s,1.4);
    if(Math.random()<dt*3)V.smoke(e.x,e.T.top*.6,e.z,.6*s);if(Math.random()<dt*4)V.ember(e.x,e.T.top*.5,e.z,1);},
  shockOn(e,dt){if(Math.random()<dt*6){const y=rnd2(.4,e.T.top*.7),a=new THREE.Vector3(e.x+rnd2(-.4,.4),y,e.z+rnd2(-.4,.4)),b=new THREE.Vector3(e.x+rnd2(-.4,.4),y+rnd2(-.4,.4),e.z+rnd2(-.4,.4));bolt(a,b,[.75,.85,1],.025,.1);}},
  hit(e,el){const y=Math.min(1.3,e.T.top*.5);
    if(el==='fire'){for(let i=0;i<7;i++)V.flame(e.x+rnd2(-.2,.2),y+rnd2(-.2,.3),e.z+rnd2(-.2,.2),.9,2.2);for(let i=0;i<6;i++)V.ember(e.x,y,e.z,2.5);V.glow(e.x,y,e.z,.9,[1,.55,.2],.18);}
    else if(el==='cold'){V.glow(e.x,y,e.z,1.1,[.6,.85,1.3],.3);for(let i=0;i<8;i++){const a=Math.random()*6.28;P(ADD,{x:e.x,y,z:e.z,vx:Math.cos(a)*rnd2(1.5,3),vy:rnd2(0,2),vz:Math.sin(a)*rnd2(1.5,3),ay:-5,drag:1.5,life:rnd2(.35,.6),s0:.12,s1:.06,f:5,vr:4,c0:[.75,.9,1,1],c1:[.5,.75,1,0]});}shards(e.x,e.z,2,.4,1.1);}
    else if(el==='light'){for(let i=0;i<3;i++){const a=new THREE.Vector3(e.x,y+1.4,e.z),b=new THREE.Vector3(e.x+rnd2(-.4,.4),y+rnd2(-.3,.3),e.z+rnd2(-.4,.4));bolt(a,b,[.8,.85,1],.04,.2);}flash(e.x,y,e.z,[.7,.8,1],3,4,.15);}},
  bolt,shards,decal,flash,P,ADD,NRM};
const BURN=[];
window.VFX=V;
let _last=performance.now();
window.__vfxTick=function(){const n=performance.now(),dt=Math.min(.05,(n-_last)/1000);_last=n;if(paused)return;
  for(let i=BURN.length-1;i>=0;i--){const b=BURN[i];b.t+=dt;if(b.t>b.life){BURN.splice(i,1);continue;}const k=1-b.t/b.life;
    if(Math.random()<dt*16*k)V.flame(b.x+rnd2(-.2,.2),.05,b.z+rnd2(-.2,.2),1.1*k+.4,1.2);if(Math.random()<dt*1.5*k)V.smoke(b.x,.4,b.z,.7);}
  for(const e of enemies){if(e.dead)continue;if(e.burnT>0)V.burnOn(e,dt);if(e.chillT>0)V.chillOn(e,dt);if(e.shockT>0)V.shockOn(e,dt);}
  tickLayer(ADD,dt);tickLayer(NRM,dt);tickDec(dt);tickBolts(dt);tickIce(dt);
  if(flI>0){flT+=dt;const k=Math.max(0,1-flT/flD);FL.intensity=flI*k*k;if(k<=0)flI=0;}else FL.intensity=0;};
}
