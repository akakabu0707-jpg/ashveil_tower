// ================= 戦技石: sockets, links, and what the stones do =================
// Stones are items: they come out of the unknown bundles and are only known once unwrapped at camp.
// Sockets come in linked groups (◇─◇ ◇); a support works only on the stones in its own group.
// Reading the gear left to right (weapon, head, body, legs, shield), the first two 戦技石 are the two buttons; a third does nothing.
// 発動石 fire on their own: each one is a condition and an effect drawn separately, with its own strength.
{
const H=__hs.HS;
const CL=window.__heroClips||{};
Object.assign(ARTP.spin,{clip:CL.SPIN||CL.GS1});Object.assign(ARTP.slam,{clip:CL.GS3});Object.assign(ARTP.lunge,{clip:CL.FANG});
Object.assign(ARTP.double,{clip:CL.GS2});Object.assign(ARTP.back,{clip:CL.GS2});
const ACT={pierce:'穿突',spin:'回転斬り',slam:'叩きつけ',lunge:'突進突き',double:'二段斬り',back:'飛び退き斬り',bellstrike:'聖鐘の一打',procession:'白き行列'};
const ACTSEC={bellstrike:2,procession:2};
ARTS.bellstrike={n:'聖鐘の一打',d:'大きく振りかぶって床を打ち、鐘の音のような輪が三重に広がる',st:0,cd:12};
ARTP.bellstrike={...ARTP.slam,wind:.6,rec:.7,mult:2.4,quake:2.6,clip:CL.GS3};
ARTS.procession={n:'白き行列',d:'前へ振り抜くと、白い斬撃が三列になって進む',st:0,cd:9};
ARTP.procession={...ARTP.pierce,mult:1.3,clip:CL.GS2,seek:0};
const COND={hit:{n:'当てた時',d:'通常攻撃を当てた時',cd:.35},roll:{n:'転がる時',d:'ローリングした時',cd:1},hurt:{n:'受けた時',d:'攻撃を受けた時',cd:1.5},kill:{n:'倒した時',d:'敵を倒した時',cd:.3},
  third:{n:'三段目',d:'連撃の三段目で',cd:.6},art:{n:'戦技の時',d:'戦技を放った時',cd:.2},low:{n:'瀕死の時',d:'HPが35%を切った時（40秒に一度）',cd:40}};
const EFF={ring:{n:'炎の輪',d:'炎の輪が広がる',r:[50,90],c:[1,.55,.15],R:2.2},bone:{n:'骨の突き上げ',d:'周りに骨が突き出す',r:[70,120],c:[.9,.86,.74],R:2.4},
  ash:{n:'灰の爆ぜ',d:'灰が弾ける',r:[50,90],c:[.75,.7,.66],R:1.8},slash:{n:'飛ぶ斬撃',d:'前へ斬撃が飛ぶ',r:[70,120],c:[.85,.9,1]},
  gale:{n:'旋風',d:'周りを風が薙ぐ',r:[40,75],c:[.7,1,.85],R:2.6},ember:{n:'熾火の弾',d:'近くの敵へ熾火が飛ぶ',r:[55,95],c:[1,.45,.1]},
  heal:{n:'灯の癒し',d:'HPが戻る',r:[3,8],c:[1,.85,.45],heal:true},
  drain:{n:'吸い取る霜',d:'HPがわずかに戻る',r:[1,3],c:[.7,.9,1.2],heal:true},
  chill:{n:'凍える吐息',d:'周りの敵が凍えて鈍る',r:[20,45],c:[.7,.88,1.25],R:2.4,chill:true}};
const EFFSEC={drain:2,chill:2},CONDSEC={hit:2};
// not every pairing makes sense: what each condition can draw
const PAIR={hit:['drain','chill'],roll:['ring','ash','gale','ember','chill'],hurt:['bone','ring','gale','ash','chill'],kill:['ash','bone','ember','heal','drain'],
  third:['slash','gale','bone'],art:['gale','slash','ember','ring'],low:['heal','ring','gale']};
const SUP={amp:{n:'増幅',r:[25,55],d:v=>`威力 +${v}%`},haste:{n:'迅速',r:[20,40],d:v=>`再使用 -${v}%`},wide:{n:'広域',r:[20,50],d:v=>`範囲・届く距離 +${v}%`},
  fire:{n:'炎化',r:[15,35],d:v=>`燃やす、威力 +${v}%`},split:{n:'分裂',r:[40,70],d:v=>`三方向へ衝撃波（${v}%）`},echo:{n:'残響',r:[40,75],d:v=>`少し遅れてもう一度（${v}%）`},
  leech:{n:'吸命',r:[15,45],d:v=>`当てるごとに HP ${(v/10).toFixed(1)}%`},shock:{n:'衝撃',r:[40,80],d:v=>`当てた敵の足元が弾ける（${v}%）`}};
const GC={a:'#f0d090',t:'#ffa070',s:'#9fe0c0'};
const kindOf=g=>g.a?'a':g.t?'t':'s';
const kindName=g=>g.a?'戦技石':g.t?'発動石':'補助石';
const gTitle=g=>g.a?ACT[g.id]:g.t?`${EFF[g.e].n}／${COND[g.c].n}`:SUP[g.id].n;
const gName=g=>`${kindName(g)}「${gTitle(g)}」`;
const effV=g=>g.e==='heal'&&g.c==='low'?g.v*4:g.v;
const gDesc=g=>g.a?`${ARTS[g.id].d}（威力 ${g.v}%）`:g.t?`${COND[g.c].d}、${EFF[g.e].d}（${EFF[g.e].heal?'HP '+effV(g)+'%':'威力 '+g.v+'%'}）`:SUP[g.id].d(g.v);
const lines=g=>[['mod',gDesc(g)],['lore',g.a?'装備の穴にはめると、ボタンで使える（装備の左から2つまで）':g.t?'装備の穴にはめると、条件がそろった時に勝手に出る':'つながった穴の石に効く']];
const ORDER=['weapon','head','body','legs','shield'];
// ---- making stones ----
const R=(a,b)=>a+Math.random()*(b-a);
const uid=()=>Date.now()+Math.random();
const secNow=()=>typeof SEC!=='undefined'&&SEC?SEC.id:1;const okS=(T,k)=>(T[k]||1)<=secNow();
function roll(){const r=Math.random(),q=Math.random(),val=rg=>Math.round(rg[0]+(rg[1]-rg[0])*q);let g;
  if(r<.3)g={a:1,id:pick(Object.keys(ACT).filter(k=>okS(ACTSEC,k))),v:Math.round(85+40*q)};
  else if(r<.6){const c=pick(Object.keys(PAIR).filter(k=>okS(CONDSEC,k))),e=pick(PAIR[c].filter(k=>okS(EFFSEC,k)));g={t:1,c,e,v:val(EFF[e].r)};}
  else{const id=pick(Object.keys(SUP));g={id,v:val(SUP[id].r)};}
  return Object.assign(g,{uid:uid(),kind:'gem',rar:q>.85?2:1,ilvl:1,mods:[]});}
// ---- sockets and links ----
const wpick=w=>{let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<w.length;i++){r-=w[i];if(r<=0)return i;}return 0;};
function rollSockets(it){if(it.kind==='ring'||it.kind==='gem'){it.so=0;it.gems=[];it.ln=[];return;}
  it.so=it.kind==='weapon'?1+wpick([55,33,12]):it.slot==='body'?wpick([20,30,25,17,8]):wpick([40,35,20,5]);
  it.gems=Array(it.so).fill(null);rollLinks(it);}
function rollLinks(it){const p=it.kind==='weapon'?.6:.5;it.ln=Array(Math.max(0,(it.so||0)-1)).fill(0).map(()=>Math.random()<p?1:0);}
function groups(it){const G=[];let cur=[];for(let i=0;i<(it.so||0);i++){cur.push(i);if(!(it.ln&&it.ln[i]))G.push(cur),cur=[];}if(cur.length)G.push(cur);return G;}
function gemBack(it){if(!it.gems)return;for(const g of it.gems)if(g)H.inv.push(g);it.gems=Array(it.so||0).fill(null);}
const sockStr=it=>{if(!it.so)return'';let s='';for(let i=0;i<it.so;i++){const g=it.gems&&it.gems[i];s+=g?'◆':'◇';if(i<it.so-1)s+=it.ln&&it.ln[i]?'─':' ';}return s;};
// ---- reading the gear ----
let BTN=[],TRIG=[],ROLE=new Map(),FXS={},BASEOF={};
const fxOf=sups=>{const f={};for(const g of sups)f[g.id]=(f[g.id]||0)+g.v;return f;};
function scan(){BTN=[];const old=TRIG;TRIG=[];ROLE=new Map();
  for(const s of ORDER){const it=H.eq[s];if(!it||!it.gems)continue;
    for(const grp of groups(it)){const gs=grp.map(i=>it.gems[i]).filter(Boolean),sups=gs.filter(x=>!x.a&&!x.t);
      for(const x of gs){if(x.a){if(BTN.length<2){BTN.push({g:x,id:x.id,fx:fxOf(sups)});ROLE.set(x,'ボタン'+BTN.length);}else ROLE.set(x,'使われない（3つ目）');}
        else if(x.t){const o=old.find(T=>T.g===x);TRIG.push({g:x,fx:fxOf(sups),t:o?o.t:0});ROLE.set(x,'自動発動');}
        else ROLE.set(x,'補助');}}}}
const mulOf=fx=>1+((fx.amp||0)+(fx.fire||0))/100;
const W=fx=>1+(fx.wide||0)/100;
const cdK=fx=>Math.max(.3,1-(fx.haste||0)/100);
function mkArt(key,id,fx,pw){const B=ARTP[id],A=ARTS[id],P={...B};
  P.mult=(B.mult||1)*mulOf(fx)*(pw||100)/100;if(fx.haste){P.wind=B.wind*(1-fx.haste/200);P.rec=B.rec*(1-fx.haste/200);}
  if(fx.wide){P.reach=(B.reach||1.3)*W(fx)+.2;P.arc=Math.min(7,(B.arc||1)*W(fx));if(B.quake)P.quake=B.quake*W(fx);if(B.seek)P.seek=B.seek*W(fx);}
  BASEOF[key]=id;const n=Object.keys(fx).length;ARTP[key]=P;ARTS[key]={...A,n:A.n+(n?'＋'+n:''),cd:A.cd*cdK(fx)};FXS[key]=fx;}
function gemApply(w){scan();const base=w.art;
  if(BTN[0])mkArt('gem1',BTN[0].id,BTN[0].fx,BTN[0].g.v);else if(base&&ARTP[base])mkArt('gem1',base,{},100);
  if(BTN[1])mkArt('gem2',BTN[1].id,BTN[1].fx,BTN[1].g.v);else{delete ARTS.gem2;delete ARTP.gem2;}
  if(ARTS.gem1)w.art='gem1';}
// ---- hitting things ----
const BASE=()=>weaponDmg(combos()[0]);
let CUR=null;
function perHit(e,fx){if(!fx||!e)return;
  if(fx.fire){e.burnT=Math.max(e.burnT||0,4);if(window.VOXFX)for(let i=0;i<6;i++)VOXFX.spark(e.x,R(.3,1.4),e.z,[1,R(.4,.7),.15]);}
  if(fx.leech&&!player.dead)player.hp=Math.min(player.max,player.hp+player.max*fx.leech/1000);
  if(fx.shock&&!fx._sub){const x=e.x,z=e.z,d=BASE()*fx.shock/100;setTimeout(()=>area(x,z,1.5,d,{_sub:1},[1,.9,.4]),120);}}
const _oh=onHitFx;onHitFx=function(e,isArt){_oh(e,isArt);if(isArt&&CUR)perHit(e,CUR);if(!isArt&&e&&TRIG.length)fire('hit',{x:e.x,z:e.z});};
function burst(x,z,r,col,n){if(!window.VOXFX)return;for(let i=0;i<n;i++){const a=R(0,6.28),d=Math.sqrt(Math.random())*r;VOXFX.spark(x+Math.cos(a)*d,R(.05,.5),z+Math.sin(a)*d,col);}VOXFX.puff(x,.4,z,col,Math.min(20,n/2|0));}
function area(x,z,r,dmg,fx,col){burst(x,z,r,col,Math.round(14+r*10));
  for(const e of enemies){if(e.dead||e.state==='spawn')continue;const dx=e.x-x,dz=e.z-z,d=Math.hypot(dx,dz)||1;if(d>r+e.r)continue;damageEnemy(e,dmg,true,dx/d,dz/d);_oh(e,true);perHit(e,fx);}}
const WAVES=[];
function wave(x,z,a,dmg,fx,col,spd=9,life=.7){WAVES.push({x,z,vx:Math.sin(a)*spd,vz:Math.cos(a)*spd,t:0,life,dmg,fx,col,hit:new Set()});}
function tickWaves(dt){for(let i=WAVES.length-1;i>=0;i--){const w=WAVES[i];w.t+=dt;w.x+=w.vx*dt;w.z+=w.vz*dt;
  if(w.t>w.life||solidAt(w.x,w.z)){WAVES.splice(i,1);continue;}
  if(window.VOXFX)for(let k=0;k<3;k++)VOXFX.spark(w.x+R(-.25,.25),R(.1,.6),w.z+R(-.25,.25),w.col);
  for(const e of enemies){if(e.dead||e.state==='spawn'||w.hit.has(e))continue;if(Math.hypot(e.x-w.x,e.z-w.z)<e.r+.6){const n=Math.hypot(w.vx,w.vz)||1;w.hit.add(e);damageEnemy(e,w.dmg,true,w.vx/n,w.vz/n);_oh(e,true);perHit(e,w.fx);}}}}
function play(fn,fx){const r=fn(1);if(r!==false&&fx.echo)setTimeout(()=>{if(!player.dead)fn(fx.echo/100);},450);return r;}
const fan=(x,z,a,dmg,fx,col,spd,life)=>{wave(x,z,a,dmg,fx,col,spd,life);if(fx.split)for(const o of[-.45,.45])wave(x,z,a+o,dmg*fx.split/100,fx,col,spd,life);};
const ringSplit=(x,z,fx,col)=>{if(fx.split)for(let i=0;i<3;i++)wave(x,z,R(0,6.28),BASE()*fx.split/100,fx,col);};
// ---- the 発動石 at work ----
const near=(x,z,r)=>{let b=null,bd=r;for(const e of enemies){if(e.dead||e.state==='spawn')continue;const d=Math.hypot(e.x-x,e.z-z);if(d<bd){bd=d;b=e;}}return b;};
function effect(T,k,at){const g=T.g,E=EFF[g.e],fx=T.fx,p=player,x=at?at.x:p.x,z=at?at.z:p.z,dmg=BASE()*g.v/100*mulOf(fx)*k;
  if(E.heal){if(k===1){p.hp=Math.min(p.max,p.hp+p.max*effV(g)/100);burst(p.x,p.z,1.2,E.c,16);}return;}
  if(E.chill){const R0=E.R*W(fx);burst(x,z,R0,E.c,30);for(const o of enemies){if(o.dead||o.state==='spawn')continue;if(Math.hypot(o.x-x,o.z-z)<R0+o.r){o.chillT=Math.max(o.chillT||0,2+g.v/15);damageEnemy(o,dmg*.4,false,0,0);}}return;}
  if(E.R){area(x,z,E.R*W(fx),dmg,fx,E.c);if(k===1)ringSplit(x,z,fx,E.c);return;}
  const tg=near(x,z,8*W(fx));if(!tg&&g.e==='ember')return false;
  const a=tg&&g.e==='ember'?Math.atan2(tg.x-x,tg.z-z):at&&tg?Math.atan2(tg.x-x,tg.z-z):p.face;
  fan(x+Math.sin(a)*.5,z+Math.cos(a)*.5,a,dmg,fx,E.c,g.e==='ember'?12:9,g.e==='ember'?.9:.7);}
function fire(cond,at){if(player.dead)return;for(const T of TRIG){if(T.g.c!==cond||T.t>0)continue;
  if(play(k=>effect(T,k,at),T.fx)!==false)T.t=COND[cond].cd*cdK(T.fx);}}
let lastHp=null,lastSt='free',lastPh=null;
function watch(dt){const p=player;for(const T of TRIG)if(T.t>0)T.t-=dt;
  if(lastHp!==null&&p.hp<lastHp-.5)fire('hurt');
  if(p.hp<p.max*.35)fire('low');
  if(p.state==='roll'&&lastSt!=='roll')fire('roll');
  if(p.state==='atk'&&p.phase==='act'&&lastPh!=='act'){const A=combos()[p.combo];if(A&&A.heavy)fire('third');}
  lastHp=p.hp;lastSt=p.state;lastPh=p.state==='atk'?p.phase:null;}
const _onKill=__hs.onKill;__hs.onKill=function(e){_onKill.call(__hs,e);const at={x:e.x,z:e.z};setTimeout(()=>fire('kill',at),60);};
// ---- the two buttons ----
let cd2=0,A2=false,inArt2=false;
const _sa=startArt;startArt=function(){const p=player,two=A2;A2=false;if(window.__silT&&__silT()>0)return;
  if(!two)return _sa();if(cd2>0||!ARTS.gem2)return;const c1=p.artCd;p.artCd=0;p.eq.weapon.art='gem2';_sa();
  if(p.state==='art'){cd2=p.artCd;inArt2=true;}else p.eq.weapon.art='gem1';p.artCd=c1;};
const _ua=updArt;updArt=function(dt,vx,vz){const p=player,was=p.phase,st=p.state,key=p.eq.weapon.art;CUR=FXS[key]||null;_ua(dt,vx,vz);
  if(st==='art'&&was==='wind'&&p.phase==='act')release(p,key);if(p.state!=='art')CUR=null;};
function release(p,key){const P=ARTP[key],fx=FXS[key]||{},base=BASE()*P.mult;const bid=BASEOF[key];
  if(bid==='bellstrike'){const x=p.x+Math.sin(p.face)*1,z=p.z+Math.cos(p.face)*1;[0,1,2].forEach(i=>setTimeout(()=>{if(player.dead)return;const r0=2.2+i*1.4;
      for(let n=0;n<28;n++){const a=n/28*6.283;window.VOXFX&&VOXFX.spark(x+Math.cos(a)*r0,.15,z+Math.sin(a)*r0,[.85,.92,1.25]);}
      for(const e of enemies){if(e.dead||e.state==='spawn')continue;const d=Math.hypot(e.x-x,e.z-z);if(d>r0-1.2&&d<r0+.4+e.r){window.__stg=2;damageEnemy(e,base*.45,true,(e.x-x)/(d||1),(e.z-z)/(d||1));window.__stg=0;_oh(e,true);perHit(e,fx);}}shake=Math.max(shake,.18);},120+i*180));}
  if(bid==='procession'){for(const o of[-.35,0,.35])wave(p.x+Math.sin(p.face)*.6,p.z+Math.cos(p.face)*.6,p.face+o,base*.7,fx,[.92,.95,1.15],10,.85);}
  if(fx.fire&&window.VOXFX)for(let i=0;i<24;i++){const a=p.face+R(-1.2,1.2),d=R(.6,(P.reach||1.3)+.6);VOXFX.spark(p.x+Math.sin(a)*d,R(.2,1.2),p.z+Math.cos(a)*d,[1,R(.45,.75),.15]);}
  if(fx.split)for(const o of[-.45,0,.45])wave(p.x+Math.sin(p.face)*.8,p.z+Math.cos(p.face)*.8,p.face+o,base*fx.split/100,fx,[.82,.66,1]);
  if(fx.echo){const x=p.x,z=p.z,f=p.face,reach=(P.reach||1.3)+.4,arc=P.arc||1,q=P.quake,m=fx.echo/100;
    setTimeout(()=>{if(player.dead)return;const col=[.66,.78,1];
      if(q)area(x+Math.sin(f)*1.1,z+Math.cos(f)*1.1,q,base*m,fx,col);
      else{for(let i=0;i<18;i++){const a=f+R(-arc,arc)*.8,d=R(.5,reach);window.VOXFX&&VOXFX.spark(x+Math.sin(a)*d,R(.3,1.3),z+Math.cos(a)*d,col);}
        for(const e of enemies){if(e.dead||e.state==='spawn')continue;const dx=e.x-x,dz=e.z-z,d=Math.hypot(dx,dz)||1;if(d-e.r-.4>reach||angDiff(Math.atan2(dx,dz),f)>arc)continue;window.__stg=2;damageEnemy(e,base*m,true,dx/d,dz/d);window.__stg=0;_oh(e,true);perHit(e,fx);}}},450);}
  setTimeout(()=>fire('art'),200);}
const b1=$('artBtn'),b2=b1.cloneNode(true);b2.id='art2Btn';
b2.querySelectorAll('[id]').forEach(n=>n.id=n.id.replace(/^a/,'a2'));b1.after(b2);
{const st=document.createElement('style');st.textContent=`#art2Btn{right:calc(max(14px,env(safe-area-inset-right)) + 84px);bottom:calc(max(18px,env(safe-area-inset-bottom)) + 126px)}#art2Btn.none{display:none}.pb.sealed{filter:grayscale(1) brightness(.5);box-shadow:inset 0 0 0 3px #8ab8ff}`;document.head.appendChild(st);}
b2.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();A2=true;artReq=true;});
b1.addEventListener('pointerdown',()=>{A2=false;});
function hud(){const sil=window.__silT&&__silT()>0;b1.classList.toggle('sealed',!!sil);b2.classList.toggle('sealed',!!sil);const A=ARTS.gem2;b2.classList.toggle('none',!A||!!CAMP);if(!A)return;
  const cf=cd2>0?Math.min(1,cd2/A.cd):0;$('a2Name').textContent=A.n;$('a2Cd').textContent='';$('a2Cv').style.height=(cf*100).toFixed(1)+'%';
  const v=cf>0?String(Math.ceil(cd2)):'';const ic=$('a2Ic');if(ic.dataset.v!==v||(!v&&!ic.querySelector('svg')&&$('aIc').querySelector('svg'))){ic.dataset.v=v;ic.innerHTML=v?`<b class="cdn">${v}</b>`:($('aIc').querySelector('svg')?$('aIc').innerHTML:ic.innerHTML);}
  b2.classList.toggle('cool',cf>0);b2.disabled=cf>0;}
let last=performance.now();const _vt=window.__vfxTick;
window.__vfxTick=function(){const t=performance.now(),dt=Math.min(.05,(t-last)/1000);last=t;if(_vt)_vt();
  if(inArt2&&player.state!=='art'){inArt2=false;if(ARTS.gem1)player.eq.weapon.art='gem1';}
  if(!paused){if(cd2>0)cd2-=dt;tickWaves(dt);if(!CAMP)watch(dt);}hud();};
// ---- pictures: little pixel stones and rings, for the bag and the unwrapping ----
const PIX={};
function pixIcon(it,size){const key=(it.kind==='gem'?kindOf(it):'ring:'+(it.base||''))+':'+size;if(PIX[key])return PIX[key];
  const N=16,cv=document.createElement('canvas');cv.width=cv.height=size;const c=cv.getContext('2d'),u=size/N;c.imageSmoothingEnabled=false;
  const px=(x,y,col)=>{c.fillStyle=col;c.fillRect(Math.round(x*u),Math.round(y*u),Math.ceil(u),Math.ceil(u));};
  const sh=(hex,f)=>{const n=parseInt(hex.slice(1),16);const r=Math.min(255,(n>>16&255)*f|0),g=Math.min(255,(n>>8&255)*f|0),b=Math.min(255,(n&255)*f|0);return`rgb(${r},${g},${b})`;};
  if(it.kind==='gem'){const k=kindOf(it),base={a:'#e8b040',t:'#e8603a',s:'#3ac890'}[k];
    // a cut stone: diamond (戦技), hexagon (発動), round (補助); lit from the top left
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=x-7.5,dy=y-7.5;let ins,edge;
      if(k==='a'){const m=Math.abs(dx)/6.5+Math.abs(dy)/7.5;ins=m<=1;edge=m>.82;}
      else if(k==='t'){ins=Math.abs(dy)<=6.5&&Math.abs(dx)<=6.5-Math.max(0,Math.abs(dy)-3.5)*.9;edge=ins&&(Math.abs(dy)>5.5||Math.abs(dx)>5.6-Math.max(0,Math.abs(dy)-3.5)*.9);}
      else{const r=Math.hypot(dx,dy);ins=r<=6.6;edge=r>5.6;}
      if(!ins)continue;const lit=(-dx-dy)/14;let f=1+lit*.55;if(edge)f*=.62;if(Math.abs(dx+dy)<1.2&&!edge)f*=1.12;px(x,y,sh(base,f));}
    px(5,4,'#fff8e8');px(4,5,'#fff8e8');px(5,5,'#ffffffcc');
    c.globalAlpha=.25;px(7,7,'#ffffff');c.globalAlpha=1;}
  else{// a gold band, a stone set on top
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=x-7.5,dy=(y-9)*1.25,r=Math.hypot(dx,dy);if(r>6.6||r<4.2)continue;const f=1+(-dx-dy)/16*.6;px(x,y,sh('#d8a848',r>5.9||r<4.8?f*.7:f));}
    const sc=it.base==='bone'?'#2a1e1c':it.base==='bellr'?'#c89a48':it.base==='sapph'?'#4878e0':it.base==='topaz'?'#e0c040':it.base==='iron'?'#8a8a90':'#e04848';for(let y=1;y<5;y++)for(let x=6;x<10;x++){if((y===1||y===4)&&(x===6||x===9))continue;px(x,y,(it.base==='bone'&&(y===1||y===4||x===6||x===9))?'#ff8a30':sh(sc,1+(8-x-y)*.08));}px(7,2,it.base==='bone'?'#ffc060':'#ffd0d0');}
  return PIX[key]=cv.toDataURL();}
setTimeout(()=>{const _th=window.__thumb;window.__thumb=function(it,size=128){if(it&&(it.kind==='gem'||it.kind==='ring'))return pixIcon(it,size);return _th?_th(it,size):'';};},0);
// ---- sockets in the equipment screen ----
const css=`.sok{position:absolute;left:3px;bottom:2px;font-style:normal;font-size:8.5px;letter-spacing:0;color:#9fe0c0;text-shadow:0 0 3px #000,0 0 2px #000;pointer-events:none;white-space:nowrap}
.gsk{margin:8px 0 4px;display:flex;flex-wrap:wrap;align-items:center;gap:0}.gsk .lk{width:12px;height:3px;background:#9fe0c0;box-shadow:0 0 4px #4a8a70}.gsk .gp{width:8px}
.gsk button{min-height:38px;min-width:58px;padding:3px 7px;border:1px solid #3a5a48;background:rgba(14,26,20,.9);color:#cfe8d8;font:inherit;font-size:11.5px;border-radius:3px;text-align:left}
.gsk button.a{border-color:#8a7440;color:#f0dca0}.gsk button.t{border-color:#8a5030;color:#ffc0a0}.gsk button.e{color:#6a8a78;border-style:dashed}.gsk button.dead{opacity:.55;text-decoration:line-through}
.gsk small{display:block;font-size:9.5px;color:#8aa898;text-decoration:none}.gsk button.on{outline:2px solid #e0f0e8}
.gpk{margin-top:6px;max-height:40vh;overflow:auto;border-top:1px solid #2a3a30;padding-top:6px}.gpk h4{margin:8px 0 2px;font-size:11px;font-weight:400;letter-spacing:.2em;color:#8aa898}
.gpk button{display:block;width:100%;margin:3px 0;padding:6px 8px;text-align:left;background:rgba(14,26,20,.9);border:1px solid #2a4a38;color:#cfe8d8;font:inherit;font-size:12px;border-radius:3px}
.gpk button small{display:block;color:#8aa898;font-size:10.5px}.gpk .x{color:#e0a090;border-color:#5a3a30}.gpk p{font-size:11.5px;color:#8aa898;margin:4px 0}
.gsum{font-size:11px;color:#8aa898;margin:2px 0 6px;line-height:1.5}.gsum b{color:#f0dca0;font-weight:400}.gsum i{font-style:normal;color:#ffc0a0}
#hsTabs{display:flex;gap:4px;margin:0 0 4px}#hsTabs button{flex:1;min-height:30px;font-size:11px;background:rgba(20,15,10,.8);border:1px solid #3a3024;color:#9a8c74;border-radius:3px}#hsTabs button.on{color:#f0dca0;border-color:#8a7440}`;
{const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);}
let PICK=null;
function gemUI(d,it,refresh){if(!it||it.unid||!it.so)return;scan();
  const gs=it.gems||(it.gems=Array(it.so).fill(null));if(!it.ln)rollLinks(it);
  const box=document.createElement('div');box.className='gsk';
  for(let i=0;i<it.so;i++){const g=gs[i],b=document.createElement('button');b.type='button';const role=g&&ROLE.get(g);
    b.className=(g?kindOf(g):'e')+(role&&role.startsWith('使われない')?' dead':'')+(PICK&&PICK.it===it&&PICK.i===i?' on':'');
    b.innerHTML=g?`${esc(gTitle(g))}<small>${esc(role||kindName(g))}</small>`:`空き<small>はめる</small>`;
    b.onclick=()=>{PICK={it,i};sheet(it,i,refresh);};box.appendChild(b);
    if(i<it.so-1){const l=document.createElement('i');l.className=it.ln[i]?'lk':'gp';box.appendChild(l);}}
  const hd=document.createElement('div');hd.className='gskh';hd.textContent='穴をタップして石をはめる（─ はつながり）';
  const btn=d.querySelector('.hsbtn');if(btn)btn.before(box);else d.appendChild(box);box.before(hd);
  const sm=document.createElement('div');sm.className='gsum';
  sm.innerHTML=`ボタン：${[1,2].map(k=>ARTS['gem'+k]?`<b>${esc(ARTS['gem'+k].n)}</b>`:'─').join('　')}${TRIG.length?`<br>自動：${TRIG.map(T=>`<i>${esc(gTitle(T.g))}${Object.keys(T.fx).length?'＋'+Object.keys(T.fx).length:''}</i>`).join('　')}`:''}`;
  box.after(sm);}
function sheet(it,i,refresh){const cur=it.gems[i],grp=groups(it).find(g=>g.includes(i))||[i];
  const mates=grp.filter(j=>j!==i).map(j=>it.gems[j]?gTitle(it.gems[j]):`穴${j+1}（空き）`);
  const L=k=>H.inv.map((g,j)=>[g,j]).filter(([g])=>g.kind==='gem'&&!g.unid&&kindOf(g)===k);
  const row=(g,j)=>`<button type="button" data-k="${j}"><img src="${window.__thumb?__thumb(g,64):''}" alt=""><span><b style="color:${GC[kindOf(g)]}">${esc(gName(g))}</b><small>${esc(gDesc(g))}</small></span></button>`;
  const sec=(k,t)=>{const l=L(k);return l.length?`<h5>${t}</h5>`+l.map(([g,j])=>row(g,j)).join(''):'';};
  const body=sec('a','戦技石 ─ ボタンで使う（装備の左から2つまで）')+sec('t','発動石 ─ 条件がそろうと勝手に出る')+sec('s','補助石 ─ 同じ線でつながった石に効く');
  const html=(cur?`<button type="button" class="x" data-k="-1">外す ─ ${esc(gName(cur))}</button>`:'')+(body||'<p>持ち物に石がない。石は未鑑定の包みから出る。</p>');
  window.__gemSheetClose=()=>{PICK=null;__gemSheet.close();refresh();};
  __gemSheet.open(`${it.kind==='weapon'?'武器':({head:'頭',body:'胴',legs:'脚',shield:'盾'}[it.slot]||'')}の穴 ${i+1}`,mates.length?`この穴は ${mates.join('・')} とつながっている`:'この穴はどこともつながっていない',html,k=>{
    const g=k>=0?H.inv[k]:null;if(g)H.inv.splice(k,1);if(cur)H.inv.push(cur);it.gems[i]=g;PICK=null;__gemSheet.close();refresh();});}
function picker(after,it,refresh){const i=PICK.i,cur=it.gems[i],pk=document.createElement('div');pk.className='gpk';
  const L=k=>H.inv.map((g,j)=>[g,j]).filter(([g])=>g.kind==='gem'&&!g.unid&&kindOf(g)===k);
  const sec=(k,t)=>{const l=L(k);return l.length?`<h4>${t}</h4>`+l.map(([g,j])=>`<button type="button" data-k="${j}" style="color:${GC[k]}">${esc(gName(g))}<small>${esc(gDesc(g))}</small></button>`).join(''):'';};
  const body=sec('a','戦技石 ─ ボタンで使う（装備の左から2つまで）')+sec('t','発動石 ─ 条件で勝手に出る')+sec('s','補助石 ─ 同じ線でつながった石に効く');
  pk.innerHTML=(cur?`<button type="button" class="x" data-k="-1">外す ─ ${esc(gName(cur))}</button>`:'')+(body||'<p>持ち物に石がない</p>');
  pk.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.k;
    const g=k>=0?H.inv[k]:null;if(g)H.inv.splice(k,1);if(cur)H.inv.push(cur);it.gems[i]=g;PICK=null;refresh();};
  after.after(pk);}
// ---- older saves ----
const OLDT={roll:'ring',hurt:'bone',kill:'ash',third:'slash',art:'gale',tick:'ember',low:'heal'};
function upgrade(g){if(!g)return g;if(g.kind==='gem')return fixPair(g);g.kind='gem';g.rar=1;g.ilvl=1;g.mods=[];
  if(g.a)g.v=g.v||100;else if(g.t){g.c=g.c||g.id;g.e=g.e||OLDT[g.id]||'ring';g.v=g.v||Math.round((EFF[g.e].r[0]+EFF[g.e].r[1])/2);delete g.id;}
  else g.v=g.v||Math.round((SUP[g.id].r[0]+SUP[g.id].r[1])/2);return fixPair(g);}
function fixPair(g){if(!g||!g.t)return g;if(!PAIR[g.c])g.c='kill';if(!PAIR[g.c].includes(g.e)){const q=(g.v-EFF[g.e].r[0])/(EFF[g.e].r[1]-EFF[g.e].r[0]||1);g.e=PAIR[g.c][0];g.v=Math.round(EFF[g.e].r[0]+(EFF[g.e].r[1]-EFF[g.e].r[0])*Math.max(0,Math.min(1,q)));}return g;}
if(!localStorage.getItem('ashveil_gem2')){try{localStorage.setItem('ashveil_gem2','1');}catch(e){}H.gems.push({uid:uid(),t:1,id:'roll'});
  if(!H.gems.some(g=>g.a)&&!Object.values(H.eq).some(it=>it&&(it.gems||[]).some(g=>g&&g.a)))H.gems.push({uid:uid(),a:1,id:'spin'});}
for(const it of[...H.inv,...H.stash,...Object.values(H.eq)]){if(!it||it.kind==='gem')continue;if(it.so===undefined)rollSockets(it);else if(!it.ln)rollLinks(it);if(it.gems)it.gems=it.gems.map(upgrade);}
for(const it of[...H.inv,...H.stash])if(it&&it.kind==='gem')fixPair(it);
for(const g of H.gems||[]){upgrade(g);(H.inv.length<(H.invCap||20)?H.inv:H.stash).push(g);}H.gems=[];
__hs.save();
Object.assign(window,{__rollLinks:rollLinks,__rollSockets:rollSockets,__gemBack:gemBack,__gemApply:gemApply,__gemUI:gemUI,__sockStr:sockStr});
window.__gems={ACT,COND,EFF,SUP,gName,kindName,lines,roll,scan:()=>(scan(),{BTN,TRIG})};
__hs.apply();
}
