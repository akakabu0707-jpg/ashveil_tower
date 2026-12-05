// ================= battle mode: pick a foe, fight alone, take what falls =================
function saveRun(){}
getRec=()=>({});bumpRec=f=>({});openTower=()=>{};
// ---------- sections: a few floors of rooms that change every time, then the keeper ----------
const SECS=[{id:1,n:'灰の回廊',floors:3,keeper:'zalvos',kn:'陽喰らいのザルヴォス',alvl:[3,5,7,9],d:'塔の最初の区間。骨と灰の廊下が続く。最奥に陽喰らいのザルヴォス'}];
let SEC=null,RUN=null;window.__atBase=()=>!SEC;
window.__sec={isBoss:lv=>!!(SEC&&lv===SEC.floors+1)};
function renderPick(){const p=__hs.HS;$('bLv').textContent=`Lv ${p.lv}${p.clears?`　踏破 ${p.clears} 回`:''}`;}
function showPick(){paused=true;document.body.classList.add('bt');$('bRes').classList.remove('on');renderPick();$('bTitle').classList.add('on');}
$('bGo').onclick=()=>{$('bTitle').classList.remove('on');enterCamp();};
{const w=document.createElement('button');w.id='bWipe';w.type='button';w.textContent='記録を消す';$('bGo').after(w);let armed=0;
  w.onclick=()=>{if(armed&&performance.now()-armed<3000){window.__wipeSave();return;}armed=performance.now();w.textContent='本当に消す？ もう一度押すと全て消えます';w.classList.add('arm');
    setTimeout(()=>{if(performance.now()-armed>=2900){w.textContent='記録を消す';w.classList.remove('arm');armed=0;}},3000);};}
$('brAgain').onclick=()=>{$('bRes').classList.remove('on');startRun(SEC);};
$('brBack').onclick=()=>{$('bRes').classList.remove('on');enterCamp();};
$('brInv').onclick=()=>__hs.openInv(()=>{});
$('runInv').addEventListener('pointerdown',e=>{e.stopPropagation();});
$('runInv').onclick=()=>{if(__party.over||player.dead)return;paused=true;joy=null;__hs.openInv(()=>{paused=false;},CAMP&&nearOz());};
// ---------- the camp: a fire, Oz at his anvil, and the door up into the tower ----------
let CAMP=null;
function enterCamp(){SEC=null;clearOz();
  TITLE=true;reset();TITLE=false;$('over').classList.remove('on');TOWER=null;CURNODE={type:'gate'};
  const H=__hs.HS;Object.assign(player,{lv:H.lv,xp:H.xp});__hs.apply();player.hp=player.max;
  enterFloor(0);const r=MAINR||ROOMS[0];
  Object.assign(player,{x:r.cx+.5,z:r.cz+2.5,face:Math.PI});player.c.g.position.set(player.x,0,player.z);camPos.set(player.x,0,player.z);
  const oc=buildHero({weapon:mkW('warhammer'),head:null,body:mkA('merc','body'),legs:mkA('rags','legs')});const oz={x:r.cx-2.6,z:r.cz-.6,face:Math.PI*.75,c:oz_c(oc),r:.35};
  const{g,M}=prop(r.cx-1.6,r.cz-1.1);const ir=M('metal',0x4a4a50,.1);part(g,B(.7,.18,.32),ir,0,.62,0);part(g,B(.3,.42,.22),ir,0,.36,0);part(g,B(.5,.14,.36),ir,0,.08,0);
  brazier(r.cx-1.6,r.cz-2.4);
  CAMP={oz,door:{x:r.cx+.5,z:r.z0+.6}};__party.over=true;over=false;
  $('floor').innerHTML=`<b>野営地</b><small>塔の麓</small>`;banner('野営地');document.body.classList.add('camp');paused=false;document.body.classList.remove('bt');}
const oz_c=c=>c;
function clearOz(){if(CAMP){objScene.remove(CAMP.oz.c.g);CAMP=null;}document.body.classList.remove('camp');$('campAct').classList.remove('on');const b2=document.getElementById('campAct2');if(b2)b2.classList.remove('on');}
const nearOz=()=>CAMP&&Math.hypot(player.x-CAMP.oz.x,player.z-CAMP.oz.z)<2.4;
const nearDoor=()=>CAMP&&Math.abs(player.x-CAMP.door.x)<1.8&&player.z<CAMP.door.z+2.2;
function campTick(dt,t){if(!CAMP)return;const o=CAMP.oz;const near=nearOz();if(near)o.face=Math.atan2(player.x-o.x,player.z-o.z);place(o,false,dt,t);
  if(Math.random()<dt*3)addB({x:o.x+.8,y:.7,z:o.z-.4,vx:rnd(-.5,.5),vy:rnd(1,2),vz:rnd(-.5,.5),grav:5,max:.35,glyph:FXI['*'],col:[1,.6,.25]});
  const b=$('campAct'),txt=near?'オズと話す':nearDoor()?'出撃する ─ 灰の回廊':'';b.classList.toggle('on',!!txt&&!paused);if(txt&&b.dataset.t!==txt){b.dataset.t=txt;b.textContent=txt;}}
const kingBeaten=()=>(__hs.HS.clears||0)>0;
$('campAct').addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();if(paused)return;
  if(nearOz()){paused=true;joy=null;toast(pick(['「灰でも熾火でも、持ってきな」','「要らん物は溶かしてやる」','「その剣、まだ伸びるぞ」']),'#ffc488');__hs.openInv(()=>{paused=false;},true);}
  else if(nearDoor())startRun(SECS[0]);});
// once the king has fallen, the camp door also opens straight onto his hall
{const b2=document.createElement('button');b2.id='campAct2';b2.type='button';b2.textContent='王の前へ';document.body.appendChild(b2);
  b2.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();if(paused||!nearDoor())return;startRun(SECS[0],true);});
  const rb=document.createElement('button');rb.id='brKing';rb.type='button';rb.textContent='王の前から';$('brAgain').after(rb);
  rb.onclick=()=>{$('bRes').classList.remove('on');startRun(SEC||SECS[0],true);};}
window.__camp={tick:campTick};
// ---------- minimap: rooms you have seen, the way between them, what moves in them ----------
const MM=$('mmap'),mmx=MM.getContext('2d');let mmT=0;
function drawMini(){if(!SEC||!ROOMS.length){MM.style.display='none';return;}MM.style.display='';const W=MM.width,H=MM.height;mmx.clearRect(0,0,W,H);
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const r of ROOMS){x0=Math.min(x0,r.x0);x1=Math.max(x1,r.x1);z0=Math.min(z0,r.z0);z1=Math.max(z1,r.z1);}
  const k=Math.min((W-8)/(x1-x0),(H-8)/(z1-z0)),ox=(W-(x1-x0)*k)/2-x0*k,oz=(H-(z1-z0)*k)/2-z0*k;const X=x=>x*k+ox,Z=z=>z*k+oz;
  mmx.fillStyle='rgba(0,0,0,.55)';mmx.fillRect(0,0,W,H);
  for(const e of EDGES){if(!e.cor||!(e.a.seen||e.b.seen))continue;const c=e.cor;mmx.fillStyle='#3a3630';mmx.fillRect(X(c[0]),Z(c[1]),(c[2]-c[0])*k,(c[3]-c[1])*k);}
  for(const r of ROOMS){if(!r.seen)continue;mmx.fillStyle=r.boss?'#3a1a14':r===curRoom?'#4a443a':'#2e2a24';mmx.fillRect(X(r.x0),Z(r.z0),(r.x1-r.x0)*k,(r.z1-r.z0)*k);
    if(r.type==='stairs'&&STAIRS){mmx.fillStyle='#60c8ff';mmx.fillRect(X(STAIRS.x)-3,Z(STAIRS.z)-3,6,6);}
    if(r.type==='treasure'||CHESTS.some(c=>!c.opened&&Math.hypot(c.x-r.cx,c.z-r.cz)<8&&r.seen)){}}
  for(const c of CHESTS){if(c.opened)continue;const r=ROOMS.find(q=>c.x>=q.x0&&c.x<=q.x1&&c.z>=q.z0&&c.z<=q.z1);if(!r||!r.seen)continue;mmx.fillStyle='#d8b060';mmx.fillRect(X(c.x)-2,Z(c.z)-2,4,4);}
  for(const e of enemies){if(e.dead||e.state==='spawn')continue;mmx.fillStyle=e.T.boss?'#ff3020':e.elite?'#ffb040':'#e05040';mmx.beginPath();mmx.arc(X(e.x),Z(e.z),e.T.boss?3.5:2,0,6.3);mmx.fill();}
  mmx.fillStyle='#fff1d0';mmx.beginPath();mmx.arc(X(player.x),Z(player.z),3,0,6.3);mmx.fill();}
// enemies no longer refill over time: a run's rooms stay cleared until you go back to camp
setInterval(()=>{if(SEC&&!paused)drawMini();},400);
function startRun(sec,atBoss){clearOz();SEC=sec;
  TITLE=true;reset();TITLE=false;$('over').classList.remove('on');TOWER=null;CURNODE=null;lastFire=0;
  const H=__hs.HS;Object.assign(player,{lv:H.lv,xp:H.xp,flasks:3,maxFl:3});__hs.apply();player.hp=player.max;player.st=player.stMax;
  __hs.resetGot();__party.over=false;__party.spawnParty([],1);__party.ult=0;
  RUN={t0:performance.now(),lv0:H.lv};
  enterFloor(atBoss?sec.floors+1:1);paused=false;document.body.classList.remove('bt');}
const _enterFloor=enterFloor;
enterFloor=function(lv,...a){if(SEC)__hs.setArea(SEC.alvl[Math.min(lv,SEC.alvl.length)-1]||SEC.alvl[0]);_enterFloor(lv,...a);if(!SEC||lv<1)return;
  const boss=lv===SEC.floors+1;$('floor').innerHTML=`<b>${boss?SEC.kn:lv+' / '+SEC.floors}</b><small>${SEC.n}</small>`;banner(boss?`${SEC.n} ― 最奥`:`${SEC.n} ― ${lv}`);
  if(boss){const rm=ROOMS.find(r=>r.boss);if(rm)rm.spawns=[[SEC.keeper,rm.cx+.5,rm.cz-1]];}};
function endRun(won){if(!SEC||__party.over)return;__party.over=true;over=true;const s=(performance.now()-RUN.t0)/1000;
  if(won){__hs.HS.clears++;__hs.save();}
  setTimeout(()=>{__hs.clearDrops();const loss=won?null:__hs.deathLoss();const H=__hs.HS;const got=__hs.got.slice().sort((a,b)=>b.rar-a.rar);
    $('bRes').classList.toggle('lose',!won);$('brT').textContent=won?`${SEC.kn}を討った`:window.__tOut?'時間切れ':'力尽きた';
    $('brS').textContent=`${fmtT(s)}　${won?SEC.n+' 踏破':(level>SEC.floors?SEC.kn+'に敗れた':`${SEC.n} ${level}階で倒れた`)}　Lv ${RUN.lv0}${H.lv>RUN.lv0?' → '+H.lv:''}`;
    $('brD').innerHTML=got.length?got.map(it=>`<p class="r${__hs.seenRar(it)}">${esc(__hs.fullName(it))}</p>`).join(''):'<p class="em">何も手に入らなかった</p>';if(loss&&(loss.items||loss.oki))$('brD').innerHTML+=`<p class="em">失ったもの：${[loss.items?`未鑑定品 ${loss.items}`:'',loss.oki?`見極めの燠 ${loss.oki}`:''].filter(Boolean).join('・')}</p>`;
    $('brKing').style.display=kingBeaten()?'':'none';paused=true;document.body.classList.add('bt');$('bRes').classList.add('on');},won?3600:2900);}
keeperFell=rm=>{banner(`— ${SEC?SEC.kn:''}を討った —`);endRun(true);};
showOver=won=>{if(won){endRun(true);return;}endRun(false);};
$('ultBtn').addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();__party.useUlt();});
addEventListener('keydown',e=>{if(e.code==='KeyR')__party.useUlt();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&SEC&&!__party.over&&!player.dead&&!paused)holdPause(true,'中断中');});
{TOWER=newAct(1);CURNODE={type:"gate"};enterFloor(0);player.lv=__hs.HS.lv;__hs.apply();showPick();}
setInterval(()=>{if(SEC&&!paused)drawMini();},200);
// keep it smooth on phones: if frames run long for a while, render at a lower resolution (the glyph grid scales with it)
{let acc=0,n=0,lastT=performance.now(),cool=0;const steps=[2,1.6,1.3,1];
 const watch=t=>{const d=t-lastT;lastT=t;if(!paused&&d<200){acc+=d;n++;}cool-=d;
   if(n>=90){const avg=acc/n;acc=0;n=0;const cur=renderer.getPixelRatio();
     if(avg>24&&cool<=0){const nx=steps.find(s=>s<cur-.01);if(nx){renderer.setPixelRatio(nx);resize();cool=3000;}}}
   requestAnimationFrame(watch);};requestAnimationFrame(watch);}
