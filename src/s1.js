// ================= 灰の回廊: a fixed dungeon =================
// rooms, props and traps are the same every run (seeded per floor); who waits in each room is rolled fresh.
{
const SEED=0x51A5E1D7;
const S1=SECS[0];
S1.floors=5;
// who reels from a plain blow: the small ones. Everyone else only from the third swing or an art; the sturdy not mid-swing
ETYPES.crawler.small=ETYPES.imp.small=ETYPES.rust.small=true;ETYPES.shield.sturdy=ETYPES.ooze.sturdy=true;S1.alvl=[3,4,5,6,8,9];S1.wp=[3,5];
S1.d='塔の最初の区間。5つの階と、最奥の王の間。';
// the deeper, the harder: enemy health and damage per floor (6 = the keeper's hall)
const LVK=[1,1,1.4,1.85,2.35,2.9,2.8];
window.__sec.lvK=lv=>LVK[Math.max(0,Math.min(LVK.length-1,lv))];
// the keeper: about 4200 health in his hall, and 90 seconds to take it
const BOSSHP=4200,LIMIT=90;
{const t=document.createElement('div');t.id='bTimer';document.body.appendChild(t);
 const st=document.createElement('style');st.textContent='#bTimer{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 100px);transform:translateX(-50%);z-index:6;display:none;font:700 30px/1 serif;letter-spacing:.06em;color:#ffd9a0;text-shadow:0 0 10px #ff7a2a,0 2px 0 #000}#bTimer.low{color:#ff6a50;animation:btp .5s infinite alternate}@keyframes btp{to{transform:translateX(-50%) scale(1.12)}}';document.head.appendChild(st);
 let left=LIMIT,on=false,lastT=performance.now();
 const loop=t=>{const dt=Math.min(.1,(t-lastT)/1000);lastT=t;requestAnimationFrame(loop);
   const rm=SEC&&level===SEC.floors+1&&ROOMS.find(r=>r.boss);
   if(!rm||!rm.active||rm.cleared||__party.over){if(!rm||!rm.active){left=LIMIT;}on=false;if(!(rm&&rm.cleared&&left<LIMIT))t2(false);return;}
   on=true;if(!paused&&!player.dead)left-=dt;t2(true);
   if(left<=0){left=0;window.__tOut=true;banner('— 時間切れ —');endRun(false);}};
 const t2=v=>{t.style.display=v?'block':'none';if(!v)return;const s=Math.max(0,left);t.textContent=`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;t.classList.toggle('low',s<15);};
 requestAnimationFrame(loop);}
// what each floor is for
const ROLE={
  1:{pool:[['skel',30],['crawler',22],['ashskel',12],['ooze',6]],n:[3,5],el:0},
  2:{pool:[['skel',22],['crawler',14],['ashskel',14],['archer',12],['shield',10],['ooze',8],['imp',6]],n:[4,6],el:.1,chests:2},
  3:{pool:[['skel',20],['crawler',14],['ashskel',14],['archer',12],['shield',12],['shaman',9],['ooze',6]],n:[4,6],el:.25,elite:true},
  4:{pool:[['skel',20],['crawler',20],['shield',18],['ashskel',12],['rust',10],['ooze',6]],n:[5,7],el:.25,traps:true},
  5:{pool:[['skel',18],['crawler',12],['ashskel',12],['archer',12],['shield',14],['shaman',12],['rust',6],['imp',4]],n:[6,8],el:.45,elite:true,wave:true}};
const wpick=w=>{let t=w.reduce((a,b)=>a+b[1],0)*Math.random();for(const[k,v]of w){t-=v;if(t<=0)return k;}return w[0][0];};
const CAP={archer:2,shaman:1,imp:1};
function roll(r,R,lv,n){const out=[],cnt={};
  for(let i=0;i<n;i++){const s=freeSpot(r,2.2);if(!s)continue;let k=wpick(R.pool);
    if(cnt[k]>=(k==='shaman'&&lv>=5?2:CAP[k]||99))k='skel';cnt[k]=(cnt[k]||0)+1;out.push([k,s[0],s[1]]);}
  return out;}
function eliteOf(r){const s=freeSpot(r,2.2)||[r.cx+.5,r.cz+.5];return[pick(['shield','ashskel','skel','crawler']),s[0],s[1],{elite:true}];}
function lancerOf(r){const s=freeSpot(r,2.5)||[r.cx+.5,r.cz+.5];return['lancerE',s[0],s[1],{elite:true}];}
function respawn(lv){const R=ROLE[lv];if(!R)return;
  const fights=ROOMS.filter(r=>r.type==='combat'||r.type==='elite');
  for(const r of fights){r.waves=[];
    if(r.type==='elite'){r.spawns=[eliteOf(r),...roll(r,R,lv,2+(lv>=5?1:0))];continue;}
    r.spawns=roll(r,R,lv,ri(R.n[0],R.n[1]));if(Math.random()<R.el)r.spawns.push(eliteOf(r));}
  // the floor's centrepiece: the biggest fighting room always has an elite (3F, 5F), and on 5F a second wave
  const big=fights.slice().sort((a,b)=>(b.x1-b.x0)*(b.z1-b.z0)-(a.x1-a.x0)*(a.z1-a.z0))[0];
  if(big&&R.elite)big.spawns.push(lv===3?lancerOf(big):eliteOf(big));if(lv===5&&fights.length>2){const r2=fights.filter(r=>r!==big)[0];r2.spawns.push(lancerOf(r2));}
  if(big&&R.wave)big.waves=[roll(big,R,lv,4)];}
// fixed extras, laid down with the floor's own seed
function plates(r){for(let t=0;t<12;t++){const s=freeSpot(r,2.5);if(!s)break;const z=Math.floor(s[1])+.5,x=Math.floor(s[0])+.5;const side=Math.random()<.5?-1:1;
  let cx=x,n=0;while(!solidAt(cx+side,z)&&n<20){cx+=side;n++;}
  if(PLATES.some(p=>Math.hypot(p.x-x,p.z-z)<3))continue;if(n<2||!solidAt(cx+side,z-1)||!solidAt(cx+side,z+1)||Math.abs(z-r.cz)<1.5)continue;plate(x,z,side,cx+side*.4);return true;}return false;}
function extras(lv){const R=ROLE[lv];if(!R)return;
  const fights=ROOMS.filter(r=>r.type==='combat');
  if(R.chests){let k=R.chests;for(const r of fights.filter(r=>!r.main).concat(fights.filter(r=>r.main))){if(!k)break;const s=freeSpot(r,2.2);if(s){chest(s[0],s[1],null);k--;}}}
  if(R.traps)for(const r of fights){plates(r);if(r.x1-r.x0>=11)plates(r);}}
// 2F: one dead end always holds a treasure room
const _layout=layout;
layout=function(lv){const o=_layout(lv);if(!SEC||!o||!o.rooms)return o;if(S1.wp.includes(lv)){const st=o.rooms.find(r=>r.type==='start');if(st)st.fire=true;}if(lv===1)o.rooms.forEach(r=>{if(r.type==='elite')r.type='combat';});if(lv!==2)return o;
  if(!o.rooms.some(r=>r.type==='treasure')){const ends=o.rooms.filter(r=>!r.main&&!o.edges.some(e=>e.a===r));if(ends.length)ends[0].type='treasure';}return o;};
// floors: fixed seed, fixed bonfires (3F and 5F), fresh enemies
const _ef=enterFloor;
enterFloor=function(lv,...a){window.__tOut=false;
  if(SEC===S1&&lv>=1){RUNSEED=SEED;lastFire=lv;window.__dropDeep=lv>=4;}
  _ef(lv,...a);
  if(SEC===S1&&lv===S1.floors+1){const rm=ROOMS.find(r=>r.boss);if(rm&&rm.spawns[0])rm.spawns[0][3]=Object.assign({},rm.spawns[0][3]||{},{hpTo:BOSSHP});}
  if(SEC!==S1||lv<1||lv>S1.floors)return;
  seeded((SEED^Math.imul(lv,0x27d4eb2d))>>>0,()=>extras(lv));
  respawn(lv);
  if(S1.wp.includes(lv)){const H=__hs.HS;if((H.x.wp||0)<lv){H.x.wp=lv;__hs.save();setTimeout(()=>toast(`転送点：${lv}階から出撃できるようになった`,'#ffc488'),1400);}}};
// starting a run at a chosen floor
startRun=function(sec,at){clearOz();SEC=sec;
  TITLE=true;reset();TITLE=false;$('over').classList.remove('on');TOWER=null;CURNODE=null;lastFire=0;
  const H=__hs.HS;const fl=3+((H.x&&H.x.flaskB)||0);Object.assign(player,{lv:H.lv,xp:H.xp,flasks:fl,maxFl:fl});__hs.apply();player.hp=player.max;player.st=player.stMax;
  __hs.resetGot();__party.over=false;__party.spawnParty([],1);__party.ult=0;
  RUN={t0:performance.now(),lv0:H.lv};
  enterFloor(at===true?sec.floors+1:typeof at==='number'?at:1);paused=false;document.body.classList.remove('bt');};
// camp: waypoint buttons replace the old "straight to the king"
const st=document.createElement('style');
st.textContent='#campAct3{position:fixed;z-index:5;left:50%;transform:translateX(-50%);bottom:calc(max(18px,env(safe-area-inset-bottom)) + 306px);display:none;min-height:46px;padding:0 20px;color:#e8c8a0;border-color:#7a5a30;background:rgba(24,16,8,.92);letter-spacing:.12em}#campAct3.on{display:block}';
document.head.appendChild(st);
const old=$('campAct2'),b2=old.cloneNode(true);old.replaceWith(b2);b2.textContent='3階から';
const b3=document.createElement('button');b3.id='campAct3';b3.type='button';b3.className=b2.className;b3.textContent='5階から';document.body.appendChild(b3);
[[b2,3],[b3,5]].forEach(([b,f])=>b.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();if(paused||!nearDoor())return;startRun(S1,f);}));
setInterval(()=>{const ok=!!(CAMP&&nearDoor()&&!paused),w=__hs.HS.x.wp||0;b2.classList.toggle('on',ok&&w>=3);b3.classList.toggle('on',ok&&w>=5);},200);
// the waypoint fires lead home too
{const fb=document.createElement('button');fb.className='btn';fb.id='fHome';fb.type='button';fb.innerHTML='<b>拠点へ戻る</b><br><span>持ち物を抱えたまま野営地へ。ここからまた出撃できる</span>';
  $('fLeave').before(fb);fb.onclick=()=>{fireMenu(false);goHome();};
  const _fm=fireMenu;fireMenu=function(open){_fm(open);fb.hidden=!(SEC&&open);};}
function goHome(){if(transit)return;transit=true;$('fade').classList.add('on');
  setTimeout(()=>{if(window.VOXFX)VOXFX.flush();__hs.clearDrops();__hs.save();__party.over=true;enterCamp();$('fade').classList.remove('on');transit=false;toast('野営地へ戻った','#ffc488');},450);}
window.__goHome=goHome;
// the first time a keeper falls, something stays with you for good (one per section; not gear)
const BOONS={1:{n:'残り火の瓶',d:'回復の瓶の最大数 +1',run:x=>{x.flaskB=(x.flaskB||0)+1;}}};
const _er=endRun;endRun=function(won,...a){const r=_er(won,...a);const H=__hs.HS,B=SEC&&BOONS[SEC.id];
  if(won&&B&&!H.x.boons.includes(SEC.id)){H.x.boons.push(SEC.id);B.run(H.x);__hs.save();
    setTimeout(()=>{$('brD').insertAdjacentHTML('afterbegin',`<p class="r3">守り手の遺したもの ─ ${B.n}：${B.d}</p><p class="em">野営地のオズに頼めば、鞄か倉庫を一度だけ広げられるようになった</p>`);},3700);}
  return r;};
const _ec=enterCamp;enterCamp=function(...a){window.__dropDeep=undefined;return _ec(...a);};
}
