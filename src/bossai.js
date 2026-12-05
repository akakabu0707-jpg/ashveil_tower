// ================= boss blows, two kinds =================
// Unmarked: read the body. Quick, close, no ground sign; the wind-up pose and the red glow are the warning.
// Marked: the big ones. Shortly before they land, the exact area appears on the ground in red, fixed in place.
// The red shape and the hit test are built from the same numbers (ZSHAPE below), so what you see is what hits.
{
const S=x=>x/TELE;   // wind times below are written in real seconds
// ---------- the red, drawn in the floor's own glyphs ----------
// The floor shader reads up to 32 shapes; cells inside turn to red glyphs: a dim scatter, a hatch that fills toward the moment of the blow, a pulsing rim.
const NZ=32,ZT={circle:1,donut:2,sector:3,line:4};
groundMat.uniforms.uZa={value:Array.from({length:NZ},()=>new THREE.Vector4())};groundMat.uniforms.uZb={value:Array.from({length:NZ},()=>new THREE.Vector4())};groundMat.uniforms.uRowX={value:ROW.fx};groundMat.uniforms.uZc={value:Array.from({length:NZ},()=>new THREE.Vector2())};groundMat.uniforms.uZn={value:0};
groundMat.fragmentShader=groundMat.fragmentShader.replace('uniform sampler2D tAtlas,tMap;','uniform sampler2D tAtlas,tMap;uniform vec4 uZa['+NZ+'],uZb['+NZ+'];uniform vec2 uZc['+NZ+'];uniform int uZn;uniform float uRowX,uTime;')
 .replace('gl_FragColor=vec4(litPix*uFill*.5+lit*m*uInk*.7,1.);',`vec3 outc=litPix*uFill*.5+lit*m*uInk*.7;
    float zI=0.,zR=0.,zF=0.,zX=0.;
    for(int i=0;i<${NZ};i++){if(i>=uZn)break;vec4 A=uZa[i];vec2 d=wp-A.yz;float dd=dot(d,d);if(dd>A.w)continue;dd=sqrt(dd);vec4 B=uZb[i];vec2 SC=uZc[i];float sn=SC.x,cs=SC.y,fw=d.x*sn+d.y*cs,lat=d.x*cs-d.y*sn;float sd,fr;
      if(A.x<1.5){sd=dd-B.x;fr=dd-B.x*B.w;}
      else if(A.x<2.5){sd=max(B.x-dd,dd-B.y);fr=(B.y-(B.y-B.x)*B.w)-dd;}
      else if(A.x<3.5){float off=abs(atan(lat,fw));sd=max(max(dd-B.x,B.z-dd),dd*sin(clamp(off-B.y*.5,-1.5707,1.5707)));fr=dd-(B.z+(B.x-B.z)*B.w);}
      else{sd=max(max(-fw,fw-B.x),abs(lat)-B.y*.5);fr=fw-B.x*B.w;}
      if(sd<=0.){if(B.w<0.)zX=max(zX,-B.w);else{zI=1.;if(sd>-.2)zR=1.;if(fr<=0.)zF=1.;}}}
    if(zX>0.||zI>0.){float hz=hash(ci*1.73+3.1);
      float gi=zX>0.?(hz<.5?4.:5.):zR>0.?10.:zF>0.?14.:(hz<.55?0.:3.);
      float mz=texture2D(tAtlas,vec2((gi+f.x)/16.,(uRows-1.-uRowX+f.y)/uRows)).r;
      float pulse=.7+.3*sin(uTime*16.);
      vec3 zc=zX>0.?mix(vec3(1.,.35,.1),vec3(1.,.9,.6),zX)*(1.2+zX*1.3):zR>0.?vec3(1.,.15,.06)*1.7*pulse:zF>0.?vec3(1.,.13,.05)*1.15:vec3(.85,.1,.05)*.75;
      outc=litPix*uFill*.2+zc*mz*uInk*.8;}
    gl_FragColor=vec4(outc,1.);`);
groundMat.needsUpdate=true;
let FADING=[];
function uploadZones(){const za=groundMat.uniforms.uZa.value,zb=groundMat.uniforms.uZb.value;let n=0;
  const zc=groundMat.uniforms.uZc.value;const put=(s,w)=>{if(n>=NZ)return;const a=s.ang||0,bd=s.t==='circle'?s.r:s.t==='donut'?s.r1:s.t==='sector'?s.r:Math.hypot(s.len,s.w);za[n].set(ZT[s.t],s.x,s.z,(bd+.3)*(bd+.3));zc[n].set(Math.sin(a),Math.cos(a));
    if(s.t==='circle')zb[n].set(s.r,0,0,w);else if(s.t==='donut')zb[n].set(s.r0,s.r1,0,w);else if(s.t==='sector')zb[n].set(s.r,s.arc,s.r0||0,w);else zb[n].set(s.len,s.w,0,w);n++;};
  for(const f of FADING)put(f.s,-Math.max(.01,1-f.t/.4));
  for(const e of enemies)if(e.zone){const k=Math.min(1,e.zone.t/e.zone.T);for(const s of e.zone.shapes)put(s,k);}
  for(const g of GZ){const k=Math.min(1,g.t/g.T);for(const s of g.shapes)put(s,k);}
  groundMat.uniforms.uZn.value=n;}
// ---------- hit test: the same numbers that drew the shape ----------
function inside(s,x,z,pad){const dx=x-s.x,dz=z-s.z,d=Math.hypot(dx,dz);
  if(s.t==='circle')return d<=s.r+pad;
  if(s.t==='donut')return d+pad>=s.r0&&d-pad<=s.r1;
  const sn=Math.sin(s.ang),cs=Math.cos(s.ang),fw=dx*sn+dz*cs,lat=dx*cs-dz*sn;
  if(s.t==='line')return fw>=-pad&&fw<=s.len+pad&&Math.abs(lat)<=s.w/2+pad;
  if(s.t==='sector'){if(d>s.r+pad||d<(s.r0||0)-pad)return false;const ex=Math.abs(Math.atan2(lat,fw))-s.arc/2;return ex<=0||(ex<Math.PI/2?d*Math.sin(ex):d)<=pad;}
  return false;}
// ---------- the party as targets ----------
const party=()=>[player,...(window.__party?__party.list:[])].filter(u=>!u.dead);
const tgOf=e=>e.tgt&&!e.tgt.dead?e.tgt:player;
// lock the shapes: from here on the boss neither turns nor drifts, and the ground shows exactly where it lands
function lockZone(e,A){const tg=tgOf(e);e.face=Math.atan2(tg.x-e.x,tg.z-e.z);
  const shapes=A.zone.build(e,tg);const land=A.zone.land?A.zone.land(shapes):null;
  e.zone={shapes,A,t:0,T:A.zone.lead+A.act*(A.zone.at??.45),land};if(A.zone.onLock)A.zone.onLock(e,shapes);}
function clearZone(e){e.zone=null;}
// a blow can land all at once, or travel: each piece hits (and shows) when its time comes
let PEND=[],GZ=[];
// a marked blow that belongs to no one in particular (a corpse bursting, a curse on the floor)
function ground(shapes,lead,dmg,name,fx){GZ.push({shapes,t:0,T:lead,e:{dead:false,T:{name},x:0,z:0},A:{dmg,zone:{fx},big:false}});}
function hitShape(e,A,s,z){const dmg=A.dmg*LV()*1.2;LASTHIT=foeName(e);
  for(const u of party()){if(!inside(s,u.x,u.z,u.r*.5))continue;if(u.hitBy===z)continue;u.hitBy=z;u.zHitT=performance.now();
    const nx=u.x-s.x,nz=u.z-s.z,d=Math.hypot(nx,nz)||1;if(u===player){if(window.__hs)__hs.marked=true;const h0=player.hp;hurtPlayer(dmg,nx/d,nz/d,.7);if(window.__hs){__hs.marked=false;if(player.hp===h0&&player.iframe)__hs.onDodgeMarked();}}else __party.hurtAlly(u,dmg,nx/d,nz/d);}
  for(const v of enemies){if(v===e||v.dead||v.T.boss||v.state==='spawn')continue;if(inside(s,v.x,v.z,v.r*.5))damageEnemy(v,dmg*.8,true,0,0,e);}
  FADING.push({s,t:0});if(A.zone.fx)A.zone.fx(e,s);else burstShape(s,A);}
function fireZone(e,A){const z=e.zone;if(!z)return;
  for(const s of z.shapes){const parts=A.zone.split?A.zone.split(s):[s];parts.forEach((p,i)=>{const dl=p.delay||0;if(dl<=0)hitShape(e,A,p,z);else PEND.push({e,A,s:p,z,t:dl});});}
  if(A.gas)for(const s of z.shapes)if(s.t==='circle')GAS.push({x:s.x,z:s.z,t:3});
  shake=Math.max(shake,A.big?.5:.4);hitstop=Math.max(hitstop,.06);e.zone=null;e.zSpent=true;}
function burstShape(s,A){const col=A.col||[1,.55,.25],gl=A.gl||['^','*','%','.'];let n=s.t==='donut'?120:s.t==='line'?Math.ceil(s.len*7):Math.ceil(Math.PI*(s.r||2)**2*3);n=Math.min(150,n);
  for(let i=0;i<n;i++){let lx,lz;
    if(s.t==='circle'){const a=rnd(0,6.28),r=Math.sqrt(Math.random())*s.r;lx=Math.cos(a)*r;lz=Math.sin(a)*r;}
    else if(s.t==='donut'){const a=rnd(0,6.28),r=rnd(s.r0,s.r1);lx=Math.cos(a)*r;lz=Math.sin(a)*r;}
    else{let f,l;if(s.t==='line'){f=rnd(0,s.len);l=rnd(-s.w/2,s.w/2);}else{const a=rnd(-s.arc/2,s.arc/2),r=Math.sqrt(Math.random())*s.r;f=Math.cos(a)*r;l=Math.sin(a)*r;}
      const sn=Math.sin(s.ang),cs=Math.cos(s.ang);lx=f*sn+l*cs;lz=f*cs-l*sn;}
    addB({x:s.x+lx,y:rnd(.05,.4),z:s.z+lz,vx:rnd(-.3,.3),vy:rnd(1,3.2),vz:rnd(-.3,.3),grav:2,max:rnd(.35,.7),glyph:FXI[pick(gl)],col:[col[0],col[1]*rnd(.7,1.2),col[2]]});}}
// rot and spears thrown during the lead time, landing exactly when the red fills
let FLY=[];
function throwAt(e,shapes,col,gl){for(const s of shapes)FLY.push({x0:e.x,z0:e.z,x:s.x,z:s.z,t:0,T:e.zone?e.zone.T:1,col,gl});}
function updFly(dt){for(const f of FLY){f.t+=dt;const k=Math.min(1,f.t/f.T);const x=f.x0+(f.x-f.x0)*k,z=f.z0+(f.z-f.z0)*k,y=1+Math.sin(k*Math.PI)*3.4-k*.9;
    addB({x,y,z,vx:0,vy:0,vz:0,max:.1,glyph:FXI[f.gl],col:f.col,hot:0});if(k>=1)f.done=true;}FLY=FLY.filter(f=>!f.done);}
// ---------- per frame: lock at the right moment, fill the red, land, clean up ----------
function windTick(e,A){if(!A.zone||e.zone||e.zSpent)return;const W=A.wind*TELE*(e.elite?.85:1);if(e.pt>=W-A.zone.lead)lockZone(e,A);}
function actTick(e,A,k){if(A.zone&&e.zone&&k>=(A.zone.at??.45))fireZone(e,A);if(A.fx&&!e.fxDone&&k>=(A.fxAt??.45)){e.fxDone=true;A.fx(e);}}
function updZones(dt){
  for(const e of enemies){if(e.state!=='act')e.fxDone=false;if(e.state!=='wind'&&e.state!=='act'){e.zone=null;e.zSpent=false;}if(e.zone)e.zone.t+=dt;if(!e.T.boss)continue;e.bigCd=Math.max(0,(e.bigCd||0)-dt);
    if(e.dead)e.zone=null;
    if(e.state==='wind'&&e.atk&&e.atk.lunge>3&&Math.random()<dt*24){const b=e.face+Math.PI+rnd(-.5,.5);addB({x:e.x+Math.sin(b)*e.r,y:.08,z:e.z+Math.cos(b)*e.r,vx:Math.sin(b)*2,vy:rnd(.3,1),vz:Math.cos(b)*2,grav:3,drag:1,max:rnd(.3,.5),glyph:FXI[pick(['.',',',"'"])],col:[.7,.65,.55],hot:0});}
    if(e.state==='rec'&&e.atk&&e.atk.zone&&Math.random()<dt*9)addB({x:e.x+rnd(-.4,.4),y:e.T.top*.8,z:e.z+rnd(-.4,.4),vx:rnd(-.2,.2),vy:.7,vz:rnd(-.2,.2),max:.8,glyph:FXI[pick(['~','.'])],col:[.6,.58,.55],hot:0});}
  for(const g of GZ){g.t+=dt;if(g.t>=g.T){g.done=true;const z={};for(const sh of g.shapes)hitShape(g.e,g.A,sh,z);shake=Math.max(shake,.2);}}GZ=GZ.filter(g=>!g.done);
  for(const p of PEND){p.t-=dt;if(p.t<=0){p.done=true;if(!p.e.dead)hitShape(p.e,p.A,p.s,p.z);}}PEND=PEND.filter(p=>!p.done);
  for(const f of FADING){f.t+=dt;if(f.t>=.4)f.done=true;}FADING=FADING.filter(f=>!f.done);
  updFly(dt);updSpikes(dt);uploadZones();}
// ---------- bone spikes that burst from the floor where a blow lands ----------
let SPIKES=[];
function spike(x,z,h=1,lean=.25){const{g,M}=prop(x,z,rnd(0,6.28));const m=M('bone',pick([0xe8dfc4,0xd8ccac,0xf0e8d4]),.55);
  const H=h*rnd(1.2,1.9);const p=part(g,CY(0,rnd(.17,.27),H,6),m,0,H/2,0);g.rotation.x=rnd(-lean,lean);g.rotation.z=rnd(-lean,lean);g.scale.set(1,.01,1);
  SPIKES.push({g,t:0,hold:rnd(.75,.95)});}
function spikesIn(s,n,h=1){for(let i=0;i<n;i++){let x,z;
  if(s.t==='circle'){const a=rnd(0,6.28),r=Math.sqrt(Math.random())*s.r*.85;x=s.x+Math.cos(a)*r;z=s.z+Math.sin(a)*r;}
  else{const sn=Math.sin(s.ang||0),cs=Math.cos(s.ang||0);let f,l;if(s.t==='line'){f=rnd(.1,s.len-.1);l=rnd(-s.w*.4,s.w*.4);}else{const a=rnd(-s.arc*.45,s.arc*.45),r=rnd(s.r0||0,s.r);f=Math.cos(a)*r;l=Math.sin(a)*r;}
    x=s.x+f*sn+l*cs;z=s.z+f*cs-l*sn;}
  if(!solidAt(x,z))spike(x,z,h);}
  const c=s.t==='circle'?[s.x,s.z]:[s.x+Math.sin(s.ang||0)*(s.len||s.r||0)/2,s.z+Math.cos(s.ang||0)*(s.len||s.r||0)/2];
  for(let i=0;i<10;i++)addB({x:c[0]+rnd(-.5,.5),y:.1,z:c[1]+rnd(-.5,.5),vx:rnd(-1.5,1.5),vy:rnd(1,3),vz:rnd(-1.5,1.5),grav:8,max:rnd(.4,.7),glyph:FXI[pick(['.',',',"'",'%'])],col:[.8,.75,.65],hot:0});}
function updSpikes(dt){for(const s of SPIKES){s.t+=dt;const t=s.t;let k;if(t<.07)k=t/.07;else if(t<s.hold)k=1;else k=Math.max(.01,1-(t-s.hold)/.3);s.g.scale.set(1,k,1);if(t>s.hold+.3){floorG.remove(s.g);s.done=true;}}SPIKES=SPIKES.filter(s=>!s.done);}
// where to run when standing in red (used by the companions, and by the test bot)
function escape(u,pad=.55){for(const e of enemies){const z=e.zone;if(!z)continue;
  for(const s of z.shapes){if(!inside(s,u.x,u.z,u.r+pad))continue;const dx=u.x-s.x,dz=u.z-s.z,d0=Math.hypot(dx,dz),d=d0||1;
    if(s.t==='circle')return d0<.2?[Math.sin(e.face+1.57),Math.cos(e.face+1.57)]:[dx/d,dz/d];
    if(s.t==='donut')return(d-s.r0<s.r1-d)?[-dx/d,-dz/d]:[dx/d,dz/d];
    const sn=Math.sin(s.ang),cs=Math.cos(s.ang),fw=dx*sn+dz*cs,lat=dx*cs-dz*sn,sd=lat>=0?1:-1;
    if(s.t==='sector'){const th=Math.abs(Math.atan2(lat,fw)),a=s.arc/2;if(s.r-d0<d0*Math.sin(Math.max(0,a-th)))return[dx/d,dz/d];
      const lf=-Math.sin(a),ll=Math.cos(a)*sd;return[lf*sn+ll*cs,lf*cs-ll*sn];}
    return[cs*sd,-sn*sd];}}
  return null;}
// ---------- the movesets ----------
const C=(x,z,r)=>({t:'circle',x,z,r}),fwd=(e,d)=>[e.x+Math.sin(e.face)*d,e.z+Math.cos(e.face)*d];
function scatter(e,tg,r,extra,spread){const out=party().map(u=>C(u.x,u.z,r));for(let i=0;i<extra;i++){const a=rnd(0,6.28),d=rnd(1.5,spread);out.push(C(tg.x+Math.cos(a)*d,tg.z+Math.sin(a)*d,r));}return out;}
const atTarget=(r)=>(e,tg)=>[C(tg.x,tg.z,r)],landOn=sh=>[sh[0].x,sh[0].z];
// 骸の王 — the bone king. He decides what to do first, then closes in or keeps his distance to do it.
// Unmarked (read his body): a quick cut, a three-cut chain, a wide sweep pulled far back, a crouched lunging thrust, a hop back with a slash, bone shards thrown.
// Marked (read the floor): a whirl around himself, a slam that splits the floor in a line of bone spikes, a fan of spikes, a leap, spikes under everyone's feet;
// once wounded, a cross of four splits and a double leap.
const K=KING;
const KP2={
  thrW:mk({rsx:.55,rsz:.3,rel:-1.75,lsx:-.6,lsz:-.4,lel:-1,tw:.65,lean:-.12,dip:-.2,stance:.75}),thrS:mk({rsx:-1.55,rsz:.05,rel:-.05,lsx:.3,lsz:-.4,lel:-.6,tw:-.55,lean:.5,dip:-.12,stance:1}),
  whW:mk({rsx:.35,rsz:1.25,rel:-.2,lsx:.3,lsz:-.7,lel:-.6,tw:1.05,lean:.38,dip:-.3,stance:.95}),whS:mk({rsx:-1.45,rsz:1.55,rel:-.05,lsx:-.2,lsz:-1.3,lel:-.3,tw:-.2,lean:.15,dip:-.2,stance:.95}),
  swW:mk({rsx:-1.2,rsz:1.6,rel:-.4,lsx:.3,lsz:-.6,lel:-.6,tw:-1.25,lean:.0,dip:-.12,stance:.8}),swS:mk({rsx:-1.4,rsz:-1.2,rel:-.15,lsx:.2,lsz:-.4,lel:-.6,tw:1.2,lean:.2,dip:-.1,stance:1}),
  thW:mk({rsx:-2.7,rsz:.7,rel:-1.4,lsx:.3,lsz:-.6,lel:-.5,tw:.75,lean:-.22,stance:.4}),thS:mk({rsx:-.5,rsz:-.25,rel:-.1,lsx:.2,lsz:-.4,lel:-.6,tw:-.65,lean:.32,stance:.9}),
  bkW:mk({rsx:-1.6,rsz:1.1,rel:-.5,tw:-.6,lean:.1,dip:-.2,stance:.6}),bkS:mk({rsx:-1.3,rsz:-1.1,rel:-.2,tw:.8,lean:-.35,dip:-.05,stance:.3}),
  rendW:mk({rsx:-3.05,rsz:.12,rel:-.15,lsx:-2.9,lsz:-.12,lel:-.15,lean:-.45,dip:.03,stance:-.25}),rendS:mk({rsx:-.75,rsz:.08,rel:-.05,lsx:-.75,lsz:-.08,lel:-.05,lean:.75,dip:-.35,stance:1}),
  plW:mk({rsx:-2.9,rsz:.1,rel:-.9,lsx:-2.8,lsz:-.1,lel:-.9,lean:-.15,stance:.2}),plS:mk({rsx:-.2,rsz:.05,rel:-.05,lsx:-.2,lsz:-.05,lel:-.05,lean:.55,dip:-.4,stance:.9})};
const kingPose=bossPose(KR);
// the whirl: he turns twice on his heel with the blade out
function whirlPose(e,ph,k){kingPose(e,ph,k);if(ph==='act'){if(e.w0===undefined)e.w0=e.face;e.face=e.w0+ease(k)*Math.PI*4;e.c.slashing=true;}else{e.c.slashing=false;e.w0=undefined;}}
const slamPose=(e,ph,k)=>{kingPose(e,ph,k);e.c.slashing=ph==='act';};
function shards(e){const n=e.p2?5:3;for(let i=0;i<n;i++){const a=e.face+(i-(n-1)/2)*.24;fireArrow(e.x+Math.sin(a)*.7,e.z+Math.cos(a)*.7,a,e,20*LV()*1.2,10);}
  for(let i=0;i<8;i++)addB({x:e.x+Math.sin(e.face)*.7,y:1.6,z:e.z+Math.cos(e.face)*.7,vx:rnd(-1,1),vy:rnd(0,1.5),vz:rnd(-1,1),grav:4,max:.4,glyph:FXI[pick(['.',"'",'%'])],col:[.85,.8,.7],hot:0});}
// a line, cut into pieces that land one after another from the king outward
const splitLine=(n,step)=>s=>Array.from({length:n},(_,i)=>({t:'line',x:s.x+Math.sin(s.ang)*s.len*i/n,z:s.z+Math.cos(s.ang)*s.len*i/n,ang:s.ang,len:s.len/n,w:s.w,delay:i*step}));
const splitFan=(n,step)=>s=>Array.from({length:n},(_,i)=>({t:'sector',x:s.x,z:s.z,ang:s.ang,arc:s.arc,r0:(s.r0||0)+(s.r-(s.r0||0))*i/n,r:(s.r0||0)+(s.r-(s.r0||0))*(i+1)/n,delay:i*step}));
const boneFx=(per,h)=>(e,s)=>{spikesIn(s,per,h);shake=Math.max(shake,.3);};
const KM={
  cut:{wind:S(.5),act:.13,rec:.5,dmg:24,reach:1.5,arc:1,lunge:.55,W:K.slash2.W,S:K.slash2.S},
  c1:{...K.slash1,wind:S(.72),rec:.3},c2:{...K.slash2,wind:S(.42),rec:.3},c3:{...K.slash3,wind:S(.62),rec:1,aoe:null},
  sweep:{wind:S(.9),act:.2,rec:.75,dmg:28,reach:2.2,arc:2.4,lunge:.3,W:KP2.swW,S:KP2.swS},
  thrust:{wind:S(.8),act:.3,rec:.85,dmg:30,reach:1,arc:.8,lunge:3.3,sweep:true,W:KP2.thrW,S:KP2.thrS},
  back:{wind:S(.4),act:.3,rec:.45,dmg:22,reach:1.7,arc:1.4,lunge:-2.6,sweep:true,W:KP2.bkW,S:KP2.bkS},
  shards:{wind:S(.75),act:.16,rec:.65,dmg:20,reach:9,arc:.4,noHit:true,W:KP2.thW,S:KP2.thS,fx:shards},
  whirl:{wind:S(1.5),act:.55,rec:1.25,dmg:34,reach:3,arc:7,noHit:true,big:true,W:KP2.whW,S:KP2.whS,pose:whirlPose,
    zone:{lead:1,at:.5,build:e=>[C(e.x,e.z,3.1)],fx:(e,s)=>{for(let i=0;i<48;i++){const a=i/48*6.283;addB({x:s.x+Math.cos(a)*s.r*.9,y:1,z:s.z+Math.sin(a)*s.r*.9,vx:-Math.sin(a)*5,vy:0,vz:Math.cos(a)*5,drag:3,max:.45,glyph:FXI[pick(['-','/','\\','~'])],col:[.9,.92,1],hot:0});}}}},
  rend:{wind:S(1.5),act:.2,rec:1.3,dmg:36,reach:8,arc:.2,noHit:true,big:true,W:KP2.rendW,S:KP2.rendS,pose:slamPose,
    zone:{lead:1.05,at:.6,build:e=>[{t:'line',x:e.x,z:e.z,ang:e.face,len:8.5,w:1.6}],split:splitLine(9,.035),fx:boneFx(3,1.2)}},
  fan:{wind:S(1.5),act:.18,rec:1.2,dmg:32,reach:6,arc:1.4,noHit:true,big:true,W:KP2.swW,S:KP2.swS,pose:slamPose,
    zone:{lead:1.05,at:.5,build:e=>[{t:'sector',x:e.x,z:e.z,ang:e.face,r:6.5,arc:1.35,r0:.6}],split:splitFan(6,.05),fx:boneFx(3,.9)}},
  leap:{...K.leap,wind:S(1.5),rec:1.15,slam:null,big:true,zone:{lead:1,at:1,build:atTarget(2.4),land:landOn,fx:(e,s)=>{spikesIn({t:'circle',x:s.x,z:s.z,r:s.r},6,.7);for(let i=0;i<36;i++){const a=i/36*6.283;addB({x:s.x,y:.12,z:s.z,vx:Math.cos(a)*7,vy:0,vz:Math.sin(a)*7,drag:5,max:.45,glyph:FXI[pick(['-','~','.'])],col:[.85,.8,.7],hot:0});}}}},
  cage:{wind:S(1.6),act:.2,rec:1.1,dmg:30,reach:12,arc:7,noHit:true,big:true,W:KP2.plW,S:KP2.plS,pose:slamPose,
    zone:{lead:1.15,at:.5,build:(e,tg)=>scatter(e,tg,1.45,e.p2?2:1,4),fx:boneFx(7,1.3)}},
  cross:{wind:S(1.7),act:.2,rec:1.45,dmg:36,reach:8,arc:7,noHit:true,big:true,W:KP2.rendW,S:KP2.rendS,pose:slamPose,
    zone:{lead:1.2,at:.6,build:e=>[0,1,2,3].map(i=>({t:'line',x:e.x,z:e.z,ang:e.face+i*Math.PI/2,len:7.5,w:1.4})),split:splitLine(5,.06),fx:boneFx(2,1.1)}}};
KM.c1.next=KM.c2;KM.c2.next=KM.c3;
KM.leapB={...KM.leap,wind:S(1),zone:{...KM.leap.zone,lead:.8}};KM.leap2={...KM.leap,rec:.35,next:KM.leapB};
// what he wants to do, how much he likes it up close / mid / far, and the range he'll do it from
const KTABLE=[
  {A:KM.cut,w:[3,1,.3],max:1.4},{A:KM.c1,w:[3,1.2,.4],max:1.4},{A:KM.sweep,w:[2.5,1,.4],max:1.9},
  {A:KM.thrust,w:[.6,2.5,1.5],min:1.2,max:3.6},{A:KM.back,w:[1.6,0,0],max:1.2},{A:KM.shards,w:[.3,1.6,2.4],min:2.2,max:9},
  {A:KM.whirl,w:[3.5,1.4,.5],max:1.9},{A:KM.rend,w:[2,3,2.5],max:7},{A:KM.fan,w:[2,2.5,1.3],max:4.5},
  {A:KM.leap,w:[.4,2,3],min:2,max:7},{A:KM.cage,w:[1.6,2,2.4],max:12},
  {A:KM.cross,w:[2.5,2.5,1.5],max:6,p2:true},{A:KM.leap2,w:[.5,2,3],min:2,max:7,p2:true}];
// 澱みの母 — a heap of rot: lurches, then the heavy slams, a leap, rot spat at everyone, and when wounded a flood around her
const MM={
  bump:{wind:S(.6),act:.3,rec:.6,dmg:26,reach:1.1,arc:1.2,lunge:2.2,sweep:true},
  slam:{...MIRE.slam,wind:S(1.4),rec:1.3,aoe:null,noHit:true,big:true,zone:{lead:.95,at:.5,build:e=>{const[x,z]=fwd(e,1.9);return[C(x,z,2.2)];}},gl:['o','~','.']},
  leap:{...MIRE.leap,wind:S(1.6),rec:1.4,slam:null,big:true,zone:{lead:1.1,at:1,build:atTarget(2.8),land:landOn},gl:['o','~','%']},
  spit:{cool:6,wind:S(1.3),act:.14,rec:.9,dmg:22,reach:9,arc:7,noHit:true,big:true,gas:true,zone:{lead:1.1,at:.5,build:(e,tg)=>scatter(e,tg,1.3,1,3.5),onLock:(e,sh)=>throwAt(e,sh,e.c.splat||[.6,.8,.3],'%')},gl:['o','~','.']},
  flood:{cool:14,wind:S(1.9),act:.2,rec:1.6,dmg:40,reach:5,arc:7,noHit:true,big:true,gas:true,zone:{lead:1.4,at:.5,build:e=>[C(e.x,e.z,4.6)]},gl:['o','~','%','.']}};
// 灰の槍騎士 — the spear: a thrust chain, a charge you read from his crouch, a spin, and the marked ones: a long skewer, a dive, a rain of spears
const L=LANCE;
const LM={t1:{...L.t1,rec:.28},t2:{...L.t2},t3:{...L.t3,rec:.8},charge:{...L.charge,rec:.95},spin:{...L.spin,rec:.8},
  skewer:{wind:S(1.5),act:.14,rec:1.2,dmg:34,reach:9,arc:.2,lunge:.8,noHit:true,big:true,W:LANP.WC,S:LANP.SC,zone:{lead:1,at:.45,build:e=>[{t:'line',x:e.x,z:e.z,ang:e.face,len:9,w:1.5}]},col:[.9,.85,.75],gl:['-','=','.']},
  dive:{...L.dive,wind:S(1.5),rec:1.3,slam:null,big:true,zone:{lead:1,at:1,build:atTarget(2.2),land:landOn},gl:['.',',','#']},
  rain:{cool:10,wind:S(1.6),act:.18,rec:1.1,dmg:28,reach:9,arc:7,noHit:true,big:true,W:LANP.WL,S:LANP.SL,zone:{lead:1.2,at:.5,build:(e,tg)=>scatter(e,tg,1.4,3,5),onLock:(e,sh)=>throwAt(e,sh,[.95,.9,.75],'|')},col:[.9,.85,.75],gl:['|','!','.']}};
LM.t1.next=LM.t2;LM.t2.next=LM.t3;
// 塔の主 — the executioner: a three-cut chain and a dashing cut, then fire: a wall in a line, a nova, a fan, and at the end an eclipse whose only shelter is at his feet
const DM={c1:{...LORD.c1,rec:.3},c2:{...LORD.c2},c3:{...LORD.c3,aoe:null,rec:.9},
  dash:{wind:S(.65),act:.26,rec:.7,dmg:30,reach:1.3,arc:1,lunge:3.6,sweep:true,W:LORDP.W1,S:LORDP.S1},
  fire:{wind:S(1.4),act:.12,rec:1,dmg:30,reach:9,arc:.2,noHit:true,big:true,W:LORDP.WF,S:LORDP.SF,zone:{lead:1,at:.45,build:e=>[{t:'line',x:e.x,z:e.z,ang:e.face,len:9.5,w:1.4}]}},
  nova:{wind:S(1.6),act:.15,rec:1.4,dmg:36,reach:4,arc:7,noHit:true,big:true,W:LORDP.WR,S:LORDP.SR,zone:{lead:1.1,at:.5,build:e=>[C(e.x,e.z,3.7)]}},
  fan:{wind:S(1.6),act:.14,rec:1.1,dmg:32,reach:6,arc:1.7,noHit:true,big:true,W:LORDP.WF,S:LORDP.SF,zone:{lead:1.15,at:.45,build:e=>[{t:'sector',x:e.x,z:e.z,ang:e.face,r:6.5,arc:1.5}]}},
  eclipse:{cool:28,wind:S(2.6),act:.2,rec:2,dmg:46,reach:10,arc:7,noHit:true,big:true,W:LORDP.WR,S:LORDP.SR,zone:{lead:2,at:.5,build:e=>[{t:'donut',x:e.x,z:e.z,r0:2.3,r1:11}]}}};
DM.c1.next=DM.c2;DM.c2.next=DM.c3;
// ---------- choosing: by distance, never the same big blow twice running, a breather between big ones ----------
function choose(e,opts){const now=RUNST.time;e.cool=e.cool||new Map();let pool=opts.filter(o=>o[1]>0&&!(o[0]&&o[0].big&&e.bigCd>0)&&!(o[0]&&o[0]===e.lastA&&o[0].big)&&!(o[0]&&(e.cool.get(o[0])||0)>now));
  const tot=pool.reduce((a,o)=>a+o[1],0);if(!tot)return null;let r=Math.random()*tot;
  for(const o of pool){r-=o[1];if(r<=0){const A=o[0];if(A){e.lastA=A;if(A.cool)e.cool.set(A,now+A.cool);if(A.big)e.bigCd=rnd(4.5,7)*(e.p2?.75:1);}else e.cd=rnd(.35,.7);return A;}}return null;}
// intent first: pick a move from everything he knows (distance only tilts the odds), then walk or run into its range and do it
const band=(w,g)=>g<2?w[0]:g<5?w[0]+(w[1]-w[0])*(g-2)/3:g<8?w[1]+(w[2]-w[1])*(g-5)/3:w[2];
function planPick(e,g,table){const now=RUNST.time;
  if(!e.plan){const hist=e.hist||(e.hist=[]);
    const opts=table.filter(o=>!o.p2||e.p2).map(o=>{let w=band(o.w,g);if(o.A.big&&e.bigCd>0)w=0;if(hist[0]===o.A)w*=.12;else if(hist[1]===o.A)w*=.45;
      if(o.A.big&&!e.bigCd)w*=1.35;if(o.A.cool&&(e.cool&&e.cool.get(o.A)||0)>now)w=0;return[o,w];});
    const tot=opts.reduce((a,o)=>a+o[1],0);let r=Math.random()*tot,P=null;for(const o of opts){r-=o[1];if(r<=0){P=o[0];break;}}
    if(!P)return null;e.plan=P;e.planAt=now;}
  const P=e.plan;
  if(g<=P.max&&g>=(P.min||-9)){e.plan=null;const A=P.A;if(window.__mv)__mv.push(Object.keys(KM).find(k=>KM[k]===A)||'?');(e.hist||(e.hist=[])).unshift(A);e.hist.length=Math.min(e.hist.length,3);
    if(A.big)e.bigCd=rnd(2.2,3.6)*(e.p2?.8:1);if(A.cool)(e.cool||(e.cool=new Map())).set(A,now+A.cool);return A;}
  if(now-e.planAt>3.2||(P.min&&g<P.min&&now-e.planAt>.6)){e.plan=null;e.cd=.15;}
  return null;}
// 陽喰らいのザルヴォス — the king's arts, and the sun he swallowed: an eclipse that spreads in rings, burning bone that rains, and once wounded he draws you in and lets the sun out
const emb=(s,n)=>{if(!window.VOXFX)return;for(let i=0;i<n;i++){let x=s.x,z=s.z;if(s.t==='circle'){const a=rnd(0,6.28),d=Math.sqrt(Math.random())*s.r;x+=Math.cos(a)*d;z+=Math.sin(a)*d;}
  else if(s.t==='sector'){const a=s.ang+rnd(-s.arc,s.arc),d=rnd(s.r0||0,s.r);x+=Math.sin(a)*d;z+=Math.cos(a)*d;}VOXFX.spark(x,rnd(.05,.4),z,pick([[1,.55,.15],[1,.75,.3],[.9,.3,.08]]));}};
const sunFx=n=>(e,s)=>{emb(s,n);shake=Math.max(shake,.32);};
const ring=(x,z,r0,r,dl)=>({t:'sector',x,z,ang:0,arc:Math.PI,r0,r,delay:dl});
function devourPose(e,ph,k){slamPose(e,ph,k);if(ph!=='wind'||player.dead||k<.15)return;const now=performance.now(),dt=Math.min(.05,(now-(e._dv||now))/1000);e._dv=now;
  const dx=e.x-player.x,dz=e.z-player.z,d=Math.hypot(dx,dz);if(d>1.2&&d<11&&player.state!=='roll'){const v=2.6*dt;player.x+=dx/d*v;player.z+=dz/d*v;collide(player);}
  if(window.VOXFX&&Math.random()<.5){const a=rnd(0,6.28),r=rnd(3,6);VOXFX.spark(e.x+Math.cos(a)*r,rnd(.2,1.5),e.z+Math.sin(a)*r,[1,.6,.2]);}}
const ZM={...KM,
  eclipse:{wind:S(1.6),act:.25,rec:1.35,dmg:40,reach:7,arc:7,noHit:true,big:true,W:KP2.plW,S:KP2.plS,pose:slamPose,
    zone:{lead:1.15,at:.5,build:e=>[C(e.x,e.z,6.6)],split:s=>[C(s.x,s.z,2.2),ring(s.x,s.z,2.2,4.4,.32),ring(s.x,s.z,4.4,6.6,.64)].map((p,i)=>(p.delay=i*.32,p)),fx:sunFx(40)}},
  sunrain:{wind:S(1.4),act:.2,rec:1.05,dmg:32,reach:12,arc:7,noHit:true,big:true,W:KP2.thW,S:KP2.thS,pose:slamPose,
    zone:{lead:1.1,at:.5,build:(e,tg)=>scatter(e,tg,1.5,e.p2?6:4,5.5),fx:(e,s)=>{emb(s,24);spikesIn(s,3,.9);shake=Math.max(shake,.2);}}},
  devour:{cool:12,wind:S(2.1),act:.3,rec:1.6,dmg:52,reach:4,arc:7,noHit:true,big:true,W:KP2.whW,S:KP2.plS,pose:devourPose,
    zone:{lead:1.5,at:.5,build:e=>[C(e.x,e.z,3.8)],fx:sunFx(70)}}};
const ZTABLE=[...KTABLE,{A:ZM.eclipse,w:[2.6,2,1],max:5},{A:ZM.sunrain,w:[1,2.2,2.8],max:12},{A:ZM.devour,w:[1.5,2.5,2],max:9,p2:true}];
ETYPES.zalvos={...ETYPES.skking,name:'陽喰らいのザルヴォス',make:()=>{const st=skeleton({king:true});return window.__vZalvos?__vZalvos(st):st;},scale:1.9,spd:1.7};
XPV.zalvos=320;FOE_N.zalvos='陽喰らいのザルヴォス';
// 灰の槍騎士 as a 3F elite, on the standard body: the thrust chain, the charge, the spin, the long skewer (no wounded-phase arts)
ETYPES.lancerE={...ETYPES.lancer,name:'灰の槍騎士',boss:false,hp:110,scale:1.35,make:()=>buildHero({weapon:mkW('spear'),head:mkA('gateknight','head'),body:mkA('gateknight','body'),legs:mkA('gateknight','legs'),shield:mkA('gateknight','shield')})};
XPV.lancerE=60;FOE_N.lancerE='灰の槍騎士';
// 沈黙の聖堂層: the bell-ringer's moves — a heavy swing, and the toll: rings of sound spreading from where the bell strikes
const iceFx=n=>(e,s)=>{if(window.VOXFX){for(let i=0;i<n;i++){let x=s.x,z=s.z;if(s.t==='circle'){const a=rnd(0,6.28),d=Math.sqrt(Math.random())*s.r;x+=Math.cos(a)*d;z+=Math.sin(a)*d;}else if(s.t==='sector'){const a=s.ang+rnd(-s.arc,s.arc),d=rnd(s.r0||0,s.r);x+=Math.sin(a)*d;z+=Math.cos(a)*d;}VOXFX.spark(x,rnd(.05,.5),z,pick([[.7,.85,1.2],[.9,1,1.3],[.5,.7,1.1]]));}}shake=Math.max(shake,.22);};
const BM={swing:{wind:S(.85),act:.2,rec:.75,dmg:30,reach:2,arc:1.6,lunge:.45,W:KP2.swW,S:KP2.swS},
  toll:{wind:S(1.35),act:.25,rec:1.15,dmg:34,reach:4,arc:7,noHit:true,big:true,W:KP2.rendW,S:KP2.rendS,pose:slamPose,
    zone:{lead:1.05,at:.55,build:e=>{const[x,z]=fwd(e,1.2);return[C(x,z,4.6)];},split:s=>[C(s.x,s.z,1.6),ring(s.x,s.z,1.6,3.1,.34),ring(s.x,s.z,3.1,4.6,.68)],fx:iceFx(34)}}};
window.__BM=BM;
// 無音の聖女ヴェルミナ — read her body: a staff thrust, a wide sweep, she steps to your side and strikes.
// Read the floor: the veil of silence round her (caught in it, your arts are sealed for a while), frozen bells falling on you,
// rings sung outward twice, and once wounded a procession of three white lines and the sisters she calls.
let SILT=0;window.__silT=()=>SILT;
const silence=(e,s)=>{iceFx(60)(e,s);if(inside(s,player.x,player.z,player.r*.5)&&!player.dead&&!player.iframe){SILT=4;}};
setInterval(()=>{if(SILT>0&&!paused)SILT=Math.max(0,SILT-.1);},100);
function vBlinkPose(e,ph,k){slamPose(e,ph,k);if(ph==='wind'&&k>.3&&!e._bl){e._bl=1;const p=player,a=Math.atan2(e.x-p.x,e.z-p.z)+(Math.random()<.5?1:-1)*rnd(1.1,1.8),d=1.7;
    const nx=p.x+Math.sin(a)*d,nz=p.z+Math.cos(a)*d;if(window.VOXFX)VOXFX.puff(e.x,1.4,e.z,[.85,.92,1.2],22);if(!solidAt(nx,nz)){e.x=nx;e.z=nz;collide(e);}e.face=Math.atan2(p.x-e.x,p.z-e.z);if(window.VOXFX)VOXFX.puff(e.x,1.4,e.z,[.85,.92,1.2],22);}
  if(ph!=='wind')e._bl=0;}
const VM={
  thrust:{...KM.thrust,dmg:34,wind:S(.7),lunge:2.6},
  sweep:{...KM.sweep,dmg:32,wind:S(.85)},
  step:{wind:S(.75),act:.18,rec:.7,dmg:34,reach:1.9,arc:1.5,lunge:.4,W:KP2.swW,S:KP2.swS,pose:vBlinkPose},
  veil:{cool:9,wind:S(1.5),act:.3,rec:1.2,dmg:30,reach:5,arc:7,noHit:true,big:true,W:KP2.plW,S:KP2.plS,pose:slamPose,
    zone:{lead:1.25,at:.5,build:e=>[C(e.x,e.z,4.2)],fx:silence}},
  bells:{wind:S(1.3),act:.2,rec:1,dmg:34,reach:12,arc:7,noHit:true,big:true,W:KP2.thW,S:KP2.thS,pose:slamPose,
    zone:{lead:1.1,at:.5,build:(e,tg)=>scatter(e,tg,1.5,e.p2?5:3,5),fx:(e,s)=>{iceFx(26)(e,s);spikesIn(s,3,.8);}}},
  canon:{wind:S(1.6),act:.25,rec:1.3,dmg:36,reach:8,arc:7,noHit:true,big:true,W:KP2.rendW,S:KP2.rendS,pose:slamPose,
    zone:{lead:1.15,at:.55,build:e=>[C(e.x,e.z,7.2)],split:s=>[ring(s.x,s.z,1.4,3,0),ring(s.x,s.z,3,4.6,.32),ring(s.x,s.z,4.6,6,.64),ring(s.x,s.z,6,7.2,.96)],fx:iceFx(30)}},
  march:{wind:S(1.7),act:.25,rec:1.4,dmg:38,reach:9,arc:7,noHit:true,big:true,W:KP2.rendW,S:KP2.rendS,pose:slamPose,
    zone:{lead:1.2,at:.6,build:e=>[-1,0,1].map(i=>{const a=e.face+Math.PI/2;return{t:'line',x:e.x+Math.sin(a)*i*2.4,z:e.z+Math.cos(a)*i*2.4,ang:e.face,len:9,w:1.3};}),split:splitLine(6,.05),fx:iceFx(24)}}};
const VTABLE=[{A:VM.thrust,w:[1,2.5,1.4],min:1.2,max:3.6},{A:VM.sweep,w:[3,1,.3],max:2.1},{A:VM.step,w:[.4,2.6,2.2],min:2.2,max:8},
  {A:VM.veil,w:[3,1.5,.5],max:3.2},{A:VM.bells,w:[1,2.2,2.8],max:12},{A:VM.canon,w:[2.2,2,1],max:5},{A:VM.march,w:[1.5,2.5,2],max:8,p2:true}];
ETYPES.vermina={...ETYPES.skking,name:'無音の聖女ヴェルミナ',make:()=>{const st=skeleton({king:true});return window.__vVermina?__vVermina(st):st;},scale:1.95,spd:1.55,hitY:1.9,
  phase2(e){for(const s of[-1,1]){const n=spawn('nun',e.x+s*2.2,e.z+1,{state:'chase'});n.room=e.room;}for(const m of e.c.mats)m.userData.e+=.2;}};
XPV.vermina=480;FOE_N.vermina='無音の聖女ヴェルミナ';
ETYPES.zalvos.phase2=function(e){for(const s of[-1,1]){const k=spawn('skel',e.x+s*2,e.z+1,{});k.room=e.room;}};
window.__iceFx=iceFx;window.__zoneC=C;
const MOVES={
  vermina:{atk:VM.sweep,pick(e,g){return planPick(e,g,VTABLE);}},
  lancerE:{atk:LM.t1,pick(e,g){if(g<2.2)return choose(e,[[LM.t1,4],[LM.spin,1.5],[LM.skewer,1]]);if(g<7)return choose(e,[[LM.charge,3],[LM.skewer,1.5],[null,3]]);return choose(e,[[LM.charge,2],[null,3]]);}},
  zalvos:{atk:KM.cut,pick(e,g){return planPick(e,g,ZTABLE);}},
  skking:{atk:KM.cut,pick(e,g){return planPick(e,g,KTABLE);}},
  mire:{atk:MM.bump,pick(e,g){const p2=e.p2;
    if(g<2)return choose(e,[[MM.bump,3],[MM.slam,3],[p2?MM.flood:null,2]]);
    if(g<5)return choose(e,[[MM.bump,2],[MM.leap,2],[MM.spit,2],[null,3]]);
    return choose(e,[[MM.leap,2],[MM.spit,3],[null,3]]);}},
  lancer:{atk:LM.t1,pick(e,g){const p2=e.p2;
    if(g<2.2)return choose(e,[[LM.t1,4],[LM.spin,2],[LM.skewer,1],[p2?LM.rain:null,1]]);
    if(g<6)return choose(e,[[LM.charge,3],[LM.skewer,2],[LM.dive,p2?2:1],[p2?LM.rain:null,1.5],[null,3]]);
    return choose(e,[[LM.charge,3],[LM.skewer,2],[LM.dive,1.5],[null,3]]);}},
  lord:{atk:DM.c1,pick(e,g){const p2=e.p2;
    if(g<1.8)return choose(e,[[DM.c1,4],[DM.nova,2],[p2?DM.fan:null,1.5],[p2&&!e.eclDone?DM.eclipse:null,1]]);
    if(g<5)return choose(e,[[DM.dash,3],[DM.fire,2],[p2?DM.fan:null,2],[p2?DM.eclipse:null,.6],[null,3]]);
    return choose(e,[[DM.dash,3],[DM.fire,2.5],[null,3]]);}}};
for(const[k,m]of Object.entries(MOVES)){const T=ETYPES[k];T.atk=m.atk;T.pickAtk=m.pick;}
window.__zones={ground,sp:()=>SPIKES,fad:()=>FADING,spike,spikesIn,windTick,actTick,updZones,escape,inside,clearZone,MOVES:{skking:KM,mire:MM,lancer:LM,lord:DM}};
}
