// ================= 沈黙の聖堂層 (section 2) — work in progress, hidden until ready =================
{
const S2={id:2,n:'沈黙の聖堂層',floors:5,keeper:'vermina',kn:'無音の聖女ヴェルミナ',alvl:[8,9,10,11,12,14],wp:[3,5],d:'青く冷えた聖堂と鐘楼。'};
SECS.push(S2);
// ---- who lives here (first pass: the section-1 dead, gone cold) ----
const T=(base,o)=>Object.assign({},ETYPES[base],o);
const cold=(c,k=1)=>{for(const m of c.mats){m.uniforms.uColor.value.multiply(new THREE.Color(.72*k,.86*k,1.08*k));m.userData.e+=.06;}return c;};
ETYPES.frostskel=T('skel',{name:'霜の骸',make:()=>cold(ETYPES.skel.make()),hp:110});
ETYPES.frostcrawl=T('crawler',{name:'凍え這う骸',make:()=>cold(ETYPES.crawler.make(),.95),hp:60});
ETYPES.choir=T('shaman',{name:'聖歌の亡霊',make:()=>cold(ETYPES.shaman.make(),1.1),hp:70});
ETYPES.wardskel=T('shield',{name:'聖堂の番人',make:()=>cold(ETYPES.shield.make()),hp:120});
ETYPES.frostarch=T('archer',{name:'霜の射手',make:()=>cold(ETYPES.archer.make()),hp:66});
ETYPES.choir.small=false;ETYPES.frostcrawl.small=true;ETYPES.wardskel.sturdy=true;
Object.assign(XPV,{frostskel:12,frostcrawl:8,choir:14,wardskel:16,frostarch:12});
Object.assign(FOE_N,{frostskel:'霜の骸',frostcrawl:'凍え這う骸',choir:'聖歌の亡霊',wardskel:'聖堂の番人',frostarch:'霜の射手'});
// placeholder keeper until she is built
if(!ETYPES.vermina){ETYPES.vermina=Object.assign({},ETYPES.zalvos,{name:'無音の聖女ヴェルミナ'});XPV.vermina=480;FOE_N.vermina='無音の聖女ヴェルミナ';}
// ---- the look: cold blue stone, polished slabs, blue flames ----
const LOOK={pal:{tint:[.8,.92,1.14],marble:[.33,.27],rug:[.1,.15,.34],rugB:[.7,.74,.84],frost:[.92,1,1.18]},hemi:[0x8a9ac8,0x10141c,.44],sun:0xc4d4ff,lt:[.5,.72,1.3]};
window.__secDef(2,{ready:false,seed:0x5E1E7C2B,lvk:[1,2.6,3.0,3.5,4.1,4.7,4.5],bossHp:8000,deep:lv=>lv>=4,theme:'chapel',look:LOOK,
  roles:{
    1:{pool:[['frostskel',30],['frostcrawl',22],['wardskel',8]],n:[4,5],el:.1},
    2:{pool:[['frostskel',22],['frostcrawl',16],['frostarch',14],['wardskel',12],['choir',8]],n:[4,6],el:.15,chests:2,treasure:true},
    3:{pool:[['frostskel',20],['frostcrawl',14],['frostarch',12],['wardskel',14],['choir',12]],n:[5,6],el:.25,elite:true},
    4:{pool:[['frostskel',20],['frostcrawl',18],['wardskel',18],['choir',10]],n:[5,7],el:.25,traps:true},
    5:{pool:[['frostskel',18],['frostcrawl',12],['frostarch',12],['wardskel',14],['choir',14]],n:[6,8],el:.45,elite:true,wave:true}},
  elites:['wardskel','frostskel','frostcrawl'],cap:{frostarch:2,choir:1},capUp:{choir:2},
  // rows of pews where you arrive, and in the treasure rooms
  extras:(lv)=>{for(const r of ROOMS.filter(r=>r.type==='start'||r.type==='treasure'))if(r.x1-r.x0>=9&&r.z1-r.z0>=7)pews(r);},
  boon:{n:'聖堂の静寂',d:'与えるダメージ +10%',run:x=>{x.dmgB=(x.dmgB||0)+.1;}}});
}
