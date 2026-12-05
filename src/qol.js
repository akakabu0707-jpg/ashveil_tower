// ================= one-handed on a train: bigger type, actions at the bottom under the thumb, and a run that survives closing the app =================
{
const css=`
/* larger type */
#toast{font-size:14.5px!important}.hsDrop{font-size:13px}#pHud{font-size:13px}
.pb .nm{font-size:11px!important}.pb small{font-size:10.5px!important}
.hsdet h3{font-size:16.5px}.hsdet .ty{font-size:11.5px}.hsdet p{font-size:13.5px;line-height:1.5}.l-lore{font-size:12px!important}
.cmp{font-size:13px}.cmp small{font-size:11px}.hscap{font-size:12px}
.hsh .lv{font-size:16px}.hsh #hsMat{font-size:12.5px}.hsinvh{font-size:12.5px}.hsinvh button{font-size:12px;min-height:34px}
.hsc .nm{font-size:12.5px}.hsc small{font-size:10.5px}.sok{font-size:10px!important}
.hss b{font-size:13.5px}.hss small{font-size:11px}
.crb b{font-size:14px!important}.crb small{font-size:11.5px!important}
#hsTabs button{font-size:13px!important;min-height:38px!important}
/* actions live in a bar at the bottom, under the thumb */
#hsInv{padding-bottom:calc(max(8px,env(safe-area-inset-bottom)) + 70px)}
#hsDet .hsbtn{position:fixed;z-index:31;left:8px;right:100px;bottom:calc(max(8px,env(safe-area-inset-bottom)));margin:0;gap:6px}
#hsDet .hsbtn button{min-height:58px;font-size:15.5px;border-width:2px}#hsDet .hsbtn small{font-size:11px}
#hsDet .hsbtn .hsem{margin:auto 0;font-size:13px}
#hsClose{position:fixed;z-index:31;right:8px;bottom:calc(max(8px,env(safe-area-inset-bottom)));width:84px;min-height:58px!important;font-size:15px}
/* sockets: big, and the links plain to see */
.gskh{margin:10px 0 2px;font-size:12px;color:#8aa898;letter-spacing:.1em}
.gsk button{min-height:50px!important;min-width:70px!important;font-size:14px!important;padding:4px 10px!important}.gsk small{font-size:11px!important}
.gsk .lk{width:16px!important;height:5px!important}.gsk .gp{width:12px!important}
.gsum{font-size:13px!important;line-height:1.6!important}
/* the stone picker: a sheet that rises from the bottom */
#gemSheet{position:fixed;z-index:45;left:0;right:0;bottom:0;max-height:72vh;display:none;flex-direction:column;background:#0c0b09;border-top:2px solid #5a4a30;box-shadow:0 -10px 30px rgba(0,0,0,.7);padding:12px 12px calc(env(safe-area-inset-bottom) + 12px)}
#gemSheet.on{display:flex}#gemSheet h4{margin:0 0 4px;font-weight:400;font-size:15px;color:#efe4c8}#gemSheet .hint{font-size:12.5px;color:#8a7f6c;margin-bottom:8px;line-height:1.5}
#gemSheet .ls{overflow:auto;flex:1 1 auto}#gemSheet .ls h5{margin:10px 0 4px;font-weight:400;font-size:12.5px;letter-spacing:.15em;color:#8aa898}
#gemSheet .ls button{display:flex;gap:10px;align-items:center;width:100%;margin:4px 0;padding:8px 10px;min-height:60px;text-align:left;background:rgba(18,16,12,.95);border:1px solid #3a3226;border-radius:4px;color:#e8dcc4;font:inherit}
#gemSheet .ls button img{width:34px;height:34px;image-rendering:pixelated;flex:0 0 auto}#gemSheet .ls button b{display:block;font-weight:400;font-size:15px}#gemSheet .ls button small{display:block;font-size:12.5px;color:#a89a80;line-height:1.4}
#gemSheet .ls .x{border-color:#6a3a2a;color:#f0b0a0;justify-content:center}#gemSheet .ls p{font-size:13.5px;color:#8a7f6c}
#gemSheet .cl{margin-top:8px;min-height:54px;font-size:15px;background:rgba(30,22,16,.95);color:#eadcc4;border:1px solid #6a5238;border-radius:4px;font-family:inherit}
/* the action buttons hug the bottom-right edges, leaving the middle of the screen for tapping attacks:
   the right edge holds (bottom up) the flask, art 1, art 2; the ult sits left of the flask along the bottom */
#flask{right:max(12px,env(safe-area-inset-right))!important;bottom:max(16px,env(safe-area-inset-bottom))!important}
#artBtn{right:max(12px,env(safe-area-inset-right))!important;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 90px)!important}
#art2Btn{right:calc(max(12px,env(safe-area-inset-right)) + 5px)!important;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 180px)!important;width:66px!important;height:66px!important}
#ultBtn{right:calc(max(12px,env(safe-area-inset-right)) + 92px)!important;bottom:max(16px,env(safe-area-inset-bottom))!important}
#bCont{display:block;width:100%;margin:0 0 10px;min-height:56px;font-size:16px;color:#ffd9a0;border:1px solid #c89a50;background:rgba(40,24,10,.92);border-radius:3px;font-family:inherit}#bCont small{display:block;font-size:12px;color:#a89070}
`;
{const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);}
// ---- the version, small under the title ----
window.VERSION='v0.1.2';
{const v=document.createElement('p');v.id='bVer';v.textContent='残火の塔 討伐 '+VERSION;v.style.cssText='margin:14px 0 0;text-align:center;font-size:11px;letter-spacing:.2em;color:#6a5e4e';$('bTitle').querySelector('.bx').appendChild(v);}
// ---- the run, kept in this browser so a closed app picks up where it was ----
const KEY='ashveil_hunt_run';
const atRun=()=>SEC&&!CAMP&&!__party.over&&!player.dead&&level>=1;
function snap(){if(!atRun())return;try{localStorage.setItem(KEY,JSON.stringify({sec:SEC.id,level,hp:player.hp,fl:player.flasks,ult:__party.ult||0,lv0:RUN&&RUN.lv0,t:Date.now()}));__hs.save();}catch(e){}}
const drop=()=>{try{localStorage.removeItem(KEY);}catch(e){}};
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){return null;}};
setInterval(snap,4000);
addEventListener('visibilitychange',()=>{if(document.hidden)snap();});addEventListener('pagehide',snap);
const _ef=enterFloor;enterFloor=function(...a){const r=_ef(...a);setTimeout(snap,300);return r;};
const _er=endRun;endRun=function(...a){drop();return _er(...a);};
const _ec=enterCamp;enterCamp=function(...a){drop();return _ec(...a);};
function resume(){const d=read();if(!d)return;const sec=SECS.find(s=>s.id===d.sec);if(!sec){drop();return;}
  $('bTitle').classList.remove('on');startRun(sec,d.level);
  setTimeout(()=>{player.hp=Math.min(player.max,Math.max(1,d.hp||player.max));player.flasks=Math.min(player.maxFl,d.fl??player.maxFl);__party.ult=d.ult||0;if(RUN&&d.lv0)RUN.lv0=d.lv0;
    toast(`${sec.n} ${d.level>sec.floors?'王の間':d.level+'階'}から続ける`,'#ffc488');},120);}
function titleBtn(){const d=read(),old=$('bCont');if(old)old.remove();if(!d)return;const sec=SECS.find(s=>s.id===d.sec);if(!sec)return;
  const b=document.createElement('button');b.id='bCont';b.type='button';b.innerHTML=`続きから<small>${sec.n}　${d.level>sec.floors?'王の間':d.level+'階'}　HP ${Math.round(d.hp)}</small>`;
  b.onclick=resume;$('bGo').before(b);}
titleBtn();
const _rp=renderPick;renderPick=function(...a){const r=_rp(...a);titleBtn();return r;};
// ---- the stone picker as a bottom sheet ----
const sh=document.createElement('div');sh.id='gemSheet';sh.innerHTML='<h4></h4><div class="hint"></div><div class="ls"></div><button type="button" class="cl">やめる</button>';document.body.appendChild(sh);
sh.querySelector('.cl').onclick=()=>window.__gemSheetClose&&__gemSheetClose();
window.__gemSheet={el:sh,open(t,h,html,onpick){sh.querySelector('h4').textContent=t;sh.querySelector('.hint').textContent=h;const ls=sh.querySelector('.ls');ls.innerHTML=html;ls.onclick=e=>{const b=e.target.closest('button');if(b)onpick(+b.dataset.k);};sh.classList.add('on');},close(){sh.classList.remove('on');}};
}
