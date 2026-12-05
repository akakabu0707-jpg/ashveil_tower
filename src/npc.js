// ================= someone else is climbing: 地図描きのオーリン, met now and then on floors 2–4 =================
{
const css=`#npcAct{position:fixed;z-index:6;left:50%;transform:translateX(-50%);bottom:calc(max(18px,env(safe-area-inset-bottom)) + 190px);display:none;min-height:46px;padding:0 22px;color:#d8e0f0;border:1px solid #5a6a88;background:rgba(10,14,24,.92);letter-spacing:.15em;font:inherit;border-radius:3px}#npcAct.on{display:block}
#npcDlg{position:fixed;z-index:30;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom) + 24px);display:none;padding:14px 16px 18px;background:rgba(10,9,8,.94);border:1px solid #5a4a38;border-radius:4px;color:#eadcc4;font-family:serif}
#npcDlg.on{display:block}#npcDlg b{display:block;font-size:12px;letter-spacing:.3em;color:#a8b8d0;margin-bottom:6px;font-weight:400}#npcDlg p{margin:0;font-size:15px;line-height:1.7;min-height:3.4em}
#npcDlg small{position:absolute;right:14px;bottom:6px;font-size:10px;color:#7a6a58;letter-spacing:.2em}`;
{const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);}
const btn=document.createElement('button');btn.id='npcAct';btn.type='button';btn.textContent='話す';document.body.appendChild(btn);
const dlg=document.createElement('div');dlg.id='npcDlg';dlg.innerHTML='<b></b><p></p><small>タップで次へ</small>';document.body.appendChild(dlg);
const NAME='地図描きのオーリン';
// what he says: the first meeting, then by how far you have come; one line of his own each time after that
const FIRST=['……おや、灯持ちか。こんな下で人に会うのは久しぶりだ。','オーリン。地図描きだ。塔の中を写して回っている。上に行くほど、紙が足りなくなるがね。','この階の写しならある。持っていけ。……代わりに、いつか王の間の話を聞かせてくれ。'];
const BEFORE=[['また会ったな。生きているなら、それでいい。','骨の書庫の棚を数えていたら、一冊だけ温かい本があった。開く気にはなれなかったよ。'],
  ['王の間の扉は、近づくと熱い。中で何かが、まだ燃えている。','この階の写しだ。持っていけ。俺はもう覚えた。']];
const AFTER=[['ザルヴォスを討ったのか。……そうか。','あれは陽を喰ったんじゃない。喰わされたんだと、俺は思っている。'],
  ['上の層は、音がしないらしい。鐘はあるのに、誰も鳴らさない。','行くなら、耳に頼るな。']];
const MUSE=['この塔には、名のある武器がいくつか眠っているそうだ。数を言う者もいるが、皆ばらばらでな。','地図は描くそばから古くなる。それでも描く。',
  '下で、槍を持った騎士を見た。灰をかぶって、ずっと同じ廊下を歩いていた。','拾い物だ。俺には重すぎる。開けるのは、火のそばに戻ってからにしな。'];
let N=null,lines=[],li=0,gift=null;
function place(lv){if(N){objScene.remove(N.g);N=null;}
  if(!SEC||lv<2||lv>4||RUN&&RUN.npc)return;const seen=__hs.HS.x.orin||0;if(!window.__npcForce&&Math.random()>(seen?.3:.45))return;
  let r=null,s=null;for(const q of[...ROOMS.filter(r=>r.type==='stairs'),...ROOMS.filter(r=>r.type==='treasure'),...ROOMS.filter(r=>r.type==='start')]){const t=freeSpot(q,1.2);if(t){r=q;s=t;break;}}if(!s)return;
  let c;try{c=buildHero({weapon:mkW('rustsword'),body:mkA('rusted','body'),legs:mkA('rusted','legs')});}catch(e){console.error(e);return;}
  c.g.position.set(s[0],0,s[1]);c.g.rotation.y=Math.atan2(r.cx-s[0],r.cz-s[1]);objScene.add(c.g);N={g:c.g,c,x:s[0],z:s[1],talked:false};if(RUN)RUN.npc=true;}
function open(){const H=__hs.HS,n=H.x.orin||0,won=(H.clears||0)>0;
  if(!n){lines=FIRST.slice();gift='map';}
  else{const pool=won?AFTER:BEFORE;lines=pool[(n-1)%pool.length].slice();const m=pick(MUSE);lines.push(m);gift=m.startsWith('拾い物')?'bundle':(Math.random()<.5?'map':null);}
  H.x.orin=n+1;__hs.save();li=0;N.talked=true;paused=true;btn.classList.remove('on');dlg.querySelector('b').textContent=NAME;show();dlg.classList.add('on');}
function show(){dlg.querySelector('p').textContent=lines[li];}
function close(){dlg.classList.remove('on');paused=false;
  if(gift==='map'){for(const r of ROOMS)r.seen=true;toast('この階の写しを受け取った（地図が埋まった）','#a8b8d0');}
  if(gift==='bundle'){const it=__hs.makeItem(HS_ALVL(),pick([0,1,1,2]));it.unid=true;if(window.__rollSockets&&it.so===undefined)__rollSockets(it);if(__hs.HS.inv.length<(__hs.HS.invCap||20)){__hs.HS.inv.push(it);__hs.save();toast('未鑑定の装備を受け取った','#a8b8d0');}else toast('持ち物がいっぱいで、受け取れなかった','#e09070');}
  gift=null;}
window.__npcGet=()=>N;
const HS_ALVL=()=>__hs.HS.alvl||5;
dlg.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();li++;if(li>=lines.length)close();else show();});
btn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(N&&!N.talked)open();});
setInterval(()=>{const ok=N&&!N.talked&&!paused&&!player.dead&&Math.hypot(player.x-N.x,player.z-N.z)<2.4;btn.classList.toggle('on',!!ok);if(N&&!N.talked){const a=Math.atan2(player.x-N.x,player.z-N.z);if(Math.hypot(player.x-N.x,player.z-N.z)<5)N.g.rotation.y+=(((a-N.g.rotation.y+Math.PI*3)%(Math.PI*2))-Math.PI)*.15;}},100);
// he is gone once you leave the floor
const _ef=enterFloor;enterFloor=function(lv,...a){const r=_ef(lv,...a);try{place(lv);}catch(e){console.error(e);}return r;};
const _ec=enterCamp;enterCamp=function(...a){if(N){objScene.remove(N.g);N=null;}return _ec(...a);};
}
