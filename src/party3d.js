// ================= the party: two companions fight beside you in real time =================
{
let ALLIES=[];const LVP=()=>LV()*.9;let PARTYGUARD=0;
const MATE={
  luca:{n:'ルカ',hp:150,atk:16,spd:2.15,reach:1.7,arc:.6,cd:.75,ranged:false,threat:1,
    eq:()=>({weapon:mkW('spear'),head:mkA('hunter','head'),body:mkA('hunter','body'),legs:mkA('hunter','legs')}),
    art:{n:'突進突き',cd:7},ult:{n:'流星突き'},tag:'攻めが得意'},
  servan:{n:'セルヴァン',hp:260,atk:14,spd:1.75,reach:1.3,arc:1,cd:1.0,ranged:false,threat:2.6,def:.35,
    eq:()=>({weapon:mkW('knightsword'),head:mkA('knight','head'),body:mkA('knight','body'),legs:mkA('knight','legs')}),
    art:{n:'盾打ち',cd:9},ult:{n:'誓いの盾'},tag:'守りが得意'},
  mirea:{n:'ミレア',hp:130,atk:11,spd:1.9,reach:7,arc:.3,cd:1.1,ranged:true,threat:.8,
    eq:()=>({weapon:mkW('dagger'),head:mkA('emberp','head'),body:mkA('pilgrim','body'),legs:mkA('emberp','legs')}),
    art:{n:'灯しの輪',cd:11},ult:{n:'灯りの祝福'},tag:'遠くから戦うのが得意'}};
function makeMate(id,x,z,scale){const M=MATE[id];const c=buildHero(M.eq());const k=scale||1;c.g.position.set(x,0,z);
  return{ally:true,id,x,z,r:.35,face:Math.PI,c,hp:Math.round(M.hp*k),max:Math.round(M.hp*k),atkV:M.atk*k,dead:false,state:'free',react:Math.random()*.2,pt:0,cd:.5,artCd:3+Math.random()*2,ult:0,yOff:0,guard:0,downT:0,rev:0};}
function spawnParty(ids,scale){for(const a of ALLIES)objScene.remove(a.c.g);ALLIES=[];
  ids.forEach((id,i)=>{const a=makeMate(id,player.x+(i?1.3:-1.3),player.z+1,scale);a.hp=a.max=Math.round(MATE[id].hp*player.max/100);ALLIES.push(a);});DMG={};}
// who the monsters go for: whoever hurt them most lately, weighted by how much they draw the eye
function pickTarget(e,dt){if(e.confT>0||!ALLIES.length)return;if(!e.tgt&&player.dead)e.thT=0;e.thT=(e.thT||0)-dt;if(e.thT>0)return;e.thT=2.2+Math.random();
  const cand=[{u:player,w:(player.dead?0:1)*(1+(e.thP||0)*.02)},...ALLIES.filter(a=>!a.dead).map(a=>({u:a,w:MATE[a.id].threat*(1+(e['th_'+a.id]||0)*.02)}))];
  for(const c of cand){const d=Math.hypot(c.u.x-e.x,c.u.z-e.z);c.w/=(1+d*.15);}
  let s=cand.reduce((a,c)=>a+c.w,0),r=Math.random()*s;for(const c of cand){r-=c.w;if(r<=0){e.tgt=c.u===player?null:c.u;e.tgtT=3.5;break;}}
  e.thP=(e.thP||0)*.5;for(const a of ALLIES)e['th_'+a.id]=(e['th_'+a.id]||0)*.5;}
function hurtAlly(a,dmg,nx,nz){if(a.dead)return;const M=MATE[a.id];let d=dmg*(1-(M.def||0))*(a.guard>0?.5:1)*(PARTYGUARD>0?.5:1);a.hp-=d;a.c.flash=.25;a.ult=Math.min(100,a.ult+d*.3);
  a.x+=(nx||0)*.3;a.z+=(nz||0)*.3;collide(a);shock(new THREE.Vector3(a.x,1,a.z),[1,.3,.2],null,false);
  if(a.hp<=0){a.hp=0;a.dead=true;a.downT=0;a.state='down';toast(`${M.n}が倒れた　近くで支えると起き上がる`,'#e09070');}}
// ---------- each companion's mind ----------
function nearestFoe(a,R=40){let b=null,bd=R;for(const e of enemies){if(e.dead||e.state==='spawn'||e.state==='sleep')continue;const d=Math.hypot(e.x-a.x,e.z-a.z)-e.r;if(d<bd){bd=d;b=e;}}return b;}
// unmarked blows: companions read the wind-up a beat late, like anyone would
function threatening(a){for(const e of enemies){if(e.dead||e.state!=='wind'||!e.atk||e.atk.zone)continue;const A=e.atk;
    const W=A.wind*TELE*(e.elite?.85:1);if(e.pt<Math.min(.35,W*.45)+(a.react||0))continue;
    const dx=a.x-e.x,dz=a.z-e.z,d=Math.hypot(dx,dz);const aimed=e.tgt===a,inArc=angDiff(Math.atan2(dx,dz),e.face)<=(A.arc||1)+.4;
    if(A.lunge>3){if(aimed&&d<A.lunge+3)return e;continue;}
    if(d<(A.reach||1.5)+e.r+.7&&(inArc||A.arc>3))return e;}return null;}
function mateHit(a,e,mult,heavy){const dx=e.x-a.x,dz=e.z-a.z,d=Math.hypot(dx,dz)||1;const dm=a.atkV*mult*LVP();damageEnemy(e,dm,heavy,dx/d,dz/d,a);e['th_'+a.id]=(e['th_'+a.id]||0)+dm;a.ult=Math.min(100,a.ult+dm*.2);}
function updMate(a,dt,t){const M=MATE[a.id],c=a.c;const C0=CATS[c.cat][0],GUARD=CATSTANCE[c.cat].guard,ATKW=C0.W,ATKS=C0.S;a.guard=Math.max(0,a.guard-dt);
  if(a.dead){a.downT+=dt;c.poseW=1;c.pose=HURT;c.g.rotation.x=-Math.min(1,a.downT/.5)*1.3;
    const pd=Math.hypot(player.x-a.x,player.z-a.z);if(pd<1.4&&!player.dead){a.rev+=dt;if(Math.random()<dt*14){const an=rnd(0,6.28);addB({x:a.x+Math.cos(an)*.6,y:.3,z:a.z+Math.sin(an)*.6,vx:0,vy:1.2,vz:0,max:.5,glyph:FXI['+'],col:[1,.85,.5],hot:0});}
      if(a.rev>=1.6)reviveMate(a,.4);}else a.rev=Math.max(0,a.rev-dt*.5);
    place(a,false,dt,t);return;}
  c.g.rotation.x=0;a.pt+=dt;a.cd-=dt;a.artCd-=dt;
  // red on the ground: get out, after a short look
  const zz=window.__zones&&__zones.escape(a,.45);if(zz){a.zT=(a.zT||0)+dt;if(a.zT>.22+(a.react||0)){a.mode='flee';if(a.state==='art'&&a.id==='luca'&&a.pt>.3)return updMateArt(a,dt,t);a.state='free';c.poseW=0;c.slashing=false;const mv=move(a,zz[0],zz[1],M.spd*1.35,dt);a.face=Math.atan2(zz[0],zz[1]);place(a,mv,dt,t);return;}}else a.zT=0;
  {const f0=nearestFoe(a);if(a.ult>=100&&f0&&a.state==='free'){a.ult=0;mateUlt(a,f0);place(a,false,dt,t);return;}}
  if(player.dead&&!PARTYOVER&&!threatening(a)){const alive=ALLIES.filter(u=>!u.dead);const helper=alive.sort((u,v)=>Math.hypot(u.x-player.x,u.z-player.z)-Math.hypot(v.x-player.x,v.z-player.z))[0];
    if(helper===a){const dx=player.x-a.x,dz=player.z-a.z,d=Math.hypot(dx,dz)||1;a.state='free';c.slashing=false;
      if(d>1.1){const mv=move(a,dx/d,dz/d,M.spd*1.15,dt);a.face=Math.atan2(dx,dz);c.poseW=0;place(a,mv,dt,t);return;}
      player.revT=(player.revT||0)+dt;c.poseW=1;c.pose=lerpPose(GUARD,DRINK,.5);a.face=Math.atan2(dx,dz);
      if(Math.random()<dt*14){const an=rnd(0,6.28);addB({x:player.x+Math.cos(an)*.6,y:.3,z:player.z+Math.sin(an)*.6,vx:0,vy:1.2,vz:0,max:.5,glyph:FXI['+'],col:[1,.85,.5],hot:0});}
      if(player.revT>=2.2)reviveKnight(.4);place(a,false,dt,t);return;}}
  // great blow when charged and a target is near
  const foe=nearestFoe(a);
  if(a.ult>=100&&foe&&a.state==='free'){a.ult=0;mateUlt(a,foe);place(a,false,dt,t);return;}
  if(a.state==='atk'){const k=a.pt;const W=.24,S=.14,R=.28;
    if(k<W){c.poseW=1;c.pose=lerpPose(GUARD,ATKW,ease(k/W));if(a.tg)a.face=Math.atan2(a.tg.x-a.x,a.tg.z-a.z);}
    else if(k<W+S){c.poseW=1;c.pose=lerpPose(ATKW,ATKS,ease((k-W)/S));c.slashing=!M.ranged;
      if(!a.hit&&k>W+S*.4){a.hit=true;const e=a.tg;if(e&&!e.dead){if(M.ranged){const ang=Math.atan2(e.x-a.x,e.z-a.z);fireArrow(a.x+Math.sin(ang)*.5,a.z+Math.cos(ang)*.5,ang,a,a.atkV*LVP(),13);}
        else{const dx=e.x-a.x,dz=e.z-a.z;if(Math.hypot(dx,dz)-e.r-a.r<=M.reach+.3&&angDiff(Math.atan2(dx,dz),a.face)<1.1)mateHit(a,e,1,false);}}}}
    else if(k<W+S+R){c.poseW=1;c.pose=lerpPose(ATKS,GUARD,ease((k-W-S)/R));c.slashing=false;}
    else{a.state='free';c.poseW=0;c.slashing=false;a.cd=M.cd*(.8+Math.random()*.4);}
    place(a,false,dt,t);return;}
  if(a.state==='art'){updMateArt(a,dt,t);return;}
  // step out of an obvious blow
  let vx=0,vz=0;
  const th=threatening(a);a.mode=th?'dodge':foe?'fight':'follow';
  if(th&&M.def&&!(th.atk.lunge>3)){a.guard=Math.max(a.guard,.25);a.face=Math.atan2(th.x-a.x,th.z-a.z);c.poseW=1;c.pose=GUARD;a.mode='block';place(a,false,dt,t);return;}
  if(th){const dx=a.x-th.x,dz=a.z-th.z,d=Math.hypot(dx,dz)||1,A=th.atk,line=A.lunge>3;const side=(a.id.length%2?1:-1);const k=line?.15:1;vx=dx/d*k-dz/d*.7*side;vz=dz/d*k+dx/d*.7*side;}
  else if(foe){const dx=foe.x-a.x,dz=foe.z-a.z,d=Math.hypot(dx,dz)||1,gap=d-foe.r-a.r;a.face=Math.atan2(dx,dz);
    if(a.artCd<=0&&gap<(M.ranged?6:3.2)){a.artCd=M.art.cd;startMateArt(a,foe);place(a,false,dt,t);return;}
    if(M.ranged){if(gap<4.2){vx=-dx/d;vz=-dz/d;}else if(gap>M.reach){vx=dx/d;vz=dz/d;}else{const s=Math.sin(t*.7+a.x)>0?1:-1;vx=-dz/d*.4*s;vz=dx/d*.4*s;}
      if(gap<=M.reach&&a.cd<=0&&los(a.x,a.z,foe.x,foe.z)){a.state='atk';a.pt=0;a.hit=false;a.tg=foe;}}
    else{if(gap>M.reach*.8){vx=dx/d;vz=dz/d;}else if(a.cd<=0){a.state='atk';a.pt=0;a.hit=false;a.tg=foe;}
      else{const s=a.id==='luca'?1:-1;vx=-dz/d*.35*s;vz=dx/d*.35*s;}}}
  else{// keep near the knight
    const dx=player.x-a.x,dz=player.z-a.z,d=Math.hypot(dx,dz);if(d>2.2){vx=dx/d;vz=dz/d;}}
  const mv=Math.hypot(vx,vz)>.05?move(a,vx,vz,M.spd,dt):false;if(mv&&!foe)a.face=Math.atan2(vx,vz);
  c.poseW=0;place(a,mv,dt,t);}
function reviveMate(a,f){a.dead=false;a.state='free';a.hp=Math.round(a.max*f);a.rev=0;a.c.g.rotation.x=0;a.c.poseW=0;shock(new THREE.Vector3(a.x,1,a.z),[1,.85,.5],null,true);toast(`${MATE[a.id].n}が立ち上がった`,'#d0e8c0');}
let PARTYOVER=false;
function reviveKnight(f){const p=player;p.dead=false;p.revT=0;p.hp=Math.round(p.max*f);p.state='free';p.stun=0;p.iframe=false;p.c.g.rotation.x=0;p.c.g.position.y=0;p.c.poseW=0;p.inv=1.2;
  shock(new THREE.Vector3(p.x,1,p.z),[1,.85,.5],null,true);toast('仲間に助け起こされた','#d0e8c0');}
// ---------- companions' arts ----------
function startMateArt(a,e){a.state='art';a.pt=0;a.artT=e;a.hit=false;const M=MATE[a.id];toast(`${M.n}「${M.art.n}」`,'#e8c070');}
function updMateArt(a,dt,t){const c=a.c,e=a.artT,M=MATE[a.id];const C0=CATS[c.cat][0],GUARD=CATSTANCE[c.cat].guard,ATKW=C0.W,ATKS=C0.S;
  if(a.id==='luca'){if(a.pt<.3){c.poseW=1;c.pose=lerpPose(GUARD,ATKW,ease(a.pt/.3));if(e)a.face=Math.atan2(e.x-a.x,e.z-a.z);}
    else if(a.pt<.55){c.poseW=1;c.pose=ATKS;c.slashing=true;a.x+=Math.sin(a.face)*9*dt;a.z+=Math.cos(a.face)*9*dt;collide(a);
      if(!a.hit&&e&&!e.dead&&Math.hypot(e.x-a.x,e.z-a.z)<e.r+a.r+.9){a.hit=true;mateHit(a,e,1.9,true);}}
    else{c.slashing=false;c.poseW=0;a.state='free';a.cd=.6;}}
  else if(a.id==='servan'){if(a.pt<.4){c.poseW=1;c.pose=lerpPose(GUARD,COMBO[2].W,ease(a.pt/.4));if(e)a.face=Math.atan2(e.x-a.x,e.z-a.z);}
    else if(a.pt<.6){c.poseW=1;c.pose=COMBO[2].S;c.slashing=true;if(!a.hit&&e&&!e.dead){a.hit=true;if(Math.hypot(e.x-a.x,e.z-a.z)-e.r-a.r<2){mateHit(a,e,1.5,true);e.tgt=a;e.tgtT=5;e.thT=5;a.guard=3;
      for(let i=0;i<16;i++){const an=i/16*6.283;addB({x:a.x,y:1.2,z:a.z,vx:Math.cos(an)*3,vy:0,vz:Math.sin(an)*3,drag:4,max:.4,glyph:FXI['!']||FXI['*'],col:[.8,.85,1],hot:0});}}}}
    else{c.slashing=false;c.poseW=0;a.state='free';a.cd=.6;}}
  else{if(a.pt<.5){c.poseW=1;c.pose=lerpPose(GUARD,DRINK,ease(a.pt/.5));}
    else{if(!a.hit){a.hit=true;const R=3.4;for(const u of[player,...ALLIES])if(!u.dead&&Math.hypot(u.x-a.x,u.z-a.z)<R){u.hp=Math.min(u.max,u.hp+u.max*.22);}
        for(let i=0;i<30;i++){const an=i/30*6.283;addB({x:a.x+Math.cos(an)*R,y:.2,z:a.z+Math.sin(an)*R,vx:0,vy:1.4,vz:0,max:.8,glyph:FXI['+'],col:[1,.8,.4],hot:0});}}
      if(a.pt>.8){c.poseW=0;a.state='free';a.cd=.4;}}}
  place(a,a.id==='luca'&&a.pt>.3&&a.pt<.55,dt,t);}
function mateUlt(a,e){const M=MATE[a.id];const ATKS=CATS[a.c.cat][0].S;banner(`${M.n}　${M.ult.n}`);shake=Math.max(shake,.35);
  if(a.id==='luca'){let n=0;const go=()=>{if(a.dead||e.dead||n>=5)return;n++;const an=rnd(0,6.28);a.x=e.x+Math.sin(an)*(e.r+.9);a.z=e.z+Math.cos(an)*(e.r+.9);a.face=Math.atan2(e.x-a.x,e.z-a.z);
    a.c.poseW=1;a.c.pose=ATKS;mateHit(a,e,1.3,n===5);for(let i=0;i<8;i++)addB({x:a.x,y:1,z:a.z,vx:rnd(-3,3),vy:rnd(0,2),vz:rnd(-3,3),drag:3,max:.35,glyph:FXI['-'],col:[.7,.9,1],hot:0});setTimeout(go,130);};go();}
  else if(a.id==='servan'){PARTYGUARD=8;a.hp=Math.min(a.max,a.hp+a.max*.3);for(const u of[player,...ALLIES])shock(new THREE.Vector3(u.x,1,u.z),[.8,.85,1],null,true);toast('8秒間、みんなの受けるダメージが半分','#c0d0ff');}
  else{for(const u of[player,...ALLIES]){if(u.ally&&u.dead)reviveMate(u,.6);u.hp=Math.min(u.max,u.hp+u.max*.6);shock(new THREE.Vector3(u.x,1.2,u.z),[1,.8,.4],null,true);}toast('みんなの傷が癒えた','#ffd090');}}
// ---------- the knight's great blow ----------
let PULT=0,DMG={};
function dmgLog(src,d){const k=src===player?'hero':src&&src.ally?src.id:null;if(k)DMG[k]=(DMG[k]||0)+d;}
function addPUlt(v){if(player.dead)return;const was=PULT;PULT=Math.min(100,PULT+v*(window.__hs?__hs.ultK():1));if(was<100&&PULT>=100)toast('ウルトが使える','#ffb060');}
function useUlt(){if(PULT<100||player.dead||paused)return;PULT=0;const p=player;banner('燎原');shake=.55;hitstop=.12;
  const R=3.6;for(let i=0;i<60;i++){const an=i/60*6.283;addB({x:p.x,y:.4,z:p.z,vx:Math.cos(an)*7,vy:rnd(.5,2.5),vz:Math.sin(an)*7,drag:2,max:rnd(.6,.9),glyph:FXI[pick(['*','^','%'])],col:[1,rnd(.35,.7),.12]});}
  for(let k=0;k<3;k++)shock(new THREE.Vector3(p.x,.4+k*.5,p.z),[1,.5,.15],null,true);
  for(const e of enemies){if(e.dead||e.state==='spawn')continue;const dx=e.x-p.x,dz=e.z-p.z,d=Math.hypot(dx,dz);if(d-e.r<R){damageEnemy(e,weaponDmg(combos()[0])*5,true,dx/(d||1),dz/(d||1),player);e.burnT=Math.max(e.burnT||0,4);}}}
// ---------- per frame ----------
const BOSSK=3.5;
function updParty(dt,t){PARTYGUARD=Math.max(0,PARTYGUARD-dt);for(const e of enemies)if(e.T.boss&&!e.pk){e.pk=1;if(e.hpTo){e.hp=e.max=e.hpTo;}else{e.hp*=BOSSK;e.max*=BOSSK;}}
  if(player.inv>0)player.inv-=dt;for(const a of ALLIES){updMate(a,dt,t);if(!a.dead)emitSlash(a.c,[.7,.9,1]);}
  // keep bodies apart
  for(const a of ALLIES){if(a.dead)continue;for(const o of[player,...enemies.filter(e=>!e.dead&&(e.yOff||0)<.4),...ALLIES]){if(o===a||o.dead)continue;const dx=a.x-o.x,dz=a.z-o.z,d=Math.hypot(dx,dz),m=a.r+o.r;if(d<m&&d>1e-4){const k=(m-d)/d*.5;a.x+=dx*k;a.z+=dz*k;if(!o.T||!o.T.boss){o.x-=dx*k;o.z-=dz*k;}}}collide(a);}
  partyHud();}
let HUDS='',HUDU='',HUDT=0;
function partyHud(){const el=document.getElementById('pHud');if(!el)return;const now=performance.now();if(now-HUDT<100)return;HUDT=now;const h=ALLIES.map(a=>{const M=MATE[a.id],f=Math.max(0,a.hp/a.max);
  return`<div class="pm${a.dead?' dn':''}"><b>${M.n}</b><span class="hb"><i style="width:${(f*100).toFixed(0)}%"></i></span><span class="ub"><i style="width:${a.ult.toFixed(0)}%"></i></span>${a.dead?'<em>倒れている</em>':''}</div>`;}).join('');if(h!==HUDS){HUDS=h;el.innerHTML=h;}
  const u=document.getElementById('ultBtn');const us=Math.floor(PULT)+'';if(u&&us!==HUDU){HUDU=us;u.classList.toggle('ready',PULT>=100);u.querySelector('.cdv').style.height=((100-PULT))+'%';u.querySelector('small').textContent=PULT>=100?'使える':us+'%';}}
Object.assign(window,{__party:{reviveKnight,get over(){return PARTYOVER;},set over(v){PARTYOVER=v;},anyAlive:()=>ALLIES.some(a=>!a.dead),spawnParty,updParty,pickTarget,hurtAlly,addPUlt,useUlt,MATE,guardK:()=>PARTYGUARD>0?.5:1,dmgLog,get dmg(){return DMG;},get list(){return ALLIES;},get ult(){return PULT;},set ult(v){PULT=v;},clear(){for(const a of ALLIES)objScene.remove(a.c.g);ALLIES=[];PULT=0;PARTYGUARD=0;}}});
}
