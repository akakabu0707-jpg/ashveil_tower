// ================= hero clips: straight-sword combo, 穿突 (charged fang thrust), 燎原 (ult: palm thrust → blast) =================
// keys use the hero's grip pose (gx,gy,gz sword pivot in torso space; rx,ry,rz blade rotation) plus body fields,
// lt/lw = off-hand target (torso space) and how much it overrides the normal off-hand, shake = tremble on the grip.
{
const HB={...KDEF,lt:[-.25,.14,.08],lw:0,shake:0};
const hk=keys=>keys.map(k=>({...HB,...k}));
const G=CATSTANCE.sword.guard;const g=o=>({...G,...o});
// 1: rising diagonal from high on the sword side, down across to the off hip
const SW1=hk([
  {t:0,...g({})},
  {t:.35,e:'io',...g({gx:.26,gy:.3,gz:.08,rx:1.15,ry:1.6,rz:.1,tw:.45,lean:0,stance:.3,dip:-.04})},
  {t:1,  e:'out',gx:.34,gy:.44,gz:-.06,rx:.9,ry:2.35,rz:.15,tw:.8,lean:-.06,dip:-.05,stance:.3,lt:[-.32,.2,.22],lw:.6},
  {t:1.45,e:'in', gx:.08,gy:.3,gz:.48,rx:1.5,ry:.2,rz:0,tw:0,lean:.18,dip:-.08,stance:.85},
  {t:2,  e:'out',gx:-.28,gy:.12,gz:.24,rx:1.95,ry:-1.6,rz:-.1,tw:-.85,lean:.3,dip:-.11,stance:1,lt:[-.36,.02,-.12],lw:.6},
  {t:2.3,e:'out',gx:-.32,gy:.06,gz:.16,rx:2.05,ry:-1.85,rz:-.12,tw:-.95,lean:.32,dip:-.12,stance:1,lt:[-.36,.02,-.14],lw:.5},
  {t:3,  e:'io', ...g({})},
]);
// 2: flat backhand from the off side back across to the sword side
const SW2=hk([
  {t:0,  gx:-.32,gy:.06,gz:.16,rx:2.05,ry:-1.85,rz:-.12,tw:-.95,lean:.32,dip:-.12,stance:1},
  {t:1,  e:'out',gx:-.32,gy:.3,gz:.0,rx:1.4,ry:-2.3,rz:-.1,tw:-.9,lean:-.02,dip:-.06,stance:.35,lt:[-.2,.25,.3],lw:.5},
  {t:1.45,e:'in', gx:0,gy:.26,gz:.5,rx:1.52,ry:0,rz:0,tw:0,lean:.2,dip:-.08,stance:.85},
  {t:2,  e:'out',gx:.3,gy:.22,gz:.22,rx:1.55,ry:1.65,rz:.1,tw:.85,lean:.26,dip:-.1,stance:1,lt:[-.4,.1,-.15],lw:.6},
  {t:2.3,e:'out',gx:.33,gy:.2,gz:.12,rx:1.6,ry:1.95,rz:.12,tw:.95,lean:.26,dip:-.1,stance:1,lt:[-.4,.1,-.18],lw:.5},
  {t:3,  e:'io', ...g({})},
]);
// 3: heavy overhead — rise, hang at the top, then the whole body drops into it
const SW3=hk([
  {t:0,  gx:.33,gy:.2,gz:.12,rx:1.6,ry:1.95,rz:.12,tw:.95,lean:.26,dip:-.1,stance:1},
  {t:.55,e:'io', gx:.1,gy:.62,gz:.05,rx:-.2,ry:.3,rz:0,tw:.25,lean:-.15,dip:0,stance:.4,lt:[-.12,.62,.08],lw:.8},
  {t:.85,e:'out',gx:.04,gy:.82,gz:-.1,rx:-.85,ry:0,rz:0,tw:.05,lean:-.3,dip:.03,stance:.3,lt:[-.06,.8,-.06],lw:1},
  {t:1,  e:'lin',gx:.04,gy:.83,gz:-.11,rx:-.88,ry:0,rz:0,tw:.05,lean:-.31,dip:.03,stance:.3,lt:[-.06,.81,-.07],lw:1,shake:.008},
  {t:1.5,e:'in', gx:.02,gy:.55,gz:.42,rx:.9,ry:0,rz:0,tw:0,lean:.2,dip:-.1,stance:.9,lt:[-.04,.55,.38],lw:1},
  {t:2,  e:'out',gx:0,gy:.02,gz:.44,rx:2.2,ry:0,rz:0,tw:0,lean:.58,dip:-.26,stance:1,lt:[-.03,.04,.4],lw:1},
  {t:2.45,e:'lin',gx:0,gy:.03,gz:.43,rx:2.18,ry:0,rz:0,tw:0,lean:.55,dip:-.25,stance:1,lt:[-.03,.05,.39],lw:.9},
  {t:3,  e:'io', ...g({})},
]);
COMBO[0].clip=SW1;COMBO[1].clip=SW2;COMBO[2].clip=SW3;Object.assign(COMBO[2],{wind:.55,act:.13,rec:.6});
// 穿突: sink low, draw the blade back along the hip with the off hand aimed at the target, shiver — then the whole body goes
const FANG=hk([
  {t:0,...g({})},
  {t:.35,e:'out',gx:.24,gy:.1,gz:-.1,rx:1.5,ry:.15,rz:0,tw:.5,lean:.1,dip:-.12,stance:.6,lt:[-.15,.3,.4],lw:.9},
  {t:.75,e:'io', gx:.26,gy:.04,gz:-.3,rx:1.53,ry:.05,rz:0,tw:.7,lean:.24,dip:-.2,stance:.75,lt:[-.12,.28,.5],lw:1},
  {t:1,  e:'lin',gx:.27,gy:.04,gz:-.31,rx:1.53,ry:.05,rz:0,tw:.72,lean:.25,dip:-.21,stance:.75,lt:[-.12,.28,.5],lw:1,shake:.012},
  {t:1.35,e:'in', gx:.04,gy:.2,gz:.58,rx:1.56,ry:-.02,rz:0,tw:-.3,lean:.5,dip:-.14,stance:1,lt:[-.42,.1,-.22],lw:1},
  {t:2,  e:'out',gx:.02,gy:.21,gz:.6,rx:1.57,ry:-.02,rz:0,tw:-.32,lean:.48,dip:-.13,stance:1,lt:[-.42,.1,-.24],lw:1},
  {t:2.45,e:'lin',gx:.02,gy:.2,gz:.58,rx:1.57,ry:-.02,rz:0,tw:-.3,lean:.45,dip:-.13,stance:1,lt:[-.42,.1,-.22],lw:.9},
  {t:3,  e:'io', ...g({})},
]);
Object.assign(ARTP.pierce,{wind:.42,act:.2,rec:.32,clip:FANG,reseek:true});
// 燎原: sword swept back, off hand drawn to the chest gathering fire, then the palm drives out and the blast goes off in front
const ULT=hk([
  {t:0,...g({})},
  {t:.3, e:'out',gx:.3,gy:.16,gz:-.2,rx:1.6,ry:2.3,rz:.1,tw:.5,lean:-.05,dip:-.1,stance:.5,lt:[-.12,.24,.12],lw:1},
  {t:.85,e:'io', gx:.32,gy:.18,gz:-.26,rx:1.6,ry:2.6,rz:.1,tw:.7,lean:-.1,dip:-.15,stance:.55,lt:[-.04,.26,.06],lw:1},
  {t:1,  e:'lin',gx:.32,gy:.18,gz:-.27,rx:1.6,ry:2.6,rz:.1,tw:.72,lean:-.1,dip:-.16,stance:.55,lt:[-.04,.26,.06],lw:1,shake:.01},
  {t:1.55,e:'in',gx:.34,gy:.16,gz:-.22,rx:1.6,ry:3.4,rz:.1,tw:-.85,lean:.36,dip:-.17,stance:1,lt:[-.1,.5,.66],lw:1},
  {t:2,  e:'out',gx:.34,gy:.16,gz:-.22,rx:1.6,ry:3.45,rz:.1,tw:-.9,lean:.34,dip:-.16,stance:1,lt:[-.1,.5,.67],lw:1},
  {t:2.5,e:'lin',gx:.33,gy:.15,gz:-.2,rx:1.6,ry:3.3,rz:.1,tw:-.75,lean:.28,dip:-.14,stance:1,lt:[-.12,.46,.6],lw:1},
  {t:3,  e:'io', ...g({})},
]);
const ULTP={wind:.5,act:.14,rec:.6,dash:2.6,R:3.4,ahead:1.6};

// ================= MC-body clips (rig stiff:1): whole-arm swings. h = right-arm direction, b = blade direction, l = left-arm direction (torso space) =================
const MG={h:[.2,-.92,.32],b:[0,.45,.9],l:[-.15,-.95,.2],tw:.1,lean:.05,dip:-.04,stance:.4,spread:.1,shake:0};
const MK=o=>({...MG,...o});
const MSW1=[MK({t:0}),
  MK({t:.85,e:'io',h:[.8,.15,-.35],b:[.55,.25,-.8],l:[-.3,-.6,.6],tw:.55,lean:-.05,stance:.3}),
  MK({t:1.45,e:'lin',h:[.45,0,.9],b:[.2,0,1],l:[-.4,-.7,.3],tw:.05,lean:.15,dip:-.06,stance:.8}),
  MK({t:1.85,e:'lin',h:[-.5,-.15,.85],b:[-.85,-.05,.5],l:[-.45,-.75,-.3],tw:-.6,lean:.25,dip:-.1,stance:1}),
  MK({t:2.2,e:'out',h:[-.55,-.35,.75],b:[-.8,-.3,.5],l:[-.45,-.75,-.3],tw:-.65,lean:.22,dip:-.1,stance:1}),MK({t:3})];
const MSW2=[MK({t:0}),
  MK({t:.85,e:'io',h:[-.55,.25,.6],b:[-.8,.35,-.45],l:[-.35,-.8,-.2],tw:-.55,lean:-.04,stance:.35}),
  MK({t:1.45,e:'lin',h:[.2,0,.98],b:[.1,0,1],l:[-.3,-.8,.1],tw:0,lean:.15,dip:-.06,stance:.8}),
  MK({t:1.85,e:'lin',h:[.85,-.1,.5],b:[.9,-.05,.4],l:[-.2,-.6,.7],tw:.6,lean:.25,dip:-.1,stance:1}),
  MK({t:2.2,e:'out',h:[.85,-.3,.4],b:[.85,-.3,.4],l:[-.2,-.6,.7],tw:.65,lean:.22,dip:-.1,stance:1}),MK({t:3})];
const MSW3=[MK({t:0}),
  MK({t:.85,e:'io',h:[.2,.95,-.25],b:[0,.6,-.8],l:[-.35,-.35,.85],tw:.1,lean:-.25,dip:.02,stance:.35}),
  MK({t:1.4,e:'lin',h:[.12,.75,.65],b:[0,.95,.3],l:[-.3,-.5,.6],tw:0,lean:.1,dip:-.05,stance:.7}),
  MK({t:1.85,e:'lin',h:[.1,-.45,.89],b:[0,-.65,.75],l:[-.3,-.8,-.4],tw:-.05,lean:.5,dip:-.2,stance:1}),
  MK({t:2.2,e:'out',h:[.1,-.5,.86],b:[0,-.7,.7],l:[-.3,-.8,-.4],tw:-.05,lean:.5,dip:-.2,stance:1}),MK({t:3})];
const MFANG=[MK({t:0}),
  MK({t:.6,e:'out',h:[.35,-.25,-.9],b:[0,.05,1],l:[-.1,.05,1],tw:.55,lean:-.1,dip:-.1,stance:.9,spread:.15}),
  MK({t:1,e:'io',h:[.35,-.2,-.92],b:[0,.08,1],l:[-.1,.08,1],tw:.6,lean:-.12,dip:-.12,stance:.9,spread:.15,shake:.012}),
  MK({t:1.35,e:'out',h:[.08,-.02,1],b:[0,0,1],l:[-.5,-.6,-.6],tw:-.35,lean:.45,dip:-.15,stance:1}),
  MK({t:2,e:'io',h:[.06,-.05,1],b:[0,-.02,1],l:[-.5,-.6,-.6],tw:-.3,lean:.4,dip:-.14,stance:1}),MK({t:3})];
const MULT=[MK({t:0}),
  MK({t:.8,e:'out',h:[.5,-.7,-.5],b:[.3,-.4,-.85],l:[-.4,-.2,-.9],tw:.6,lean:-.1,dip:-.08,stance:.7}),
  MK({t:1,e:'io',h:[.5,-.7,-.5],b:[.3,-.4,-.85],l:[-.4,-.15,-.9],tw:.65,lean:-.12,dip:-.1,stance:.75,shake:.01}),
  MK({t:1.3,e:'out',h:[.6,-.7,-.4],b:[.4,-.5,-.75],l:[-.02,.08,1],tw:-.4,lean:.35,dip:-.14,stance:1}),
  MK({t:2,e:'io',h:[.6,-.7,-.4],b:[.4,-.5,-.75],l:[-.02,.05,1],tw:-.35,lean:.3,dip:-.12,stance:1}),MK({t:3})];
const MCC=new Map([[SW1,MSW1],[SW2,MSW2],[SW3,MSW3],[FANG,MFANG],[ULT,MULT]]);
window.__mcClips={MSW1,MSW2,MSW3,MFANG,MULT,MG};
window.__heroClips={SW1,SW2,SW3,FANG,ULT,ULTP};
// ================= one-handed great weapons (sword + shield, God Breaker-like): stand your ground and sweep back and forth =================
// each swing: a slow draw into the cock (no hold), a bell-shaped speed curve through the hit, and the follow-through flows into the next swing.
{const SHL={lt:[-.58,.06,.1],lw:.8};              // the shield arm stays up in front
 const K=o=>({...HB,...SHL,...o});
 const S1={gx:-.04,gy:.22,gz:.3,rx:1.62,ry:-2.05,rz:-.08,tw:-1.1,lean:.2,dip:-.09,stance:.65};
 const S2={gx:.4,gy:.2,gz:.26,rx:1.62,ry:2.05,rz:.08,tw:1.1,lean:.2,dip:-.09,stance:.65};
 const GS1=hk([K({t:0,...CATSTANCE.great.guard}),
   K({t:.85,e:'io',gx:.4,gy:.3,gz:-.14,rx:1.48,ry:2.6,rz:.08,tw:1.15,lean:-.06,dip:-.04,stance:.45}),
   K({t:1.45,e:'in',gx:.18,gy:.3,gz:.36,rx:1.55,ry:0,rz:0,tw:0,lean:.2,dip:-.12,stance:.7}),
   K({t:2.05,e:'out',...S1}),K({t:3,e:'io',...S1,gy:.16,tw:-.7,lean:.08})]);
 const GS2=hk([K({t:0,...S1,gy:.16,tw:-.7,lean:.08}),
   K({t:.8,e:'io',gx:-.06,gy:.32,gz:.16,rx:1.48,ry:-2.6,rz:-.08,tw:-1.15,lean:-.06,dip:-.04,stance:.45}),
   K({t:1.45,e:'in',gx:.14,gy:.3,gz:.36,rx:1.55,ry:0,rz:0,tw:0,lean:.2,dip:-.12,stance:.7}),
   K({t:2.05,e:'out',...S2}),K({t:3,e:'io',...S2,gy:.16,tw:.7,lean:.08})]);
 const GS3=hk([K({t:0,...S2,gy:.16,tw:.7,lean:.08}),
   K({t:.55,e:'io',gx:.36,gy:.42,gz:-.2,rx:1.36,ry:2.75,rz:.1,tw:1.3,lean:-.14,dip:-.1,stance:.8}),
   K({t:1,e:'io',gx:.34,gy:.46,gz:-.24,rx:1.3,ry:2.85,rz:.12,tw:1.4,lean:-.16,dip:-.14,stance:.85,shake:.006}),
   K({t:1.4,e:'in',gx:.14,gy:.26,gz:.4,rx:1.6,ry:0,rz:0,tw:.1,lean:.3,dip:-.2,stance:.95}),
   K({t:2.05,e:'out',gx:-.06,gy:.16,gz:.28,rx:1.75,ry:-2.4,rz:-.12,tw:-1.45,lean:.34,dip:-.2,stance:1}),
   K({t:2.5,e:'out',gx:-.08,gy:.14,gz:.22,rx:1.8,ry:-2.45,rz:-.12,tw:-1.35,lean:.26,dip:-.16,stance:1}),
   K({t:3,e:'io',...CATSTANCE.great.guard})]);
 const kp=k=>KP(Object.fromEntries(Object.keys(KDEF).map(f=>[f,k[f]??KDEF[f]])));
 const C=[{wind:.36,act:.26,rec:.3,dmg:24,reach:2.15,arc:1.7,step:0,clip:GS1,W:kp(GS1[1]),S:kp(GS1[3])},
          {wind:.3,act:.26,rec:.3,dmg:24,reach:2.15,arc:1.7,step:0,clip:GS2,W:kp(GS2[1]),S:kp(GS2[3])},
          {wind:.68,act:.3,rec:.6,dmg:52,reach:2.35,arc:2,step:0,heavy:true,clip:GS3,W:kp(GS3[2]),S:kp(GS3[4])}];
  // 回転斬り: draw the blade back to the right, then hold it straight out at waist height while the body turns once, and settle
 const SP={gx:.52,gy:.26,gz:.06,rx:1.57,ry:1.62,rz:0,tw:.25,lean:.12,dip:-.16,stance:.9};
 const SPIN=hk([K({t:0,...CATSTANCE.great.guard}),K({t:.8,e:'io',gx:.42,gy:.3,gz:-.12,rx:1.5,ry:2.5,rz:.05,tw:1.05,lean:-.04,dip:-.1,stance:.7}),
   K({t:1.1,e:'in',...SP}),K({t:1.9,...SP}),K({t:2.35,e:'out',...SP,ry:.6,tw:-.3,gz:.3}),K({t:3,e:'io',...CATSTANCE.great.guard})]);
 window.__heroClips.SPIN=SPIN;
CATS.great=C;CATS.hammer=C;window.__heroClips.GS1=GS1;window.__heroClips.GS2=GS2;window.__heroClips.GS3=GS3;}
const _LT=new THREE.Vector3();
function heroClip(c,C,ph,k,pt){const t=ph==='wind'?k:ph==='act'?1+k:2+Math.min(1,k);
  if(c._P&&c._P.stiff&&MCC.has(C)){const m=sampleClip(MCC.get(C),t);const P={...KDEF};for(const f of['tw','lean','dip','stance','spread'])P[f]=m[f];
    if(m.shake){P.dip+=Math.sin(pt*61)*m.shake;}c.pose=P;c.poseW=1;c._snap=ph==='act';c._mc={h:m.h,b:m.b,l:m.l};return;}
  const s=sampleClip(C,t);
  const P={};for(const f in KDEF)P[f]=s[f];if(s.shake){P.gx+=Math.sin(pt*63)*s.shake;P.gy+=Math.sin(pt*51+1)*s.shake;}
  c.pose=P;c.poseW=1;c._snap=ph==='act';if(s.lw>.01)c._ikL={t:s.lt,w:Math.min(1,s.lw)};}
window.__heroClip=heroClip;
// off-hand override after the hero's own IK
const _apIK=window.__applyIK;
window.__applyIK=function(c){const L=c._ikL;c._ikL=null;_apIK(c);if(!L||!c.armL)return;const a=c.armL;
  const q0=a.sh.quaternion.clone(),e0=a.el.rotation.x;_LT.set(...L.t);if(c._P&&c._P.stiff)__ikStiff(a,_LT,_POLE_L);else ik(a,a.sh.position,_LT,_POLE_L,a.el.position.length(),a.hand.position.length());
  if(L.w<1){a.sh.quaternion.copy(q0.slerp(a.sh.quaternion,L.w));a.el.rotation.x=e0+(a.el.rotation.x-e0)*L.w;}};
// drive the clips from the player's state, just before the pose is used
window.__heroPre=function(p){const c=p.c;if(!c||!c.armL)return;c._mc=null;
  if(p.state==='atk'){const A=combos()[p.combo];if(A&&A.clip){const L=A[p.phase]||1;heroClip(c,A.clip,p.phase,p.pt/L,p.pt);}}
  else if(p.state==='art'){const P=ARTP[p.eq.weapon.art];if(P&&P.clip){heroClip(c,P.clip,p.phase,p.pt/(P[p.phase]||1),p.pt);
      if(P.reseek&&p.phase==='act'&&!p._rs){p._rs=1;if(window.__hs)__hs.seek(P);}if(p.phase==='wind')p._rs=0;}}
  else if(p.state==='ult'){heroClip(c,ULT,p.uph,p.upt/ULTP[p.uph],p.upt);}};
// ---- the ult as an action ----
// the button press is held for a moment; the ult cuts into a swing or art at any point, and fires as a roll ends
function ultStart(){if(__party.ult<100||player.dead||paused)return;player.ultReq=.6;}
function ultTry(dt){const p=player;if(!(p.ultReq>0))return;p.ultReq-=dt;if(__party.ult<100||p.dead||paused){p.ultReq=0;return;}
  if(p.state==='roll'||p.state==='ult')return;p.ultReq=0;ultGo();}
function ultGo(){const p=player;
  __party.ult=0;p.stun=0;p.combo=0;p.c.pose=null;p.state='ult';p.uph='wind';p.upt=0;p.c.slashing=false;p.iframe=true;
  const[tg]=nearestEnemy();if(tg){const d=Math.hypot(tg.x-p.x,tg.z-p.z);if(d<7)p.face=Math.atan2(tg.x-p.x,tg.z-p.z);p.uDash=Math.max(0,Math.min(ULTP.dash,d-tg.r-p.r-1.2));}else p.uDash=0;
  p.uLast=0;}
__party.useUlt=ultStart;useUlt=ultStart;
const _hv=new THREE.Vector3();
function ultBlast(p){const x=p.x+Math.sin(p.face)*ULTP.ahead,z=p.z+Math.cos(p.face)*ULTP.ahead,R=ULTP.R;shake=.5;hitstop=.1;
  if(p.c.armL){p.c.armL.hand.getWorldPosition(_hv);VFX.jet(_hv,{x:Math.sin(p.face),z:Math.cos(p.face)},ULTP.ahead);}
  VFX.fireball(x,z,R);
  for(const e of enemies){if(e.dead||e.state==='spawn')continue;const dx=e.x-x,dz=e.z-z,d=Math.hypot(dx,dz);
    if(d-e.r<R){damageEnemy(e,weaponDmg(combos()[0])*5*(d<R*.5?1:.75),true,dx/(d||1),dz/(d||1),player);e.burnT=Math.max(e.burnT||0,4);onHitFx(e,true);}}}
const _upU=updPlayer;
updPlayer=function(dt,t,vx,vz){const p=player;ultTry(dt);
  if(p.ultGrace>0){p.ultGrace-=dt;p.iframe=p.ultGrace>0||p.state==='roll'&&p.iframe;}
  if(p.state==='ult'&&!p.dead){const c=p.c;p.upt+=dt;const L=ULTP[p.uph],k=Math.min(1,p.upt/L);
    if(p.uph==='wind'){const ek=k*k*(3-2*k),de=ek-p.uLast;p.uLast=ek;if(p.uDash>0&&k<.8){p.x+=Math.sin(p.face)*p.uDash*de/0.9;p.z+=Math.cos(p.face)*p.uDash*de/0.9;collide(p);}
      if(Math.random()<dt*40&&c.armL){c.armL.hand.getWorldPosition(_hv);const a=rnd(0,6.28),r=rnd(.5,.9);
        VFX.P(VFX.ADD,{x:_hv.x+Math.cos(a)*r,y:_hv.y+rnd(-.3,.4),z:_hv.z+Math.sin(a)*r,vx:-Math.cos(a)*r*3.2,vy:0,vz:-Math.sin(a)*r*3.2,life:.3,s0:.22,s1:.08,f:1,c0:[1,.7,.35,.9],c1:[1,.3,.05,.5],fout:.6});
        if(Math.random()<.5)VFX.glow(_hv.x,_hv.y,_hv.z,.35+k*.4,[1,.55,.2],.12);}
      if(k>=1){p.uph='act';p.upt=0;}}
    else if(p.uph==='act'){if(!p.uBoom&&k>=.35){p.uBoom=1;ultBlast(p);}if(k>=1){p.uph='rec';p.upt=0;}}
    else if(k>=1){p.state='free';p.uBoom=0;p.combo=0;p.ultGrace=.35;}
    place(p,false,dt,t);return;}
  return _upU(dt,t,vx,vz);};

// ---- MC clips for every other weapon: built from a few readable whole-arm swings (W = cocked, S = follow-through) ----
const N3=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l);};
const SWG={
  SR:{W:{h:[.8,.15,-.35],b:[.55,.25,-.8],tw:.55,lean:-.05,stance:.3},S:{h:[-.5,-.15,.85],b:[-.85,-.05,.5],tw:-.6,lean:.25,dip:-.1,stance:1}},
  BL:{W:{h:[-.55,.25,.6],b:[-.8,.35,-.45],tw:-.55,lean:-.04,stance:.35},S:{h:[.85,-.1,.5],b:[.9,-.05,.4],tw:.6,lean:.25,dip:-.1,stance:1}},
  OH:{W:{h:[.2,.95,-.25],b:[0,.6,-.8],tw:.1,lean:-.25,dip:.02,stance:.35},S:{h:[.1,-.45,.89],b:[0,-.65,.75],tw:-.05,lean:.5,dip:-.2,stance:1}},
  TH:{W:{h:[.35,-.25,-.9],b:[0,.05,1],tw:.5,lean:-.1,dip:-.08,stance:.8},S:{h:[.08,-.02,1],b:[0,0,1],tw:-.3,lean:.4,dip:-.14,stance:1}},
  UP:{W:{h:[.3,.3,.5],b:[0,.9,.3],tw:0,lean:-.1,stance:.5},S:{h:[.3,.9,.2],b:[0,1,0],l:[-.3,.9,.2],tw:0,lean:-.2,dip:.02,stance:.5}}};
// guards per category (start/end of each clip); the off-hand of two-handed weapons is put on the haft by the body code
const MGC={sword:MG,dagger:MG,curved:MG,
  great:{...MG,h:[.3,-.88,-.3],b:[.35,-.35,-.87],l:[-.15,-.9,.35],tw:.15,lean:.05,stance:.5,spread:.15},hammer:null,
  spear:{...MG,h:[-.07,-.5,.3],b:[-.1,.25,.96],tw:.35,lean:.06,stance:.55,spread:.15}};MGC.hammer=MGC.great;
function mcFrom(sw,cat,heavy){const G=MGC[cat]||MG,W={...G,l:[-.3,-.6,.55],...sw.W},S={...G,l:[-.45,-.75,-.3],...sw.S};
  if(heavy){W.lean-=.08;S.dip=(S.dip||0)-.06;S.lean+=.05;}
  const mix=(A,B,t)=>{const o={...A};for(const f of['h','b','l'])o[f]=N3(A[f].map((x,i)=>x+(B[f][i]-x)*t));for(const f of['tw','lean','dip','stance'])o[f]=(A[f]||0)+((B[f]||0)-(A[f]||0))*t;return o;};
  const mid={...mix(W,S,.5),h:N3(W.h.map((x,i)=>x+S.h[i]+(i===2?1.2:0))),b:N3(W.b.map((x,i)=>x+S.b[i]+(i===2?1.2:0))),stance:.85};
  // momentum, not a pose-to-pose snap: the lift turns over before the act starts, the blade never stops on the way down,
  // and the follow-through overshoots and drags the body before the weapon is hauled back up
  const over=heavy?.35:.18,S2={...mix(mid,S,1+over),tw:S.tw*(1+over),lean:S.lean+(heavy?.1:.04),dip:(S.dip||0)-(heavy?.05:.02),stance:1};
  const sag={...S2,h:N3(S2.h.map((x,i)=>x+(i===1?-.18:0))),b:N3(S2.b.map((x,i)=>x+(i===1?-.25:0)))};
  const lowB=(K,y)=>{if(K.b[1]<y)K.b=N3([K.b[0],y,Math.sign(K.b[2]||1)*Math.max(Math.abs(K.b[2]),.7)]);return K;};lowB(S,-.35);lowB(S2,-.12);lowB(sag,-.15);   // keep the tip out of the floor
  return[{...G,t:0},{...W,t:.82,e:'io'},{...mix(W,mid,.12),t:1,e:'in'},{...mid,t:1.45,e:'lin'},{...S,t:1.8,e:'lin'},
    {...S2,t:2.12,e:'out'},{...sag,t:2.5,e:'io'},{...G,t:3,e:'io'}];}
const MCPLAN={dagger:['SR','BL','TH'],curved:['SR','BL','SR'],great:['SR','OH'],spear:['TH','TH','OH'],hammer:['OH','BL','OH']};
for(const cat in MCPLAN)(CATS[cat]||[]).forEach((A,i)=>{const k=MCPLAN[cat][i];if(k)A.mclip=mcFrom(SWG[k],cat,A.heavy);});
const ARTSW={spin:'SR',lunge:'TH',slam:'OH',double:'SR',back:'BL',roar:'UP'};
function mcPlay(c,K,ph,k,pt){const t=ph==='wind'?k:ph==='act'?1+k:2+Math.min(1,k);const m=sampleClip(K,t);const P={...KDEF};
  for(const f of['tw','lean','dip','stance','spread'])P[f]=m[f]??0;c.pose=P;c.poseW=1;c._snap=ph==='act';c._mc={h:m.h,b:m.b,l:m.l};}
const _hpMC=window.__heroPre;
window.__heroPre=function(p){_hpMC(p);const c=p.c;if(!c||!c._P||!c._P.stiff||c._mc)return;
  if(p.state==='atk'){const A=combos()[p.combo];if(A&&A.mclip){const L=A[p.phase]||1;mcPlay(c,A.mclip,p.phase,p.pt/L,p.pt);}}
  else if(p.state==='art'){const id=p.eq.weapon.art,P=ARTP[id];if(P&&!P.clip&&ARTSW[id]){P.mclip=P.mclip||mcFrom(SWG[ARTSW[id]],c.cat,id==='slam');mcPlay(c,P.mclip,p.phase,p.pt/(P[p.phase]||1),p.pt);}}};
// ---- roll (somersault: reach, tuck, come up) and hit recoil for the MC body ----
const _sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
const LRP=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const _hpMC2=window.__heroPre;
window.__heroPre=function(p){_hpMC2(p);const c=p.c;if(!c||!c._P||!c._P.stiff)return;c._grd=p.state==='free'&&!(p.stun>0)&&c.pose===curGuard();if(c._mc)return;const G=MGC[c.cat]||MG;
  if(p.state==='roll'){const k=Math.min(1,(p.rollT||0)/ROLL_T),reach=_sm(0,.12,k)*(1-_sm(.18,.35,k)),tuck=_sm(.18,.4,k)*(1-_sm(.78,.97,k));
    let h=LRP(G.h,[.25,.1,1],reach),l=LRP(G.l||MG.l,[-.25,.1,1],reach);h=LRP(h,[.15,-.55,.8],tuck);l=LRP(l,[-.15,-.55,.8],tuck);
    c._mc={h,b:G.b,l};}
  else if(p.stun>0&&!p.dead){if(!(p._st0>=p.stun)||p.stun>(p._stl||0)+.01)p._st0=p.stun;p._stl=p.stun;
    const u=1-p.stun/p._st0,a=_sm(0,.12,u)*(1-_sm(.35,1,u)),j=Math.sin(u*40)*.03*(1-u);
    c.pose={...KDEF,tw:-.35*a,lean:-.42*a+j,dip:-.07*a,stance:.5,spread:.12};c.poseW=1;
    c._mc={h:LRP(G.h,[.6,-.35,-.7],a),b:LRP(G.b,[.35,.6,-.7],a*.8),l:LRP(G.l||MG.l,[-.65,-.3,-.65],a)};}
  else p._st0=0;};

// ---- MC death: recoil, topple backwards over the heels, land with a small bounce, arms flop out ----
const _upDM=updPlayer;
updPlayer=function(dt,t,vx,vz){const p=player,c=p.c;if(!(p.dead&&c&&c._P&&c._P.stiff))return _upDM(dt,t,vx,vz);
  p.dieT=(p.dieT||0)+dt;const T=p.dieT,G=MGC[c.cat]||MG,rec=_sm(0,.14,T)*(1-_sm(.2,.45,T)),fall=_sm(.18,.62,T),flop=_sm(.55,.8,T);
  const bounce=Math.sin(Math.max(0,Math.min(1,(T-.62)/.25))*Math.PI)*.07*(1-_sm(.8,1,T));
  const th=1.5*fall-bounce;c.slashing=false;
  c.pose={...KDEF,lean:-.35*rec-.15*fall,tw:.25*rec,dip:0,stance:0,spread:.15*fall};c.poseW=1;c._snap=true;
  let h=LRP(G.h,[.55,.45,-.4],rec),l=LRP(G.l||MG.l,[-.55,.45,-.4],rec);h=LRP(h,[.95,.15,.1],flop);l=LRP(l,[-.95,.1,.2],flop);
  c._mc={h,b:LRP(G.b,[.3,-.2,.9],flop),l};c.anim(dt,false,t);
  c.g.rotation.order='YXZ';c.g.rotation.x=-th;c.g.position.y=.16*Math.sin(Math.min(th,1.5));
  c.head.rotation.x-=.35*rec;for(const[q,sg]of[[c.legL,-1],[c.legR,1]]){q.hp.rotation.z=sg*.12*fall;}};
window.__mcPlay=mcPlay;window.__mcFrom=mcFrom;window.__SWG=SWG;

}
// greatsword / hammer rest: held plainly in the right hand at the hip, blade angled down and forward (no shouldering)
{// held like a Minecraft sword: hand low at the side, blade pointing forward and up (never near the floor)
 const lo=KP({gx:.44,gy:.04,gz:.14,rx:.99,ry:.18,rz:0,tw:.1,lean:.04,dip:-.04,stance:.5,spread:.22}),lr=KP({gx:.44,gy:.02,gz:.1,rx:1.05,ry:.2,rz:0,tw:.06,lean:.08,spread:.1}),
  gd=KP({gx:.42,gy:.12,gz:.24,rx:1.15,ry:.15,rz:0,tw:.16,lean:.08,dip:-.07,stance:.6,spread:.24});
 for(const k of['great','hammer'])if(CATSTANCE[k]){CATSTANCE[k].idle=lo;CATSTANCE[k].run=lr;CATSTANCE[k].guard=gd;}}
