// ================= the ash corridor's crowd =================
{
const S=x=>x/TELE;
const tint=(c,r,g,b,emit=0)=>{for(const m of c.mats){m.uniforms.uColor.value.multiply(new THREE.Color(r,g,b));m.userData.e+=emit;}return c;};
const skelPose=ETYPES.skel.pose;
// 這う骸: low, quick, a lunging bite. Comes in numbers.
ETYPES.crawler={name:'這う骸',make:()=>tint(skeleton({claw:true}),.85,.8,.72),hp:52,r:.32,spd:3,hitY:.8,top:1.9,scale:.82,
  atk:{wind:.5,act:.22,rec:.55,dmg:14,reach:.8,arc:1,lunge:1.7,sweep:true,W:mk({rsx:-1.4,rsz:.4,lsx:-1.4,lsz:-.4,rel:-.6,lel:-.6,lean:.75,dip:-.3,stance:.8}),S:mk({rsx:-.5,lsx:-.5,rel:-.1,lel:-.1,lean:1,dip:-.38,stance:1})},
  pose:skelPose};
// 灰被りの骸: grey with ash; when it falls, the ash bursts where it lay
ETYPES.ashskel={name:'灰被りの骸',make:()=>tint(skeleton(),.55,.55,.55,.1),hp:72,r:.35,spd:1.5,hitY:1,top:2.3,atk:ETYPES.skel.atk,pose:skelPose,ash:true};
// 盾の骸: blocks what comes from the front; strike from the side, from behind, or with an art
ETYPES.shield={name:'盾の骸',make:()=>{const c=skeleton({noShield:true,tower:true});if(c._vox)return c;const sh=c.piv(c.armL.hand,0,-.05,.06);const m=c.M('metal',0x7a7468,.08);part(sh,B(.07,.62,.46),m,0,0,.05);part(sh,B(.08,.1,.1),c.M('metal',0xa08a50,.2),.02,0,.05);return c;},
  hp:120,r:.38,spd:1.15,hitY:1,top:2.3,shield:true,
  atk:{wind:.85,act:.15,rec:.7,dmg:26,reach:1.1,arc:1,lunge:.6,W:mk({rsx:-3,rsz:.5,rel:-.3,lsx:-.6,lsz:-.2,lel:-1.2,tw:-.8,lean:-.5,stance:-.3}),S:mk({rsx:-.3,rsz:-.3,rel:-.1,lsx:-.6,lsz:-.2,lel:-1.2,tw:.6,lean:.4,stance:1})},
  pose:skelPose};
// 骨の呪術師: keeps away and curses the floor under you — a small red circle, then bone
ETYPES.shaman={name:'骨の呪術師',make:()=>tint(skeleton({staff:true}),.85,.6,1,.35),hp:60,r:.35,spd:1.25,hitY:1,top:2.3,ranged:true,
  atk:{wind:S(1.25),act:.16,rec:.9,dmg:22,reach:7,range:7,arc:7,noHit:true,W:mk({rsx:-2.9,lsx:-2.9,rsz:.4,lsz:-.4,rel:-.3,lel:-.3,lean:-.25,stance:.3}),S:mk({rsx:-1,lsx:-1,rel:-.2,lel:-.2,lean:.35,dip:-.1,stance:.8}),
    zone:{lead:.95,at:.5,build:(e)=>{const tg=e.tgt||player;return[{t:'circle',x:tg.x,z:tg.z,r:1.4}];},fx:(e,s)=>{__zones.spikesIn(s,4,.8);}},col:[.8,.6,1],gl:['|','^','.']},
  pose:skelPose};
Object.assign(XPV,{crawler:6,ashskel:9,shield:13,shaman:11});
Object.assign(FOE_N,{crawler:'這う骸',ashskel:'灰被りの骸',shield:'盾の骸',shaman:'骨の呪術師'});
const TABLE=lv=>[['skel',26],['crawler',16],['ashskel',14],['archer',10],['shield',lv>=1?11:0],['shaman',lv>=2?9:0],['ooze',7],['imp',lv>=2?4:0]];
function pickS(lv){const w=TABLE(lv);let t=w.reduce((a,b)=>a+b[1],0)*Math.random();for(const[k,v]of w){t-=v;if(t<=0)return k;}return 'skel';}
function onKill(e){if(e.T.ash){const x=e.x,z=e.z;setTimeout(()=>{for(let i=0;i<14;i++)addB({x:x+rnd(-.5,.5),y:rnd(.2,1),z:z+rnd(-.5,.5),vx:0,vy:rnd(.3,.9),vz:0,max:rnd(.6,1),glyph:FXI[pick(['~','.','%'])],col:[.6,.6,.58],hot:0});},50);
  __zones.ground([{t:'circle',x,z,r:1.6}],.95,20,'灰被りの骸',(g,s)=>{for(let i=0;i<40;i++){const a=rnd(0,6.28),r=Math.sqrt(Math.random())*s.r;addB({x:s.x+Math.cos(a)*r,y:rnd(.1,.5),z:s.z+Math.sin(a)*r,vx:rnd(-.5,.5),vy:rnd(1.5,3.5),vz:rnd(-.5,.5),grav:2,max:rnd(.5,.9),glyph:FXI[pick(['%','~','*','.'])],col:[.75,.72,.68]});}});}}
window.__mobs={pick:lv=>window.__sec?pickS(lv):null,onKill};
}
// the armoured boss knights are built like heroes in the old style: voxelify them too
for(const k of['lancer','lord']){const T=(typeof ETYPES!=='undefined'&&ETYPES[k])||(typeof MOBS!=='undefined'&&MOBS[k]);if(T&&T.make){const f=T.make;T.make=(...a)=>{const c=f(...a);return window.__voxelify?__voxelify(c):c;};}}
