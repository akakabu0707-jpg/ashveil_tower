// ================= equipment kit: a gaunt, hollowed body and every armour set / weapon rebuilt as faceted low-poly =================
{
// ---- new starter gear: the hollow's rags and a rusted blade ----
for(const k of['mercA','mercB','mercC'])ARMOR[k]={...ARMOR.merc,name:'傭兵'+k.slice(-1)};
ARMOR.rusted={name:'朽ちた鎧',cls:'plate',a:0x7a5030,b:0x2a241e,c:0x4a3a2a,fx:{},d:'錆に食われた板金とぼろ布'};
WEAPONS.rustgs={name:'錆びた大剣',cat:'great',m:.9,d:'刃こぼれだらけの大剣'};
ARMOR.vermveil={name:'聖女の白い帳',cls:'plate',a:0xe0e6f0,b:0x2a4680,c:0x9ac8ff,fx:{},d:'無音の聖女の帳'};WEAPONS.silgs={name:'沈黙の聖剣',cat:'great',m:1.35,d:'聖女の帳を巻いた白い大剣'};ARMOR.frostmonk={name:'霜の修道騎士',cls:'plate',a:0xc8d0dc,b:0x2a3a5a,c:0x8ab8ff,fx:{},d:'凍えた聖堂を見回る修道騎士の鎧'};ARMOR.belfry={name:'鐘楼の聖騎士',cls:'plate',a:0xc8ccd4,b:0x6a4a20,c:0x9ac8ff,fx:{},d:'鐘楼を守った聖騎士の鎧。兜の上で小さな鐘が鳴らない'};WEAPONS.frostgs={name:'霜刃の大剣',cat:'great',m:1.15,d:'刃の芯まで凍りついた大剣'};WEAPONS.bellgs={name:'鐘鳴りの大剣',cat:'great',m:1.3,d:'鍔が鐘になった大剣。振っても音はしない'};ARMOR.ashwarden={name:'灰守の騎士',cls:'plate',a:0x9aa0a8,b:0x2a2a2e,c:0xff7a30,fx:{},d:'灰の回廊を守る騎士の鎧'};
WEAPONS.sunclv={name:'陽喰らいの大剣',cat:'great',m:1.25,d:'ザルヴォスの黒い大剣。刃の芯が、まだ溶けている'};WEAPONS.ashgs={name:'灰守の大剣',cat:'great',m:1.1,d:'灰守の騎士が担いだ大剣'};
ARMOR.gateknight={name:'門の銅騎士',cls:'plate',a:0xb07a40,b:0x8a2010,c:0xf0c050,fx:{},d:'塔の門を守った銅の騎士の鎧'};
ARMOR.hollow={name:'亡者',cls:'cloth',a:0x6e5e4e,b:0x4a3e34,c:0x7a5a40,fx:{},d:'朽ちかけた布と錆びた鉄片'};
WEAPONS.embersword={name:'残火の大剣',cat:'great',m:1.1,d:'門の銅騎士が掲げていた大剣'};
WEAPONS.rustsword={name:'錆びた直剣',cat:'sword',m:.9,d:'刃は錆に喰われ、先が折れている'};
// ---- flavour text, one line per base ----
const FL={
  hollow:'名も記憶も擦り切れた者が、最後まで手放さなかった布。',
  rags:'誰かの外套だったもの。今は風を防ぐ程度の役にしか立たない。',
  pilgrim:'塔を目指した巡礼者は多い。帰った者の話は聞かない。',
  ashpriest:'灰を撒いて死者を送った祭司たち。最後に送られたのは彼ら自身だった。',
  hunter:'獣の革は軽く、静かだ。塔の中に獣はもういないが。',
  thief:'足音を殺すために縫われた革。墓の中でも役に立つ。',
  emberp:'残り火を胸に抱いて歩く巡礼の装い。縫い目がまだ温かい。',
  merc:'雇い主はとうに死んだ。給金の代わりに鎖だけが残った。',
  guard:'塔の門を守った衛兵の装備。門はもう、内側から破られている。',
  exec:'首を落とすたびに一つ環を足したという。鎖はひどく重い。',
  knight:'誓いを立てた騎士の鎧。誓いの相手は灰になった。',
  wander:'主を失い、国を失い、それでも歩くことだけはやめなかった騎士の鎧。',
  blackiron:'炉の底で冷えた黒い鉄。叩いても、ほとんど音がしない。',
  grave:'墓守は死者を守るのではない。死者から生者を守るのだ。',
  rustsword:'亡者が杖代わりに引きずってきた剣。それでもまだ斬れる。',
  longsword:'癖のない直剣。手に馴染むまで振れば、それだけで足りる。',
  knightsword:'騎士に下賜された剣。鍔の紋章は削り取られている。',
  chipped:'刃こぼれは使い込まれた証。そして傷を抉る牙でもある。',
  dagger:'刃は短く、殺しは速い。',
  stiletto:'鎧の隙間を探すためだけに鍛えられた細い刃。',
  greatsword:'振り回すのではない。重さに身を任せるのだ。',
  execgs:'切っ先の無い大剣。罪人の首を落とすのに、刺す必要はない。',
  spear:'距離は命だ。槍はその命を一歩ぶん延ばす。',
  hookspear:'引き寄せて、突く。漁師の槍が戦場に流れてきたもの。',
  scimitar:'砂の国の曲刀。その国も今は灰の下にある。',
  twin:'二振りで一つ。片方を失った者は、もう片方を捨てたという。',
  warhammer:'鎧の上から骨を砕くための槌。',
  handaxe:'薪割りの斧。塔では燃やすものに困らない。',
  greatmaul:'持ち上げるだけで息が切れる。当たれば、相手の息が止まる。'};
window.__gearFlavor=FL;
// ---- geometry helpers: few sides, flat facets, never bevelled ----
const fl=g=>{g=g.toNonIndexed();g.computeVertexNormals();return g;};
const PR=(rt,rb,h,n=6,open=false)=>{const g=new THREE.CylinderGeometry(rt,rb,h,n,1,open);g.translate(0,-h/2,0);return fl(g);};   // hangs down from y=0
const DM=(r,n=6,f=.5)=>fl(new THREE.SphereGeometry(r,n,2,0,Math.PI*2,0,Math.PI*f));
const LT=(pts,n=6)=>fl(new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),n));
const BX=(w,h,d)=>fl(new THREE.BoxGeometry(w,h,d));
const IC=(r,d=0)=>fl(new THREE.IcosahedronGeometry(r,d));
const CN=(r,h,n=5)=>fl(new THREE.ConeGeometry(r,h,n));
const EX=(pts,t=.014)=>{const s=new THREE.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const g=new THREE.ExtrudeGeometry(s,{depth:t,bevelEnabled:false});g.translate(0,0,-t/2);return fl(g);};
// a hanging cloth panel with a torn hem
const TAT=(w,h,teeth=5,seed=1)=>{const p=[[-w/2,0],[w/2,0]];let r=seed*9301%233280;const R=()=>(r=(r*9301+49297)%233280)/233280;
  for(let i=teeth;i>=0;i--){const x=-w/2+w*i/teeth;p.push([x+(R()-.5)*w*.06,-h*(.78+R()*.22)]);if(i)p.push([x-w/teeth*.5,-h*(.55+R()*.3)]);}return EX(p,.012);};
const add=(par,geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.scale.set(sx,sy,sz);par.add(m);return m;};
const shadeHex=(h,f)=>new THREE.Color(h).multiplyScalar(f).getHex();
// ---- the body underneath: sallow, thin, a face that has started to go ----
const SKIN=0x7a6a5c,SKIND=0x5a4c42;
const TORSO=[[0,0],[.16,0],[.18,.12],[.19,.26],[.22,.38],[.23,.45],[.18,.52],[.09,.56],[0,.57]];
function bodyBase(st,M,show){const sk=M('cloth',SKIN,.03),skd=M('cloth',SKIND,.02),dk=M('cloth',0x0a0806,0);
  if(show.torso){add(st.torso,LT(TORSO,6),sk,0,0,0,0,Math.PI/6,0,.92,1,.74);for(let i=0;i<3;i++)add(st.torso,BX(.2-i*.02,.012,.02),skd,0,.3+i*.05,.15);add(st.hips,LT([[0,.06],[.17,.06],[.19,-.04],[.15,-.12],[0,-.13]],6),skd,0,0,0,0,Math.PI/6,0,1,1,.78);}
  if(show.head){const h=st.head;add(h,IC(.13,1),sk,0,.15,0,0,0,0,.92,1.08,1);add(h,BX(.05,.03,.03),dk,-.048,.16,.11);add(h,BX(.05,.03,.03),dk,.048,.16,.11);
    add(h,BX(.1,.02,.02),dk,0,.07,.115);add(h,CN(.02,.05,4),sk,0,.12,.13,Math.PI/2);add(st.neck,PR(.05,.06,.06,5),sk,0,.04);}
  if(show.arms)for(const a of[st.armL,st.armR]){add(a.sh,IC(.05),sk);add(a.sh,PR(.045,.038,.27,5),sk);add(a.el,PR(.038,.032,.26,5),sk);add(a.hand,BX(.06,.08,.05),skd,0,-.04);}
  if(show.legs)for(const L of[st.legL,st.legR]){add(L.hp,PR(.065,.048,.42,5),sk);add(L.kn,PR(.046,.036,.36,5),sk);add(L.an,BX(.08,.05,.18),skd,0,-.02,.05);}}
// ---- heads ----
function headPiece(st,M,set,A){const h=st.head,cls=A.cls,ma=M(cls==='plate'||cls==='chain'?'metal':'cloth',A.a,.05),mb=M('cloth',A.b,.03),mc=M(cls==='plate'?'metal':'cloth',A.c,.06),dk=M('metal',0x050404,0);
  const dkA=M(cls==='plate'||cls==='chain'?'metal':'cloth',shadeHex(A.a,.6),.03);
  const face=(cls!=='plate')&&set!=='exec';
  if(cls==='plate'){add(h,LT([[0,.34],[.1,.33],[.15,.27],[.162,.13],[.158,.0],[.14,-.03]],6),ma,0,0,0,0,Math.PI/6);
    add(h,BX(.25,.025,.03),dk,0,.2,.145);add(h,BX(.27,.014,.02),mc,0,.228,.148);add(h,BX(.02,.16,.03),mc,0,.13,.15);
    for(let i=0;i<3;i++)add(h,BX(.018,.012,.02),dk,-.06+i*.03,.08,.148),add(h,BX(.018,.012,.02),dk,.03+i*.03,.08,.148);
    if(set==='knight'){add(h,BX(.025,.07,.3),mc,0,.36,0);add(h,EX([[0,0],[.05,.05],[.16,.04],[.24,-.06],[.12,-.02],[0,-.01]],.03),M('cloth',A.b,.03),0,.38,-.06,0,Math.PI/2,0);}
    if(set==='blackiron')for(const s of[-1,1])add(h,CN(.035,.24,5),M('bone',0x2a2420,.02),s*.15,.34,-.02,0,0,-s*.7);
    if(set==='grave'){add(h,CN(.23,.42,6),mb,0,.36,-.04,-.15,Math.PI/6,0);add(h,PR(.2,.24,.18,6,true),mb,0,.2,-.04);}
    if(set==='wander'){add(h,TAT(.3,.32,4,3),mb,0,.15,-.15,.2);add(h,BX(.05,.03,.03),M('metal',shadeHex(A.a,.45),.02),.09,.27,.13,0,0,.4);}}
  else if(cls==='chain'){add(h,DM(.172,7,.6),ma,0,.14);add(h,PR(.15,.18,.16,7,true),ma,0,.08);add(h,BX(.36,.02,.36),dkA,0,.24,0,0,Math.PI/4,0,.8,1,.8);
    if(set==='merc'){add(h,DM(.18,6,.42),dkA,0,.17);add(h,BX(.02,.12,.03),dkA,0,.14,.17);}
    if(set==='guard'){add(h,DM(.18,6,.42),dkA,0,.18);add(h,PR(.3,.3,.02,8),dkA,0,.2);}
    if(set==='exec'){add(h,CN(.2,.4,6),M('cloth',0x141012,.02),0,.33,0,0,Math.PI/6);add(h,PR(.18,.2,.28,6,true),M('cloth',0x141012,.02),0,.24);
      add(h,BX(.04,.02,.03),M('bone',0xff4a2a,.9),-.05,.16,.17);add(h,BX(.04,.02,.03),M('bone',0xff4a2a,.9),.05,.16,.17);}}
  else if(cls==='leather'){add(h,DM(.162,6,.46),ma,0,.16,0,0,Math.PI/6);add(h,PR(.17,.17,.03,6),mc,0,.2,0,0,Math.PI/6);add(st.neck,PR(.1,.11,.08,6),mb,0,.06);
    if(set==='hunter'){add(h,EX([[0,0],[.03,.12],[.01,.28],[-.02,.12]],.01),M('cloth',0x8a8070,.03),.14,.26,-.05,0,0,-.5);}
    if(set==='thief')add(h,BX(.24,.09,.06),mb,0,.08,.11);
    if(set==='emberp')add(h,PR(.168,.168,.02,6),M('cloth',0xff7a30,.9),0,.17,0,0,Math.PI/6);}
  else{// cloth
    if(set==='pilgrim'){add(h,PR(.32,.32,.025,8),ma,0,.26);add(h,PR(.13,.16,.14,7),ma,0,.39);add(h,PR(.162,.162,.03,7),mc,0,.29);}
    else if(set==='ashpriest'){add(h,CN(.19,.58,6),ma,0,.45,-.02,-.1,Math.PI/6);add(h,PR(.18,.21,.2,6,true),ma,0,.22,-.02);add(h,BX(.03,.36,.02),mc,0,.42,.13,-.25);}
    else if(set==='rags'){for(let i=0;i<4;i++)add(h,PR(.15-i*.005,.15,.03,6,true),M('cloth',shadeHex(A.c,1-.08*i),.03),0,.24-i*.045,0,(i%2?.18:-.15),0,(i%2?.1:-.12));}
    else{// hollow and default: a hood gone ragged at the rim
      add(h,CN(.2,.3,6),ma,0,.31,-.05,-.32,Math.PI/6);add(h,PR(.19,.21,.16,6,true),ma,0,.2,-.04);
      for(let i=0;i<5;i++){const a=Math.PI*.35+i*Math.PI*.3/4*1.5;add(h,TAT(.09,.12,2,i+2),ma,Math.cos(a)*.19,.06,-Math.abs(Math.sin(a))*.18,0,-a+Math.PI/2,0);}}}
  return face;}
// ---- body armour (torso, hips, arms) ----
function bodyPiece(st,M,set,A){const t=st.torso,hp=st.hips,cls=A.cls,met=cls==='plate'||cls==='chain';
  const ma=M(met?'metal':'cloth',A.a,.05),mb=M('cloth',A.b,.03),mc=M(cls==='plate'?'metal':'cloth',A.c,.06),dkA=M(met?'metal':'cloth',shadeHex(A.a,.55),.03),edge=M(met?'metal':'cloth',shadeHex(A.a,1.3),.05);
  const glove=M('cloth',0x2a2018,.02),rope=M('cloth',0x6a5638,.03),sk=M('cloth',SKIN,.03);
  const shell=(m,sx=1,sz=.8)=>add(t,LT(TORSO,6),m,0,0,0,0,Math.PI/6,0,sx,1,sz);
  const sleeves=(u,f,hd)=>{for(const a of[st.armL,st.armR]){add(a.sh,IC(.062),u);add(a.sh,PR(.062,.052,.27,6),u);add(a.el,PR(.054,.046,.26,6),f);add(a.hand,BX(.065,.085,.055),hd,0,-.04);}};
  if(cls==='plate'){shell(ma,1.02,.84);add(t,BX(.025,.34,.035),edge,0,.3,.19);add(t,LT([[.08,.5],[.15,.53],[.14,.6],[.09,.62]],6),dkA,0,0,0,0,Math.PI/6);
    for(let i=0;i<3;i++)add(hp,PR(.21+i*.02,.23+i*.02,.07,6,true),i%2?dkA:ma,0,.06-i*.065,0,0,Math.PI/6,0,1,1,.82);
    const pauld=(s,a)=>{const pd=new THREE.Group();pd.position.set(s*.26,.47,0);pd.rotation.z=-s*.35;t.add(pd);add(pd,DM(.15,6,.5),ma);add(pd,PR(.152,.162,.05,6,true),dkA,0,0);add(pd,PR(.16,.17,.05,6,true),ma,0,-.05);add(pd,PR(.167,.177,.045,6,true),dkA,0,-.1);
      if(set==='blackiron')for(let i=0;i<3;i++)add(pd,CN(.025,.14,4),M('bone',0x2a2420,.02),Math.cos(i*2.1)*.08,.1,Math.sin(i*2.1)*.08,0,0,-s*.3);};
    if(set!=='wander')pauld(-1),pauld(1);else{pauld(-1);add(t,TAT(.5,.75,5,4),mb,0,.55,-.2,.08);}
    for(const a of[st.armL,st.armR]){add(a.sh,PR(.06,.054,.24,6),ma,0,-.04);add(a.el,PR(.056,.05,.2,6),ma);add(a.el,LT([[.05,-.15],[.075,-.22],[.07,-.25]],6),edge);add(a.hand,BX(.075,.09,.065),dkA,0,-.04);add(a.el,DM(.06,6,.5),edge,0,.01,0,Math.PI,0,0);}
    if(set==='knight'){add(hp,TAT(.2,.5,3,5),mb,0,.05,.2);add(hp,TAT(.2,.5,3,6),mb,0,.05,-.2);add(hp,PR(.21,.21,.03,6),mc,0,.08,0,0,Math.PI/6,0,1,1,.82);}
    if(set==='grave'){add(t,TAT(.55,.95,6,7),mb,0,.56,-.21,.06);add(t,PR(.16,.22,.12,6,true),mb,0,.62);}
    if(set==='blackiron')add(t,BX(.32,.04,.04),M('bone',0x2a2420,.02),0,.42,.18);}
  else if(cls==='chain'){shell(ma,1,.82);add(hp,PR(.2,.28,.42,7,true),ma,0,.08,0,0,0,0,1,1,.85);add(hp,PR(.205,.205,.04,7),mc,0,.08,0,0,0,0,1,1,.85);
    const tab=set==='exec'?M('cloth',0x241a16,.02):mb;add(t,TAT(.28,.9,4,2),tab,0,.5,.2,0.02);add(t,TAT(.28,.9,4,3),tab,0,.5,-.2,-.02);
    add(t,PR(.12,.14,.06,6),dkA,0,.59);sleeves(ma,ma,glove);
    if(set==='merc')add(t,BX(.07,.7,.03),mb,0,.28,.2,0,0,.75);
    if(set==='guard')add(t,BX(.1,.1,.02),mc,0,.36,.215,0,0,Math.PI/4);
    if(set==='exec')for(const a of[st.armL,st.armR])add(a.sh,BX(.13,.06,.13),M('metal',0x2a2a2e,.03),0,.02);}
  else if(cls==='leather'){shell(ma,1,.82);add(hp,PR(.2,.25,.2,6,true),mb,0,.07,0,0,Math.PI/6,0,1,1,.82);add(hp,PR(.205,.205,.035,6),mc,0,.08,0,0,Math.PI/6,0,1,1,.82);
    add(t,BX(.045,.6,.02),mc,0,.28,.19,0,0,.62);add(t,BX(.045,.6,.02),mc,0,.28,-.19,0,0,-.62);
    for(const s of[-1,1])add(t,DM(.115,5,.5),mb,s*.25,.46,0,0,0,-s*.4);add(t,PR(.11,.13,.06,6),mb,0,.6);
    sleeves(ma,ma,glove);for(const a of[st.armL,st.armR])add(a.el,PR(.058,.054,.14,6),mc,0,-.08);
    if(set==='hunter')add(t,PR(.16,.25,.12,7,true),M('cloth',0x8a7a60,.03),0,.6);
    if(set==='thief')add(t,TAT(.36,.55,4,8),M('cloth',0x1a1618,.02),0,.58,-.2,.1);
    if(set==='emberp')for(let i=0;i<4;i++)add(t,BX(.12,.012,.02),M('cloth',0xff7a30,1),0,.12+i*.09,.18);}
  else{// cloth
    shell(ma,1,.8);add(t,PR(.2,.21,.035,6),M('cloth',0x6a5638,.03),0,.06,0,0,Math.PI/6,0,1,1,.8);
    const long=set==='ashpriest'||set==='pilgrim';
    if(set==='hollow'||set==='rags'){add(hp,PR(.2,.27,.3,6,true),ma,0,.07,0,0,Math.PI/6,0,1,1,.85);for(let i=0;i<6;i++){const a=i/6*6.283;add(hp,TAT(.17,.22,2,i+3),ma,Math.sin(a)*.26,-.2,Math.cos(a)*.22,0,a,0);}
      for(const a of[st.armL,st.armR]){add(a.sh,IC(.05),sk);add(a.sh,PR(.07,.07,.13,5,true),ma,0,.02);add(a.sh,PR(.045,.038,.27,5),sk);add(a.el,PR(.038,.032,.26,5),sk);
        for(let i=0;i<3;i++)add(a.el,PR(.042,.042,.03,5,true),M('cloth',0x8a7a60,.03),0,-.08-i*.045,0,.15*(i%2?1:-1));add(a.hand,BX(.06,.08,.05),M('cloth',SKIND,.02),0,-.04);}
      if(set==='hollow'){const pd=new THREE.Group();pd.position.set(-.25,.47,0);pd.rotation.z=.4;t.add(pd);const rust=M('metal',0x5a3a26,.02);add(pd,DM(.14,5,.5),rust);add(pd,PR(.15,.16,.05,5,true),M('metal',0x3a2a20,.02));
        add(t,BX(.06,.7,.02),rope,0,.26,.19,0,0,-.7);}}
    else{add(hp,PR(.2,long?.34:.27,long?.72:.4,6,true),ma,0,.07,0,0,Math.PI/6,0,1,1,.85);
      for(const a of[st.armL,st.armR]){add(a.sh,IC(.062),ma);add(a.sh,PR(.062,.07,.27,6),ma);add(a.el,PR(.07,.1,.24,6,true),ma);add(a.el,PR(.038,.032,.24,5),sk);add(a.hand,BX(.06,.08,.05),M('cloth',SKIND,.02),0,-.04);}
      if(set==='pilgrim')add(t,PR(.2,.33,.26,7,true),mb,0,.6);
      if(set==='ashpriest'){for(const s of[-1,1])add(t,BX(.06,.95,.02),mc,s*.08,.3,.2);add(t,PR(.13,.15,.07,6),mb,0,.6);}}}}
// ---- legs ----
function legPiece(st,M,set,A){const cls=A.cls,met=cls==='plate'||cls==='chain';const ma=M(met?'metal':'cloth',A.a,.05),mb=M('cloth',A.b,.03),mc=M(cls==='plate'?'metal':'cloth',A.c,.06),dkA=M(met?'metal':'cloth',shadeHex(A.a,.55),.03),edge=M(met?'metal':'cloth',shadeHex(A.a,1.3),.05);
  const boot=M('cloth',0x2a1e16,.02),sk=M('cloth',SKIN,.03),wrap=M('cloth',0x7a6a52,.03);
  for(const L of[st.legL,st.legR]){
    if(cls==='plate'){add(L.hp,PR(.085,.07,.4,6),ma);add(L.kn,DM(.07,6,.5),edge,0,.01,.03,Math.PI/2.2,0,0);add(L.kn,PR(.068,.054,.33,6),ma);add(L.kn,BX(.016,.3,.02),edge,0,-.16,.06);
      add(L.an,BX(.1,.06,.2),dkA,0,-.01,.05);add(L.an,BX(.08,.04,.08),ma,0,.02,.12);}
    else if(cls==='chain'){add(L.hp,PR(.082,.066,.42,6),ma);add(L.kn,IC(.06),dkA);add(L.kn,PR(.064,.05,.2,6),ma);add(L.kn,PR(.07,.065,.18,6),boot,0,-.18);add(L.an,BX(.09,.06,.2),boot,0,-.01,.05);}
    else if(cls==='leather'){add(L.hp,PR(.08,.064,.42,6),mb);add(L.kn,IC(.058),mb);add(L.kn,PR(.06,.05,.12,6),mb);add(L.kn,PR(.072,.066,.25,6),ma,0,-.11);add(L.kn,PR(.076,.076,.03,6),mc,0,-.1);add(L.an,BX(.09,.06,.2),ma,0,-.01,.05);}
    else{if(set==='hollow'||set==='rags'){add(L.hp,PR(.075,.06,.22,5),ma);add(L.hp,PR(.06,.048,.42,5),sk);add(L.kn,PR(.046,.036,.36,5),sk);
        for(let i=0;i<4;i++)add(L.kn,PR(.05,.05,.035,5,true),wrap,0,-.1-i*.055,0,.12*(i%2?1:-1));add(L.an,BX(.085,.05,.18),wrap,0,-.02,.05);}
      else{add(L.hp,PR(.08,.066,.42,6),ma);add(L.kn,PR(.064,.05,.34,6),ma);for(let i=0;i<3;i++)add(L.kn,PR(.056,.054,.03,6,true),mc,0,-.18-i*.05);add(L.an,BX(.085,.05,.19),boot,0,-.02,.05);}}}}
// ---- sets built with the low-poly kit (/home/claude/lpk, see sets/*.json): slot -> pivot -> material -> int16 triangles (x2000) ----
const FSETS=window.__FSETS||{};
const FMAT={skin:[0x75665a,.03],skinD:[0x3a3028,.02],cloth:[0x6a5a48,.03],clothD:[0x4a3e32,.03],rope:[0x8a7048,.03],strap:[0x4a3624,.02],rust:[0x6a3a22,.03,'metal'],rustD:[0x4a2816,.03,'metal'],rustL:[0x8a5a36,.04,'metal'],wrap:[0x9a8a72,.03],wrapD:[0x5e5244,.02],ember:[0xff8a40,1.2]};
const fgeo={};
// material names in set files: a/aD/aL (main), b/bD (cloth), c (trim) come from the set's palette; the rest are fixed
function setCol(set,m){const MM=FSETS[set]&&FSETS[set]._mats;if(MM&&MM[m])return MM[m];const A=ARMOR[set]||{},met=A.cls==='plate'||A.cls==='chain',sh=(h,f)=>new THREE.Color(h).multiplyScalar(f).getHex();
  switch(m){case 'a':return[A.a,.04,met?'metal':'cloth'];case 'aD':return[sh(A.a,.55),.03,met?'metal':'cloth'];case 'aL':return[sh(A.a,1.3),.05,met?'metal':'cloth'];
    case 'b':return[A.b,.03];case 'bD':return[sh(A.b,.55),.02];case 'c':return[A.c,.05,A.cls==='plate'?'metal':'cloth'];case 'dk':return[0x241a14,.02];
    case 'bone':return[0x2a2420,.02];case 'glow':return[0xff7a30,1.1];}
  return FMAT[m]||[0xff00ff,0];}
function fGeo(key,b64){if(fgeo[key])return fgeo[key];const bin=atob(b64),n=bin.length/2,a=new Float32Array(n);const dv=new DataView(new ArrayBuffer(bin.length));for(let i=0;i<bin.length;i++)dv.setUint8(i,bin.charCodeAt(i));
  for(let i=0;i<n;i++)a[i]=dv.getInt16(i*2,true)/2000;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));g.computeVertexNormals();return fgeo[key]=g;}
// proportions: a smaller head, longer arms and legs than the old rig (models were made for the old lengths, so stretch them)
const PROP={up:.31,fore:.3,thigh:.48,shin:.44,lift:.14,head:.74};
const PSC={sh:[1,PROP.up/.27,1],el:[1,PROP.fore/.27,1],hp:[1,PROP.thigh/.42,1],kn:[1,PROP.shin/.36,1],head:[PROP.head,PROP.head,PROP.head]};
// voxel sets: positions int16 (x2000) + one rgb per vertex; flat-lit, optional ink outline
const VMAT=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:1,specular:0});if(window.__xrayMark)__xrayMark(VMAT);else setTimeout(()=>window.__xrayMark&&__xrayMark(VMAT),0);VMAT.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=vColor*0.32;');};
const OMAT=new THREE.ShaderMaterial({side:THREE.BackSide,vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*0.016,1.0);}',fragmentShader:'void main(){gl_FragColor=vec4(0.04,0.03,0.03,1.0);}'});
function vGeo(key,d){if(fgeo[key])return fgeo[key];const pb=atob(d.p),cb=atob(d.c);const n=pb.length/2,a=new Float32Array(n),c=new Float32Array(n);
  for(let i=0;i<n;i++){let v=pb.charCodeAt(i*2)|(pb.charCodeAt(i*2+1)<<8);if(v>32767)v-=65536;a[i]=v/2000;c[i]=cb.charCodeAt(i)/255;}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));g.computeVertexNormals();return fgeo[key]=g;}
// outline hull: same triangles, normals averaged per corner so the shell swells evenly
function hullGeo(key,g){key+='#h';if(fgeo[key])return fgeo[key];const p=g.attributes.position.array,n=g.attributes.normal.array,acc=new Map(),k=i=>Math.round(p[i]*500)+','+Math.round(p[i+1]*500)+','+Math.round(p[i+2]*500);
  for(let i=0;i<p.length;i+=3){const K=k(i);const a=acc.get(K)||[0,0,0];a[0]+=n[i];a[1]+=n[i+1];a[2]+=n[i+2];acc.set(K,a);}
  const N=new Float32Array(p.length);for(let i=0;i<p.length;i+=3){const a=acc.get(k(i)),l=Math.hypot(...a)||1;N[i]=a[0]/l;N[i+1]=a[1]/l;N[i+2]=a[2]/l;}
  const h=new THREE.BufferGeometry();h.setAttribute('position',g.attributes.position);h.setAttribute('normal',new THREE.BufferAttribute(N,3));return fgeo[key]=h;}
function fPiece(st,M,set,slot){const S=FSETS[set]&&FSETS[set][slot];if(!S)return false;
  if(FSETS[set]._vox){const P0={hips:st.hips,torso:st.torso,head:st.head,shR:st.armR.sh,elR:st.armR.el,handR:st.armR.hand,shL:st.armL.sh,elL:st.armL.el,handL:st.armL.hand,hpR:st.legR.hp,knR:st.legR.kn,anR:st.legR.an,hpL:st.legL.hp,knL:st.legL.kn,anL:st.legL.an};
    for(const pv in S){const par=P0[pv];if(!par)continue;const g=vGeo(set+slot+pv,S[pv]);const vm=new THREE.Mesh(g,VMAT);vm.userData.lps=1;vm.castShadow=true;vm.receiveShadow=false;par.add(vm);if(FSETS[set]._outline)par.add(new THREE.Mesh(hullGeo(set+slot+pv,g),OMAT));}
    return true;}
  const P={hips:st.hips,torso:st.torso,head:st.head,shR:st.armR.sh,elR:st.armR.el,handR:st.armR.hand,shL:st.armL.sh,elL:st.armL.el,handL:st.armL.hand,hpR:st.legR.hp,knR:st.legR.kn,anR:st.legR.an,hpL:st.legL.hp,knL:st.legL.kn,anL:st.legL.an};
  // the Forma rig's left/right follow the game's +x / -x, which is the rig's armR / armL
  for(const pv in S){const par=P[pv];if(!par)continue;const k=FSETS[set]._v===2?null:PSC[pv.replace(/[RL]$/,'')];
    for(const m in S[pv]){const c=setCol(set,m);const me=new THREE.Mesh(fGeo(set+slot+pv+m,S[pv][m]),M(c[2]||'cloth',c[0],c[1]));if(k)me.scale.set(...k);par.add(me);}}
  return true;}
// ---- weapons: blade along +y from the grip, flat in x, thin in z ----
function weaponMesh(wr,id,M,wi){const W=WEAPONS[id];if(!W)return;for(const c of[...wr.children])if(c.isMesh)wr.remove(c);
  const steel=M('metal',0xa8aca8,.08),rust=M('metal',0x6a4a34,.03),dark=M('metal',0x34302c,.02),grip=M('cloth',0x2a1c14,.02),wood=M('wood',0x4a3424,.02),brass=M('metal',0x7a6232,.05);
  const blade=id==='rustsword'||id==='chipped'?rust:steel;let tip=1,mid=.5;
  const swordB=(L,w,notch,broken)=>{const p=[[-w,0],[w,0]];const n=5;for(let i=1;i<=n;i++){const y=L*.86*i/n;p.splice(p.length-1-0,0);}
    const R=[];R.push([-w,0]);for(let i=1;i<=5;i++){const y=L*.84*i/5;R.push([-w*(notch&&i%2?.7:1)*(1-.12*i/5),y]);}
    if(broken){R.push([-w*.7,L*.9]);R.push([w*.2,L*.97]);R.push([w*.8,L*.86]);}else R.push([0,L]);
    for(let i=5;i>=1;i--){const y=L*.84*i/5;R.push([w*(notch&&!(i%2)?.68:1)*(1-.12*i/5),y]);}R.push([w,0]);return EX(R,.014);};
  switch(W.cat){
    case 'sword':{const L=id==='knightsword'?.95:id==='rustsword'?.74:.85,w=id==='knightsword'?.038:.032;
      add(wr,PR(.018,.016,.22,5),grip,0,.2);add(wr,IC(.032),id==='knightsword'?brass:dark,0,-.03);
      add(wr,BX(id==='knightsword'?.36:.26,.03,.035),id==='knightsword'?brass:dark,0,.13);if(id==='knightsword')for(const s of[-1,1])add(wr,CN(.02,.05,4),brass,s*.19,.13,0,0,0,s*Math.PI/2);
      add(wr,swordB(L,w,id==='chipped',id==='rustsword'),blade,0,.14);add(wr,BX(.008,L*.7,.018),M('metal',0x6a6e6a,.03),0,.14+L*.38);tip=.14+L;mid=.14+L*.5;break;}
    case 'dagger':{const L=id==='stiletto'?.42:.36;add(wr,PR(.016,.014,.12,5),grip,0,.11);add(wr,BX(.14,.025,.03),dark,0,.07);
      add(wr,id==='stiletto'?EX([[-.012,0],[.012,0],[0,L]],.016):EX([[-.026,0],[.026,0],[.022,L*.7],[0,L],[-.018,L*.6]],.012),steel,0,.08);tip=.08+L;mid=.08+L*.5;break;}
    case 'great':{const L=1.2,w=id==='execgs'?.085:.06;add(wr,PR(.022,.02,.34,5),grip,0,.14);add(wr,IC(.04),dark,0,-.22);add(wr,BX(.44,.05,.06),dark,0,.15);
      add(wr,id==='execgs'?EX([[-w,0],[w,0],[w*1.1,L*.9],[w*.9,L],[-w*.9,L],[-w*1.1,L*.9]],.018):swordB(L,w,false,false),id==='execgs'?M('metal',0x5a5a58,.03):steel,0,.18);
      if(id==='execgs')add(wr,BX(.04,.04,.03),dark,0,.18+L*.85);tip=.18+L;mid=.18+L*.5;break;}
    case 'spear':{add(wr,PR(.02,.022,1.9,5),wood,0,1.28);add(wr,PR(.03,.03,.06,5),dark,0,1.32);
      add(wr,EX([[-.035,0],[.035,0],[.04,.12],[0,.32],[-.04,.12]],.014),steel,0,1.3);if(id==='hookspear')add(wr,EX([[0,0],[.12,.04],[.15,.12],[.11,.05],[0,.04]],.014),steel,.02,1.26);
      add(wr,CN(.025,.08,4),dark,0,-.6,0,Math.PI);tip=1.6;mid=1;break;}
    case 'curved':{add(wr,PR(.017,.015,.18,5),grip,0,.1);add(wr,PR(.05,.05,.02,6),brass,0,.11);
      const p=[[-.025,0],[-.04,.2],[-.045,.42],[-.02,.62],[.04,.8],[.06,.84],[.05,.72],[.03,.55],[.03,.32],[.025,0]];add(wr,EX(p,.012),steel,0,.11);tip=.94;mid=.55;break;}
    case 'hammer':{const big=id==='greatmaul',axe=id==='handaxe',L=big?1.05:axe?.62:.85;add(wr,PR(.022,.024,L,5),wood,0,L-.15);
      if(axe){add(wr,EX([[0,-.08],[.2,-.15],[.25,-.04],[.26,.04],[.2,.15],[0,.08]],.025),M('metal',0x6a6a66,.04),.02,L-.22,0,0,-Math.PI/2,0);add(wr,BX(.06,.12,.06),dark,0,L-.22);}
      else{const hs=big?.38:.28;add(wr,BX(hs*.55,hs*.55,hs),dark,0,L-.18);add(wr,BX(hs*.6,.03,hs*1.05),M('metal',0x5a5e60,.04),0,L-.18+hs*.2);
        if(!big)add(wr,CN(.03,.12,4),dark,0,L-.18,-hs*.6,-Math.PI/2);else for(const s of[-1,1])add(wr,BX(hs*.62,hs*.62,.03),M('metal',0x5a5e60,.04),0,L-.18,s*hs*.5);}
      tip=L-.1;mid=L*.6;break;}}
  const VW=FSETS._vweapons&&FSETS._vweapons[id];
  if(VW){for(const c of[...wr.children])if(c.isMesh)wr.remove(c);wr.scale.setScalar(/great|hammer/.test(W.cat)?1.6:1);{const vm=new THREE.Mesh(vGeo('vw'+id,VW),VMAT);vm.userData.lps=1;vm.castShadow=true;wr.add(vm);}if(wi&&wi.tip)wi.tip.position.set(0,VW.tip||1.4,0);if(wi&&wi.mid)wi.mid.position.set(0,VW.mid||.8,0);return;}
  const WD=FSETS._weapons&&FSETS._weapons[id];
  if(WD){for(const c of[...wr.children])if(c.isMesh)wr.remove(c);const rusty=id==='rustsword'||id==='chipped';
    const WC={bl:rusty?[0x6a4a34,.03,'metal']:[0xa8aca8,.08,'metal'],gr:[0x2a1c14,.02],dk:[0x34302c,.02,'metal'],br:[0x7a6232,.05,'metal'],wd:[0x4a3424,.02],dkb:[0x5a5a58,.03,'metal']};
    for(const m in WD){const c=WC[m]||[0xff00ff,0];wr.add(new THREE.Mesh(fGeo('w'+id+m,WD[m]),M(c[2]||'cloth',c[0],c[1])));}}
  if(wi&&wi.tip)wi.tip.position.set(0,tip,0);if(wi&&wi.mid)wi.mid.position.set(0,mid,0);}
// ---- hook into the hero builder: keep the rig, replace every mesh ----
window.GEARLP=true;
const _sq=new THREE.Quaternion(),_sv=new THREE.Vector3();
function shieldFace(c){const sg=c._shg;if(!sg)return;const el=c.armL.el;
  // outward = the torso's -x; bring it into the forearm frame, drop the along-arm part, turn the shield about the forearm axis to face it
  c.torso.updateMatrixWorld(true);el.updateMatrixWorld(true);_sv.set(-1,0,0).transformDirection(c.torso.matrixWorld);
  el.getWorldQuaternion(_sq);_sv.applyQuaternion(_sq.invert());_sv.y=0;if(_sv.lengthSq()<1e-6)return;_sv.normalize();
  sg.rotation.set(0,Math.atan2(_sv.z,-_sv.x),0);}
// ---- MC-style animation layer (rig stiff:1): one-piece limbs, the weapon rides in the right hand ----
const ONEH={sword:1,dagger:1,curved:1};
// two-handed weapons rest low at the right hip, blade trailing back-down, off-hand free
const MCB={great:{h:[.3,-.88,-.3],b:[.35,-.35,-.87],l:[-.15,-.9,.35]}};MCB.hammer=MCB.great;
const MCST={
  sword:{idle:KP({gx:.3,gy:-.12,gz:.2,rx:1.05,ry:-.15,rz:0,tw:.1,lean:.04,dip:-.03,stance:.35,spread:.1}),run:KP({gx:.3,gy:-.1,gz:.12,rx:1.25,ry:-.2,rz:0,lean:.08}),
    guard:KP({gx:.24,gy:.05,gz:.32,rx:.85,ry:-.1,rz:0,tw:.18,lean:.1,dip:-.07,stance:.6,spread:.15})},
  great:{idle:KP({gx:.16,gy:-.02,gz:.34,rx:2.15,ry:-.45,rz:0,tw:.2,lean:.06,dip:-.05,stance:.5,spread:.15}),run:KP({gx:.2,gy:-.06,gz:.22,rx:2.35,ry:-.5,rz:0,tw:.15,lean:.14}),
    guard:KP({gx:.12,gy:.12,gz:.34,rx:1.0,ry:-.15,rz:0,tw:.22,lean:.12,dip:-.1,stance:.65,spread:.18})},
  hammer:null};
MCST.dagger=MCST.sword;MCST.curved=MCST.sword;MCST.hammer=MCST.great;
const _ma=new THREE.Vector3(),_mb=new THREE.Euler(),_mq=new THREE.Quaternion(),_mT=new THREE.Vector3();
const _mY=new THREE.Vector3(0,1,0),_mD=new THREE.Vector3();
// MC gait, ground-locked: each foot travels back at exactly the body's ground speed while planted (stance 55%),
// then whips forward (swing); stance 40% so there is a flight phase. Stride and cadence follow the measured speed, so feet never skate; the planted leg sets the body height.
const MST=.4;function mcFoot(u,X){const st=MST;if(u<st)return X*(1-2*u/st);const k=(u-st)/(1-st),e=k*k*(3-2*k);return -X+2*X*e;}
function mcGait(c,P,dt){const LL=(P.thigh||.366)+(P.shin||.336);
  let v=c._vt;if(v==null){const g=c.g.position;if(c._lp&&dt>0){const d=Math.hypot(g.x-c._lp.x,g.z-c._lp.z)/dt;c._v=(c._v||0)+((d<12?d:0)-(c._v||0))*Math.min(1,dt*12);}c._lp={x:g.x,z:g.z};v=c._v||0;}
  const w=Math.min(1,v/1.2)*Math.min(1,(c.blend||0)*1.5+.0001)*(c.pose&&c.poseW>0?1-c.poseW:1);
  const X=Math.min(.42,.12+v*.085),f=v>.05?MST*v/(2*X):0;c._mph=((c._mph||0)+dt*f)%1;
  const uR=c._mph,uL=(c._mph+.5)%1,xR=mcFoot(uR,X),xL=mcFoot(uL,X);
  const tR=-Math.asin(xR/LL),tL=-Math.asin(xL/LL);                    // rotation.x: negative = leg forward
  const R=c.legR.hp.rotation,Lr=c.legL.hp.rotation;
  R.x=R.x*(1-w)+tR*w;Lr.x=Lr.x*(1-w)+tL*w;R.z*=1-w;Lr.z*=1-w;R.y*=1-w;Lr.y*=1-w;
  for(const q of[c.legL,c.legR]){q.an.rotation.x*=1-w;q.an.rotation.z*=1-w;}
  // running bounce: the planted leg "compresses" (body dips) mid-stance and throws the body up into the flight phase
  const ph2=(c._mph*2)%1,ride=w*(ph2<MST?-.02*Math.sin(Math.PI*ph2/MST):.025*Math.sin(Math.PI*(ph2-MST)/(1-MST)))+(1-w)*(Math.min(LL*Math.cos(R.x),LL*Math.cos(Lr.x))-LL),push=0;
  c.hips.position.y=.88+P.lift+ride+push+(c.pose&&c.poseW>0?Math.max(-.03,(c.pose.dip||0))*c.poseW*.5:0);
  c.hips.position.x*=1-w;c.hips.rotation.z*=1-w*.7;c.hips.rotation.y=c.hips.rotation.y*(1-w)+w*.05*(xR/X);
  c.torso.rotation.x=c.torso.rotation.x*(1-w)+w*(.05+.02*Math.sin(Math.PI*2*ph2));c.torso.rotation.z*=1-w*.6;c.torso.rotation.y-=w*.04*(xR/X);
  c._sw=w*(-xR/X);c._gw=w;}
function mcArms(c,P,mv,dt=.016){const R=c.armR,L=c.armR.el.position.length()+c.armR.hand.position.length();
  const oh=ONEH[c.cat]&&!c.sword2;
  if(c._mc||oh||(MCB[c.cat]&&!(c.pose&&c.poseW>.01&&!c._grd))){// authored MC swing (or the procedural one-handed stance): arm directions + blade direction, the weapon rides in the hand
    let m=c._mc;
    if(!m&&c.pose&&c.poseW>.01&&!c._grd){// an un-authored one-handed pose (dagger/curved combos, arts, hurt): read the grip and blade out of the KP pose
      _mD.subVectors(_RH,R.sh.position);_mT.set(0,1,0).applyQuaternion(c.sword.quaternion);const tw=c.pose.tw||0;
      m={h:[_mD.x,_mD.y,_mD.z],b:[_mT.x,_mT.y,_mT.z],l:[-.25-Math.max(0,-tw)*.3,-.85+Math.abs(tw)*.25,.25-tw*.7]};}
    if(!m&&!oh&&MCB[c.cat]){const B=MCB[c.cat],b=c._gw||0,sw=(c._sw||0);m={h:[B.h[0],B.h[1],B.h[2]+sw*.15],b:B.b,l:[B.l[0],B.l[1],B.l[2]-sw*.95],free:1};}
    if(!m){const b=c._gw||0,sw=(c._sw||0);m={h:[.2,-.92,.32+sw*.25],b:[0,.45,.9],l:[-.15-.05*b,-.92,.2-sw*.95]};}
    // low-pass the arm/blade directions so clip starts, combo chains and stance changes never snap
    {const R=c._snap?30:18,k=1-Math.exp(-dt*R),S=c._mcs||(c._mcs={h:[...m.h],b:[...m.b],l:[...m.l]});
     const f=(a,t)=>{for(let i=0;i<3;i++)a[i]+=(t[i]-a[i])*k;const n=Math.hypot(a[0],a[1],a[2])||1;for(let i=0;i<3;i++)a[i]/=n;};
     const nt=v=>{const n=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/n,v[1]/n,v[2]/n];};
     f(S.h,nt(m.h));f(S.b,nt(m.b));f(S.l,nt(m.l));m={...m,h:S.h,b:S.b,l:S.l};}
    c.armL.__L=c.armL;_mD.set(m.h[0],m.h[1],m.h[2]).normalize();_ma.copy(R.sh.position).addScaledVector(_mD,L);ikStiff(R,_ma,_POLE_R);
    _mD.set(m.b[0],m.b[1],m.b[2]).normalize();c.sword.quaternion.setFromUnitVectors(_mY,_mD);
    c.sword.position.copy(_ma).sub(_mT.set(0,.04,0).applyQuaternion(c.sword.quaternion));c.sword.updateMatrix();
    if(P.lh>0||(c.pose&&c.pose.lh>0)){_mT.set(0,.74,.32).lerp(_MOUTH.set(-.02,.66,.2),0);const q=c.pose&&c.pose.lh||P.lh;_ma.set(-.3,-.6,.5).normalize().multiplyScalar(L).add(c.armL.sh.position).lerp(_mT,Math.min(1,q*c.poseW));ikStiff(c.armL,_ma,_POLE_L);}
    else if(!oh&&!c.sword2&&!m.free){_mT.set(0,c.wi.lh,0).applyMatrix4(c.sword.matrix);ikStiff(c.armL,_mT,_POLE_L);}
    else{_mD.set(m.l[0],m.l[1],m.l[2]).normalize();_mT.copy(c.armL.sh.position).addScaledVector(_mD,L);ikStiff(c.armL,_mT,_POLE_L);}
  }else{
  ikStiff(R,_RH,_POLE_R);_ma.subVectors(_RH,R.sh.position).normalize().multiplyScalar(L).add(R.sh.position).sub(_RH);
  c.sword.position.add(_ma);c.sword.updateMatrix();
  if(c.sword2){_mT.set(0,.04,0).applyMatrix4(c.sword2.matrix);ikStiff(c.armL,_mT,_POLE_L);
    _ma.subVectors(_mT,c.armL.sh.position).normalize().multiplyScalar(L).add(c.armL.sh.position).sub(_mT);c.sword2.position.add(_ma);c.sword2.updateMatrix();}
  else{_mT.set(0,c.wi.lh,0).applyMatrix4(c.sword.matrix);ikStiff(c.armL,_mT,_POLE_L);}}
  for(const q of[c.legL,c.legR])q.kn.rotation.set(0,0,0);}
// MC-style one-piece limb: aim the straight arm at the grip instead of bending the elbow
const _sa=new THREE.Vector3(),_sb=new THREE.Vector3(),_sc=new THREE.Vector3(),_sm=new THREE.Matrix4();
function ikStiff(arm,T,pole){const y=_sa.subVectors(T,arm.sh.position);if(y.lengthSq()<1e-6)return;y.normalize().negate();
  const z=_sb.copy(pole).negate().addScaledVector(y,-_sb.copy(pole).negate().dot(y));if(z.lengthSq()<1e-6)z.set(0,0,1);z.normalize();
  const x=_sc.crossVectors(y,z).normalize();_sm.makeBasis(x,y,z);arm.sh.quaternion.setFromRotationMatrix(_sm);arm.el.rotation.set(0,0,0);}
const _bh=buildHero;
buildHero=function(eq,O={}){const st=_bh(eq,O);if(!window.LOWPOLY)return st;
  const strip=n=>{for(const c of[...n.children]){if(c.isMesh)n.remove(c);else strip(c);}};strip(st.hips);
  st.neck=st.head.parent;const M=st.M;
  const RG=(eq.body&&FSETS[eq.body.set]&&FSETS[eq.body.set]._rig)||(FSETS.bare&&FSETS.bare._rig),P=st._P=RG?Object.assign({},PROP,RG):PROP;
  for(const a of[st.armL,st.armR]){a.el.position.y=-P.up;a.hand.position.y=-P.fore;}
  for(const L of[st.legL,st.legR]){L.kn.position.y=-P.thigh;L.an.position.y=-P.shin;}
  if(RG){st.armR.sh.position.set(RG.sh[0],RG.sh[1],0);st.armL.sh.position.set(-RG.sh[0],RG.sh[1],0);
    st.legR.hp.position.set(RG.hip,-.04,0);st.legL.hp.position.set(-RG.hip,-.04,0);st.neck.position.y=RG.neck;st.torso.position.y=.05;}
  if(!st._propA){st._propA=1;const a0=st.anim;st.anim=function(dt,mv,t){const P=this._P||PROP;
    if(!P.stiff){a0.call(this,dt,mv,t);this.hips.position.y+=P.lift;if(this.wi&&this.wi.one&&/great|hammer/.test(this.cat)){_LH.set(-.58,.06,.1);if(!(this.pose&&this.poseW>.3)){this.hips.rotation.y*=.35;this.hips.rotation.z*=.35;this.torso.rotation.y*=.35;this.torso.rotation.z*=.35;}}
      ik(this.armR,this.armR.sh.position,_RH,_POLE_R,P.up,P.fore);ik(this.armL,this.armL.sh.position,_LH,_POLE_L,P.up,P.fore);shieldFace(this);return;}
    const sv=CATSTANCE[this.cat];CATSTANCE[this.cat]=MCST[this.cat]||sv;a0.call(this,dt,mv,t);CATSTANCE[this.cat]=sv;
    this.hips.position.y+=P.lift;mcGait(this,P,dt);mcArms(this,P,mv,dt);};}
  const HA=eq.head&&ARMOR[eq.head.set],BA=eq.body&&ARMOR[eq.body.set],LA=eq.legs&&ARMOR[eq.legs.set];
  const only=O.only,want=s=>!only||only===s;
  let face=true;if(want('head')&&HA){if(fPiece(st,M,eq.head.set,'head'))face=false;else face=headPiece(st,M,eq.head.set,HA);}
  if(want('body')&&BA&&!fPiece(st,M,eq.body.set,'body'))bodyPiece(st,M,eq.body.set,BA);
  if(want('legs')&&LA&&!fPiece(st,M,eq.legs.set,'legs'))legPiece(st,M,eq.legs.set,LA);
  if(want('shield')&&eq.shield&&ARMOR[eq.shield.set]){const el=st.armL.el,before=new Set(el.children);fPiece(st,M,eq.shield.set,'shield');
    // the shield rides on its own group, spun about the forearm every frame so its face always looks away from the body (like a watch face)
    const sg=new THREE.Group();el.add(sg);for(const m of[...el.children])if(!before.has(m)&&m.isMesh)sg.add(m);st._shg=sg;}
  if(st._shg===undefined)st._shg=null;
  // the knight is a big MC body: bring it down to the dungeon's scale
  if(RG&&RG.sh&&RG.sh[0]>.3)st.g.scale.setScalar(.8);
  if(FSETS.bare){// empty slots show the voxel bare body (same rig as the armour)
    if(want('body')&&!BA)fPiece(st,M,'bare','body');if(want('legs')&&!LA)fPiece(st,M,'bare','legs');if(want('head')&&face&&!HA)fPiece(st,M,'bare','head');}
  else bodyBase(st,M,{torso:want('body')&&!BA,head:want('head')&&face,arms:want('body')&&!BA,legs:want('legs')&&!LA});
  if(eq.weapon&&(!only||only==='weapon')){weaponMesh(st.wr,eq.weapon.id,M,st.wi);if(st.wr2)weaponMesh(st.wr2,eq.weapon.id,M,null);}
  if(st.wi&&eq.weapon&&WEAPONS[eq.weapon.id]&&/great|hammer/.test(WEAPONS[eq.weapon.id].cat))st.wi.one=true;   // one hand: the left carries the shield
  return st;};
window.__gear={weaponMesh,FL};window.__vox={vGeo,VMAT};window.__ikStiff=ikStiff;
}
