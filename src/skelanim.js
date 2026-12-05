// ================= keyed animation: hand targets solved by IK, body keys eased, sampled over the attack's wind/act/rec =================
// A clip is a list of keys at normalised time across wind(0..1) act(1..2) rec(2..3).
//   h: sword-hand target relative to the sword shoulder, torso space (+x = sword side, +y up, +z forward)
//   pole: where the elbow points; shake: tremble amplitude; ik: how much the IK arm overrides the walk arm
//   tw/lean/dip/stance and lsx/lsz/lel: the usual body pose fields
{
const EASE={lin:k=>k,io:k=>k*k*(3-2*k),in:k=>k*k*k,out:k=>1-Math.pow(1-k,3),
  back:k=>{const c=1.6;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2);}};
const cr=(a,b,c,d,u)=>b+.5*u*(c-a+u*(2*a-5*b+4*c-d+u*(3*(b-c)+d-a)));
function sampleClip(K,t){let i=0;while(i<K.length-2&&t>K[i+1].t)i++;
  const k0=K[Math.max(0,i-1)],k1=K[i],k2=K[Math.min(K.length-1,i+1)],k3=K[Math.min(K.length-1,i+2)];
  let u=k2.t>k1.t?Math.min(1,Math.max(0,(t-k1.t)/(k2.t-k1.t))):1;u=(EASE[k2.e||'io'])(u);
  const o={};for(const key in k1){if(key==='t'||key==='e')continue;const a=k1[key],b=k2[key]??a,a0=k0[key]??a,b1=k3[key]??b;
    o[key]=Array.isArray(a)?a.map((_,j)=>cr(a0[j],a[j],b[j],b1[j],u)):cr(a0,a,b,b1,u);}
  return o;}
window.sampleClip=sampleClip;
// fields every key should carry (missing ones default to these)
const BASE={bd:[0,0,0],two:0,bw:0,bu:0,h:[.02,-.47,.16],pole:[1,-.6,-.4],shake:0,ik:1,tw:0,lean:.12,dip:0,stance:0,lsx:.2,lsz:-.3,lel:-.8};
const mkC=keys=>keys.map(k=>({...BASE,...k}));
// 1) the sweep: pull the blade far back and out to the side (a big shape from above), freeze, then rip it across the front with a step
const SWEEP=mkC([
  {t:0,     h:[.05,-.45,.18],ik:0},
  {t:.22,   h:[.12,-.35,.05],tw:.15,dip:-.02,ik:1,bw:.6,bu:.4},                                  // settle, weight back
  {t:.7,  e:'io', h:[.52,-.02,-.42],pole:[.6,-.2,-.9],bw:1,bu:.15,tw:.95,lean:-.12,dip:-.09,stance:.35,lsx:-1.25,lsz:-.15,lel:-.15}, // cocked: blade out behind, off-hand points at you
  {t:1,   e:'lin',h:[.54,0,-.44],pole:[.6,-.2,-.9],bw:1,bu:.15,tw:1,lean:-.14,dip:-.1,stance:.4,lsx:-1.3,lsz:-.15,lel:-.12,shake:.018},   // held, trembling
  {t:1.45,e:'in', h:[.18,-.1,.62],pole:[.9,-.6,0],bw:1,bu:0,tw:.1,lean:.3,dip:-.12,stance:1,lsx:.1,lsz:-.4,lel:-.5},             // through the front
  {t:2,   e:'out',h:[-.48,-.14,.38],pole:[.6,-.8,.4],bw:1,bu:-.05,tw:-.8,lean:.42,dip:-.14,stance:1,lsx:.6,lsz:-.5,lel:-.4},           // across the body
  {t:2.3, e:'out',h:[-.56,-.26,.18],pole:[.5,-.9,.3],bw:1,bu:-.2,tw:-.9,lean:.45,dip:-.15,stance:1,lsx:.6,lsz:-.5,lel:-.4},          // follow-through, overcommitted
  {t:2.62,e:'io', bw:.8,bu:-.35,h:[-.5,-.36,.16],pole:[.5,-.9,.3],tw:-.8,lean:.4,dip:-.13,stance:.9,lsx:.5,lsz:-.45,lel:-.5},           // stuck there: the opening
  {t:3,   e:'io', h:[.05,-.45,.18],ik:0},
]);
// 2) the chained backhand: from where the sweep ended, swing back the other way, lower and shorter
const BACK=mkC([
  {t:0,     bw:.8,bu:-.35,h:[-.5,-.36,.16],tw:-.8,lean:.4,dip:-.13,stance:.9,lsx:.5,lsz:-.45,lel:-.5},
  {t:.75, e:'io', h:[-.62,.06,-.02],pole:[.3,-.4,-.9],bw:1,bu:.1,tw:-.85,lean:.05,dip:-.08,stance:.5,lsx:-.6,lsz:-.4,lel:-.3},  // wound the other way, blade up behind the off shoulder
  {t:1,   e:'lin',h:[-.64,.08,-.04],pole:[.3,-.4,-.9],bw:1,bu:.1,tw:-.88,lean:.04,dip:-.09,stance:.5,lsx:-.65,lsz:-.4,lel:-.3,shake:.015},
  {t:1.5, e:'in', h:[0,-.12,.62],pole:[.8,-.6,0],bw:1,bu:0,tw:-.1,lean:.3,dip:-.12,stance:1},
  {t:2,   e:'out',h:[.56,-.16,.26],pole:[1,-.4,-.3],bw:1,bu:-.05,tw:.85,lean:.35,dip:-.12,stance:1,lsx:.3},
  {t:2.35,e:'out',h:[.6,-.3,.06],pole:[1,-.5,-.3],bw:.8,bu:-.25,tw:.9,lean:.3,dip:-.12,stance:.9,lsx:.3},
  {t:3,   e:'io', h:[.05,-.45,.18],ik:0},
]);
const _T=new THREE.Vector3(),_P=new THREE.Vector3();
function clipPose(e,ph,k,C){const c=e.c,t=ph==='wind'?k:ph==='act'?1+k:2+k;const s=sampleClip(C,t);
  const P={...SK_REST};for(const f of['tw','lean','dip','stance','lsx','lsz','lel'])P[f]=s[f];c.pose=P;c.poseW=1;
  const sh=s.shake?[Math.sin(e.pt*61)*s.shake,Math.sin(e.pt*47+1)*s.shake,0]:[0,0,0];
  c._ikR={h:[s.h[0]+sh[0],s.h[1]+sh[1],s.h[2]],pole:s.pole,w:Math.max(0,Math.min(1,s.ik)),bw:Math.max(0,Math.min(1,s.bw)),bu:s.bu,bd:s.bd,two:Math.max(0,Math.min(1,s.two))};c._snap=ph!=='wind';}
// applied after the walk/pose pass each frame (lprender's place wrapper calls this)
window.__applyIK=function(c){const q=c._ikR;c._ikR=null;c._snap=false;if(!q||q.w<=0||!c.armR)return;
  const a=c.armR,S=a.sh.position,l1=a.el.position.length(),l2=a.hand.position.length();
  const q0=a.sh.quaternion.clone(),e0=a.el.rotation.x;
  _T.set(S.x+q.h[0],S.y+q.h[1],S.z+q.h[2]);_P.set(...q.pole).normalize();ik(a,S,_T,_P,l1,l2);
  if(q.w<1){a.sh.quaternion.copy(q0.slerp(a.sh.quaternion,q.w));a.el.rotation.x=e0+(a.el.rotation.x-e0)*q.w;}
  // auto blade: the weapon points out from the chest through the hand (radial), tilted by bu, so a sweep reads as a sweep from above
  if(q.bw>0&&c.tip){if(!c._bax){c.g.updateMatrixWorld(true);const tw=c.tip.getWorldPosition(new THREE.Vector3());c._bax=a.hand.worldToLocal(tw).normalize();c._hq0=a.hand.quaternion.clone();}
    if(Math.hypot(...q.bd)>.3)_D.set(...q.bd).normalize();else{_D.set(_T.x,0,_T.z).normalize();_D.y=q.bu;_D.normalize();}
    _Q.copy(a.sh.quaternion).multiply(a.el.quaternion).invert();_D.applyQuaternion(_Q);
    _Q.setFromUnitVectors(c._bax,_D);a.hand.quaternion.copy(c._hq0).slerp(_Q,q.bw);}
  else if(c._hq0)a.hand.quaternion.copy(c._hq0);
  // two-handed: the off hand closes on the grip just below the sword hand
  if(q.two>0&&c.armL){const b=c.armL,q1=b.sh.quaternion.clone(),e1=b.el.rotation.x;_T2.copy(_T).add(_O2);
    ik(b,b.sh.position,_T2,_PL2,b.el.position.length(),b.hand.position.length());
    if(q.two<1){b.sh.quaternion.copy(q1.slerp(b.sh.quaternion,q.two));b.el.rotation.x=e1+(b.el.rotation.x-e1)*q.two;}}};
const _T2=new THREE.Vector3(),_O2=new THREE.Vector3(-.1,-.04,-.03),_PL2=new THREE.Vector3(-1,-.6,-.4);
const _D=new THREE.Vector3(),_Q=new THREE.Quaternion();
const skP=ETYPES.skel.pose;
// 這う骸: coil low with the arms drawn back, hang, then spring with both hands out and land sprawled
const POUNCE=mkC([{t:0,h:[.05,-.45,.18],ik:0},
  {t:.7,e:'out',h:[.12,-.3,-.28],ik:1,lean:.25,dip:-.12,stance:.6,lsx:.9,lsz:-.2,lel:-.3},
  {t:1,e:'lin',h:[.12,-.31,-.29],lean:.27,dip:-.13,stance:.6,lsx:.95,lsz:-.2,lel:-.3,shake:.02},
  {t:1.45,e:'in',h:[.04,-.02,.56],lean:.45,dip:.06,stance:1,lsx:-1.6,lsz:-.1,lel:-.05},
  {t:2,e:'out',h:[0,-.36,.5],lean:.65,dip:-.16,stance:1,lsx:-1.2,lsz:-.15,lel:-.2},
  {t:2.6,e:'lin',h:[0,-.36,.49],lean:.62,dip:-.15,stance:1,lsx:-1.2,lsz:-.15,lel:-.2},{t:3,h:[.05,-.45,.18],ik:0}]);
// 盾の骸: shield braced in front the whole time, the blade comes over the top of it
const GUARDL={lsx:-1.05,lsz:-.25,lel:-1.3};
const SHCHOP=mkC([{t:0,h:[.05,-.45,.18],ik:0,...GUARDL},
  {t:.8,e:'out',h:[.18,.42,-.22],bd:[.2,.7,-.7],bw:1,ik:1,tw:-.3,lean:-.15,stance:.2,...GUARDL},
  {t:1,e:'lin',h:[.18,.43,-.23],bd:[.2,.7,-.7],bw:1,tw:-.32,lean:-.16,stance:.2,...GUARDL,shake:.014},
  {t:1.5,e:'in',h:[.1,.15,.55],bd:[0,.2,1],bw:1,tw:0,lean:.15,stance:.7,...GUARDL},
  {t:2,e:'out',h:[-.05,-.45,.42],bd:[-.1,-.8,.5],bw:1,tw:.4,lean:.4,dip:-.12,stance:1,...GUARDL},
  {t:2.5,e:'lin',h:[-.05,-.46,.41],bd:[-.1,-.8,.5],bw:1,tw:.38,lean:.38,dip:-.11,stance:1,...GUARDL},{t:3,h:[.05,-.45,.18],ik:0,...GUARDL}]);
// 骨の呪術師: both hands lift the staff overhead, the skull flares, then the butt is driven into the floor
const CAST=mkC([{t:0,h:[.05,-.45,.18],ik:0},
  {t:.45,e:'io',h:[-.02,.15,.32],ik:1,two:.8,lean:-.05},
  {t:.85,e:'out',h:[-.08,.58,.12],two:1,lean:-.25,dip:.02,stance:.3},
  {t:1,e:'lin',h:[-.08,.6,.11],two:1,lean:-.26,dip:.02,stance:.3,shake:.02},
  {t:1.5,e:'in',h:[-.02,-.1,.42],two:1,lean:.3,dip:-.1,stance:.8},
  {t:2,e:'out',h:[0,-.28,.44],two:1,lean:.45,dip:-.16,stance:.85},
  {t:2.6,e:'lin',h:[0,-.28,.43],two:1,lean:.42,dip:-.15,stance:.85},{t:3,h:[.05,-.45,.18],ik:0}]);
// 弓骸: turn side-on, the bow arm comes up, the string hand nocks at the bow and draws to the cheek, shivers, lets go
const BOWL={lsx:-1.55,lsz:-.05,lel:-.05};
const DRAW=mkC([{t:0,h:[.05,-.45,.18],ik:0,lsx:.2,lsz:-.3,lel:-.8},
  {t:.35,e:'out',h:[-.38,0,.48],ik:1,pole:[1,-.3,-.6],tw:-.25,...BOWL},
  {t:.9,e:'io',h:[-.15,.12,.1],pole:[1,.2,-.8],tw:-.45,lean:-.03,...BOWL},
  {t:1,e:'lin',h:[-.15,.12,.09],pole:[1,.2,-.8],tw:-.46,lean:-.03,...BOWL,shake:.008},
  {t:1.6,e:'out',h:[.06,.16,-.16],pole:[1,.3,-.8],tw:-.5,lean:-.06,lsx:-1.45,lsz:-.05,lel:-.1},
  {t:2.5,e:'io',h:[.06,.1,-.12],pole:[1,.2,-.8],tw:-.4,lean:-.03,...BOWL},{t:3,h:[.05,-.45,.18],ik:0,lsx:.2,lsz:-.3,lel:-.8}]);
// 小鬼: crouch with the claw cocked behind, then hop in raking across
const IMPC=mkC([{t:0,h:[.03,-.33,.1],ik:0},
  {t:.6,e:'out',h:[.2,.05,-.22],ik:1,pole:[1,-.4,-.6],tw:.6,lean:.2,dip:-.06,stance:.5,lsx:.6,lsz:-.4,lel:-.6},
  {t:1,e:'lin',h:[.21,.06,-.23],pole:[1,-.4,-.6],tw:.62,lean:.21,dip:-.06,stance:.5,lsx:.6,lsz:-.4,lel:-.6,shake:.015},
  {t:1.4,e:'in',h:[.05,-.05,.36],pole:[1,-.6,0],tw:0,lean:.35,stance:1,lsx:-.4},
  {t:2,e:'out',h:[-.28,-.18,.2],pole:[.6,-.8,.3],tw:-.7,lean:.45,dip:-.05,stance:1,lsx:.5},
  {t:2.5,e:'lin',h:[-.28,-.19,.19],pole:[.6,-.8,.3],tw:-.68,lean:.43,dip:-.05,stance:1,lsx:.5},{t:3,h:[.03,-.33,.1],ik:0}]);
const TCLIP={imp:[IMPC],skel:[SWEEP,BACK],ashskel:[SWEEP,BACK],crawler:[POUNCE],shield:[SHCHOP],shaman:[CAST],archer:[DRAW]};
const arP=ETYPES.archer.pose;
const imP=ETYPES.imp.pose;
const newPose=function(e,ph,k){const L=TCLIP[e.kind];if(ph==='stag'||!L||!(ph==='wind'||ph==='act'||ph==='rec'))return (e.kind==='archer'?arP:e.kind==='imp'?imP:skP)(e,ph,k);
  return clipPose(e,ph,k,e.atk===e.T.atk?L[0]:(L[1]||L[0]));};
for(const id in TCLIP)if(ETYPES[id])ETYPES[id].pose=newPose;
// standing postures layered on top of the walk: the crawler stays on all fours, the shield stays up
const post=(id,f)=>{const T=ETYPES[id];if(!T)return;const mk0=T.make;T.make=()=>{const c=mk0();const a=c.anim;c.anim=function(dt,mv,t){a.call(this,dt,mv,t);f(this,!!this._ikR);};return c;};};
post('crawler',(c,ik)=>{c.torso.rotation.x+=.85;c.hips.position.y-=.3;c.head.rotation.x-=.75;
  for(const L of[c.legL,c.legR]){L.hp.rotation.x-=.65;L.kn.rotation.x+=1.05;L.an.rotation.x-=.35;}
  if(!ik){c.armR.sh.rotation.x-=1.05;c.armL.sh.rotation.x-=1.05;}});
post('shield',(c,ik)=>{if(!ik){c.armL.sh.rotation.set(-1.05,0,-.25);c.armL.el.rotation.x=-1.3;}});
// 粘体: sinks first, then towers up and shivers, then falls on you and spreads
ETYPES.ooze.pose=function(e,ph,k){const c=e.c,E=x=>x*x*(3-2*x);
  if(ph==='wind'){c.slam=0;c.rear=k<.3?-.35*E(k/.3):k<.85?-.35+1.7*E((k-.3)/.55):1.35+Math.sin(e.pt*55)*.05;}
  else if(ph==='act'){c.rear=1.35*(1-k*k);c.slam=1-Math.pow(1-k,3);}
  else if(ph==='rec'){c.rear=0;c.slam=k<.4?1:1-E((k-.4)/.6);}
  else if(ph==='stag'){c.rear=0;c.slam=0;c.wince=1-k;}};
post('shaman',(c,ik)=>{if(c.staffGlow){const k=c._ikR?1.6:.8;c.staffGlow.scale.setScalar(k+Math.sin(performance.now()/180)*.15);}});
// the sweep is wider than the old chop and the tell is held a little longer
Object.assign(ETYPES.skel.atk,{wind:.8,act:.16,rec:.6,arc:1.5});Object.assign(ETYPES.skel.atk.chain,{wind:.45,act:.14,rec:.7,arc:1.4});
window.__clips={SWEEP,BACK,sampleClip};
// ================= 骸の王: every move keyed; two-handed where the blade is heavy =================
const KG={h:[.05,-.45,.2],ik:0};
const KC={
 cut:mkC([{t:0,...KG},
  {t:.8,e:'out',h:[.42,.12,-.18],bd:[.3,.8,-.5],bw:1,tw:.7,lean:-.1,dip:-.06,stance:.3,lsx:-.9,lsz:-.2,lel:-.3},
  {t:1,e:'lin',h:[.43,.13,-.19],bd:[.3,.8,-.5],bw:1,tw:.72,lean:-.11,dip:-.07,stance:.3,lsx:-.9,lsz:-.2,lel:-.3,shake:.015},
  {t:1.5,e:'in',h:[.15,-.05,.6],bd:[0,-.2,1],bw:1,tw:.1,lean:.3,dip:-.1,stance:1},
  {t:2,e:'out',h:[-.42,-.34,.3],bd:[-.6,-.6,.5],bw:1,tw:-.7,lean:.42,dip:-.13,stance:1,lsx:.5},
  {t:2.4,e:'out',h:[-.46,-.44,.2],bd:[-.6,-.7,.3],bw:1,tw:-.75,lean:.42,dip:-.13,stance:1,lsx:.5},{t:3,...KG}]),
 c1:mkC([{t:0,...KG},
  {t:.8,e:'out',h:[.26,.46,-.06],bd:[.2,.6,-.8],bw:1,tw:.5,lean:-.3,dip:.02,stance:-.2,lsx:-.8,lsz:-.2,lel:-.4},
  {t:1,e:'lin',h:[.26,.47,-.07],bd:[.2,.6,-.8],bw:1,tw:.52,lean:-.31,dip:.02,stance:-.2,lsx:-.8,lsz:-.2,lel:-.4,shake:.012},
  {t:1.5,e:'in',h:[.1,.12,.56],bd:[0,.2,1],bw:1,tw:.1,lean:.2,stance:.8},
  {t:2,e:'out',h:[-.16,-.5,.45],bd:[-.2,-.8,.6],bw:1,tw:-.35,lean:.45,dip:-.15,stance:1,lsx:.4},
  {t:2.5,e:'io',h:[-.2,-.52,.4],bd:[-.25,-.8,.5],bw:1,tw:-.4,lean:.4,dip:-.14,stance:1,lsx:.4},{t:3,...KG}]),
 c2:mkC([{t:0,h:[-.2,-.52,.4],bd:[-.25,-.8,.5],bw:1,tw:-.4,lean:.4,dip:-.14,stance:1},
  {t:.9,e:'out',h:[-.52,0,-.05],bw:1,bu:.1,tw:-.9,lean:.05,dip:-.06,stance:.4,lsx:-.6},
  {t:1,e:'lin',h:[-.53,.01,-.06],bw:1,bu:.1,tw:-.92,lean:.05,dip:-.06,stance:.4,lsx:-.6},
  {t:1.5,e:'in',h:[0,-.1,.62],bw:1,bu:0,tw:0,lean:.25,dip:-.1,stance:.9},
  {t:2,e:'out',h:[.55,-.2,.25],bw:1,bu:-.05,tw:.9,lean:.3,dip:-.12,stance:1,lsx:.3},
  {t:2.4,e:'out',h:[.6,-.3,.08],bw:1,bu:-.2,tw:.95,lean:.3,dip:-.12,stance:1,lsx:.3},{t:3,...KG}]),
 slam:mkC([{t:0,...KG},
  {t:.45,e:'io',h:[.02,.28,.12],bd:[0,.7,.3],bw:1,two:1,lean:-.1,stance:.1},
  {t:.85,e:'out',h:[-.02,.6,-.12],bd:[0,.4,-.9],bw:1,two:1,lean:-.45,dip:.03,stance:-.25},
  {t:1,e:'lin',h:[-.02,.61,-.13],bd:[0,.4,-.9],bw:1,two:1,lean:-.46,dip:.03,stance:-.25,shake:.012},
  {t:1.4,e:'in',h:[-.02,.3,.55],bd:[0,.3,1],bw:1,two:1,lean:.2,stance:.7},
  {t:2,e:'out',h:[-.04,-.6,.5],bd:[0,-.5,.85],bw:1,two:1,lean:.75,dip:-.35,stance:1},
  {t:2.6,e:'lin',h:[-.04,-.6,.49],bd:[0,-.5,.85],bw:1,two:1,lean:.72,dip:-.34,stance:1},{t:3,...KG}]),
 sweep:mkC([{t:0,...KG},
  {t:.4,e:'io',h:[.35,-.2,-.1],bw:1,bu:-.05,two:.6,tw:.5,dip:-.08,stance:.4},
  {t:.85,e:'out',h:[.56,-.12,-.36],bw:1,bu:-.1,two:.9,tw:1.1,lean:.2,dip:-.16,stance:.8},
  {t:1,e:'lin',h:[.57,-.12,-.37],bw:1,bu:-.1,two:.9,tw:1.12,lean:.2,dip:-.17,stance:.8,shake:.012},
  {t:1.5,e:'in',h:[.1,-.25,.66],bw:1,bu:-.1,two:.9,tw:0,lean:.3,dip:-.2,stance:1},
  {t:2,e:'out',h:[-.6,-.3,.25],bw:1,bu:-.15,two:.9,tw:-1.1,lean:.3,dip:-.2,stance:1},
  {t:2.4,e:'out',h:[-.62,-.36,.04],bw:1,bu:-.25,two:.7,tw:-1.15,lean:.3,dip:-.19,stance:1},{t:3,...KG}]),
 thrust:mkC([{t:0,...KG},
  {t:.8,e:'out',h:[.14,-.22,-.36],bd:[0,.05,1],bw:1,two:.8,tw:.6,lean:.25,dip:-.2,stance:.75},
  {t:1,e:'lin',h:[.14,-.22,-.37],bd:[0,.05,1],bw:1,two:.8,tw:.62,lean:.26,dip:-.21,stance:.75,shake:.012},
  {t:1.35,e:'in',h:[0,-.1,.63],bd:[0,0,1],bw:1,two:.8,tw:-.3,lean:.5,dip:-.14,stance:1},
  {t:2,e:'lin',h:[0,-.1,.62],bd:[0,0,1],bw:1,two:.8,tw:-.3,lean:.48,dip:-.14,stance:1},
  {t:2.4,e:'io',h:[0,-.14,.58],bd:[0,-.1,1],bw:1,two:.6,tw:-.25,lean:.4,dip:-.12,stance:1},{t:3,...KG}]),
 back:mkC([{t:0,...KG},
  {t:.8,e:'out',h:[-.3,-.4,.36],bd:[-.3,-.8,.5],bw:1,tw:-.6,lean:.15,dip:-.2,stance:.6},
  {t:1,e:'lin',h:[-.3,-.41,.36],bd:[-.3,-.8,.5],bw:1,tw:-.6,lean:.15,dip:-.2,stance:.6},
  {t:1.5,e:'in',h:[.15,.1,.55],bw:1,bu:.3,tw:.2,lean:-.1,stance:.3},
  {t:2,e:'out',h:[.36,.5,0],bd:[.3,.9,-.2],bw:1,tw:.8,lean:-.35,dip:-.05,stance:.3},
  {t:2.5,e:'io',h:[.34,.4,.04],bd:[.3,.8,-.1],bw:1,tw:.7,lean:-.3,stance:.3},{t:3,...KG}]),
 shards:mkC([{t:0,...KG},
  {t:.8,e:'out',h:[.3,.42,-.26],bd:[.2,.7,-.7],bw:1,tw:.7,lean:-.25,stance:.4,lsx:-1.2,lsz:-.2,lel:-.2},
  {t:1,e:'lin',h:[.3,.43,-.27],bd:[.2,.7,-.7],bw:1,tw:.72,lean:-.26,stance:.4,lsx:-1.2,lsz:-.2,lel:-.2,shake:.012},
  {t:1.6,e:'in',h:[.1,-.2,.6],bd:[0,-.3,1],bw:1,tw:-.6,lean:.35,dip:-.1,stance:.9,lsx:.4},
  {t:2.4,e:'io',h:[.05,-.3,.55],bd:[0,-.5,.9],bw:1,tw:-.5,lean:.3,dip:-.08,stance:.9,lsx:.4},{t:3,...KG}]),
 whirl:mkC([{t:0,...KG},
  {t:.4,e:'io',h:[.4,-.12,-.18],bw:1,bu:0,two:.5,tw:.5,dip:-.12,stance:.6},
  {t:.85,e:'out',h:[.62,-.15,-.3],bw:1,bu:0,tw:1.05,lean:.35,dip:-.3,stance:.95,lsx:-.3,lsz:-1.2,lel:-.2},
  {t:1,e:'lin',h:[.63,-.15,-.31],bw:1,bu:0,tw:1.07,lean:.35,dip:-.31,stance:.95,lsx:-.3,lsz:-1.2,lel:-.2,shake:.014},
  {t:1.25,e:'in',h:[.66,-.14,0],bw:1,bu:0,tw:.2,lean:.15,dip:-.2,stance:.95,lsx:-.2,lsz:-1.3,lel:-.2},
  {t:2,e:'lin',h:[.66,-.14,0],bw:1,bu:0,tw:.2,lean:.15,dip:-.2,stance:.95,lsx:-.2,lsz:-1.3,lel:-.2},
  {t:2.35,e:'out',h:[.5,-.42,.12],bw:1,bu:-.3,tw:.1,lean:.35,dip:-.22,stance:.9},{t:3,...KG}]),
 cage:mkC([{t:0,...KG},
  {t:.85,e:'out',h:[-.02,.55,.1],bd:[0,-1,.15],bw:1,two:1,lean:-.15,stance:.2},
  {t:1,e:'lin',h:[-.02,.56,.1],bd:[0,-1,.15],bw:1,two:1,lean:-.16,stance:.2,shake:.01},
  {t:1.4,e:'in',h:[-.02,-.22,.42],bd:[0,-1,.2],bw:1,two:1,lean:.55,dip:-.4,stance:.9},
  {t:2.6,e:'lin',h:[-.02,-.22,.42],bd:[0,-1,.2],bw:1,two:1,lean:.55,dip:-.4,stance:.9},{t:3,...KG}])};
KC.fan=KC.sweep;KC.rend=KC.cross=KC.leap=KC.leap2=KC.leapB=KC.c3=KC.slam;
const KMV=window.__zones&&__zones.MOVES&&__zones.MOVES.skking;
if(KMV){for(const id in KMV){const C=KC[id];if(!C)continue;KMV[id].kc=C;const spin=id==='whirl',slashAct=!!KMV[id].pose;
  KMV[id].pose=function(e,ph,k){if(ph==='stag'||!(ph==='wind'||ph==='act'||ph==='rec'))return ETYPES.skking.pose(e,ph,k);clipPose(e,ph,k,C);
    if(slashAct)e.c.slashing=ph==='act';
    if(spin){if(ph==='act'){if(e.w0===undefined)e.w0=e.face;e.face=e.w0+(1-Math.pow(1-k,2))*Math.PI*4;}else e.w0=undefined;}};}}
window.__kingClips=KC;
}
