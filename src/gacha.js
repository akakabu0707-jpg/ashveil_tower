// ================= back at camp: everything you carried home, laid out in rows and unwrapped one after another =================
{
const css=`#gacha{position:fixed;inset:0;z-index:40;display:none;background:radial-gradient(circle at 50% 40%,rgba(28,20,14,.96) 0,rgba(7,5,4,.97) 75%);color:#eadcc4;font-family:serif;user-select:none;-webkit-user-select:none;overflow:hidden}
#gacha.on{display:flex;flex-direction:column}#gacha canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}
#gacha h2{margin:calc(env(safe-area-inset-top) + 26px) 0 4px;text-align:center;font-weight:400;font-size:15px;letter-spacing:.4em;color:#c8b898}
#gacha .cnt{text-align:center;font-size:11px;letter-spacing:.3em;color:#7a6a58}
#gacha .grid{flex:1 1 auto;overflow:auto;display:grid;grid-template-columns:repeat(4,1fr);gap:10px;padding:16px 18px;align-content:start}
#gacha .tl{position:relative;aspect-ratio:1;border:1px solid #3a2e22;border-radius:4px;background:rgba(20,14,10,.8);display:flex;align-items:center;justify-content:center;transition:transform .2s,border-color .3s,box-shadow .3s}
#gacha .tl .bn{width:56%;height:44%;background:linear-gradient(#7a6248,#5a4634);box-shadow:inset 0 -5px 0 #3e3024;position:relative}
#gacha .tl .bn:before{content:'';position:absolute;left:50%;top:-2px;bottom:-2px;width:5px;margin-left:-2.5px;background:#b08a50}
#gacha .tl .bn:after{content:'';position:absolute;top:42%;left:-2px;right:-2px;height:5px;background:#b08a50}
#gacha .tl.cur{border-color:#a89070;transform:scale(1.08)}#gacha .tl.cur .bn{animation:gshk .07s infinite}
@keyframes gshk{0%{transform:translate(-2px,1px) rotate(-4deg)}100%{transform:translate(2px,-1px) rotate(4deg)}}
#gacha .tl.cur.r2 .bn,#gacha .tl.cur.r3 .bn{box-shadow:inset 0 -5px 0 #3e3024,0 0 18px var(--rc)}
#gacha .tl img{width:88%;height:88%;object-fit:contain;image-rendering:pixelated;animation:gpop .35s cubic-bezier(.2,1.6,.4,1)}@keyframes gpop{from{transform:scale(.2)}to{transform:scale(1)}}
#gacha .tl.op{border-color:var(--rc);box-shadow:0 0 10px var(--rc),inset 0 0 14px rgba(0,0,0,.6)}#gacha .tl.op.r0{box-shadow:none}
#gacha .tl.op.r3{animation:gglo 1.2s infinite alternate}@keyframes gglo{to{box-shadow:0 0 22px var(--rc),inset 0 0 14px rgba(0,0,0,.6)}}
#gacha .tl .q{font-size:22px;color:#c8b898}
#gacha .tl .sk{position:absolute;left:3px;bottom:1px;font-size:8px;font-style:normal;color:#9fe0c0;text-shadow:0 0 3px #000}
#gacha .info{min-height:96px;padding:10px 20px 4px;text-align:center;border-top:1px solid #2a2218}
#gacha .info b{display:block;font-size:17px;color:var(--ic);text-shadow:0 0 10px var(--ic)}#gacha .info small{display:block;margin:3px 0;font-size:11px;letter-spacing:.25em;color:#a89678}
#gacha .info p{margin:2px 0;font-size:12px;color:#c8bca8}
#gacha .fl{position:absolute;inset:0;background:var(--fc);opacity:0;pointer-events:none;z-index:2}#gacha .fl.go{animation:gfl .55s ease-out}@keyframes gfl{0%{opacity:.75}100%{opacity:0}}
#gacha .bt{display:flex;gap:10px;justify-content:center;padding:8px 0 calc(env(safe-area-inset-bottom) + 18px)}
#gacha .bt button{min-width:130px;min-height:44px;background:rgba(30,22,16,.9);color:#eadcc4;border:1px solid #6a5238;border-radius:3px;font:inherit;letter-spacing:.15em}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const ov=document.createElement('div');ov.id='gacha';
ov.innerHTML=`<canvas></canvas><div class="fl"></div><h2>持ち帰ったもの</h2><div class="cnt"></div><div class="grid"></div><div class="info"></div><div class="bt"><button type="button" class="fast">早く開ける</button><button type="button" class="ok" hidden>閉じる</button></div>`;
document.body.appendChild(ov);
const q=s=>ov.querySelector(s),cv=q('canvas'),cx=cv.getContext('2d');
const COL=['#c8c8c8','#8a8cff','#ffe066','#ff8a3a'],GEMC={a:'#f0d090',t:'#ffa070',s:'#9fe0c0'};
const CHARGE=[.3,.55,1.1,1.9];
let LIST=[],TILES=[],I=0,fast=false,P=[],raf=0,timer=0;
const colOf=it=>it.kind==='gem'?(it.rar>=2?COL[2]:GEMC[it.a?'a':it.t?'t':'s']):COL[it.rar];
function burst(el,r){const R=el.getBoundingClientRect(),k=devicePixelRatio;cv.width=innerWidth*k;cv.height=innerHeight*k;
  const x0=(R.left+R.width/2)*k,y0=(R.top+R.height/2)*k,n=[10,22,60,120][r];
  for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(1.5+Math.random()*(3+r*3))*k;P.push({x:x0,y:y0,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.5*k,s:(2.5+Math.random()*(2+r*1.5))*k,c:Math.random()<.25?'#fff4d8':COL[r],l:1,d:.012+Math.random()*.014});}
  if(!raf)raf=requestAnimationFrame(draw);}
function draw(){cx.clearRect(0,0,cv.width,cv.height);const k=devicePixelRatio;
  for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.1*k;p.vx*=.985;p.l-=p.d;cx.globalAlpha=Math.max(0,p.l);cx.fillStyle=p.c;cx.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s);}
  P=P.filter(p=>p.l>0);cx.globalAlpha=1;raf=P.length?requestAnimationFrame(draw):0;}
function info(it){const c=colOf(it);q('.info').style.setProperty('--ic',c);
  const L=__hs.lines(it).filter(l=>l[0]==='mod'||l[0]==='uq'||l[0]==='sp').slice(0,3);
  const sub=it.kind==='gem'?__gems.kindName(it):__hs.RAR[it.rar].n+(it.so&&window.__sockStr?'　'+__sockStr(it):'');
  q('.info').innerHTML=`<b>${esc(__hs.fullName(it))}</b><small>${sub}</small>${L.map(l=>`<p>${esc(l[1])}</p>`).join('')}`;}
function step(){if(I>=LIST.length){finish();return;}const it=LIST[I],t=TILES[I],r=it.rar;
  t.classList.add('cur','r'+r);t.style.setProperty('--rc',colOf(it));t.scrollIntoView({block:'nearest'});q('.cnt').textContent=`${I+1} / ${LIST.length}`;
  timer=setTimeout(()=>{__hs.identify(it);t.classList.remove('cur');t.classList.add('op');
    const u=window.__thumb?__thumb(it,128):'';t.innerHTML=(u?`<img src="${u}" alt="">`:`<span class="q">？</span>`)+(it.so&&window.__sockStr?`<i class="sk">${__sockStr(it)}</i>`:'');
    info(it);burst(t,r);
    if(r>=2){const f=q('.fl');ov.style.setProperty('--fc',COL[r]);f.classList.remove('go');void f.offsetWidth;f.classList.add('go');if(navigator.vibrate)try{navigator.vibrate(r===3?[60,40,120]:40);}catch(e){}}
    I++;timer=setTimeout(step,(fast?.15:r>=2?.9:.35)*1000);},(fast?.3:1)*CHARGE[r]*1000);}
function finish(){q('.fast').hidden=true;q('.ok').hidden=false;q('.cnt').textContent='すべて明かされた';__hs.save();}
q('.fast').onclick=()=>{fast=true;q('.fast').hidden=true;};
q('.ok').onclick=()=>{ov.classList.remove('on');paused=false;};
function start(){LIST=__hs.HS.inv.filter(it=>it.unid);if(!LIST.length)return;I=0;fast=false;clearTimeout(timer);
  q('.grid').innerHTML=LIST.map(()=>`<div class="tl"><i class="bn"></i></div>`).join('');TILES=[...q('.grid').children];
  q('.info').innerHTML='<p style="color:#7a6a58;letter-spacing:.2em">包みをほどいている……</p>';q('.fast').hidden=false;q('.ok').hidden=true;
  ov.classList.add('on');paused=true;joy=null;setTimeout(step,500);}
window.__gacha=start;
const _ec=enterCamp;enterCamp=function(...a){const r=_ec(...a);setTimeout(()=>{if(__hs.HS.inv.some(it=>it.unid))start();},700);return r;};
}
