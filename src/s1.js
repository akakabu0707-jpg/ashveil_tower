// ================= the sections of the tower: fixed dungeons, one table each =================
// Rooms, props and traps are the same every run (seeded per floor); who waits in each room is rolled fresh.
// A section is a table (SECDEF): floors, waypoints, strength per floor, who lives on each floor, its look, its keeper, its boon.
{
const DEF={};
const cur=()=>SEC&&DEF[SEC.id];
window.__secDef=(id,d)=>{DEF[id]=d;return d;};
window.__secCur=cur;
// who reels from a plain blow: the small ones. Everyone else only from the third swing or an art; the sturdy not mid-swing
ETYPES.crawler.small=ETYPES.imp.small=ETYPES.rust.small=true;ETYPES.shield.sturdy=ETYPES.ooze.sturdy=true;
// the deeper, the harder: enemy health and damage per floor (floors+1 = the keeper's hall)
window.__sec.lvK=lv=>{const D=cur();if(!D)return 1;const L=D.lvk;return L[Math.max(0,Math.min(L.length-1,lv))];};
// ---- 灰の回廊 ----
const S1=SECS[0];
Object.assign(S1,{floors:5,alvl:[3,4,5,6,8,9],wp:[3,5],d:'塔の最初の区間。5つの階と、最奥の王の間。'});
window.__secDef(1,{seed:0x51A5E1D7,lvk:[1,1,1.4,1.85,2.35,2.9,2.8],bossHp:4200,deep:lv=>lv>=4,theme:'ash',
  roles:{
    1:{pool:[['skel',30],['crawler',22],['ashskel',12],['ooze',6]],n:[3,5],el:0,noElite:true},
    2:{pool:[['skel',22],['crawler',14],['ashskel',14],['archer',12],['shield',10],['ooze',8],['imp',6]],n:[4,6],el:.1,chests:2,treasure:true},
    3:{pool:[['skel',20],['crawler',14],['ashskel',14],['archer',12],['shield',12],['shaman',9],['ooze',6]],n:[4,6],el:.25,elite:'lancerE'},
    4:{pool:[['skel',20],['crawler',20],['shield',18],['ashskel',12],['rust',10],['ooze',6]],n:[5,7],el:.25,traps:true},
    5:{pool:[['skel',18],['crawler',12],['ashskel',12],['archer',12],['shield',14],['shaman',12],['rust',6],['imp',4]],n:[6,8],el:.45,elite:true,wave:true,extraElite:'lancerE'}},
  elites:['shield','ashskel','skel','crawler'],cap:{archer:2,shaman:1,imp:1},capUp:{shaman:2},
  boon:{n:'残り火の瓶',d:'回復の瓶の最大数 +1',run:x=>{x.flaskB=(x.flaskB||0)+1;}}});
// ---- the keeper's clock: 90 seconds once the hall wakes ----
const LIMIT=90;
{const t=document.createElement('div');t.id='bTimer';document.body.appendChild(t);
 const st=document.createElement('style');st.textContent='#bTimer{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 100px);transform:translateX(-50%);z-index:6;display:none;font:700 30px/1 serif;letter-spacing:.06em;color:#ffd9a0;text-shadow:0 0 10px #ff7a2a,0 2px 0 #000}#bTimer.low{color:#ff6a50;animation:btp .5s infinite alternate}@keyframes btp{to{transform:translateX(-50%) scale(1.12)}}';document.head.appendChild(st);
 let left=LIMIT,lastT=performance.now();
 const loop=t=>{const dt=Math.min(.1,(t-lastT)/1000);lastT=t;requestAnimationFrame(loop);
   const rm=SEC&&level===SEC.floors+1&&ROOMS.find(r=>r.boss);
   if(!rm||!rm.active||rm.cleared||__party.over){if(!rm||!rm.active){left=LIMIT;}if(!(rm&&rm.cleared&&left<LIMIT))t2(false);return;}
   if(!paused&&!player.dead)left-=dt;t2(true);
   if(left<=0){left=0;window.__tOut=true;banner('— 時間切れ —');endRun(false);}};
 const t2=v=>{t.style.display=v?'block':'none';if(!v)return;const s=Math.max(0,left);t.textContent=`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;t.classList.toggle('low',s<15);};
 requestAnimationFrame(loop);}
// ---- who waits in the rooms ----
const wpick=w=>{let t=w.reduce((a,b)=>a+b[1],0)*Math.random();for(const[k,v]of w){t-=v;if(t<=0)return k;}return w[0][0];};
function roll(D,r,R,lv,n){const out=[],cnt={},base=R.pool[0][0];
  for(let i=0;i<n;i++){const s=freeSpot(r,2.2);if(!s)continue;let k=wpick(R.pool);const cap=(D.cap||{})[k];
    if(cap!==undefined&&cnt[k]>=(lv>=5&&D.capUp&&D.capUp[k]?D.capUp[k]:cap))k=base;cnt[k]=(cnt[k]||0)+1;out.push([k,s[0],s[1]]);}
  return out;}
const at=(r,k,o)=>{const s=freeSpot(r,2.4)||[r.cx+.5,r.cz+.5];return[k,s[0],s[1],o];};
const eliteOf=(D,r)=>at(r,pick(D.elites),{elite:true});
function respawn(D,lv){const R=D.roles[lv];if(!R)return;
  const fights=ROOMS.filter(r=>r.type==='combat'||r.type==='elite');
  for(const r of fights){r.waves=[];
    if(r.type==='elite'){r.spawns=[eliteOf(D,r),...roll(D,r,R,lv,2+(lv>=5?1:0))];continue;}
    r.spawns=roll(D,r,R,lv,ri(R.n[0],R.n[1]));if(Math.random()<R.el)r.spawns.push(eliteOf(D,r));}
  // the floor's centrepiece: the biggest fighting room
  const big=fights.slice().sort((a,b)=>(b.x1-b.x0)*(b.z1-b.z0)-(a.x1-a.x0)*(a.z1-a.z0))[0];
  if(big&&R.elite)big.spawns.push(typeof R.elite==='string'?at(big,R.elite,{elite:true}):eliteOf(D,big));
  if(R.extraElite&&fights.length>2){const r2=fights.filter(r=>r!==big)[0];r2.spawns.push(at(r2,R.extraElite,{elite:true}));}
  if(big&&R.wave)big.waves=[roll(D,big,R,lv,4)];
  if(D.respawn)D.respawn(lv,fights,big);}
// ---- fixed extras, laid down with the floor's own seed ----
function plates(r){for(let t=0;t<12;t++){const s=freeSpot(r,2.5);if(!s)break;const z=Math.floor(s[1])+.5,x=Math.floor(s[0])+.5;const side=Math.random()<.5?-1:1;
  let cx=x,n=0;while(!solidAt(cx+side,z)&&n<20){cx+=side;n++;}
  if(PLATES.some(p=>Math.hypot(p.x-x,p.z-z)<3))continue;if(n<2||!solidAt(cx+side,z-1)||!solidAt(cx+side,z+1)||Math.abs(z-r.cz)<1.5)continue;plate(x,z,side,cx+side*.4);return true;}return false;}
function extras(D,lv){const R=D.roles[lv];if(!R)return;
  const fights=ROOMS.filter(r=>r.type==='combat');
  if(R.chests){let k=R.chests;for(const r of fights.filter(r=>!r.main).concat(fights.filter(r=>r.main))){if(!k)break;const s=freeSpot(r,2.2);if(s){chest(s[0],s[1],null);k--;}}}
  if(R.traps)for(const r of fights){plates(r);if(r.x1-r.x0>=11)plates(r);}
  if(D.extras)D.extras(lv,fights);}
const _layout=layout;
layout=function(lv){const o=_layout(lv);const D=cur();if(!D||!o||!o.rooms)return o;const R=D.roles[lv]||{};
  if(SEC.wp.includes(lv)){const st=o.rooms.find(r=>r.type==='start');if(st)st.fire=true;}
  if(R.noElite)o.rooms.forEach(r=>{if(r.type==='elite')r.type='combat';});
  if(R.treasure&&!o.rooms.some(r=>r.type==='treasure')){const ends=o.rooms.filter(r=>!r.main&&!o.edges.some(e=>e.a===r));if(ends.length)ends[0].type='treasure';}
  if(D.layout)D.layout(o,lv);return o;};
// ---- waypoints, one list per section ----
const wpOf=id=>{const x=__hs.HS.x;if(!x.wps)x.wps={};if(x.wp&&!x.wps[1]){x.wps[1]=x.wp;}return x.wps[id]||0;};
const wpSet=(id,lv)=>{const x=__hs.HS.x;if(!x.wps)x.wps={};if((x.wps[id]||0)<lv){x.wps[id]=lv;if(id===1)x.wp=lv;__hs.save();return true;}return false;};
window.__wpOf=wpOf;
// ---- floors: fixed seed, fixed bonfires, fresh enemies, the section's look ----
const _ef=enterFloor;
enterFloor=function(lv,...a){window.__tOut=false;const D=cur();
  if(window.__lpr&&__lpr.theme)__lpr.theme(D?D.theme:'ash',D&&D.look);
  if(D&&lv>=1){RUNSEED=D.seed;lastFire=lv;window.__dropDeep=D.deep?D.deep(lv):true;const dp=D.drops&&(window.__dropDeep||lv>SEC.floors?D.drops.deep:D.drops.shallow);window.__dropPool=dp||null;}
  _ef(lv,...a);
  if(!D)return;
  if(lv===SEC.floors+1){const rm=ROOMS.find(r=>r.boss);if(rm&&rm.spawns[0])rm.spawns[0][3]=Object.assign({},rm.spawns[0][3]||{},{hpTo:D.bossHp});if(D.hall)D.hall(rm);if(D.post)D.post(lv);return;}
  if(lv<1||lv>SEC.floors)return;
  seeded((D.seed^Math.imul(lv,0x27d4eb2d))>>>0,()=>extras(D,lv));
  respawn(D,lv);if(D.post)D.post(lv);
  if(SEC.wp.includes(lv)&&wpSet(SEC.id,lv))setTimeout(()=>toast(`転送点：${lv}階から出撃できるようになった`,'#ffc488'),1400);};
// ---- starting a run at a chosen floor ----
startRun=function(sec,at){clearOz();SEC=sec;
  TITLE=true;reset();TITLE=false;$('over').classList.remove('on');TOWER=null;CURNODE=null;lastFire=0;
  const H=__hs.HS;const fl=3+((H.x&&H.x.flaskB)||0);Object.assign(player,{lv:H.lv,xp:H.xp,flasks:fl,maxFl:fl});__hs.apply();player.hp=player.max;player.st=player.stMax;
  __hs.resetGot();__party.over=false;__party.spawnParty([],1);__party.ult=0;
  RUN={t0:performance.now(),lv0:H.lv};
  enterFloor(at===true?sec.floors+1:typeof at==='number'?at:1);paused=false;document.body.classList.remove('bt');};
// ---- the door at camp: a sheet that lists every section you may enter, and its waypoints ----
const unlocked=()=>SECS.filter(s=>DEF[s.id]&&(s.id===1||(DEF[s.id].ready&&(__hs.HS.x.boons||[]).includes(s.id-1))||window.__devSec));
{const st=document.createElement('style');st.textContent=`#sortie{position:fixed;z-index:45;left:0;right:0;bottom:0;display:none;flex-direction:column;background:#0c0b09;border-top:2px solid #5a4a30;box-shadow:0 -10px 30px rgba(0,0,0,.7);padding:14px 12px calc(env(safe-area-inset-bottom) + 12px)}
#sortie.on{display:flex}#sortie h4{margin:0 0 8px;font-weight:400;font-size:15px;letter-spacing:.2em;color:#c8b898}#sortie .sec{margin:6px 0 2px;font-size:13px;color:#a89070;letter-spacing:.15em}
#sortie .row{display:flex;gap:6px;margin-bottom:6px}#sortie .row button{flex:1;min-height:56px;font:inherit;font-size:15px;background:rgba(40,24,10,.92);color:#ffd9a0;border:1px solid #8a6a38;border-radius:3px}
#sortie .row button small{display:block;font-size:11px;color:#a89070}#sortie .cl{min-height:52px;font:inherit;font-size:15px;background:rgba(30,22,16,.95);color:#eadcc4;border:1px solid #6a5238;border-radius:3px;margin-top:6px}`;document.head.appendChild(st);}
const so=document.createElement('div');so.id='sortie';document.body.appendChild(so);
function openSortie(){const L=unlocked();
  so.innerHTML='<h4>出撃先</h4>'+L.map(s=>{const w=wpOf(s.id),opts=[1,...s.wp.filter(f=>w>=f)];
    return`<div class="sec">${esc(s.n)}</div><div class="row">${opts.map(f=>`<button type="button" data-s="${s.id}" data-f="${f}">${f===1?'入口から':f+'階から'}<small>${f===1?'1階':'転送点'}</small></button>`).join('')}</div>`;}).join('')+'<button type="button" class="cl">やめる</button>';
  so.classList.add('on');paused=true;}
so.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;so.classList.remove('on');paused=false;if(b.classList.contains('cl'))return;
  const s=SECS.find(x=>x.id===+b.dataset.s);if(s)startRun(s,+b.dataset.f);});
window.__openSortie=openSortie;
{const b2=$('campAct2');if(b2)b2.remove();}
// ---- the waypoint fires lead home too ----
{const fb=document.createElement('button');fb.className='btn';fb.id='fHome';fb.type='button';fb.innerHTML='<b>拠点へ戻る</b><br><span>持ち物を抱えたまま野営地へ。ここからまた出撃できる</span>';
  $('fLeave').before(fb);fb.onclick=()=>{fireMenu(false);goHome();};
  const _fm=fireMenu;fireMenu=function(open){_fm(open);fb.hidden=!(SEC&&open);};}
function goHome(){if(transit)return;transit=true;$('fade').classList.add('on');
  setTimeout(()=>{if(window.VOXFX)VOXFX.flush();__hs.clearDrops();__hs.save();__party.over=true;enterCamp();$('fade').classList.remove('on');transit=false;toast('野営地へ戻った','#ffc488');},450);}
window.__goHome=goHome;
// ---- the first time a keeper falls, something stays with you for good (one per section; not gear) ----
const _er=endRun;endRun=function(won,...a){const r=_er(won,...a);const H=__hs.HS,D=cur(),B=D&&D.boon;
  if(won&&B&&!H.x.boons.includes(SEC.id)){H.x.boons.push(SEC.id);B.run(H.x);__hs.save();
    setTimeout(()=>{$('brD').insertAdjacentHTML('afterbegin',`<p class="r3">守り手の遺したもの ─ ${B.n}：${B.d}</p><p class="em">野営地のオズに頼めば、鞄か倉庫を一度だけ広げられるようになった</p>`);},3700);}
  return r;};
const _ec=enterCamp;enterCamp=function(...a){window.__dropDeep=undefined;window.__dropPool=null;if(window.__lpr&&__lpr.theme)__lpr.theme('ash');return _ec(...a);};
}
