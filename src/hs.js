// ================= hack & slash: items with rarity and rolled modifiers, drops, an inventory, and the numbers they change =================
{
const RAR=[{n:'ノーマル',c:'#c8c8c8'},{n:'マジック',c:'#8a8cff'},{n:'レア',c:'#ffff77'},{n:'ユニーク',c:'#d07a3a'}];
// ---------- bases ----------
const WB={longsword:{n:'長剣',art:'pierce'},knightsword:{n:'騎士剣',art:'pierce'},chipped:{n:'欠け刃の剣',art:'pierce'},dagger:{n:'短剣',art:'pierce'},stiletto:{n:'刺突短剣',art:'pierce'},
  greatsword:{n:'大剣',art:'slam'},execgs:{n:'処刑人の大剣',art:'slam'},spear:{n:'槍',art:'lunge'},hookspear:{n:'鉤槍',art:'lunge'},scimitar:{n:'曲刀',art:'spin'},
  twin:{n:'双曲刀',art:'double'},warhammer:{n:'戦槌',art:'slam'},handaxe:{n:'手斧',art:'back'},greatmaul:{n:'金属の大槌',art:'slam'}};
const AC={plate:{sets:['wander','knight','blackiron','grave'],imp:'arm',v:[22,40,28],n:['兜','鎧','脚甲']},chain:{sets:['merc','guard','exec'],imp:'arm',v:[12,24,16],imp2:'life',v2:[6,10,8],n:['鎖頭巾','鎖帷子','鎖の脚絆']},
  leather:{sets:['hunter','thief','emberp'],imp:'eva',v:[30,55,40],n:['革帽子','革鎧','革の長靴']},cloth:{sets:['pilgrim','ashpriest','rags'],imp:'st',v:[6,12,8],imp2:'ult',v2:[3,6,4],n:['頭巾','法衣','脚絆']}};
const RINGB={iron:{n:'鉄の指輪',imp:'life',v:[8,14]},ruby:{n:'紅玉の指輪',imp:'fire',v:[2,4]},sapph:{n:'青玉の指輪',imp:'cold',v:[2,4]},topaz:{n:'黄玉の指輪',imp:'light',v:[1,6]},bone:{n:'骨の指輪',imp:'crit',v:[1,1.5]},bellr:{n:'鐘の指輪',imp:'cold',v:[3,5]}};
window.__hsBases={WB,AC};AC.plate.v=[22,40,28,18];AC.plate.n=['兜','鎧','脚甲','盾'];AC.plate.sets=['rusted','gateknight','ashwarden'];
WB.rustgs={n:'錆びた大剣',art:'slam'};WB.silgs={n:'帳の大剣',art:'pierce'};WB.frostgs={n:'霜刃の大剣',art:'pierce'};WB.bellgs={n:'鐘鳴りの大剣',art:'slam'};WB.sunclv={n:'黒陽の大剣',art:'slam'};WB.ashgs={n:'灰守の大剣',art:'slam'};WB.embersword={n:'残火の大剣',art:'slam'};
var DROPW=['rustgs','embersword','ashgs','greatsword'];WB.rustsword={n:'錆びた直剣',art:'pierce'};AC.cloth.sets.push('hollow');
const SLOTN={weapon:'武器',head:'頭',body:'胴',legs:'脚',shield:'盾',ring:'指輪'};
// ---------- modifiers: [item level needed, min, max] per tier, best last ----------
const MOD={
  pinc:{p:1,on:'w',g:'pinc',t:'物理ダメージ +{}%',tr:[[1,15,24],[11,25,34],[23,35,44],[35,45,64],[46,65,84],[60,85,109]],pre:['重い','鋭い','残虐な','凄惨な','殺戮の','屠殺の']},
  pflat:{p:1,on:'w',g:'pflat',t:'物理ダメージ追加 +{}',tr:[[1,2,4],[13,5,8],[21,9,13],[29,14,19],[36,20,27],[46,28,36]],pre:['研いだ','刻んだ','磨いた','鍛えた','研ぎ澄ました','神鍛の']},
  fire:{p:1,on:'wr',g:'fire',t:'炎ダメージ追加 +{}（燃やす）',tr:[[1,2,4],[12,5,9],[24,10,15],[36,16,24],[48,25,34]],pre:['燻る','燃える','焦がす','灼熱の','劫火の']},
  cold:{p:1,on:'wr',g:'cold',t:'冷気ダメージ追加 +{}（鈍らせる）',tr:[[1,2,4],[12,5,9],[24,10,15],[36,16,24],[48,25,34]],pre:['冷たい','凍える','霜の','氷河の','極寒の']},
  light:{p:1,on:'wr',g:'light',t:'雷ダメージ追加 +{}（感電させる）',tr:[[1,1,6],[12,2,12],[24,3,20],[36,4,30],[48,6,42]],pre:['静電の','閃く','雷鳴の','電撃の','霹靂の']},
  leech:{p:1,on:'w',g:'leech',t:'与えたダメージの {}% をHPとして吸収',tr:[[9,.4,.6],[30,.7,.9],[50,1,1.3]],dec:1,pre:['吸血の','渇いた','血喰らいの']},
  life:{p:1,on:'ahr',g:'life',t:'最大HP +{}',tr:[[1,10,19],[11,20,29],[18,30,39],[30,40,49],[44,50,59],[54,60,69]],pre:['健やかな','頑健な','壮健な','剛健な','強靭な','不死の']},
  arm:{p:1,on:'a',g:'arm',t:'アーマー +{}',tr:[[1,10,20],[11,21,40],[23,41,70],[35,71,100],[46,101,140]],pre:['鋲の','補強した','重装の','城壁の','要塞の']},
  armp:{p:1,on:'a',g:'armp',t:'この装備のアーマー +{}%',tr:[[1,15,26],[17,27,42],[29,43,55],[42,56,67]],pre:['堅い','頑丈な','不壊の','鋼鉄の']},
  eva:{p:1,on:'a',g:'eva',t:'回避値 +{}',tr:[[1,12,25],[13,26,50],[25,51,80],[37,81,120]],pre:['敏い','俊敏な','幻影の','霞の']},
  st:{p:1,on:'ar',g:'st',t:'最大スタミナ +{}',tr:[[1,8,12],[20,13,18],[40,19,25]],pre:['息の長い','不屈の','尽きぬ']},
  aspd:{p:0,on:'w',g:'aspd',t:'攻撃速度 +{}%',tr:[[1,5,7],[11,8,10],[22,11,13],[30,14,16],[37,17,19],[60,20,22]],suf:['の迅速','の機敏','の疾風','の瞬き','の神速','の雷光']},
  aspdr:{p:0,on:'r',g:'aspd',t:'攻撃速度 +{}%',tr:[[5,3,4],[25,5,6],[45,7,8]],suf:['の迅速','の機敏','の疾風']},
  crit:{p:0,on:'wr',g:'crit',t:'クリティカル率 +{}%',tr:[[1,1,1.5],[20,1.6,2.2],[30,2.3,3],[44,3.1,4]],dec:1,suf:['の針','の急所','の看破','の天眼']},
  cmult:{p:0,on:'wr',g:'cmult',t:'クリティカル倍率 +{}%',tr:[[8,10,14],[21,15,19],[31,20,24],[45,25,29]],suf:['の痛打','の破砕','の断頭','の処刑']},
  artd:{p:0,on:'w',g:'artd',t:'戦技のダメージ +{}%',tr:[[1,10,19],[20,20,29],[40,30,39]],suf:['の技巧','の妙技','の極意']},
  ult:{p:0,on:'war',g:'ult',t:'ウルトの溜まり +{}%',tr:[[1,8,12],[25,13,18],[45,19,25]],suf:['の燻り','の熾火','の残火']},
  mred:{p:0,on:'ar',g:'mred',t:'予告のある大技から受けるダメージ -{}%',tr:[[5,4,6],[20,7,9],[40,10,12]],suf:['の予見','の先読み','の預言']},
  ured:{p:0,on:'ar',g:'ured',t:'予告のない攻撃から受けるダメージ -{}%',tr:[[5,3,5],[20,6,8],[40,9,11]],suf:['の反射','の勘','の本能']},
  regen:{p:0,on:'ar',g:'regen',t:'毎秒 {} HP再生',tr:[[1,1,2],[20,2.1,4],[40,4.1,6]],dec:1,suf:['の癒し','の再生','の甦り']},
  ms:{p:0,on:'l',g:'ms',t:'移動速度 +{}%',tr:[[1,10,14],[15,15,19],[30,20,24],[40,25,29]],suf:['の足取り','の脚力','の韋駄天','の疾走']},
  flask:{p:0,on:'ar',g:'flask',t:'瓶の回復量 +{}%',tr:[[1,10,15],[25,16,25]],suf:['の泉','の湧水']},
};
const okOn=(m,it)=>{const o=MOD[m].on;return it.kind==='weapon'?o.includes('w'):it.kind==='ring'?o.includes('r'):(o.includes('a')||(o.includes('h')&&false)||(o.includes('l')&&it.slot==='legs'));};
// ---------- uniques: from the bone king ----------
const UNIQ={
  sunbone:{n:'陽喰らいの大剣',kind:'weapon',base:'sunclv',mods:[['pinc',60,80],['aspd',-5,-5]],sp:'kill_spikes',spt:'敵を倒すと、その場に灼けた骨の杭が生える（武器ダメージの80%）',lore:'落ちてきた陽を、ザルヴォスはこの剣で割り、喰らった。'},
  bonecrown:{n:'黒陽の冠',kind:'armor',slot:'head',set:'ashwarden',cls:'plate',mods:[['life',40,60],['mred',15,15]],sp:'dodge_ult',spt:'予告のある大技をローリングでかわすと、ウルトが10%溜まる',lore:'まだ温かい。かぶった者の頭の奥で、何かが燃え続けている。'},
  silsword:{sec:2,n:'沈黙の聖剣',kind:'weapon',base:'silgs',mods:[['pinc',55,75],['crit',3,4]],sp:'kill_freeze',spt:'敵を倒すと、周りの敵が凍えて鈍る',lore:'鞘の代わりに、聖女の帳が巻かれている。抜いても、音はしない。'},
  veilhood:{sec:2,n:'聖女の白い帳',kind:'armor',slot:'head',set:'vermveil',cls:'plate',mods:[['life',50,70],['ured',10,15]],sp:'dodge_heal',spt:'予告のある大技をローリングでかわすと、HPが8%戻る',lore:'かぶると、自分の足音まで聞こえなくなる。'},
  bellring:{sec:2,n:'鳴らずの鐘の指輪',kind:'ring',base:'bellr',mods:[['artd',15,25],['cold',4,6]],sp:'kill_art',spt:'敵を倒すと、戦技の待ち時間が0.5秒縮む',lore:'振っても鳴らない。それでも、指に嵌めた者だけには聞こえるという。'},
  gravering:{n:'蝕の指輪',kind:'ring',base:'bone',mods:[['crit',3,3],['cmult',20,30]],sp:'crit_heal',spt:'クリティカルを与えるとHPを2%回復',lore:'覗きこむと、黒い円の縁だけが光っている。'}};
// ---------- rolling ----------
const r1=(a,b,dec)=>dec?Math.round(rnd(a,b)*10)/10:Math.round(rnd(a,b));
let UID=1;
function rollMod(it,ilvl,taken){const pool=Object.keys(MOD).filter(k=>okOn(k,it)&&!taken.has(MOD[k].g)&&MOD[k].tr[0][0]<=ilvl);if(!pool.length)return null;
  const k=pick(pool),M=MOD[k];const tiers=M.tr.filter(t=>t[0]<=ilvl);// lower tiers are commoner
  const w=tiers.map((_,i)=>1/(1+i*.9));let r=Math.random()*w.reduce((a,b)=>a+b,0),ti=0;for(;ti<tiers.length-1;ti++){r-=w[ti];if(r<=0)break;}
  const T=tiers[ti];taken.add(M.g);return{k,t:ti,v:r1(T[1],T[2],M.dec)};}
function baseItem(kind,ilvl){
  if(kind==='weapon'){const DP=window.__dropPool,id=DP?pick(DP.weps):pick(DROPW.filter(k=>window.__dropDeep!==false||!/^(ashgs|embersword)$/.test(k)));return{uid:UID++,kind,base:id,ilvl,art:WB[id].art};}
  if(kind==='ring'){const id=pick(Object.keys(RINGB)),B=RINGB[id];return{uid:UID++,kind,base:id,ilvl,imp:{k:B.imp,v:r1(B.v[0],B.v[1],B.imp==='crit')}};}
  const cls='plate',slot=pick(ASL),A=AC[cls],si=ASL.indexOf(slot);
  return{uid:UID++,kind:'armor',slot,cls,set:window.__dropPool?pick(window.__dropPool.sets):pick([...new Set(A.sets)].filter(k=>k==='rusted'||window.__dropDeep!==false)),ilvl,imp:{k:A.imp,v:Math.round(A.v[si]*(1+ilvl/40))},imp2:A.imp2?{k:A.imp2,v:A.v2[si]}:null};}
const nPre=it=>it.mods.filter(m=>MOD[m.k].p).length,nSuf=it=>it.mods.filter(m=>!MOD[m.k].p).length;
function addMod(it,isP){const taken=new Set(it.mods.map(m=>MOD[m.k].g));const pool=Object.keys(MOD).filter(k=>!!MOD[k].p===isP&&okOn(k,it)&&!taken.has(MOD[k].g)&&MOD[k].tr[0][0]<=it.ilvl);
  if(!pool.length)return false;const k=pick(pool),M=MOD[k],tiers=M.tr.filter(t=>t[0]<=it.ilvl);const w=tiers.map((_,i)=>1/(1+i*.9));let r=Math.random()*w.reduce((a,b)=>a+b,0),ti=0;for(;ti<tiers.length-1;ti++){r-=w[ti];if(r<=0)break;}
  const T=tiers[ti];it.mods.push({k,t:ti,v:r1(T[1],T[2],M.dec)});return true;}
function addAny(it){const cap=it.rar===1?1:3;const canP=nPre(it)<cap,canS=nSuf(it)<cap;if(!canP&&!canS)return false;return addMod(it,canP&&canS?Math.random()<.5:canP)||addMod(it,!(canP&&canS?true:canP));}
function rollAs(it,rar){it.rar=rar;it.mods=[];if(rar===0){delete it.name;return it;}
  if(rar===1){const n=Math.random()<.45?2:1;if(n===2){addMod(it,true);addMod(it,false);}else addMod(it,Math.random()<.5);}
  else{const n=pick([3,4,4,5,5,6]);let np=Math.max(n-3,Math.min(3,Math.round(n/2+rnd(-1,1))));for(let i=0;i<np;i++)addMod(it,true);for(let i=0;i<n-np;i++)addMod(it,false);}
  nameIt(it);return it;}
function nameIt(it){if(it.rar===1){const p=it.mods.find(m=>MOD[m.k].p),s=it.mods.find(m=>!MOD[m.k].p);it.name=(p?MOD[p.k].pre[p.t]:'')+baseName(it)+(s?'《'+MOD[s.k].suf[s.t].replace(/^の/,'')+'》':'');}
  else if(it.rar===2&&!it.name)it.name=rareName(it);}
function makeItem(ilvl,rar,kind){kind=kind||pick(['weapon','weapon','armor','armor','armor','ring']);const it=baseItem(kind,ilvl);return rollAs(it,rar);}
const uqPool=()=>{const sid=typeof SEC!=='undefined'&&SEC?SEC.id:1;const L=Object.keys(UNIQ).filter(k=>(UNIQ[k].sec||1)===sid);return L.length?L:Object.keys(UNIQ);};
function makeUnique(id,ilvl){const U=UNIQ[id];const it={uid:UID++,kind:U.kind,ilvl,rar:3,uq:id,name:U.n,mods:U.mods.map(([k,a,b])=>({k,t:9,v:r1(a,b,MOD[k].dec)}))};
  if(U.kind==='weapon'){it.base=U.base;it.art=WB[U.base].art;}else if(U.kind==='ring'){it.base=U.base;const B=RINGB[U.base];it.imp={k:B.imp,v:B.v[1]};}
  else{it.slot=U.slot;it.cls=U.cls;it.set=U.set;const A=AC[U.cls],si=ASL.indexOf(U.slot);it.imp={k:A.imp,v:Math.round(A.v[si]*(1+ilvl/40))};}
  return it;}
const RN1=['灰','骨','嵐','黄昏','血','死','腐れ','葬','鉄','憂い','残火','墓','夜','虚ろ','錆'],RN2={weapon:['の牙','の刃','の嘆き','の咆哮','の断罪','の爪','の囁き'],armor:['の殻','の帳','の外皮','の守り','の皮膜','の鎧戸'],ring:['の環','の輪','の結び','の印','の巡り']};
const rareName=it=>pick(RN1)+pick(RN2[it.kind]);
function baseName(it){if(it.kind==='gem')return window.__gems?__gems.kindName(it):'石';if(it.kind==='weapon')return WB[it.base].n;if(it.kind==='ring')return RINGB[it.base].n;const A=AC[it.cls];return ARMOR[it.set].name+'の'+(A.n[ASL.indexOf(it.slot)]||'盾');}
const fullName=it=>it.kind==='gem'&&!it.unid?__gems.gName(it):it.unid?(it.known?(it.name||baseName(it))+'（未鑑定）':'未鑑定の装備'):it.name||baseName(it);
const seenRar=it=>it.unid&&!it.known?0:it.rar;
function rollRarity(T){let r=Math.random()*T.reduce((a,b)=>a+b,0);for(let i=0;i<T.length;i++){r-=T[i];if(r<=0)return i;}return 0;}
// ---------- the character's numbers, from whatever is worn ----------
const SLOTS6=['weapon','head','body','legs','shield','ring1'];
const ASL=['head','body','legs','shield'];
let HS={x:{boons:[],flaskB:0,expI:0,expS:0},stash:[],invCap:20,stashCap:40,gems:[],inv:[],eq:{},mat:{oki:0,ash:0,ember:0,sun:0},alvl:10,lv:1,xp:0,st:{vig:0,end:0,str:0},pts:0,clears:0};
function zero(){return{pinc:0,pflat:0,fire:0,cold:0,light:0,leech:0,life:0,arm:0,eva:0,st:0,aspd:0,crit:0,cmult:0,artd:0,ult:0,mred:0,ured:0,regen:0,ms:0,flask:0,sp:new Set()};}
function statsOf(eq){const S=zero();
  for(const s of SLOTS6){const it=eq[s];if(!it)continue;let localArm=0,armp=0;
    const addv=(k,v)=>{if(k==='arm'&&it.kind==='armor'){localArm+=v;return;}if(k==='armp'){armp+=v;return;}S[k]+=v;};
    if(it.imp)addv(it.imp.k,it.imp.v);if(it.imp2)addv(it.imp2.k,it.imp2.v);for(const m of it.mods)addv(MOD[m.k].g,m.v);
    S.arm+=localArm*(1+armp/100);if(it.uq)S.sp.add(UNIQ[it.uq].sp);}
  return S;}
let S=zero();
// rough damage per second of the first swing, for comparing
function dpsOf(eq){const T=statsOf(eq),w=eq.weapon;if(!w)return 0;const W=WEAPONS[w.base],C=CATS[W.cat][0];
  const base=C.dmg*W.m*strMul(),flat=(T.pflat+T.fire+T.cold+T.light)*(C.dmg/18),hit=(base+flat)*(1+T.pinc/100);
  const cc=Math.min(.75,(5+T.crit)/100),cm=1.5+T.cmult/100,time=(C.wind+C.act+C.rec)*(W.slow||1)/(1+T.aspd/100);return hit*(1+cc*(cm-1))/time;}
// ---------- applying to the knight ----------
function apply(){S=statsOf(HS.eq);const p=player,e=HS.eq;
  if(e.weapon)p.eq.weapon={kind:'weapon',id:e.weapon.base,plus:0,aff:[],art:e.weapon.art};if(window.__gemApply)__gemApply(p.eq.weapon);
  for(const s of ASL)p.eq[s]=e[s]?mkA(e[s].set,s):null;
  p.eq.ring1=p.eq.ring2=null;rebuildHero();const f=p.hp/(p.max||1);recalc();p.hp=Math.max(1,Math.round(p.max*Math.min(1,f||1)));}
// ---------- action: no stamina, quicker feet and swings, a seeking thrust, kills that pop ----------
ARTS.pierce={n:'穿突',d:'近くの敵へ一気に踏み込み、重い突きを見舞う',st:0,cd:1.3};
ARTP.pierce={wind:.1,act:.2,rec:.24,mult:2.6,reach:1.35,arc:.9,W:SPW,S:SPS,seek:6.5};
Object.assign(ARTS.spin,{cd:3.5});Object.assign(ARTS.lunge,{cd:2});Object.assign(ARTS.slam,{cd:4});Object.assign(ARTS.double,{cd:1.6});Object.assign(ARTS.back,{cd:2.2});
SPD=4.3;
function seek(P){const p=player;let b=null,bs=-1;for(const e of enemies){if(e.dead||e.state==='spawn')continue;const dx=e.x-p.x,dz=e.z-p.z,d=Math.hypot(dx,dz)-e.r;if(d>P.seek)continue;
    const front=Math.cos(Math.atan2(dx,dz)-p.face);const sc=(P.seek-d)+front*2.2+(e.T.boss?1:0);if(sc>bs){bs=sc;b=e;}}
  if(!b){p.artMove=2.2;return;}const dx=b.x-p.x,dz=b.z-p.z;p.face=Math.atan2(dx,dz);p.face0=p.face;p.artMove=Math.max(0,Math.hypot(dx,dz)-b.r-p.r-.35);
  for(let i=0;i<10;i++)addB({x:p.x,y:rnd(.3,1.3),z:p.z,vx:-Math.sin(p.face)*rnd(2,5),vy:0,vz:-Math.cos(p.face)*rnd(2,5),drag:4,max:.35,glyph:FXI['-'],col:[.85,.95,1],hot:0});}
function killPop(e){if(e.T.boss)return;shock(new THREE.Vector3(e.x,e.hitY||1,e.z),[1,.85,.5],e.c.splat,true);shake=Math.max(shake,.14);hitstop=Math.max(hitstop,.05);
  for(let i=0;i<18;i++){const a=rnd(0,6.28),v=rnd(3,6);addB({x:e.x,y:rnd(.4,1.2),z:e.z,vx:Math.cos(a)*v,vy:rnd(1,3),vz:Math.sin(a)*v,grav:8,drag:1.5,max:rnd(.4,.7),glyph:FXI[pick(['*','%','#','.'])],col:e.c.splat||[.9,.85,.75]});}}
// hooks the combat calls
let MARKED=false;
const api={
  get S(){return S;},
  wmul:s=>1+S.pinc/100,
  wflat:s=>(S.pflat+S.fire+S.cold+S.light)*(s.dmg/18)*(1+S.pinc/100),
  speedC:C=>{const k=.82/(1+S.aspd/100);return C.map(s=>({...s,wind:s.wind*k,act:s.act*k,rec:s.rec*k}));},
  taken:d=>{let r=d;if(S.arm>0&&!MARKED)r*=1-Math.min(.75,S.arm/(S.arm+d*10));if(S.arm>0&&MARKED)r*=1-Math.min(.5,S.arm/(S.arm+d*20));
    r*=1-(MARKED?S.mred:S.ured)/100;return r;},
  evade:()=>{if(MARKED||S.eva<=0)return false;const c=Math.min(.55,S.eva/(S.eva+350));if(Math.random()<c){toast('回避','#9ad8ff');for(let i=0;i<8;i++)addB({x:player.x+rnd(-.4,.4),y:rnd(.4,1.6),z:player.z+rnd(-.4,.4),vx:rnd(-1,1),vy:.5,vz:rnd(-1,1),max:.4,glyph:FXI['~'],col:[.6,.85,1],hot:0});return true;}return false;},
  set marked(v){MARKED=v;},
  out(e,dmg,heavy){let d=dmg;if(e.shockT>0)d*=1.15;if(e.T.shield&&!heavy&&angDiff(Math.atan2(player.x-e.x,player.z-e.z),e.face)<1.1&&e.state!=='stag'){d*=.2;for(let i=0;i<6;i++)addB({x:e.x+Math.sin(e.face)*.4,y:1.1,z:e.z+Math.cos(e.face)*.4,vx:rnd(-2,2),vy:rnd(0,2),vz:rnd(-2,2),grav:6,max:.3,glyph:FXI['+'],col:[.9,.9,1],hot:0});}const cc=Math.min(.75,(5+S.crit)/100);
    if(Math.random()<cc){d*=1.5+S.cmult/100;for(let i=0;i<10;i++)addB({x:e.x,y:e.hitY||1,z:e.z,vx:rnd(-3,3),vy:rnd(0,3),vz:rnd(-3,3),drag:3,max:.35,glyph:FXI['*'],col:[1,1,.6],hot:0});
      if(S.sp.has('crit_heal'))player.hp=Math.min(player.max,player.hp+player.max*.02);}
    if(S.leech>0)player.hp=Math.min(player.max,player.hp+d*S.leech/100);return d;},
  onHit(e,isArt){if(e.dead)return;const tot=S.fire+S.cold+S.light;
    if(S.fire>0&&Math.random()<.25+S.fire/120)e.burnT=Math.max(e.burnT||0,3);
    if(S.cold>0){e.chillT=2;}
    if(S.light>0&&Math.random()<.3)e.shockT=3;
    if(tot>0){const el=S.fire>=S.cold&&S.fire>=S.light?'fire':S.cold>=S.light?'cold':'light';
      if(window.VFX)VFX.hit(e,el);else{const g=el==='fire'?['^',[1,.55,.15]]:el==='cold'?['*',[.6,.85,1]]:['/',[1,.95,.4]];for(let i=0;i<6;i++)addB({x:e.x+rnd(-.3,.3),y:rnd(.5,e.T.top*.7),z:e.z+rnd(-.3,.3),vx:rnd(-1,1),vy:rnd(.5,2),vz:rnd(-1,1),max:.4,glyph:FXI[g[0]],col:g[1]});}}},
  trail(){const t=S.fire+S.cold+S.light;if(!t)return[.85,.95,1];return S.fire>=S.cold&&S.fire>=S.light?[1,.6,.25]:S.cold>=S.light?[.6,.9,1]:[1,.95,.5];},
  maxHp:()=>Math.round(120+(player.lv-1)*7+HS.st.vig*14+S.life),
  maxSt:()=>Math.round(100+(player.lv-1)*1.5+HS.st.end*8+S.st),
  strMul:()=>(1+(player.lv-1)*.025+HS.st.str*.05)*(1+((HS.x&&HS.x.dmgB)||0)),
  levelUp(){HS.lv=player.lv;HS.xp=player.xp;save();},
  xpGained(){clearTimeout(api._xs);api._xs=setTimeout(()=>{HS.lv=player.lv;HS.xp=player.xp;save();},400);},
  lifeFlat:()=>S.life,stFlat:()=>S.st,ultK:()=>1+S.ult/100,msK:()=>1+S.ms/100,
  tick(dt){if(player.rollCd>0)player.rollCd-=dt;player.st=player.stMax;if(!player.dead&&S.regen>0)player.hp=Math.min(player.max,player.hp+S.regen*dt);
    for(const e of enemies){if(e.chillT>0)e.chillT-=dt;if(e.shockT>0){e.shockT-=dt;if(!window.VFX&&Math.random()<dt*5)addB({x:e.x+rnd(-.4,.4),y:rnd(.3,e.T.top*.8),z:e.z+rnd(-.4,.4),vx:0,vy:0,vz:0,max:.15,glyph:FXI['/'],col:[1,.95,.4],hot:0});}
      if(!window.VFX&&e.chillT>0&&Math.random()<dt*4)addB({x:e.x+rnd(-.4,.4),y:rnd(.3,e.T.top*.8),z:e.z+rnd(-.4,.4),vx:0,vy:-.3,vz:0,max:.5,glyph:FXI['*'],col:[.6,.85,1],hot:0});}
    updDrops(dt);if(window.__camp)__camp.tick(dt,performance.now()/1000);},
  onKill(e){killPop(e);if(window.__mobs)__mobs.onKill(e);if(S.sp.has('kill_spikes')&&!e.T.boss){const dm=weaponDmg(combos()[0])*.8;window.__zones&&__zones.spikesIn({t:'circle',x:e.x,z:e.z,r:1.4},5,.9);
      for(const v of enemies){if(v===e||v.dead||v.state==='spawn')continue;const d=Math.hypot(v.x-e.x,v.z-e.z);if(d<1.4+v.r)damageEnemy(v,dm,true,(v.x-e.x)/(d||1),(v.z-e.z)/(d||1));}}
    dropFrom(e);},
  onDodgeMarked(){if(S.sp.has('dodge_ult')&&window.__party)__party.addPUlt(10);},
};
// ---------- drops: a column of glyphs in the rarity's colour, then the item flies to you ----------
const DROPT={mob:{p:.028,w:[76,22,1.8,.2]},boss:{w:[45,45,9.5,.5]}};
const atBase=()=>!window.__atBase||__atBase();
function found(it){if(!it.uq&&!atBase()&&window.__gems&&Math.random()<.3)it=__gems.roll();if(window.__rollSockets&&it.so===undefined&&it.kind!=='gem')__rollSockets(it);if(!atBase()){it.unid=true;if(it.uq&&it.kind==='weapon')it.known=true;}return it;}
function okiDrop(x,z,n){return;for(let i=0;i<n;i++)setTimeout(()=>{HS.mat.oki++;save();if(window.VOXFX)VOXFX.puff(x,1,z,[.7,.9,1],8);toast('見極めの燠を拾った','#a8d8ff');},300+i*250);}
let DROPS=[],GOT=[];
function dropFrom(e){const lv=HS.alvl,items=[];
  if(e.T.boss){okiDrop(e.x,e.z,3);items.push(makeItem(lv+1,rollRarity([0,70,28,2])));for(let i=0;i<2;i++){const r=rollRarity(DROPT.boss.w);items.push(makeItem(lv+1,r));}
    if(Math.random()<.08){items.push(makeUnique(pick(uqPool()),lv));}}
  else{if(e.elite||Math.random()<.07)okiDrop(e.x,e.z,1);}
  if(!e.T.boss&&Math.random()<DROPT.mob.p*(e.elite?4:1)){const r=rollRarity(DROPT.mob.w);items.push(r===3?makeUnique(pick(uqPool()),lv):makeItem(lv,r));}
  items.forEach((it0,i)=>{const it=found(it0);const a=rnd(0,6.28),d=rnd(.4,1.4)+(e.T.boss?1:0);spawnDrop(it,e.x+Math.cos(a)*d,e.z+Math.sin(a)*d,i*.25,e.x,e.z);});}
function spawnDrop(it,x,z,delay,ox,oz){const el=document.createElement('div');el.className='hsDrop r'+seenRar(it);el.textContent=fullName(it);document.body.appendChild(el);
  const m=window.VOXFX?VOXFX.itemModel(it):new THREE.Group();m.visible=false;objScene.add(m);
  DROPS.push({it,x,z,ox:ox===undefined?x:ox,oz:oz===undefined?z:oz,t:-delay,el,m,fly:false,sp:0});}
function updDrops(dt){const full=HS.inv.length>=CAPF();
  for(const d of DROPS){d.t+=dt;if(d.t<0){d.el.style.display='none';continue;}d.el.style.display='';d.m.visible=true;
    const sr=seenRar(d.it),col=sr?hexRGB(RAR[sr].c):[.85,.78,.62],A=.5;let y;
    if(d.t<A){const k=d.t/A;d.m.position.set(d.ox+(d.x-d.ox)*k,1.1+k*(1-k)*4.2-k*.55,d.oz+(d.z-d.oz)*k);d.m.rotation.y+=dt*14;}
    else if(!d.fly){if(!d.land){d.land=1;if(window.VOXFX)VOXFX.puff(d.x,.2,d.z,col,8+sr*6);}d.m.position.set(d.x,.55+Math.sin(d.t*3)*.08,d.z);d.m.rotation.y+=dt*1.6;
      if(window.VOXFX&&Math.random()<dt*(8+sr*10))VOXFX.spark(d.x,.15,d.z,col);
      if(d.t>1.7+sr*.4&&!player.dead){if(!full)d.fly=true;else if(!d.warn){d.warn=1;d.el.textContent=fullName(d.it)+'（持ち物がいっぱい）';}}}
    else{const dx=player.x-d.x,dz=player.z-d.z,dd=Math.hypot(dx,dz);d.sp=Math.min(16,d.sp+dt*22);const st=Math.min(dd,dt*d.sp);d.x+=dx/(dd||1)*st;d.z+=dz/(dd||1)*st;
      const k=Math.min(1,dd/2);d.m.position.set(d.x,.55+(1-k)*.6,d.z);d.m.scale.setScalar(.35+.65*k);d.m.rotation.y+=dt*8;if(dd<.4){d.done=true;collect(d.it);if(window.VOXFX)VOXFX.puff(player.x,1.1,player.z,col,10);}}
    if(d.warn&&!full){d.warn=0;d.el.textContent=fullName(d.it);}
    tmp.set(d.m.position.x,d.m.position.y+.55,d.m.position.z).project(cam);d.el.style.transform=`translate(-50%,-100%) translate(${(tmp.x*.5+.5)*innerWidth}px,${(-tmp.y*.5+.5)*innerHeight}px)`;}
  DROPS=DROPS.filter(d=>{if(d.done){d.el.remove();objScene.remove(d.m);return false;}return true;});}
function hexRGB(h){const n=parseInt(h.slice(1),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255];}
function collect(it){if(HS.inv.length>=CAPF()){toast(`持ち物がいっぱい：${fullName(it)}を置いてきた`,'#e09070');return;}HS.inv.push(it);GOT.push(it);save();
  if(seenRar(it)>=2)toast(`${RAR[it.rar].n}：${fullName(it)}`,RAR[it.rar].c);}
function clearDrops(){for(const d of DROPS){collect(d.it);d.el.remove();objScene.remove(d.m);}DROPS=[];}
const CAPF=()=>HS.invCap||20,SCAPF=()=>HS.stashCap||40;let VIEW='inv';
// ---------- describing an item ----------
const fmtMod=(k,v)=>MOD[k].t.replace('{}',v>0||MOD[k].t.includes('-{}')?v:v);
function lines(it){const L=[];if(it.kind==='gem'&&!it.unid)return __gems.lines(it);if(it.unid&&!it.known)return[['lore','何の装備かもわからない。野営地に持ち帰ると、正体が明かされる。']];if(it.unid)it={...it,mods:[],uq:null,_u:1};const imp=x=>{if(!x)return;const M=MOD[x.k]||{t:{arm:'アーマー +{}',eva:'回避値 +{}'}[x.k]};L.push(['imp',(MOD[x.k]?MOD[x.k].t:M.t).replace('{}',x.v)]);};
  if(it.kind==='armor'){const t={arm:'アーマー +{}',eva:'回避値 +{}',st:'最大スタミナ +{}'}[it.imp.k];let v=it.imp.v;const ap=it.mods.filter(m=>m.k==='armp').reduce((a,m)=>a+m.v,0),af=it.mods.filter(m=>m.k==='arm').reduce((a,m)=>a+m.v,0);
    if(it.imp.k==='arm')v=Math.round((v+af)*(1+ap/100));L.push(['base',t.replace('{}',v)]);if(it.imp2)imp(it.imp2);}
  else if(it.kind==='weapon'){const W=WEAPONS[it.base],C=CATS[W.cat][0];L.push(['base',`${CATNAME[W.cat]}　基礎威力 ${Math.round(C.dmg*W.m)}　戦技：${ARTN[it.art]||'─'}`]);}
  else imp(it.imp);
  for(const m of it.mods)L.push([it.rar===3?'uq':'mod',MOD[m.k].t.replace('{}',m.v)]);
  if(it._u)L.push(['lore','未鑑定 ─ 野営地に持ち帰ると正体が明かされる']);
  if(it.uq){L.push(['sp',UNIQ[it.uq].spt]);L.push(['lore',UNIQ[it.uq].lore]);}
  else{const F=window.__gearFlavor;const f=F&&(it.kind==='weapon'?F[it.base]:it.kind==='armor'?F[it.set]:null);if(f)L.push(['lore',f]);}
  return L;}
const ARTN={pierce:'穿突',spin:'回転斬り',lunge:'突進',slam:'叩きつけ',double:'二連撃',back:'飛び退き',roar:'咆哮'};
const ICONS={weapon:'剣',head:'兜',body:'鎧',legs:'脚',shield:'盾',ring:'環'};
const slotOf=it=>it.kind==='weapon'?'weapon':it.kind==='ring'?'ring':it.kind==='gem'?'gem':it.slot;
// ---------- salvage and the smith's work ----------
const MATN={ash:'灰の欠片',ember:'熾火の欠片'};
function salvageOf(it){if(it.kind==='gem')return{ash:1};return it.rar===0?{ash:1}:it.rar===1?{ash:ri(2,3)}:it.rar===2?{ash:2,ember:1}:{ash:4,ember:3};}
function salvage(list){const got={ash:0,ember:0};for(const it of list){if(window.__gemBack)__gemBack(it);const g=salvageOf(it);for(const k in g){got[k]+=g[k];HS.mat[k]+=g[k];}const i=HS.inv.indexOf(it);if(i>=0)HS.inv.splice(i,1);}save();return got;}
const fmtMat=g=>Object.keys(MATN).filter(k=>g[k]).map(k=>`${MATN[k]} ${g[k]}`).join('・');
const CRAFT=[
  {id:'resock',n:'穴の振り直し',d:'穴の数とつながりを振り直す（はめた石は持ち物に戻る）',cost:{ash:14,ember:3},ok:it=>(it.kind==='weapon'||it.kind==='armor')&&!it.unid,run:it=>{if(window.__gemBack)__gemBack(it);__rollSockets(it);}},
  {id:'relink',n:'つながりの振り直し',d:'穴の数はそのまま、つながり方だけ振り直す',cost:{ash:8,ember:1},ok:it=>(it.so||0)>=2&&!it.unid,run:it=>{__rollLinks(it);}}];
// widening the bag and the store: once per keeper slain, paid for in a great heap of fragments
const EXP={inv:{n:'鞄を広げる',d:'持ち物 +5枠',cost:{ash:60,ember:12},k:'expI',run:()=>{HS.invCap=(HS.invCap||20)+5;}},
  stash:{n:'倉庫を広げる',d:'倉庫 +20枠',cost:{ash:45,ember:8},k:'expS',run:()=>{HS.stashCap=(HS.stashCap||40)+20;}}};
const expLeft=k=>(HS.x.boons||[]).length-(HS.x[EXP[k].k]||0);
function expUI(){return'<div class="crf">'+Object.entries(EXP).map(([k,E])=>{const n=expLeft(k);return`<button type="button" class="crb exb" data-x="${k}"${n>0&&canPay(E.cost)?'':' disabled'}><b>${E.n}</b><small>${E.d}　${fmtMat(E.cost)}<br>${n>0?`あと ${n} 回`:'守り手を討つと、もう一度できる'}</small></button>`;}).join('')+'</div>';}
function bindExp(){document.querySelectorAll('.exb').forEach(b=>b.onclick=()=>{const k=b.dataset.x,E=EXP[k];if(expLeft(k)<=0||!canPay(E.cost))return;for(const m in E.cost)HS.mat[m]-=E.cost[m];E.run();HS.x[E.k]=(HS.x[E.k]||0)+1;save();toast(E.n+'：'+E.d,'#ffc488');renderInv();});}
const canPay=c=>Object.keys(c).every(k=>HS.mat[k]>=c[k]);
// ---------- the equipment screen: preview top-left, details top-right, everything below ----------
const ov=document.createElement('div');ov.id='hsInv';ov.innerHTML=`<div class="hsb">
  <div class="hstop"><div class="hsstage" id="hsStage"><div class="hscap" id="hsCap"></div></div><div class="hsdet" id="hsDet"></div></div>
  <div class="hsbot">
    <div class="hsh"><span class="lv" id="hsLv"></span><span id="hsMat"></span><button id="hsClose" type="button">閉じる</button></div>
    <div class="hsst" id="hsSt"></div>
    <div class="hseq" id="hsEq"></div>
    <div class="hsinvh"><span id="hsCnt"></span><span class="sp"></span><button id="hsBulk" type="button">ノーマル・マジックを分解</button><button id="hsSort" type="button">並べ替え</button></div>
    <div class="hsgrid" id="hsGrid"></div></div></div>`;
document.body.appendChild(ov);
let SEL=null,ONCLOSE=null,SMITH=false;
function cell(it){if(!it)return`<span class="ic">─</span>`;if(it.unid&&!it.known)return`<span class="ic unk">？</span><span class="nm">未鑑定</span>`;const u=window.__thumb?__thumb(it):'';return u?`<img class="th rr${it.rar}" src="${u}" alt="${esc(fullName(it))}">${it.so&&window.__sockStr?`<i class="sok">${__sockStr(it)}</i>`:''}`:`<span class="ic r${it.rar}">${ICONS[slotOf(it)]}</span><span class="nm r${it.rar}">${esc(fullName(it))}</span>`;}
const selItem=()=>!SEL?null:SEL.eq?HS.eq[SEL.eq]:SEL.s!==undefined?HS.stash[SEL.s]:HS.inv[SEL.i];
function renderInv(){const e=HS.eq,p=player;
  const dps=dpsOf(e);$('hsCap').innerHTML=`HP ${p.max}　攻撃 ${Math.round(dps)}/秒<br>アーマー ${Math.round(S.arm)}　回避 ${Math.round(S.eva)}　会心 ${(5+S.crit).toFixed(1)}%`;
  $('hsLv').innerHTML=`Lv ${HS.lv}`;
  $('hsMat').textContent=fmtMat(HS.mat)||'欠片なし';
  const SN={vig:['生命','HP+14'],end:['持久','ST+8'],str:['筋力','攻撃+5%']};
  $('hsSt').innerHTML='';if(0)Object.keys(SN).map(k=>`<button type="button" class="hss" data-st="${k}"${HS.pts?'':' disabled'}><b>${SN[k][0]} ${HS.st[k]}</b><small>${SN[k][1]}</small></button>`).join('');
  $('hsEq').innerHTML=SLOTS6.map(s=>`<button type="button" class="hsc${SEL&&SEL.eq===s?' sel':''}" data-eq="${s}"><small>${SLOTN[s.replace(/\d/,'')]}</small>${cell(e[s])}</button>`).join('');
  $('hsCnt').textContent=`持ち物 ${HS.inv.length}/${CAPF()}`;
  if(!atBase())VIEW='inv';{let t=$('hsTabs');if(!t){t=document.createElement('div');t.id='hsTabs';$('hsGrid').before(t);t.onclick=e=>{const b=e.target.closest('button');if(!b)return;VIEW=b.dataset.v;SEL=null;renderInv();};}
    t.style.display=atBase()?'':'none';t.innerHTML=`<button type="button" data-v="inv" class="${VIEW==='inv'?'on':''}">持ち物 ${HS.inv.length}/${CAPF()}</button><button type="button" data-v="stash" class="${VIEW==='stash'?'on':''}">倉庫 ${HS.stash.length}/${SCAPF()}</button>`;}
  $('hsGrid').innerHTML=VIEW==='stash'?(HS.stash.map((it,i)=>`<button type="button" class="hsc${SEL&&SEL.s===i?' sel':''}" data-s="${i}">${cell(it)}</button>`).join('')||'<p class="hsem">倉庫は空</p>'):
    HS.inv.map((it,i)=>`<button type="button" class="hsc${SEL&&SEL.i===i?' sel':''}${GOT.includes(it)?' new':''}" data-i="${i}">${cell(it)}</button>`).join('')||'<p class="hsem">まだ何も持っていない</p>';
  const base=atBase();$('hsBulk').style.display=base?'':'none';{let b=$('hsIdAll');if(!b){b=document.createElement('button');b.id='hsIdAll';b.type='button';$('hsBulk').before(b);b.onclick=()=>{let n=0;for(const it of HS.inv)if(it.unid&&identify(it))n++;if(n)toast(`${n}個を鑑定した`,'#a8d8ff');renderInv();};}
    const u=HS.inv.filter(x=>x.unid).length;b.style.display='none';b.textContent=`すべて鑑定（${Math.min(u,HS.mat.oki)}/${u}）`;b.disabled=!HS.mat.oki;}
  renderDet();pvSync();}
function targetSlot(it){const s=slotOf(it);return s==='ring'?'ring1':s;}
function renderDet(){const d=$('hsDet');const it=selItem();
  if(!it){d.innerHTML=`<p class="hsem">${SEL&&SEL.eq?'何も装備していない':'装備か持ち物を選ぶ'}</p>${SMITH?'<p class="hsem">鍛冶：持ち物を選ぶと手を入れられる</p>'+expUI():''}`;bindExp();return;}
  const L=lines(it).map(([c,t])=>`<p class="l-${c}">${esc(t)}</p>`).join('');
  let cmp='',btn='',craft='';
  const GEM=it.kind==='gem';
  if(SEL.s!==undefined){btn=`<button type="button" id="hsTake">持ち物へ</button>`;}
  else if(SEL.i!==undefined&&GEM){const base=atBase();btn=base?`<button type="button" id="hsPut">倉庫へ</button><button type="button" id="hsSalv">分解<small>${fmtMat(salvageOf(it)).replace(/の欠片/g,'')}</small></button>`:'<p class="hsem">装備の穴を選んで、はめる</p>';}
  else if(SEL.i!==undefined){const ts=targetSlot(it);const eq2={...HS.eq,[ts]:it.unid?{...it,mods:[],uq:null}:it};const a=statsOf(HS.eq),b=statsOf(eq2);
    const dd=dpsOf(eq2)-dpsOf(HS.eq),dl=(b.life-a.life),da=b.arm-a.arm,dv=b.eva-a.eva;
    const f=(n,v,u='')=>Math.abs(v)<.5?'':`<span class="${v>0?'up':'dn'}">${n} ${v>0?'+':''}${Math.round(v)}${u}</span>`;
    cmp=`<div class="cmp">${f('攻撃',dd,'/秒')}${f('HP',dl)}${f('アーマー',da)}${f('回避',dv)}<small>${HS.eq[ts]?'装備中と比べて':'今は空き'}</small></div>`;
    const base=atBase();btn=it.unid?`<button type="button" disabled>未鑑定<small>野営地で明かされる</small></button>`:`<button type="button" class="eqb">装備</button>`;
    if(base)btn+=`<button type="button" id="hsPut">倉庫へ</button>`;if(base&&!it.unid)btn+=`<button type="button" id="hsSalv">分解<small>${fmtMat(salvageOf(it)).replace(/の欠片/g,'')}</small></button>`;
    if(SMITH)craft='<div class="crf">'+CRAFT.filter(c=>c.ok(it)).map(c=>`<button type="button" class="crb" data-c="${c.id}"${canPay(c.cost)?'':' disabled'}><b>${c.n}</b><small>${c.d}<br>${fmtMat(c.cost)}</small></button>`).join('')+'</div>';}
  else if(SEL.eq!=='weapon')btn=`<button type="button" id="hsOff">外す</button>`;
  const sr=seenRar(it);d.innerHTML=`<h3 class="r${sr}">${esc(fullName(it))}</h3><p class="ty">${it.unid&&!it.known?'正体不明':GEM?baseName(it):RAR[it.rar].n+'　'+baseName(it)+'　iLv '+it.ilvl}</p>${L}${cmp}<div class="hsbtn">${btn}</div>${craft}`;
  d.querySelectorAll('.eqb').forEach(b=>b.onclick=()=>{const it=HS.inv[SEL.i];const ts=b.dataset.s||targetSlot(it);const old=HS.eq[ts];HS.eq[ts]=it;HS.inv.splice(SEL.i,1);if(old)HS.inv.splice(SEL.i,0,old);GOT=GOT.filter(x=>x!==it);apply();save();SEL={eq:ts};renderInv();});
  if($('hsSalv'))$('hsSalv').onclick=()=>{const b=$('hsSalv');const it=HS.inv[SEL.i];if(it.rar>=2&&!b.dataset.c){b.dataset.c=1;b.firstChild.textContent='本当に分解';return;}const g=salvage([it]);toast(fmtMat(g)+' を得た','#ffc488');SEL=null;renderInv();};
  if($('hsPut'))$('hsPut').onclick=()=>{if(HS.stash.length>=SCAPF()){toast('倉庫がいっぱい','#e09070');return;}HS.stash.push(HS.inv.splice(SEL.i,1)[0]);save();SEL=null;renderInv();};
  if($('hsTake'))$('hsTake').onclick=()=>{if(HS.inv.length>=CAPF()){toast('持ち物がいっぱい','#e09070');return;}HS.inv.push(HS.stash.splice(SEL.s,1)[0]);save();SEL=null;renderInv();};
  if($('hsId'))$('hsId').onclick=()=>{const it=HS.inv[SEL.i];if(!identify(it))return;renderInv();};
  if($('hsOff'))$('hsOff').onclick=()=>{if(HS.inv.length>=CAPF()){toast('持ち物がいっぱい','#e09070');return;}HS.inv.push(HS.eq[SEL.eq]);HS.eq[SEL.eq]=null;apply();save();SEL=null;renderInv();};
  d.querySelectorAll('.crb').forEach(b=>b.onclick=()=>{const c=CRAFT.find(x=>x.id===b.dataset.c),it=HS.inv[SEL.i];if(!canPay(c.cost)||!c.ok(it))return;for(const k in c.cost)HS.mat[k]-=c.cost[k];c.run(it);save();
    for(let i=0;i<24;i++)addB({x:PV.x+rnd(-.6,.6),y:rnd(.3,1.8),z:PV.z+rnd(-.6,.6),vx:rnd(-1,1),vy:rnd(1,3),vz:rnd(-1,1),grav:4,max:.6,glyph:FXI[pick(['*','+','^'])],col:[1,.7,.3]});
    toast(`${c.n}：${fullName(it)}`,RAR[it.rar].c);renderInv();});
  if(window.__gemUI)__gemUI(d,it,()=>{apply();save();renderInv();});}
// the turning model: the selected piece, or the knight in what he wears
function pvSync(){const it=selItem();bagSel=null;if(window.pvClear)pvClear();const st=$('hsStage');if(!st||!window.__thumb)return;
  if(window.__stage){__stage(it&&it.kind!=='ring'&&it.kind!=='gem'&&!(it.unid&&!it.known)?it:null);return;}
  const u=it&&it.kind!=='ring'?__thumb(it,256):__thumbHero(320);st.style.backgroundImage=u?`url(${u})`:'none';st.classList.toggle('hero',!(it&&it.kind!=='ring'));}
ov.addEventListener('click',e=>{const sb=e.target.closest('.hss');if(sb&&0){HS.st[sb.dataset.st]++;HS.pts--;apply();player.hp=player.max;save();renderInv();return;}
  const b=e.target.closest('.hsc');if(!b)return;SEL=b.dataset.eq?{eq:b.dataset.eq}:b.dataset.s!==undefined?{s:+b.dataset.s}:{i:+b.dataset.i};const it=SEL.i!==undefined?HS.inv[SEL.i]:null;if(it)GOT=GOT.filter(x=>x!==it);renderInv();});
$('hsClose').onclick=()=>{ov.classList.remove('on');BAGON=false;bagSel=null;pvClear();document.body.classList.remove('bagon','hsopen');if(ONCLOSE)ONCLOSE();};
$('hsSort').onclick=()=>{const ord=['weapon','head','body','legs','shield','ring','gem'];HS.inv.sort((a,b)=>b.rar-a.rar||ord.indexOf(slotOf(a))-ord.indexOf(slotOf(b)));SEL=null;save();renderInv();};
$('hsBulk').onclick=()=>{const b=$('hsBulk');const L=HS.inv.filter(it=>it.rar<=1&&!it.unid);if(!L.length)return;if(!b.dataset.c){b.dataset.c=1;b.textContent=`${L.length}個を分解する？`;setTimeout(()=>{b.dataset.c='';b.textContent='ノーマル・マジックを分解';},2500);return;}
  const g=salvage(L);b.dataset.c='';b.textContent='ノーマル・マジックを分解';toast(fmtMat(g)+' を得た','#ffc488');SEL=null;renderInv();};
function identify(it){if(!it||!it.unid)return false;delete it.unid;delete it.known;save();if(it.rar>=2)toast(`${RAR[it.rar].n}：${fullName(it)}`,RAR[it.rar].c);return true;}
function openInv(onClose,smith){ONCLOSE=onClose;SMITH=!!smith;SEL=null;BAGON=true;document.body.classList.add('bagon','hsopen');ov.classList.toggle('smith',SMITH);renderInv();ov.classList.add('on');}
// ---------- keeping it between visits (a new key: the tower's own saves are untouched) ----------
const KEY='ashveil_hs_v1';
function save(){try{localStorage.setItem(KEY,JSON.stringify({inv:HS.inv,eq:HS.eq,uid:UID,mat:HS.mat,gems:HS.gems,stash:HS.stash,invCap:HS.invCap,stashCap:HS.stashCap,x:HS.x,lv:HS.lv,xp:HS.xp,st:HS.st,pts:HS.pts,clears:HS.clears}));}catch(e){}}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d&&d.eq){HS.inv=d.inv||[];HS.eq=d.eq;UID=d.uid||1000;HS.lv=d.lv||1;HS.xp=d.xp||0;HS.st=d.st||{vig:0,end:0,str:0};HS.pts=d.pts||0;HS.clears=d.clears||0;HS.mat=Object.assign({oki:0,ash:0,ember:0,sun:0},d.mat||{});HS.gems=d.gems||[];HS.stash=d.stash||[];HS.invCap=d.invCap||20;HS.stashCap=d.stashCap||40;HS.x=Object.assign({boons:[],flaskB:0,expI:0,expS:0},d.x||{});if(d.wp&&!(HS.x.wp>=d.wp))HS.x.wp=d.wp;for(const it of[...HS.inv,...Object.values(HS.eq)])if(it&&it.kind==='weapon'&&WB[it.base])it.art=WB[it.base].art;return true;}}catch(e){}return false;}
if(!load()){HS.eq={weapon:{uid:UID++,kind:'weapon',base:'rustgs',ilvl:1,art:'slam',rar:0,mods:[]},
  head:{uid:UID++,kind:'armor',slot:'head',cls:'plate',set:'rusted',ilvl:1,rar:0,mods:[],imp:{k:'arm',v:14}},body:{uid:UID++,kind:'armor',slot:'body',cls:'plate',set:'rusted',ilvl:1,rar:0,mods:[],imp:{k:'arm',v:26}},
  legs:{uid:UID++,kind:'armor',slot:'legs',cls:'plate',set:'rusted',ilvl:1,rar:0,mods:[],imp:{k:'arm',v:18}},shield:{uid:UID++,kind:'armor',slot:'shield',cls:'plate',set:'rusted',ilvl:1,rar:0,mods:[],imp:{k:'arm',v:12}},ring1:null};try{localStorage.setItem('ashveil_v2','1');}catch(e){}save();}
WB.embersword={n:'残火の大剣',art:'slam'};AC.plate.sets.push('gateknight');WB.ashgs={n:'灰守の大剣',art:'slam'};AC.plate.sets.push('ashwarden');
try{if(!localStorage.getItem('ashveil_v2')){localStorage.setItem('ashveil_v2','1');const e=HS.eq;
  if(e.ring2){HS.inv.push(e.ring2);}delete e.ring2;
  const put=(s,it)=>{if(e[s])HS.inv.push(e[s]);e[s]=it;};
  put('weapon',{uid:UID++,kind:'weapon',base:'rustgs',ilvl:1,art:'slam',rar:0,mods:[]});
  for(const[s,v]of[['head',14],['body',26],['legs',18],['shield',12]])put(s,{uid:UID++,kind:'armor',slot:s,cls:'plate',set:'rusted',ilvl:1,rar:0,mods:[],imp:{k:'arm',v}});
  save();}}catch(e){console.error(e);}
for(const it of[...HS.inv,...(HS.stash||[]),...Object.values(HS.eq)]){if(!it||!it.uq||!UNIQ[it.uq])continue;const U=UNIQ[it.uq];it.name=U.n;if(U.base)it.base=U.base;if(U.set)it.set=U.set;}
if(HS.mat.sun){HS.mat.ember=(HS.mat.ember||0)+HS.mat.sun*3;delete HS.mat.sun;}
// stamina is gone: no more 最大スタミナ affixes, and the ones already rolled are taken off
delete MOD.st;for(const it of[...HS.inv,...(HS.stash||[]),...Object.values(HS.eq)])if(it&&it.mods)it.mods=it.mods.filter(m=>MOD[m.k]);
try{if(!localStorage.getItem('ashveil_v3')){localStorage.setItem('ashveil_v3','1');
  const gift=it=>it&&it.ilvl===1&&it.rar===2&&!(it.mods||[]).length&&!it.name&&(/^(gateknight|ashwarden)$/.test(it.set)||/^(embersword|ashgs)$/.test(it.base));
  HS.inv=HS.inv.filter(it=>!gift(it));const RU={head:14,body:26,legs:18,shield:12};
  for(const k of Object.keys(HS.eq))if(gift(HS.eq[k]))HS.eq[k]=k==='weapon'?{uid:UID++,kind:'weapon',base:'rustgs',ilvl:1,art:'slam',rar:0,mods:[]}:{uid:UID++,kind:'armor',slot:k,cls:'plate',set:'rusted',ilvl:1,rar:0,mods:[],imp:{k:'arm',v:RU[k]}};
  HS.st={vig:0,end:0,str:0};HS.pts=0;save();}}catch(e){console.error(e);}
window.__wipeSave=()=>{try{localStorage.removeItem(KEY);localStorage.removeItem('ashveil_gk');localStorage.removeItem('ashveil_aw');localStorage.removeItem('ashveil_v2');localStorage.removeItem('ashveil_aws');localStorage.removeItem('ashveil_v3');localStorage.removeItem('ashveil_gem1');localStorage.removeItem('ashveil_gem2');}catch(e){}location.reload();};
giveLoot=function(x,z,mul=1){const lv=HS.alvl;if(!atBase())okiDrop(x,z,mul>=2?2:1);let n=1,w=[45,46,8,1];
  if(mul>=2){n=2;w=[15,62,21,2];}else if(mul<1){w=[0,82,16,2];}
  for(let i=0;i<n;i++){const r=rollRarity(w);const it=found(r===3?makeUnique(pick(uqPool()),lv):makeItem(lv+(mul>=1?1:0),r));const a=rnd(0,6.28);spawnDrop(it,x+Math.cos(a)*.8,z+Math.sin(a)*.8,i*.25,x,z);}};
function deathLoss(){const U=HS.inv.filter(it=>it.unid);let n=Math.floor(U.length/2);const out={items:n,oki:0};
  while(n-->0){const i=Math.random()*U.length|0;const it=U.splice(i,1)[0];HS.inv.splice(HS.inv.indexOf(it),1);}HS.mat.oki-=out.oki;save();return out;}
Object.assign(api,{seek,seenRar,identify,drops:()=>DROPS,deathLoss,apply,openInv,clearDrops,dropFrom,makeItem,makeUnique,statsOf,dpsOf,lines,fullName,RAR,HS,resetGot(){GOT=[];},setArea(l){HS.alvl=l;},save});Object.defineProperty(api,'got',{get:()=>GOT});
window.__hs=api;
}
