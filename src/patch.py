import re,sys
L=open('../base/combat-v37.html').read().split('\n')
head=L[:2729]   # up to step() end, before suspend&resume
tail=L[2729:]
src='\n'.join(head)
def rep(a,b,cnt=1):
    global src
    n=src.count(a)
    if n<1: sys.exit('MISSING: '+a[:80])
    src=src.replace(a,b) if cnt==0 else src.replace(a,b,cnt)
P='window.__party'
# allies take hits from swings
rep("  if(player.dead)return;const dx=player.x-e.x,dz=player.z-e.z,d=Math.hypot(dx,dz)||1;\n  if(d-e.r-player.r>A.reach",
    "  if("+P+")for(const a of __party.list){if(a.dead)continue;const ax=a.x-e.x,az=a.z-e.z,ad=Math.hypot(ax,az)||1;if(ad-e.r-a.r<=A.reach&&angDiff(Math.atan2(ax,az),e.face)<=A.arc)__party.hurtAlly(a,A.dmg*LV()*1.2*(e.elite?1.45:1),ax/ad,az/ad);}\n  if(player.dead||player.inv>0)return;const dx=player.x-e.x,dz=player.z-e.z,d=Math.hypot(dx,dz)||1;\n  if(d-e.r-player.r>A.reach")
rep("function hurtPlayer(dmg,nx,nz,kb=.55){if(player.dead)return;","function hurtPlayer(dmg,nx,nz,kb=.55){if(player.dead||player.inv>0)return;")
rep("function damageEnemy(e,dmg,heavy,nx,nz,src){if(src===undefined)src=player;","function damageEnemy(e,dmg,heavy,nx,nz,src){if(src===undefined)src=player;if("+P+")__party.dmgLog(src,Math.min(dmg,Math.max(0,e.hp)));if(src===player&&window.__hs)dmg=__hs.out(e,dmg,heavy);")
rep("p.max=Math.round((100+(p.lv-1)*3.2)*(1+.1*relN('heart')));p.stMax=Math.round((100+(p.lv-1)*2)*(1+.1*relN('breath')));",
    "if(window.__hs){p.max=__hs.maxHp();p.stMax=__hs.maxSt();}else{p.max=Math.round((100+(p.lv-1)*3.2)*1.3);p.stMax=Math.round(100+(p.lv-1)*2);}")
rep(":NODE[CURNODE.type].n;",":(CURNODE?NODE[CURNODE.type].n:'');")
# ---- dungeon fixes ----
# the stairs room is never entered from the north, where the stairs stand
rep("    if(!ok)continue;\n    const rooms=path.map(","    if(!ok)continue;if(window.__sec&&path[L-1][1]>path[L-2][1])continue;\n    const rooms=path.map(")
# smaller stairs set nearer the wall, and the runner rug centred on them (three cells, like the corridors)
rep("  if(!MAINR)STAIRS={x:sr.cx,z:sr.z0+3.7};","  if(!MAINR)STAIRS={x:sr.cx,z:sr.z0+(window.__sec?2.5:3.7)};")
rep("for(let x=sr.cx-1;x<=sr.cx;x++){const i=Math.floor(x-X0),j=Math.floor(z-Z0);RUG[j*MW+i]=1;}","for(let x=sr.cx-1;x<=sr.cx+(window.__sec?1:0);x++){const i=Math.floor(x-X0),j=Math.floor(z-Z0);RUG[j*MW+i]=1;}")
rep("  brazier(x-2.7,z+1.2);brazier(x+2.7,z+1.2);","  if(window.__sec){g.scale.set(.85,.6,.6);PORTAL.set(x,2.76,z-2.04);LIGHTS[LIGHTS.length-1].p.set(x,2.76,z-1.9);brazier(x-2.2,z+.9);brazier(x+2.2,z+.9);}else{brazier(x-2.7,z+1.2);brazier(x+2.7,z+1.2);}")
rep("const nearStairs=()=>STAIRS&&!player.dead&&level<FLOORS&&!stairsLocked()&&Math.abs(player.x-STAIRS.x)<2&&player.z>STAIRS.z&&player.z<STAIRS.z+2.2;","const nearStairs=()=>STAIRS&&!player.dead&&level<FLOORS&&!stairsLocked()&&Math.abs(player.x-STAIRS.x)<(window.__sec?1.6:2)&&player.z>STAIRS.z-(window.__sec?.4:0)&&player.z<STAIRS.z+2.2;")
# packs: more foes per room, each softer
rep("  if(r.type==='combat'){const n=Math.min(1+Math.floor(Math.random()*(1+lv*.6)),4);","  if(r.type==='combat'){const n=window.__sec?3+Math.floor(Math.random()*4)+Math.min(2,lv-1):Math.min(1+Math.floor(Math.random()*(1+lv*.6)),4);")
rep("const e={kind,T,c,x,z,r:T.r,face:Math.atan2(player.x-x,player.z-z),hp:T.hp*LV(),max:T.hp*LV(),","const e={kind,T,c,x,z,r:T.r,face:Math.atan2(player.x-x,player.z-z),hp:T.hp*LV()*(window.__sec&&!T.boss?.8:1),max:T.hp*LV()*(window.__sec&&!T.boss?.8:1),")
# ---- no stamina: rolls and swings are free; a roll needs a breath before the next ----
rep("function useSt(n){player.st-=n;player.stDelay=.65;}","function useSt(n){if(window.__hs)return;player.st-=n;player.stDelay=.65;}")
rep("$('aCd').textContent=A?`ST ${A.st}`:'';","$('aCd').textContent=A?(window.__hs?'':`ST ${A.st}`):'';")
# a dash that seeks its target
rep("if(P.move){p.x+=Math.sin(p.face)*P.move*de;p.z+=Math.cos(p.face)*P.move*de;collide(p);}","{const mvA=P.seek?(p.artMove||0):P.move;if(mvA){p.x+=Math.sin(p.face)*mvA*de;p.z+=Math.cos(p.face)*mvA*de;collide(p);}}")
rep("const A=ARTS[id];useSt(A.st*(1-.25*relN('artist')));aimAttack(0,0);","const A=ARTS[id];useSt(A.st*(1-.25*relN('artist')));aimAttack(0,0);if(ARTP[id].seek&&window.__hs)__hs.seek(ARTP[id]);")
# the equipment screen's preview window
rep("const R=$('stage').getBoundingClientRect(),H=innerHeight","const R=(document.body.classList.contains('hsopen')?$('hsStage'):$('stage')).getBoundingClientRect(),H=innerHeight")
rep("addEventListener('keydown',e=>{if(e.code==='KeyI'||e.code==='Tab'){","addEventListener('keydown',e=>{if(window.__hs)return;if(e.code==='KeyI'||e.code==='Tab'){")
# the section's own crowd
rep("gainXp(Math.round((XPV[e.kind]||8)*(1+.06*(level-1))*4));","{const _n=Math.round((XPV[e.kind]||8)*(window.__sec&&SEC?1+.3*(level-1):1+.06*(level-1))*4);if(window.VOXFX)VOXFX.xp(e,_n);else gainXp(_n);}")
rep("  shock(new THREE.Vector3(e.x-nx*e.r*.8,e.hitY,e.z-nz*e.r*.8),[1,.75,.4],e.c.splat,heavy);\n","  shock(new THREE.Vector3(e.x-nx*e.r*.8,e.hitY,e.z-nz*e.r*.8),[1,.75,.4],e.c.splat,heavy);if(window.VOXFX)VOXFX.hit(e,nx,nz,heavy);\n")
rep("if(!CURNODE&&lv>1&&!BOSSF(lv)&&(lv-lastFire>=3","if(!CURNODE&&!window.__sec&&lv>1&&!BOSSF(lv)&&(lv-lastFire>=3")
rep("const LV=()=>1+(level-1)*.1;","const LV=()=>window.__sec&&__sec.lvK&&SEC?__sec.lvK(level):1+(level-1)*.1;")
rep("  enemies.push(e);return e;}\nfunction nearestEnemy","  if(o.hpTo){e.hpTo=o.hpTo;}enemies.push(e);return e;}\nfunction nearestEnemy")
rep("function damageEnemy(e,dmg,heavy,nx,nz,src){if(src===undefined)src=player;","function damageEnemy(e,dmg,heavy,nx,nz,src){if(src===undefined)src=player;if(src&&src!==player&&src.T)return;")
rep("  if(heavy||(e.state!=='wind'&&e.state!=='act')){e.state='stag';","  const _sl=window.__stg||1,_sm=e.T.small&&!e.elite,_st=e.elite||e.T.sturdy;\n  if(_sm?(heavy||(e.state!=='wind'&&e.state!=='act')):_sl>=2&&!(_st&&e.state==='act')){e.state='stag';")
rep("damageEnemy(e,dm,A.heavy||WP.cat==='great'||hasAff('heavy'),dx/d,dz/d);onHitFx(e,false);","window.__stg=A.heavy?2:1;damageEnemy(e,dm,A.heavy||WP.cat==='great'||hasAff('heavy'),dx/d,dz/d);window.__stg=0;onHitFx(e,false);")
rep("p.hits.add(e);damageEnemy(e,base,true,dx/d,dz/d);onHitFx(e,true);}}","p.hits.add(e);window.__stg=2;damageEnemy(e,base,true,dx/d,dz/d);window.__stg=0;onHitFx(e,true);}}")
rep("if(d<R+e.r){damageEnemy(e,dmg*(1-d/(R+1.5)),true,(e.x-x)/(d||1),(e.z-z)/(d||1));onHitFx(e,true);}}}","if(d<R+e.r){window.__stg=2;damageEnemy(e,dmg*(1-d/(R+1.5)),true,(e.x-x)/(d||1),(e.z-z)/(d||1));window.__stg=0;onHitFx(e,true);}}}")
rep("    fire.col.set(p.ember?[1,.55,.2,al]:[1,.33+.62*h*h,.06+.5*h*h*h,al],i*4);});","    {const FC=window.__flameCol;fire.col.set(p.ember?(FC?[FC[0]*.7,FC[1]*.85,1,al]:[1,.55,.2,al]):(FC?[.3+.45*h*h,.5+.45*h*h,1,al]:[1,.33+.62*h*h,.06+.5*h*h*h,al]),i*4);}});")
rep("function pickMob(lv){","function pickMob(lv){{const k=window.__mobs&&__mobs.pick(lv);if(k)return k;}")
rep("updCell();cam.position.set(camPos.x+sx,20,camPos.z+15+sz);cam.lookAt(camPos.x+sx,0,camPos.z+sz);","updCell();cam.position.set(camPos.x+sx,20,camPos.z+15+sz);cam.lookAt(camPos.x+sx,0,camPos.z+sz);if(window.CAMO){cam.position.copy(CAMO.p);cam.lookAt(CAMO.l);}")
# low-poly renderer hooks
rep("function buildWalls(){\n","function buildWalls(){if(window.__lpr&&__lpr.on)return __lpr.walls();\n")
rep("  renderer.setRenderTarget(null);renderer.setClearColor(0x000000,1);renderer.clear();if(!BAGON)renderer.render(scene,cam);","  if(window.__lpr&&__lpr.on){__lpr.render();return;}\n  renderer.setRenderTarget(null);renderer.setClearColor(0x000000,1);renderer.clear();if(!BAGON)renderer.render(scene,cam);")
# levels: a slower climb, one point per level to spend, damage from level and strength
rep("const strMul=()=>1+(player.lv-1)*.022;","const strMul=()=>window.__hs?__hs.strMul():1+(player.lv-1)*.022;")
rep("const xpNeed=lv=>24+lv*6;","const xpNeed=lv=>window.__hs?Math.round(90*Math.pow(lv,1.55)):24+lv*6;")
rep("while(p.xp>=xpNeed(p.lv)){p.xp-=xpNeed(p.lv);p.lv++;p.pts=0;recalc();","while(p.xp>=xpNeed(p.lv)){p.xp-=xpNeed(p.lv);p.lv++;p.pts=0;if(window.__hs)__hs.levelUp();recalc();")
rep("function gainXp(n){const p=player;p.xp+=n;","function gainXp(n){const p=player;if(window.__sec)n=Math.round(n*.5);p.xp+=n;if(window.__hs)__hs.xpGained();")
# a section: its last floor is the keeper's
rep("const FLOORS=40,BOSSF=lv=>lv%10===0;","const FLOORS=40,BOSSF=lv=>window.__sec?__sec.isBoss(lv):lv%10===0;")
rep("    if(lv>=2&&(lv%10===9||Math.random()<.25)){","    if(!window.__sec&&lv>=2&&(lv%10===9||Math.random()<.25)){")
# ---- hack & slash hooks ----
rep("*relAtk();};","*relAtk()*(window.__hs?__hs.wmul(s):1)+(window.__hs?__hs.wflat(s):0);};")
rep("heavy:s.heavy||A.includes('heavy')}));}return C;}","heavy:s.heavy||A.includes('heavy')}));}if(window.__hs)C=__hs.speedC(C);return C;}")
rep("const dmgTaken=d=>d*","const dmgTaken=d=>(window.__hs?__hs.taken(d):d)*")
rep("function preHit(){const p=player;p.poised=false;if(p.invT>0)return 0;","function preHit(){const p=player;p.poised=false;if(p.invT>0)return 0;if(window.__hs&&__hs.evade())return 0;")
rep("function gear(){return{def:0,w:0,spd:1+.05*Math.min(4,relN('feet')),","function gear(){return{def:0,w:0,spd:(1+.05*Math.min(4,relN('feet')))*(window.__hs?__hs.msK():1),")
rep("function onHitFx(e,isArt){const p=player;if(e.dead)return;","function onHitFx(e,isArt){const p=player;if(e.dead)return;if(window.__hs)__hs.onHit(e,isArt);")
rep("function killEnemy(e){onKillRes(e);","function killEnemy(e){if(window.__hs)__hs.onKill(e);onKillRes(e);")
rep("function updEnemy(e,dt,t){if(!e.dead)dt*=(WITCH>0?.35:1)","function updEnemy(e,dt,t){if(!e.dead)dt*=(WITCH>0?.35:1)*(e.chillT>0?.7:1)")
rep("updPlayer(dt,t,vx,vz);emitSlash(player.c,[.85,.95,1]);","updPlayer(dt,t,vx,vz);emitSlash(player.c,window.__hs?__hs.trail():[.85,.95,1]);if(window.__hs)__hs.tick(dt);")
# slams
rep("  if(gas)GAS.push({x,z,t:3.5});}","  if("+P+")for(const a of __party.list){if(a.dead)continue;const da=Math.hypot(a.x-x,a.z-z);if(da<R+a.r)__party.hurtAlly(a,dmg*LV()*1.2,(a.x-x)/(da||1),(a.z-z)/(da||1));}\n  if(gas)GAS.push({x,z,t:3.5});}")
# fire
rep("function burn(f,o,isP){if(f.hit.has(o))return;f.hit.add(o);if(isP)",
    "function burn(f,o,isP){if(f.hit.has(o))return;f.hit.add(o);if(o.ally){if(f.src===player||(f.src&&f.src.ally))return;__party.hurtAlly(o,f.dmg,0,0);return;}if(isP)")
rep("      for(const v of enemies)if(!v.dead&&v.state!=='spawn'&&Math.hypot(v.x-f.x,v.z-f.z)<.5+v.r)burn(f,v,false);}",
    "      for(const v of enemies)if(!v.dead&&v.state!=='spawn'&&Math.hypot(v.x-f.x,v.z-f.z)<.5+v.r)burn(f,v,false);\n      if("+P+")for(const a of __party.list)if(!a.dead&&Math.hypot(a.x-f.x,a.z-f.z)<.65)burn(f,a,false);}")
rep("      for(const v of enemies){if(v.dead)continue;const dv=Math.hypot(v.x-f.x,v.z-f.z);if(Math.abs(dv-f.r)<.5+v.r*.5)burn(f,v,false);}}}",
    "      for(const v of enemies){if(v.dead)continue;const dv=Math.hypot(v.x-f.x,v.z-f.z);if(Math.abs(dv-f.r)<.5+v.r*.5)burn(f,v,false);}\n      if("+P+")for(const a of __party.list){if(a.dead)continue;const da=Math.hypot(a.x-f.x,a.z-f.z);if(Math.abs(da-f.r)<.5)burn(f,a,false);}}}")
rep("if(d<1.05&&!player.dead)hurtPlayer(l.dmg,(player.x-l.x)/(d||1),(player.z-l.z)/(d||1),.4);",
    "if(d<1.05&&!player.dead)hurtPlayer(l.dmg,(player.x-l.x)/(d||1),(player.z-l.z)/(d||1),.4);if("+P+")for(const a of __party.list){if(a.dead)continue;const da=Math.hypot(a.x-l.x,a.z-l.z);if(da<1.05)__party.hurtAlly(a,l.dmg,(a.x-l.x)/(da||1),(a.z-l.z)/(da||1));}")
# rot lobs aim at whoever the beast is after
rep("function spitRot(e,A){for(let i=0;i<A.spit;i++){const tx=player.x+(i?rnd(-2.2,2.2):player.vx*.6||0),tz=player.z+(i?rnd(-2.2,2.2):player.vz*.6||0);",
    "function spitRot(e,A){const TG=e.tgt||player;for(let i=0;i<A.spit;i++){const tx=TG.x+(i?rnd(-2.2,2.2):TG.vx*.6||0),tz=TG.z+(i?rnd(-2.2,2.2):TG.vz*.6||0);")
# reach check for sweeps: anyone of the party
rep("function inReach(e,A){if(player.dead)return false;const dx=player.x-e.x,dz=player.z-e.z;return Math.hypot(dx,dz)-e.r-player.r<=A.reach&&angDiff(Math.atan2(dx,dz),e.face)<=A.arc;}",
    "function inReach(e,A){const us=[player,...("+P+"?__party.list:[])];return us.some(u=>{if(u.dead)return false;const dx=u.x-e.x,dz=u.z-e.z;return Math.hypot(dx,dz)-e.r-u.r<=A.reach&&angDiff(Math.atan2(dx,dz),e.face)<=A.arc;});}")
# arrows: companions' arrows spare the knight; foes' arrows find companions
rep("      if(a.src!==player&&!player.dead",
    "      if("+P+"&&!(a.src&&a.src.ally)&&a.src!==player){const hit=__party.list.find(u=>!u.dead&&Math.hypot(a.x-u.x,a.z-u.z)<u.r+.12);if(hit){a.done=true;__party.hurtAlly(hit,a.dmg,nx,nz);break;}}\n      if(a.src!==player&&!(a.src&&a.src.ally)&&!player.dead")
rep("y:src&&src!==player?1.15:.65","y:src&&src!==player&&!src.ally?1.15:.65")
# monsters pick who to chase; allies count as real targets
rep("  const tg=e.tgt||player,isP=tg===player,tgDead=isP&&player.dead;",
    "  if("+P+"&&e.state==='chase')__party.pickTarget(e,dt);\n  const tg=e.tgt||player,isP=tg===player||!!tg.ally,tgDead=tg===player?player.dead:!!tg.dead;")
# threat / ult gauge from the knight's blows; player getting hit charges too
rep("  if(src===player)e.tgt=null;","  if(src===player){e.thP=(e.thP||0)+dmg;if("+P+")__party.addPUlt(Math.min(4,dmg/Math.max(1,e.max)*(e.T.boss?40:8)));}")
rep("const hm=preHit();if(hm===0)return;const h0=player.hp;player.hp-=dmgTaken(dmg)*hm;postHit(h0-player.hp);",
    "const hm=preHit();if(hm===0)return;const h0=player.hp;player.hp-=dmgTaken(dmg)*hm*("+P+"?__party.guardK():1);postHit(h0-player.hp);if("+P+")__party.addPUlt((h0-player.hp)/player.max*25);")
rep("const hm=preHit();if(hm===0)return;LASTHIT=foeName(e);const h0=player.hp;player.hp-=dmgTaken(A.dmg*LV()*1.2*(e.elite?1.45:1))*hm;postHit(h0-player.hp);",
    "const hm=preHit();if(hm===0)return;LASTHIT=foeName(e);const h0=player.hp;player.hp-=dmgTaken(A.dmg*LV()*1.2*(e.elite?1.45:1))*hm*("+P+"?__party.guardK():1);postHit(h0-player.hp);if("+P+")__party.addPUlt((h0-player.hp)/player.max*25);")
# boss blows: lock marked shapes during the wind, no turning once locked, land them during the act
rep("    case 'wind':{const A=e.atk,k=Math.min(1,e.pt/(A.wind*TELE*(e.elite?.85:1)));\n      if(T.ranged){if(k<.72&&!tgDead)e.face=Math.atan2(dx,dz);}\n      else if(k<.6){e.face=Math.atan2(dx,dz);if(gap>A.reach*.7){",
    "    case 'wind':{const A=e.atk,k=Math.min(1,e.pt/(A.wind*TELE*(e.elite?.85:1)));if(window.__zones)__zones.windTick(e,A);\n      if(T.ranged){if(k<.72&&!tgDead)e.face=Math.atan2(dx,dz);}\n      else if(k<.6&&!e.zone){e.face=Math.atan2(dx,dz);if(gap>A.reach*.7&&!A.zone){")
rep("e.lungeD=A.leapTo?Math.max(0,Math.min(A.reach,gap-.3)):A.lunge;}","e.lungeD=A.leapTo?(e.zone&&e.zone.land?Math.hypot(e.zone.land[0]-e.x,e.zone.land[1]-e.z):Math.max(0,Math.min(A.reach,gap-.3))):A.lunge;}")
rep("    case 'act':{const A=e.atk,k=Math.min(1,e.pt/A.act);(A.pose||T.pose)(e,'act',k);","    case 'act':{const A=e.atk,k=Math.min(1,e.pt/A.act);(A.pose||T.pose)(e,'act',k);if(window.__zones)__zones.actTick(e,A,k);")
rep("  for(const e of enemies){if(e.dead)continue;const dx=e.x-player.x,dz=e.z-player.z,d=Math.hypot(dx,dz),m=e.r+player.r;","  for(const e of enemies){if(e.dead||(e.yOff||0)>.4)continue;const dx=e.x-player.x,dz=e.z-player.z,d=Math.hypot(dx,dz),m=e.r+player.r;")
rep("      if(gap<T.atk.reach*.85&&e.cd<=0){e.state='wind';","      if(gap<T.atk.reach*.85&&e.cd<=0&&!e.plan){e.state='wind';")
rep("      else if(gap>T.atk.reach*.6)mv=move(e,dx/d,dz/d,T.spd*SPX*(T.surge?(.5+.5*Math.sin(t*5+c.seed)):1),dt);","      else if(gap>T.atk.reach*.6||(e.plan&&gap>e.plan.max))mv=move(e,dx/d,dz/d,T.spd*SPX*(T.surge?(.5+.5*Math.sin(t*5+c.seed)):1)*(e.plan&&gap>e.plan.max+1.5?1.8:1),dt);")
# no rolling out of a swing or an art: once you commit, you see it through (a flick in the last moment of it still rolls right after)
rep("  if(rollReq&&canAct&&(p.state==='free'||p.state==='atk'||(p.state==='art'&&p.phase!=='act'))){const r=rollReq;rollReq=null;startRoll(r.dx,r.dz);}\n  if(rollReq&&p.state!=='atk')rollReq=null;",
    "  if(rollReq&&!rollReq.t0)rollReq.t0=performance.now();if(rollReq&&performance.now()-rollReq.t0>300)rollReq=null;\n  if(rollReq&&canAct&&p.state==='free'&&!(p.rollCd>0)){p.rollCd=ROLL_T+.22;const r=rollReq;rollReq=null;startRoll(r.dx,r.dz);}\n  if(rollReq&&p.state!=='atk'&&p.state!=='art'&&p.state!=='free')rollReq=null;")
# step: run the party, shadows for them too
rep("  for(const e of enemies){updEnemy(e,dt,t);emitSlash(e.c,[1,.4,.25]);}",
    "  for(const e of enemies){updEnemy(e,dt,t);emitSlash(e.c,[1,.4,.25]);}\n  if(window.__zones)__zones.updZones(dt);\n  if("+P+")__party.updParty(dt,t);")
rep("  const casters=[player,...enemies.filter(e=>!e.dead)];","  const casters=[player,...("+P+"?__party.list.filter(a=>!a.dead):[]),...enemies.filter(e=>!e.dead)];")
rep("const dt=paused?0:hitstop>0?rdt*.06:rdt;","const dt=paused?0:rdt;hitstop=0;")  # no hitstop
# keep the tail we still need (seeded floors, pause), drop the save code
T='\n'.join(tail)
keep_a=T[:T.index("const SAVEKEY")]
keep_b=T[T.index("// a pause screen"):T.index("document.addEventListener('visibilitychange'")]
ui=open('ui.html').read()

# ---------------- quarter view (MC Dungeons-like): camera from the south-east, a bit lower; input rotated to match ----------------
rep("let last=performance.now(),mapT=0;","let last=performance.now(),mapT=0;const CAMYAW=Math.PI/4,CAMH=15.5,CAMR=17.5;const camRot=(x,z)=>{const c=Math.cos(CAMYAW),s=Math.sin(CAMYAW);return[x*c+z*s,-x*s+z*c];};")
rep("  if(joy){vx+=joy.dx;vz+=joy.dy;}\n","  if(joy){vx+=joy.dx;vz+=joy.dy;}\n  [vx,vz]=camRot(vx,vz);\n")
rep("rollReq={dx:dx/d,dz:dy/d};","{const[rx,rz]=camRot(dx/d,dy/d);rollReq={dx:rx,dz:rz};}")
rep("cam.position.set(camPos.x+sx,20,camPos.z+15+sz);","cam.position.set(camPos.x+sx+CAMR*Math.sin(CAMYAW),CAMH,camPos.z+sz+CAMR*Math.cos(CAMYAW));")
# ---------------- rooms: odd sizes so corridors (3 wide, centred on cx+.5) meet each wall dead centre ----------------
rep("const[shape,w,d]=roomShape(r,lv);r.shape=shape;","let[shape,w,d]=roomShape(r,lv);w|=1;d|=1;r.shape=shape;")
rep("doors.push({x:l.x1,z:z+.5,ax:'x',main:e.main,side:'e'},{x:rr.x0,z:z+.5,ax:'x',main:e.main,side:'w'});","doors.push({x:l.x1,z:z+.5,ax:'x',main:e.main,side:'e',room:l},{x:rr.x0,z:z+.5,ax:'x',main:e.main,side:'w',room:rr});")
rep("doors.push({x:x+.5,z:u.z1,ax:'z',main:e.main,side:'s'},{x:x+.5,z:dn.z0,ax:'z',main:e.main,side:'n'});","doors.push({x:x+.5,z:u.z1,ax:'z',main:e.main,side:'s',room:u},{x:x+.5,z:dn.z0,ax:'z',main:e.main,side:'n',room:dn});")
# the gate goes in a doorway of the room it locks, just inside it, turned to the wall it closes
rep("GATE=null;if(MAINR?MAINR.lock:BOSSF(lv)){const dr=doors.find(d=>d.side==='s');if(dr)GATE=makeGate(dr.x,dr.z-.3);}",
 "GATE=null;if(MAINR?MAINR.lock:BOSSF(lv)){const R=MAINR||rooms.find(r=>r.type==='stairs');const ds=doors.filter(d=>d.room===R);const dr=ds.find(d=>d.side==='n')||ds[0];"
 "if(dr){const off={n:[0,.3],s:[0,-.3],w:[.3,0],e:[-.3,0]}[dr.side];GATE=makeGate(dr.x+off[0],dr.z+off[1]);GATE.ax=dr.ax;GATE.g.rotation.y=dr.ax==='x'?Math.PI/2:0;}}")
rep("if(on&&!GATE.blk.length){for(let i=-2;i<=2;i++){const b=[GATE.x+i*.75,GATE.z+.1,.45];","if(on&&!GATE.blk.length){for(let i=-2;i<=2;i++){const b=GATE.ax==='x'?[GATE.x,GATE.z+i*.6,.45]:[GATE.x+i*.6,GATE.z,.45];")
# doorways: walls facing the camera (south and east) are the low ones
rep("const south=dr.side==='s',H=dr.side==='n'?3.4:south?.9:2.4,","const south=dr.side==='s'||dr.side==='e',H=(dr.side==='n'||dr.side==='w')?3.4:.9,")

party=open('bossai.js').read()+'\n'+open('party3d.js').read()+'\n'+open('hs.js').read()+'\n'+open('mobs.js').read()+'\n'+open('lowpoly.js').read()+'\n'+open('vcreat.js').read()+'\nwindow.__FSETS={'+','.join(f'"{f[:-5]}":'+open('../sets/'+f).read() for f in sorted(__import__('os').listdir('../sets')))+'};\n'+open('gear.js').read()+'\n'+open('lprender.js').read()+'\n'+open('skelanim.js').read()+'\n'+open('vfx.js').read()+'\n'+open('heroanim.js').read()
glue=open('glue.js').read()+'\n'+open('s1.js').read()+'\n'+open('voxfx.js').read()+'\n'+open('gacha.js').read()+'\n'+open('gems.js').read()+'\n'+open('npc.js').read()+'\n'+open('qol.js').read()+'\n'+open('sec2.js').read()+'\n'+open('ui2.js').read()
# inject our ui right before the closing of the html body section (before first <script> that holds the game)
i=src.index('<script>\n',src.index('<div id="title">'))
src=src[:i]+ui+'\n'+src[i:]
out=src+'\n'+keep_a+keep_b+'\n'+party+'\n'+glue+'\nrequestAnimationFrame(loop);\n}\n</script>\n</body>\n</html>\n'
open('index.html','w').write(out)
print('ok',len(out))
