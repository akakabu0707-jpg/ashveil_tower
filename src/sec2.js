// ================= 沈黙の聖堂層 (section 2) — work in progress, hidden until ready =================
{
const S2={id:2,n:'沈黙の聖堂層',floors:5,keeper:'vermina',kn:'無音の聖女ヴェルミナ',alvl:[8,9,10,11,12,14],wp:[3,5],d:'青く冷えた聖堂と鐘楼。'};
SECS.push(S2);
// ---- who lives here ----
const T=(base,o)=>Object.assign({},ETYPES[base],o);
const V=(fn,st)=>{try{return window[fn]?window[fn](st):st;}catch(e){console.error(e);return st;}};
// 凍えた骸: the plain dead of this floor, frost on the bones
ETYPES.frostskel=T('skel',{name:'凍えた骸',make:()=>V('__vFrost',skeleton()),hp:115});
ETYPES.frostcrawl=T('crawler',{name:'凍え這う骸',make:()=>V('__vFrost',skeleton({claw:true})),hp:62,small:true});
// 白衣の修道女: steps through the air to your side, then cuts
const SA=ETYPES.skel.atk;
const BLINK={...SA,wind:.85,act:.14,rec:.6,dmg:26,reach:1.25,arc:1.2,lunge:.2,blink:true,chain:undefined};
ETYPES.nun=T('skel',{name:'白衣の修道女',make:()=>V('__vNun',skeleton()),hp:96,spd:1.15,atk:{...SA,chain:undefined,dmg:24},
  pickAtk(e,g){if(g>1.8&&g<6.5&&Math.random()<.6)return BLINK;return null;},
  pose(e,ph,k){ETYPES.skel.pose(e,ph,k);
    if(e.atk&&e.atk.blink){if(ph==='wind'&&k>.35&&!e._bl){e._bl=1;const p=player,a=Math.atan2(e.x-p.x,e.z-p.z)+(Math.random()<.5?1:-1)*rnd(1.2,1.9),d=1.15;
        const ox=e.x,oz=e.z,nx=p.x+Math.sin(a)*d,nz=p.z+Math.cos(a)*d;if(!solidAt(nx,nz)){e.x=nx;e.z=nz;collide(e);}e.face=Math.atan2(p.x-e.x,p.z-e.z);
        if(window.VOXFX){VOXFX.puff(ox,1,oz,[.8,.9,1.2],14);VOXFX.puff(e.x,1,e.z,[.8,.9,1.2],14);}}
      if(ph!=='wind')e._bl=0;}}});
// 鐘撞き: bent under a bell; the bell rings out in rings on the floor
ETYPES.bell=T('skel',{name:'鐘撞き',make:()=>V('__vBell',skeleton()),hp:230,scale:1.3,r:.5,spd:1.05,hitY:1.3,top:2.9,sturdy:true,atk:__BM.swing,
  pickAtk(e,g){if(g<2.1)return Math.random()<.45?__BM.toll:__BM.swing;if(g<4.2&&Math.random()<.5)return __BM.toll;return null;},
  pose(e,ph,k){const A=e.atk;if(A&&A.pose&&(ph==='wind'||ph==='act'||ph==='rec'))A.pose(e,ph,k);else ETYPES.skel.pose(e,ph,k);}});
// 聖歌の亡霊: keeps its distance; the floor under you freezes and bursts
const SH=ETYPES.shaman.atk;
ETYPES.choir=T('shaman',{name:'聖歌の亡霊',make:()=>V('__vChoir',skeleton({staff:true})),hp:78,spd:1.3,
  atk:{...SH,dmg:24,zone:{lead:1,at:.5,build:e=>{const tg=e.tgt||player;return[{t:'circle',x:tg.x,z:tg.z,r:1.7}];},fx:(e,s)=>__iceFx(26)(e,s)}}});
Object.assign(XPV,{frostskel:12,frostcrawl:8,nun:15,bell:26,choir:14});
Object.assign(FOE_N,{frostskel:'凍えた骸',frostcrawl:'凍え這う骸',nun:'白衣の修道女',bell:'鐘撞き',choir:'聖歌の亡霊'});
// placeholder keeper until she is built

// ---- the look: cold blue stone, polished slabs, blue flames ----
const LOOK={pal:{tint:[.8,.92,1.14],marble:[.33,.27],rug:[.1,.15,.34],rugB:[.7,.74,.84],frost:[.92,1,1.18]},hemi:[0x8a9ac8,0x10141c,.44],sun:0xc4d4ff,lt:[.5,.72,1.3],flame:[.5,.75,1.3]};
window.__secDef(2,{ready:false,seed:0x5E1E7C2B,lvk:[1,2.6,3.0,3.5,4.1,4.7,4.5],bossHp:8000,deep:lv=>lv>=4,theme:'chapel',look:LOOK,
  roles:{
    1:{pool:[['frostskel',30],['frostcrawl',22],['nun',10]],n:[4,5],el:.1},
    2:{pool:[['frostskel',22],['frostcrawl',16],['nun',14],['choir',10],['bell',6]],n:[4,6],el:.15,chests:2,treasure:true},
    3:{pool:[['frostskel',20],['frostcrawl',14],['nun',14],['choir',12],['bell',10]],n:[5,6],el:.25,elite:'bell'},
    4:{pool:[['frostskel',18],['frostcrawl',18],['nun',18],['bell',12],['choir',8]],n:[5,7],el:.25,traps:true},
    5:{pool:[['frostskel',16],['frostcrawl',12],['nun',16],['choir',14],['bell',12]],n:[6,8],el:.45,elite:true,wave:true,extraElite:'nun'}},
  elites:['bell','nun','frostskel'],cap:{choir:2,bell:1},capUp:{choir:3,bell:2},
  // rows of pews where you arrive, and in the treasure rooms
  extras:(lv)=>{for(const r of ROOMS.filter(r=>r.type==='start'||r.type==='treasure'))if(r.x1-r.x0>=9&&r.z1-r.z0>=7)pews(r);},
  drops:{shallow:{sets:['frostmonk'],weps:['frostgs']},deep:{sets:['frostmonk','belfry','belfry'],weps:['frostgs','bellgs','bellgs']}},
  // light through tall windows: pale shafts and coloured pools on the floor, in the bigger rooms
  post:(lv)=>{const big=ROOMS.filter(r=>(r.x1-r.x0)*(r.z1-r.z0)>=70||r.boss);let n=0;
    for(const r of big){const k=r.boss?3:2;for(let i=0;i<k;i++){const x=r.x0+1.5+((i+.5)/k)*(r.x1-r.x0-3),z=r.z0+1.6;
      const sh=new THREE.Mesh(new THREE.PlaneGeometry(1.5,8),new THREE.MeshBasicMaterial({color:0x6a88c8,transparent:true,opacity:.1,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
      sh.position.set(x+1.3,3.6,z+1.4);sh.rotation.set(-.42,0,.18);sh.userData.noCast=true;floorG.add(sh);
      const cols=[0x5a7ad8,0x8a6ad8,0xd8b860];const pool=new THREE.Mesh(new THREE.CircleGeometry(1.1,20),new THREE.MeshBasicMaterial({color:cols[(i+n)%3],transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false}));
      pool.rotation.x=-Math.PI/2;pool.position.set(x+2.6,.03,z+3);pool.scale.set(1,1.5,1);floorG.add(pool);n++;}}},
  boon:{n:'聖堂の静寂',d:'与えるダメージ +10%',run:x=>{x.dmgB=(x.dmgB||0)+.1;}}});
}

// cold air: motes drifting down around you while you are in this section
setInterval(()=>{if(!SEC||SEC.id!==2||paused||!window.VOXFX)return;for(let i=0;i<2;i++)VOXFX.mote(camPos.x+rnd(-7,7),rnd(3,5),camPos.z+rnd(-7,7),[.75,.85,1.1]);},120);

// the saint's relics at work
{const has=id=>Object.values(__hs.HS.eq).some(it=>it&&it.uq===id&&!it.unid);
 const _k=__hs.onKill;__hs.onKill=function(e){_k.call(__hs,e);
   if(has('silsword'))for(const o of enemies){if(o.dead||o===e)continue;if(Math.hypot(o.x-e.x,o.z-e.z)<2.6){o.chillT=Math.max(o.chillT||0,3);if(window.VOXFX)VOXFX.puff(o.x,1,o.z,[.7,.9,1.2],6);}}
   if(has('bellring')&&player.artCd>0)player.artCd=Math.max(0,player.artCd-.5);};
 const _d=__hs.onDodgeMarked;__hs.onDodgeMarked=function(...a){if(_d)_d.apply(__hs,a);if(has('veilhood')&&!player.dead){player.hp=Math.min(player.max,player.hp+player.max*.08);if(window.VOXFX)VOXFX.puff(player.x,1.2,player.z,[.85,.92,1.2],12);}};}
