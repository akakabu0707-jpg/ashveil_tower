// ================= hand-built voxel models (MC style) for the creatures and the dungeon props =================
// Each model is authored per pivot in voxel units and swapped in for the old meshes on the same pivots,
// so every animation, the hit flash and the attack tell keep working.
{
const hsh=(a,b,c,d=0)=>{const q=Math.sin(a*12.9898+b*78.233+c*37.719+d*4.123)*43758.5453;return q-Math.floor(q);};
const C=(hex,f=1)=>{const c=new THREE.Color(hex);return[c.r*f,c.g*f,c.b*f];};
const sh=(c,f)=>[c[0]*f,c[1]*f,c[2]*f];
function VB(s){const v=new Map();const o={s,v,
  set(i,j,k,c){if(c)v.set(i+','+j+','+k,c);return o;},del(i,j,k){v.delete(i+','+j+','+k);return o;},
  box(x,y,z,w,h,d,f){for(let i=0;i<w;i++)for(let j=0;j<h;j++)for(let k=0;k<d;k++)o.set(x+i,y+j,z+k,typeof f==='function'?f(i,j,k,w,h,d,x+i,y+j,z+k):f);return o;},
  ell(cx,cy,cz,rx,ry,rz,f){for(let i=-rx;i<=rx;i++)for(let j=-ry;j<=ry;j++)for(let k=-rz;k<=rz;k++)if((i/(rx+.5))**2+(j/(ry+.5))**2+(k/(rz+.5))**2<=1)o.set(cx+i,cy+j,cz+k,typeof f==='function'?f(i,j,k,cx+i,cy+j,cz+k):f);return o;},
  geo(){const P=[],N=[],Cl=[],F=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
    for(const[key,c]of v){const[i,j,k]=key.split(',').map(Number);
      for(const[a,b,d]of F){if(v.has((i+a)+','+(j+b)+','+(k+d)))continue;
        const q=(u,w)=>{const p=[0,0,0],n=[a,b,d];const fr=[0,1,2].filter(x=>!n[x]);p[fr[0]]=u;p[fr[1]]=w;for(let x=0;x<3;x++)if(n[x])p[x]=n[x]>0?.5:-.5;return[(i+p[0])*s,(j+p[1])*s,(k+p[2])*s];};
        const cs=[q(-.5,-.5),q(.5,-.5),q(.5,.5),q(-.5,.5)];const e1=cs[1].map((x,t)=>x-cs[0][t]),e2=cs[2].map((x,t)=>x-cs[0][t]);
        const flip=(e1[1]*e2[2]-e1[2]*e2[1])*a+(e1[2]*e2[0]-e1[0]*e2[2])*b+(e1[0]*e2[1]-e1[1]*e2[0])*d<0;
        const L=b>0?1.07:b<0?.8:1;for(const t of flip?[0,2,1,0,3,2]:[0,1,2,0,2,3]){P.push(...cs[t]);N.push(a,b,d);Cl.push(c[0]*L,c[1]*L,c[2]*L);}}}
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.setAttribute('color',new THREE.Float32BufferAttribute(Cl,3));return G;}};return o;}
const GC=new Map();const geoOf=(key,fn)=>{if(!GC.has(key))GC.set(key,fn().geo());return GC.get(key);};
function stripAll(root){const rm=[];root.traverse(o=>{if(o.isMesh)rm.push(o);});for(const o of rm)o.parent.remove(o);}
function put(st,piv,key,fn,mat){if(!piv)return;const m=new THREE.Mesh(geoOf(key,fn),mat);m.castShadow=true;m.userData.lps=1;piv.add(m);return m;}
const mt=st=>window.__voxMat?__voxMat(st):new THREE.MeshPhongMaterial({vertexColors:true});
// textures
const plank=(base,seed)=>(i,j,k,w,h,d,x,y,z)=>{const row=Math.floor(y/3),t=.85+.25*hsh(row,0,seed);return sh(base,(y%3===0&&hsh(x>>2,row,seed)<.7)?t*.72:t*(.95+.1*hsh(x,y,z)));};
const stone=(base,seed,ch=4)=>(i,j,k,w,h,d,x,y,z)=>{const co=Math.floor(y/ch),br=Math.floor((x+z+(co&1)*3)/6);const m=(y%ch===ch-1)||((x+z+(co&1)*3)%6===5);return sh(base,m?.72:.88+.18*hsh(br,co,seed)+.06*hsh(x,y,z));};
const noisy=(base,a=.12,seed=0)=>(i,j,k,w,h,d,x,y,z)=>sh(base,1-a+2*a*hsh(x??i,y??j,z??k,seed));
// ---------------- ooze ----------------
function vOoze(st,color){const M=mt(st),c=C(color),lt=sh(c,1.35),dk=sh(c,.62),BONE=C(0xd8ceb0),DK=[.05,.03,.03];stripAll(st.g);
  const key='ooze'+color;
  put(st,st.body,key+'b',()=>{const b=VB(.05);
    for(let i=-13;i<=13;i++)for(let j=0;j<=15;j++)for(let k=-12;k<=12;k++){const w=.1*Math.sin(i*.9+k*.7+j*.5);
      const r=(i/12.5)**2+((j-6)/(j<6?6.6:8.5))**2+(k/11.5)**2;if(r<=1+w)b.set(i,j,k,j<=1?dk:hsh(i,j,k,3)>.94?lt:(j>9&&hsh(i>>1,j,k>>1)>.6)?sh(lt,.92):noisy(c,.07)(0,0,0,0,0,0,i,j,k));}
    for(const[x,y,z,r]of[[7,4,-4,4],[-6,4,3,4],[1,11,-4,3],[-3,3,-7,3]])b.ell(x,y,z,r,r-1,r,(a,bb,cc,X,Y,Z)=>Y<=1?dk:noisy(c,.08)(0,0,0,0,0,0,X,Y,Z));
    for(let t=0;t<5;t++){b.set(12-(t>>1),7+t,-3,BONE);b.set(12-(t>>1),7+t,-2,BONE);}           // a rib arc through the side
    for(let t=0;t<4;t++)b.set(-12,5+t,4-t,BONE);
    return b;},M);
  put(st,st.maw,key+'m',()=>{const b=VB(.05);b.box(-4,-2,2,8,4,2,DK);for(let x=-4;x<4;x+=2){b.set(x,1,4,BONE);b.set(x+1,-2,4,BONE);}b.box(-5,-3,1,10,6,1,sh(c,.75));return b;},M);
  st.g.traverse(o=>{});const eyes=[];st.body.children.forEach(p=>{if(p.isObject3D&&!p.isMesh&&p!==st.maw)eyes.push(p);});
  for(const e of(st.eyes||[])){const p=e.position,q=1-(p.x/.64)**2-((p.y-.32)/.43)**2,dz=Math.max(0,Math.round(((q>0?.575*Math.sqrt(q):0)-p.z)/.04));
    put(st,e,'oozeEye'+dz,()=>{const b=VB(.04);b.box(-1,-1,dz-1,3,3,2,[2,1.8,.55]);b.set(0,0,dz+1,[.03,.02,0]);b.set(0,1,dz+1,[.03,.02,0]);b.box(-1,-1,0,3,3,Math.max(0,dz-1),sh(c,.8));return b;},M);}
  return st;}
// ---------------- chest / mimic ----------------
const WOOD=C(0x7a4e28),WOODD=C(0x4a2e18),IRON=C(0x6a665e),GOLD=C(0xd8b050,1.1);
function chestBody(b,mim){b.box(-13,0,-8,26,12,16,(i,j,k,w,h,d,x,y,z)=>{if(x===-10||x===-9||x===-1||x===0||x===9||x===10)return noisy(IRON,.1)(0,0,0,0,0,0,x,y,z);if(y===11&&!(x===-13||x===12||z===-8||z===7))return mim?[.25,.04,.05]:WOODD;return plank(WOOD,1)(i,j,k,w,h,d,x,y,z);});
  for(const x of[-13,12])for(const z of[-8,7])b.box(x,0,z,1,12,1,IRON);}
function lidShape(b,mim){for(let x=-13;x<=12;x++)for(let k=0;k<16;k++){const ym=Math.floor(Math.sqrt(8.5*8.5-(k-7.5)**2));for(let j=0;j<=ym;j++){
  const band=x===-10||x===-9||x===-1||x===0||x===9||x===10;const outer=j>=ym-1||k===0||k===15||x===-13||x===12;
  b.set(x,j,k,band?noisy(IRON,.1)(0,0,0,0,0,0,x,j,k):outer?plank(WOOD,2)(0,0,0,0,0,0,x,j+40,k):(mim?[.3,.05,.06]:WOODD));}}}
function vMimic(st){const M=mt(st),FL=C(0x8a2a30),T=C(0xe8e0c8);stripAll(st.g);
  put(st,st.body,'mimB',()=>{const b=VB(.05);chestBody(b,true);for(let x=-12;x<12;x+=2){b.set(x,12,7,T);b.set(x,13,7,sh(T,.9));}for(const x of[-13,12])for(let z=-6;z<6;z+=3)b.set(x,12,z,T);return b;},M);
  put(st,st.lid,'mimL',()=>{const b=VB(.05);lidShape(b,true);for(let x=-12;x<12;x+=2)b.set(x,-1,15,T);
    for(const s of[-1,1])b.box(s*6-1,3,14,2,2,2,[2.2,1.7,.4]).set(s*6,3,16,[.05,.03,0]).set(s*6-1,5,15,[.15,.06,.03]).set(s*6,5,15,[.15,.06,.03]);return b;},M);
  put(st,st.tongue,'mimT',()=>{const b=VB(.05);b.box(-2,0,0,4,1,9,(i,j,k)=>sh(FL,.9+.2*hsh(i,k,1)));b.del(-1,0,8).del(0,0,8);return b;},M);
  for(const l of st.legs)put(st,l,'mimLeg',()=>{const b=VB(.05);b.box(-1,-1,-1,2,4,2,FL);b.set(-1,-2,0,T).set(0,-2,0,T);return b;},M);
  return st;}
// ---------------- imp ----------------
function vImp(st){const M=mt(st),SK=C(0x6a7a4a),SD=C(0x4a5832),SL=C(0x8a9a5a),RAG=C(0x4a3828),SACK=C(0x8a7050),DK=[.04,.03,.02],EYE=[2.2,2,.6];stripAll(st.g);
  put(st,st.hips,'impH',()=>{const b=VB(.04);b.box(-3,-2,-2,6,3,5,noisy(RAG,.15,2));for(let x=-3;x<3;x++)if(hsh(x,0,5)>.5)b.del(x,-2,2);return b;},M);
  put(st,st.torso,'impT',()=>{const b=VB(.04);b.box(-4,0,-3,8,8,6,(i,j,k,w,h,d,x,y,z)=>z===2&&Math.abs(x+.5)<2.6&&y<6?SL:noisy(SK,.1,3)(0,0,0,0,0,0,x,y,z));b.box(-3,1,-4,6,6,1,SD);return b;},M);
  put(st,st.head,'impHd',()=>{const b=VB(.04);b.box(-4,-1,-3,8,6,7,noisy(SK,.08,4));
    for(const s of[-1,1])for(let t=0;t<6;t++){b.set(s>0?4+t:-5-t,2+(t>2?1:0)+(t>4?1:0),0,t>3?SD:SK);if(t<4)b.set(s>0?4+t:-5-t,2,1,SK);}
    for(const s of[-1,1]){b.set(s>0?1:-2,2,4,EYE);b.set(s>0?2:-3,3,3,SD);b.set(s>0?1:-2,3,4,SD);}
    b.set(-1,1,4,SD).set(0,1,4,SD).set(0,0,5,SD).set(-1,0,5,SD);for(let x=-3;x<3;x++)b.set(x,-1,4,x%2?[.8,.78,.6]:DK);return b;},M);
  put(st,st.sack,'impS',()=>{const b=VB(.04);b.ell(0,0,0,4,4,3,noisy(SACK,.1,6));b.box(-1,4,-1,2,2,2,RAG);b.box(1,-1,3,2,2,1,sh(SACK,.7));return b;},M);
  for(const a of[st.armL,st.armR]){put(st,a.sh,'impA1',()=>VB(.04).box(-1,-5,-1,2,5,2,SK),M);put(st,a.el,'impA2',()=>VB(.04).box(-1,-5,-1,2,5,2,SD),M);
    put(st,a.hand,'impA3',()=>{const b=VB(.04);b.box(-1,-2,-1,2,2,2,SD);b.set(-1,-3,0,DK).set(0,-3,0,DK).set(0,-3,-1,DK);return b;},M);}
  for(const l of[st.legL,st.legR]){put(st,l.hp,'impL1',()=>VB(.04).box(-1,-5,-1,2,6,2,SK),M);put(st,l.kn,'impL2',()=>VB(.04).box(-1,-5,-1,2,5,2,SD),M);put(st,l.an,'impL3',()=>VB(.04).box(-1,-1,-1,2,1,4,SD),M);}
  return st;}
// ---------------- the skeleton king ----------------
function vKing(st){const M=mt(st),BO=C(0xd8ceb4),BD=C(0xa89c84),GO=C(0xe0b040,1.15),EM=[2.4,1.1,.3],RO=C(0x6a1414),ROD=C(0x3a0a0a),FUR=C(0xb8b0a4),IR=C(0x2e2c2a),IRL=C(0x56524c),DK=[.04,.02,.02];
  const sword=st.tip&&st.tip.parent;stripAll(st.g);const S=.04;
  put(st,st.head,'kgHd',()=>{const b=VB(S);b.box(-5,1,-5,10,8,10,(i,j,k,w,h,d,x,y,z)=>{if(z===4){if(y>=4&&y<=5&&(x===-3||x===-2||x===1||x===2))return(y===5&&(x===-3||x===2))?DK:EM;if(y===3&&(x===-1||x===0))return DK;}return noisy(BO,.07,1)(0,0,0,0,0,0,x,y,z);});
    b.box(-6,9,-6,12,2,12,(i,j,k,w,h,d,x,y,z)=>(x+z)%3?GO:sh(GO,.8));for(const[x,z]of[[-6,-6],[5,-6],[-6,5],[5,5],[-1,5],[0,5],[-6,-1],[5,-1],[-1,-6]])b.box(x,11,z,1,2,1,GO);
    b.set(-1,13,5,GO).set(0,13,5,GO);b.set(-1,10,6,EM).set(0,10,6,EM).set(-4,10,6,[1.6,.2,.2]).set(3,10,6,[1.6,.2,.2]);return b;},M);
  put(st,st.jaw,'kgJ',()=>{const b=VB(S);b.box(-4,-2,0,8,2,5,BD);for(let x=-4;x<4;x+=2)b.set(x,0,4,BO);return b;},M);
  put(st,st.torso,'kgT',()=>{const b=VB(S);b.box(-1,0,-3,2,13,2,BD);
    for(const[n,y]of[[0,4],[1,7],[2,10]]){const w=n?12:10;for(let i=0;i<w;i++)for(let k=0;k<8;k++)if(i===0||i===w-1||k===0||k===7){if(k===7&&Math.abs(i-(w-1)/2)<1)continue;b.set(-w/2+i,y,-4+k,(i+k)%4?BO:BD);}}
    b.box(-8,12,-5,16,2,10,noisy(FUR,.12,2));b.box(-7,1,-6,14,11,1,(i,j,k,w,h,d,x,y,z)=>x===-7||x===6||y===1?GO:noisy(RO,.12,3)(0,0,0,0,0,0,x,y,z));
    for(let y=4;y<12;y+=2)b.set(-5+(y>>1)%3,y,4,GO);return b;},M);
  put(st,st.hips,'kgH',()=>{const b=VB(S);b.box(-5,-1,-2,10,2,4,BO);
    for(let x=-7;x<7;x++)for(let z=-5;z<5;z++){if(!(x===-7||x===6||z===-5||z===4))continue;if(z===4&&Math.abs(x+.5)<2)continue;const bot=-11+Math.floor(hsh(x,z,7)*3);
      for(let y=bot;y<=0;y++)b.set(x,y,z,y===bot?GO:noisy(y<-6?ROD:RO,.1,4)(0,0,0,0,0,0,x,y,z));}return b;},M);
  for(const[a,sd]of[[st.armL,-1],[st.armR,1]]){put(st,a.sh,'kgA1'+sd,()=>{const b=VB(S);b.box(-1,-7,-1,3,8,3,BO);b.box(-3,-2,-3,6,4,6,(i,j,k)=>j===3?GO:IR);b.box(-2,2,-2,4,1,4,IRL);return b;},M);
    put(st,a.el,'kgA2',()=>VB(S).box(-1,-7,-1,3,7,3,BD).box(-2,-3,-2,5,3,5,IR),M);put(st,a.hand,'kgA3',()=>VB(S).box(-1,-3,-1,3,3,3,BO),M);}
  for(const l of[st.legL,st.legR]){put(st,l.hp,'kgL1',()=>VB(S).box(-1,-10,-1,3,10,3,BO),M);put(st,l.kn,'kgL2',()=>VB(S).box(-1,-9,-1,3,9,3,BD).box(-2,-3,-2,5,3,5,IR),M);put(st,l.an,'kgL3',()=>VB(S).box(-2,-1,-2,4,2,6,IR),M);}
  if(sword)put(st,sword,'kgSw',()=>{const b=VB(S);b.box(0,0,0,1,6,1,C(0x2a1c14)).box(-1,0,-1,3,1,3,IR);b.box(-4,6,-1,9,2,3,IR);b.set(0,7,2,EM);
    for(let y=8;y<39;y++){const w=y<36?2:y<38?1:0;for(let x=-w;x<=w;x++)b.set(x,y,0,x===0?(y%3===0?EM:sh(IRL,.9)):Math.abs(x)===w?IRL:IR);}b.set(0,39,0,IRL);return b;},M);
  return st;}
// ---------------- 陽喰らいのザルヴォス: the king who swallowed the fallen sun ----------------
// charred bones split by ember seams, the sun burning inside an open ribcage, a black sun disc on his back, a crown of black thorns
function vZalvos(st){const M=mt(st),CH=C(0x4a4038),CHL=C(0x6a5e52),CHD=C(0x221c18),EM=[2.6,1.05,.25],EMH=[3.2,2,.7],EMD=[1.4,.45,.1],BL=C(0x141012),RB=C(0x2a0e0c),RBD=C(0x160606),GO=C(0x8a6a30);
  const bone=(x,y,z,s=1)=>{const h=hsh(x,y,z,s);return h<.035?EMD:h<.05?EM:sh(CH,.85+.3*hsh(x>>1,y,z,s+3));};
  const sword=st.tip&&st.tip.parent;stripAll(st.g);const S=.04;
  put(st,st.head,'zvHd',()=>{const b=VB(S);b.box(-4,1,-4,8,8,9,(i,j,k,w,h,d,x,y,z)=>{if(z===4){if(y>=4&&y<=5&&(x===-3||x===-2||x===1||x===2))return y===4?EMH:EM;if(y===2&&x>=-2&&x<=1)return x%2?BL:CHD;}return bone(x,y,z,1);});
    b.box(-3,0,1,6,1,4,CHD);
    // crown of black thorns, ember-tipped, tallest at the back
    for(const[x,z,h]of[[-4,-4,6],[3,-4,6],[-1,-5,8],[0,-5,8],[-4,0,4],[3,0,4],[-4,4,3],[3,4,3],[-2,4,2],[1,4,2]]){for(let y=9;y<9+h;y++)b.set(x,y,z,y===8+h?EM:BL);}
    b.box(-5,9,-5,10,1,10,(i,j,k,w,h,d,x,y,z)=>(i===0||i===w-1||k===0||k===d-1)?BL:null);return b;},M);
  put(st,st.jaw,'zvJ',()=>{const b=VB(S);b.box(-3,-2,0,6,2,5,CHD);for(let x=-3;x<3;x+=2)b.set(x,0,4,CHL);b.set(-1,-1,5,EMD).set(0,-1,5,EMD);return b;},M);
  put(st,st.torso,'zvT',()=>{const b=VB(S);b.box(-1,0,-3,2,13,2,CHD);
    // the open ribcage and the swallowed sun
    for(const[n,y]of[[0,3],[1,5],[2,7],[3,9]]){const w=n<2?10:12;for(let i=0;i<w;i++)for(let k=0;k<8;k++)if(i===0||i===w-1||k===0||(k===7&&(i<3||i>w-4))){b.set(-w/2+i,y,-4+k,bone(i,y,k,2));}}
    b.ell(0,6,0,2,2,2,(i,j,k)=>Math.abs(i)+Math.abs(j)+Math.abs(k)<=2?EMH:EM);
    b.box(-8,11,-5,16,3,10,(i,j,k,w,h,d,x,y,z)=>y===13?sh(BL,1.4):noisy(RB,.15,5)(0,0,0,0,0,0,x,y,z));
    // the black sun on his back: a dark disc in a ring of embers
    for(let x=-11;x<=11;x++)for(let y=-11;y<=11;y++){const r=Math.hypot(x,y);if(r>11.4)continue;const c=r>9.6?(Math.atan2(y,x)*6/Math.PI%2<1?EM:EMD):r>8.4?CHD:BL;b.set(x,y+12,-7,c);}
    for(let a=0;a<12;a++){const t=a/12*Math.PI*2;for(let d=12;d<15;d++)if(a%2||d<14)b.set(Math.round(Math.cos(t)*d),Math.round(Math.sin(t)*d)+12,-7,d===12?EMD:EM);}
    return b;},M);
  put(st,st.hips,'zvH',()=>{const b=VB(S);b.box(-5,-1,-2,10,2,4,CHD);
    for(let x=-7;x<7;x++)for(let z=-5;z<5;z++){if(!(x===-7||x===6||z===-5||z===4))continue;if(z===4&&Math.abs(x+.5)<2)continue;const bot=-12+Math.floor(hsh(x,z,9)*4);
      for(let y=bot;y<=0;y++)b.set(x,y,z,y===bot?EMD:noisy(y<-6?RBD:RB,.12,6)(0,0,0,0,0,0,x,y,z));}return b;},M);
  for(const[a,sd]of[[st.armL,-1],[st.armR,1]]){put(st,a.sh,'zvA1'+sd,()=>{const b=VB(S);b.box(-1,-7,-1,3,8,3,(i,j,k,w,h,d,x,y,z)=>bone(x,y,z,4));b.box(-3,-1,-3,6,3,6,(i,j,k)=>j===2?EMD:BL);for(const[x,z]of[[-3,-3],[2,-3],[-3,2],[2,2]])b.box(x,2,z,1,3,1,BL).set(x,5,z,EM);return b;},M);
    put(st,a.el,'zvA2',()=>VB(S).box(-1,-7,-1,3,7,3,(i,j,k,w,h,d,x,y,z)=>bone(x,y,z,5)),M);put(st,a.hand,'zvA3',()=>VB(S).box(-1,-3,-1,3,3,3,CHL),M);}
  for(const l of[st.legL,st.legR]){put(st,l.hp,'zvL1',()=>VB(S).box(-1,-10,-1,3,10,3,(i,j,k,w,h,d,x,y,z)=>bone(x,y,z,6)),M);put(st,l.kn,'zvL2',()=>VB(S).box(-1,-9,-1,3,9,3,(i,j,k,w,h,d,x,y,z)=>bone(x,y,z,7)).box(-2,-2,-2,5,2,5,BL),M);put(st,l.an,'zvL3',()=>VB(S).box(-2,-1,-2,4,2,6,BL),M);}
  // the sun-cleaver: a broad black blade with a molten seam
  if(sword)put(st,sword,'zvSw',()=>{const b=VB(S);b.box(0,0,0,1,7,1,C(0x1a1210)).box(-1,0,-1,3,1,3,GO);b.box(-5,7,-1,11,2,3,BL);b.set(-5,9,0,EM).set(5,9,0,EM);
    for(let y=9;y<42;y++){const w=y<37?3:y<40?2:1;for(let x=-w;x<=w;x++)b.set(x,y,0,x===0?(y%2?EM:EMH):Math.abs(x)===w?CHD:BL);}b.set(0,42,0,EM);return b;},M);
  return st;}
window.__vZalvos=vZalvos;
// ---------------- 沈黙の聖堂層: the silent cathedral's dead ----------------
const CLW=C(0xd8dce4),CLG=C(0x9aa2b0),CLDK=C(0x5a6272),SIL=C(0xb8c4d4),SID=C(0x6a7484),BR=C(0xa07a3a),BRD=C(0x6a4a20),BLU=C(0x3a5a9a),BLD=C(0x223660),
  ICE=[.75,.92,1.25],ICEH=[1.1,1.3,1.6],BONEC=C(0xc8d4e0),BONED=C(0x8a98a8),EYEB=[.6,1.2,2.4],DKC=[.03,.03,.05];
const cloth=(base,seed)=>(i,j,k,w,h,d,x,y,z)=>sh(base,.86+.2*hsh(x>>1,y,z>>1,seed)-((x+z)%3===0?.06:0));
function sword(st){return st.tip&&st.tip.parent;}
// a hooded sister, robed to the floor; she steps through the air behind you
function vNun(st){const M=mt(st),sw=sword(st);stripAll(st.g);const S=.04;
  put(st,st.head,'nuH',()=>{const b=VB(S);b.box(-5,0,-5,10,11,10,(i,j,k,w,h,d,x,y,z)=>{if(z>=3&&x>=-3&&x<=2&&y>=2&&y<=7)return z===4?null:(y===5&&(x===-2||x===1))?EYEB:DKC;return cloth(CLW,1)(0,0,0,0,0,0,x,y,z);});
    b.box(-4,11,-4,8,1,8,cloth(CLW,2));b.box(-5,-2,-6,10,4,2,cloth(CLG,3));for(let x=-5;x<5;x++)b.set(x,1,5,BLU);return b;},M);
  put(st,st.torso,'nuT',()=>{const b=VB(S);b.box(-6,0,-4,12,13,8,(i,j,k,w,h,d,x,y,z)=>x===-1||x===0?(y>3?BLU:BLD):cloth(CLW,4)(0,0,0,0,0,0,x,y,z));
    b.box(-1,4,4,2,3,1,SIL);b.set(-1,3,4,SID).set(0,3,4,SID);return b;},M);
  put(st,st.hips,'nuS',()=>{const b=VB(S);for(let y=-26;y<=1;y++){const w=6+Math.floor((1-y)/5),d=4+Math.floor((1-y)/7);for(let x=-w;x<w;x++)for(let z=-d;z<d;z++){if(!(x===-w||x===w-1||z===-d||z===d-1||y===1||y===-26))continue;
    b.set(x,y,z,y<-23?CLDK:(x===-1||x===0)&&z===d-1?BLU:cloth(CLW,5)(0,0,0,0,0,0,x,y,z));}}return b;},M);
  for(const[a,sd]of[[st.armL,-1],[st.armR,1]]){put(st,a.sh,'nuA1'+sd,()=>VB(S).box(-2,-8,-2,5,9,5,cloth(CLW,6)),M);
    put(st,a.el,'nuA2',()=>{const b=VB(S);for(let y=-8;y<=0;y++){const w=2+Math.floor(-y/3);b.box(-w,y,-w,w*2+1,1,w*2+1,(i,j,k,ww,h,d,x,yy,z)=>(Math.abs(x)===w||Math.abs(z)===w)?(yy===-8?BLU:cloth(CLW,7)(0,0,0,0,0,0,x,yy,z)):(yy===-8?BLD:null));}return b;},M);
    put(st,a.hand,'nuA3',()=>VB(S).box(-1,-3,-1,3,3,3,BONEC),M);}
  if(sw)put(st,sw,'nuSw',()=>{const b=VB(S);b.box(0,0,0,1,7,1,BLD);b.box(-1,7,-1,3,1,3,SIL);for(let y=8;y<30;y++){const c=Math.round(Math.sin((y-8)/22*1.4)*4);b.set(c,y,0,y%3?SIL:CLW);b.set(c+1,y,0,ICE);}return b;},M);
  return st;}
// a bell-ringer bent under his bell: an old bronze bell for a helm, another on a pole
function vBell(st){const M=mt(st),sw=sword(st);stripAll(st.g);const S=.04;
  put(st,st.head,'blH',()=>{const b=VB(S);b.box(-4,0,-4,8,7,8,(i,j,k,w,h,d,x,y,z)=>z===3&&y>=2&&y<=4&&(x===-2||x===1)?EYEB:noisy(BONEC,.08,1)(0,0,0,0,0,0,x,y,z));
    for(let y=6;y<13;y++){const r=y<7?5:y<10?4:3;for(let x=-r;x<r;x++)for(let z=-r;z<r;z++){if(!(x===-r||x===r-1||z===-r||z===r-1||y===13))continue;b.set(x,y,z,y===6?BRD:(x+y)%4?BR:BRD);}}b.box(-1,13,-1,2,2,2,BRD);return b;},M);
  put(st,st.jaw,'blJ',()=>VB(S).box(-3,-2,0,6,2,4,BONED),M);
  put(st,st.torso,'blT',()=>{const b=VB(S);b.box(-7,0,-5,14,13,10,(i,j,k,w,h,d,x,y,z)=>y>9&&z<0?cloth(BLD,8)(0,0,0,0,0,0,x,y,z):cloth(BLU,9)(0,0,0,0,0,0,x,y,z));
    b.box(-8,10,-6,16,3,11,cloth(CLDK,10));b.box(-7,2,-5,14,1,10,C(0x8a7a58));for(const x of[-5,-1,3])b.box(x,-1,5,2,3,1,(i,j)=>j===0?BRD:BR);return b;},M);
  put(st,st.hips,'blS',()=>{const b=VB(S);for(let x=-7;x<7;x++)for(let z=-5;z<5;z++){if(!(x===-7||x===6||z===-5||z===4))continue;for(let y=-12;y<=0;y++)b.set(x,y,z,y===-12?BLD:cloth(BLU,11)(0,0,0,0,0,0,x,y,z));}return b;},M);
  for(const[a,sd]of[[st.armL,-1],[st.armR,1]]){put(st,a.sh,'blA1'+sd,()=>VB(S).box(-2,-8,-2,5,9,5,cloth(BLU,12)).box(-3,-1,-3,7,3,7,BRD),M);
    put(st,a.el,'blA2',()=>VB(S).box(-1,-8,-1,3,8,3,BONEC).box(-2,-3,-2,5,3,5,cloth(CLDK,13)),M);put(st,a.hand,'blA3',()=>VB(S).box(-2,-3,-2,4,4,4,BONEC),M);}
  for(const l of[st.legL,st.legR]){put(st,l.hp,'blL1',()=>VB(S).box(-1,-10,-1,3,10,3,BONEC),M);put(st,l.kn,'blL2',()=>VB(S).box(-1,-9,-1,3,9,3,BONED),M);put(st,l.an,'blL3',()=>VB(S).box(-2,-1,-2,4,2,6,BRD),M);}
  // the striker: a long beam of wood, banded in bronze, swung like a ram
  if(sw)put(st,sw,'blSw',()=>{const b=VB(S);b.box(0,-4,0,1,26,1,C(0x3a2a1a));const WD=C(0x6a4a2a),WL=C(0x8a6438);
    b.box(-3,22,-9,6,6,18,(i,j,k,w,h,d,x,y,z)=>(z===-9||z===8)?C(0x4a3420):(z===-6||z===5)?BR:(y+x+z)%3?WD:WL);b.box(-1,21,-1,2,1,2,BRD);return b;},M);
  return st;}
// a spirit of the choir: no feet, an open hymnal, a mouth that glows when it sings
function vChoir(st){const M=mt(st);stripAll(st.g);const S=.04;const SP=C(0xa8c0e8),SPD=C(0x6a84b8);
  put(st,st.head,'chH',()=>{const b=VB(S);b.box(-4,0,-4,8,9,8,(i,j,k,w,h,d,x,y,z)=>{if(z===3){if(y===5&&(x===-2||x===1))return EYEB;if(y===2&&x>=-1&&x<=0)return ICEH;if(y>=1&&y<=6&&x>=-3&&x<=2)return DKC;}return cloth(SP,14)(0,0,0,0,0,0,x,y,z);});
    b.box(-5,8,-5,10,2,10,cloth(SPD,15));return b;},M);
  put(st,st.torso,'chT',()=>{const b=VB(S);b.box(-5,0,-3,10,12,6,cloth(SP,16));for(let x=-6;x<6;x++)for(let z=-4;z<4;z++)if(x===-6||x===5||z===-4||z===3)b.set(x,11,z,(x+z)%2?CLW:CLG);return b;},M);
  put(st,st.hips,'chS',()=>{const b=VB(S);for(let y=-20;y<=0;y++){const w=5+Math.floor(-y/6),d=3+Math.floor(-y/8);for(let x=-w;x<w;x++)for(let z=-d;z<d;z++){if(!(x===-w||x===w-1||z===-d||z===d-1))continue;if(y<-12&&hsh(x,y,z,17)<(-12-y)/9)continue;b.set(x,y,z,cloth(y<-10?SPD:SP,18)(0,0,0,0,0,0,x,y,z));}}return b;},M);
  for(const[a,sd]of[[st.armL,-1],[st.armR,1]]){put(st,a.sh,'chA1'+sd,()=>VB(S).box(-2,-8,-2,4,9,4,cloth(SP,19)),M);put(st,a.el,'chA2',()=>VB(S).box(-2,-7,-2,4,7,4,cloth(SPD,20)),M);
    put(st,a.hand,'chA3'+sd,()=>{const b=VB(S).box(-1,-2,-1,2,2,2,ICE);if(sd<0)b.box(-3,-4,0,6,1,4,(i,j,k)=>i===3?BRD:CLW).box(-3,-5,0,6,1,4,BLD);return b;},M);}
  return st;}
// the cold dead: pale bones, frost on the shoulders and along the spine
function vFrost(st){const M=mt(st),sw=sword(st);stripAll(st.g);const S=.04;const BN=(x,y,z)=>hsh(x,y,z,21)<.08?ICE:noisy(BONEC,.08,22)(0,0,0,0,0,0,x,y,z);
  put(st,st.head,'frH',()=>{const b=VB(S);b.box(-4,0,-4,8,8,8,(i,j,k,w,h,d,x,y,z)=>z===3&&y===4&&(x===-2||x===1)?EYEB:z===3&&y===2&&x>=-2&&x<=1?DKC:BN(x,y,z));for(const[x,z,h]of[[-3,-3,3],[2,-3,4],[-1,-4,5]])for(let y=8;y<8+h;y++)b.set(x,y,z,y===7+h?ICEH:ICE);return b;},M);
  put(st,st.jaw,'frJ',()=>VB(S).box(-3,-2,0,6,2,4,BONED),M);
  put(st,st.torso,'frT',()=>{const b=VB(S);b.box(-1,0,-2,2,12,2,BONED);for(const y of[3,5,7,9]){for(let x=-4;x<4;x++)for(let z=-3;z<3;z++)if(x===-4||x===3||z===-3||z===2){if(z===2&&Math.abs(x+.5)<1)continue;b.set(x,y,z,BN(x,y,z));}}
    for(let y=2;y<12;y+=2)b.set(0,y,-3,ICE).set(0,y+1,-4,ICEH);for(const s of[-1,1])for(let k=0;k<4;k++)b.set(s*(4+k),11+k,0,k===3?ICEH:ICE);return b;},M);
  put(st,st.hips,'frP',()=>VB(S).box(-4,-2,-2,8,2,4,BONED).box(-5,-6,-3,10,4,6,cloth(CLDK,23)),M);
  for(const[a,sd]of[[st.armL,-1],[st.armR,1]]){put(st,a.sh,'frA1'+sd,()=>VB(S).box(-1,-8,-1,2,8,2,BONEC).box(-2,-1,-2,4,2,4,ICE),M);put(st,a.el,'frA2',()=>VB(S).box(-1,-7,-1,2,7,2,BONED),M);put(st,a.hand,'frA3',()=>VB(S).box(-1,-2,-1,2,2,2,BONEC),M);}
  for(const l of[st.legL,st.legR]){put(st,l.hp,'frL1',()=>VB(S).box(-1,-9,-1,2,9,2,BONEC),M);put(st,l.kn,'frL2',()=>VB(S).box(-1,-9,-1,2,9,2,BONED),M);put(st,l.an,'frL3',()=>VB(S).box(-1,-1,-1,3,1,4,BONED),M);}
  if(sw)put(st,sw,'frSw',()=>{const b=VB(S);b.box(0,0,0,1,6,1,BLD);b.box(-2,6,-1,5,1,3,SID);for(let y=7;y<28;y++){const w=y<25?1:0;for(let x=-w;x<=w;x++)b.set(x,y,0,x===0?ICEH:ICE);}return b;},M);
  return st;}
// 無音の聖女ヴェルミナ: veiled, robed to the floor and floating, a ring of frozen bells behind her head, a staff crowned with a bell that never rings
function vVermina(st){const M=mt(st),sw=sword(st);stripAll(st.g);const S=.04;const GD=C(0xd8c890),GDD=C(0x9a8850),VW=C(0xc8d0dc),VB2=C(0x2c4680);
  put(st,st.head,'vmH',()=>{const b=VB(S);
    b.box(-4,0,-4,8,9,8,(i,j,k,w,h,d,x,y,z)=>z===3?(y===4&&(x===-2||x===1)?EYEB:(y>=1&&y<=6?C(0xdce4f0):VW)):VW);
    b.box(-5,1,-5,10,10,2,cloth(VW,30));b.box(-5,1,-5,1,10,10,cloth(VW,31));b.box(4,1,-5,1,10,10,cloth(VW,31));b.box(-5,9,-5,10,2,10,cloth(VW,32));   // the veil, over the head and down the back
    for(let x=-5;x<5;x++)b.set(x,8,5,(x&1)?VB2:GD);                                                                                     // embroidered hem across the brow
    b.box(-3,11,-3,6,1,6,GD);for(const[x,z]of[[-3,-3],[2,-3],[-3,2],[2,2],[0,3],[-1,-4]])b.box(x,12,z,1,2,1,GD);                          // a thin gold circlet
    // the halo: a ring of eight small bells, frozen
    for(let n=0;n<64;n++){const t=n/64*Math.PI*2;for(const rr of[10,11])b.set(Math.round(Math.cos(t)*rr),Math.round(Math.sin(t)*rr)+6,-7,rr===10?SID:SIL);}
    for(let n=0;n<8;n++){const t=n/8*Math.PI*2,cx=Math.round(Math.cos(t)*10),cy=Math.round(Math.sin(t)*10)+6;const bx=Math.round(Math.cos(t)*10.5),by=Math.round(Math.sin(t)*10.5)+6;b.box(bx-1,by-1,-9,3,3,3,(i,j,k)=>j===0?BRD:(i+k)%2?BR:GD);b.set(bx,by+2,-8,GDD).set(bx,by-2,-8,ICEH);}
    return b;},M);
  put(st,st.torso,'vmT',()=>{const b=VB(S);b.box(-6,0,-4,12,13,8,(i,j,k,w,h,d,x,y,z)=>(x===-3||x===2)&&z===3?VB2:(x===-2||x===1)&&z===3?GD:cloth(VW,33)(0,0,0,0,0,0,x,y,z));
    b.box(-7,11,-5,14,3,10,(i,j,k,w,h,d,x,y,z)=>y===13?GD:cloth(VW,34)(0,0,0,0,0,0,x,y,z));b.box(-1,5,4,2,4,1,GDD);b.set(-1,9,4,ICE).set(0,9,4,ICE);return b;},M);
  put(st,st.hips,'vmS',()=>{const b=VB(S);for(let y=-30;y<=1;y++){const w=6+Math.floor((1-y)/4),d=4+Math.floor((1-y)/6);for(let x=-w;x<w;x++)for(let z=-d;z<d;z++){if(!(x===-w||x===w-1||z===-d||z===d-1||y===1))continue;
      if(y<-24&&hsh(x,y,z,35)<(-24-y)/7)continue;b.set(x,y,z,(x===-3||x===2)&&z===d-1?VB2:(x===-2||x===1)&&z===d-1?GD:y<-26?C(0xb8c8e0):cloth(VW,36)(0,0,0,0,0,0,x,y,z));}}return b;},M);
  for(const[a,sd]of[[st.armL,-1],[st.armR,1]]){put(st,a.sh,'vmA1'+sd,()=>VB(S).box(-2,-8,-2,5,9,5,cloth(VW,37)).box(-3,-1,-3,7,2,7,GD),M);
    put(st,a.el,'vmA2',()=>{const b=VB(S);for(let y=-9;y<=0;y++){const w=2+Math.floor(-y/3);b.box(-w,y,-w,w*2+1,1,w*2+1,(i,j,k,ww,h,d,x,yy,z)=>(Math.abs(x)===w||Math.abs(z)===w)?(yy===-9?VB2:cloth(VW,38)(0,0,0,0,0,0,x,yy,z)):(yy===-9?VB2:null));}return b;},M);
    put(st,a.hand,'vmA3',()=>VB(S).box(-1,-3,-1,3,3,3,C(0xe8ecf4)),M);}
  // the staff: silver, a hand-bell at the top with an ice clapper that does not move
  if(sw)put(st,sw,'vmSw',()=>{const b=VB(S);b.box(0,-8,0,1,44,1,SIL);b.box(-1,-9,-1,3,2,3,GD);for(let y=10;y<34;y+=8)b.box(-1,y,-1,3,1,3,GD);
    for(let y=36;y<46;y++){const r=y<37?4.6:y<39?4:y<42?3.4:y<44?2.6:1.8;for(let x=-5;x<=5;x++)for(let z=-5;z<=5;z++){if(x*x+z*z>r*r)continue;b.set(x,y,z,y===36?GDD:(x+y+z)%4?SIL:C(0xe0e6f0));}}
    b.box(-1,37,-1,2,3,2,ICEH);b.box(-1,46,-1,2,2,2,GD);return b;},M);
  return st;}
window.__vVermina=vVermina;
Object.assign(window,{__vNun:vNun,__vBell:vBell,__vChoir:vChoir,__vFrost:vFrost});

window.__vc={vOoze,vMimic,vImp,vKing};
// hook the builders (after the old ones are defined; the creature voxelifier stays as fallback for the rest)
const _oz=ooze;ooze=function(color){const st=_oz(color);try{return vOoze(st,color);}catch(e){console.error(e);return st;}};
const _mi=mimic;mimic=function(){const st=_mi();try{return vMimic(st);}catch(e){console.error(e);return st;}};
const _im=imp;imp=function(){const st=_im();try{return vImp(st);}catch(e){console.error(e);return st;}};
window.__vKing=vKing;
// ---------------- props: chest, gate, pillar, doorway ----------------
const PM=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:1,specular:new THREE.Color(0,0,0)});
PM.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=vColor*0.18;');};
const putP=(par,key,fn)=>{const m=new THREE.Mesh(geoOf(key,fn),PM);m.castShadow=true;m.receiveShadow=true;m.userData.lps=1;par.add(m);return m;};
const markP=g=>{g.userData.vx=1;return g;};
const _ch=chest;chest=function(...a){const ch=_ch(...a);try{const g=ch.g;stripAll(g);markP(g);
  putP(g,'chB',()=>{const b=VB(.05);chestBody(b,false);b.box(-2,7,8,4,4,1,GOLD).set(-1,8,9,[.1,.07,.03]).set(0,8,9,[.1,.07,.03]);return b;});
  putP(ch.lid,'chL',()=>{const b=VB(.05);lidShape(b,false);return b;});}catch(e){console.error(e);}return ch;};
const _gt=makeGate;makeGate=function(x,z){const G=_gt(x,z);try{stripAll(G.g);markP(G.g);const IRN=C(0x5a564e),DKI=C(0x2a2826);
  putP(G.bars,'gate',()=>{const b=VB(.07);for(let i=-3;i<=3;i++){b.box(i*6,0,0,1,30,1,(a,j)=>noisy(IRN,.12,i)(0,0,0,0,0,0,i,j,0));b.set(i*6,-1,0,IRN).set(i*6,-2,0,sh(IRN,1.2));}
    for(const y of[5,15,25])b.box(-21,y,0,43,1,1,(i)=>i%6===3?sh(IRN,1.3):DKI);return b;});}catch(e){console.error(e);}return G;};
const lastProp=n0=>floorG.children[n0];
const _pl=pillar;pillar=function(x,z,broken){const n0=floorG.children.length;const r=_pl(x,z,broken);try{const g=lastProp(n0);if(g){stripAll(g);markP(g);const S0=C(0xb4ae9e),D0=C(0x8e887a);
  putP(g,'pil'+(broken?'b':''),()=>{const b=VB(.07);b.box(-8,0,-8,16,4,16,stone(D0,1,2));b.box(-7,4,-7,14,3,14,stone(S0,2,3));
    const H=broken?20:60;for(let y=7;y<7+H;y++)for(let i=-6;i<=6;i++)for(let k=-6;k<=6;k++){const r2=i*i+k*k;if(r2>34)continue;
      if(broken&&y>7+H-6&&hsh(i,k,9)*6<y-(7+H-6))continue;const flute=r2>26&&((Math.round(Math.atan2(k,i)/.785)&1)===0);
      b.set(i,y,k,flute?sh(D0,.95):stone(S0,3,5)(0,0,0,0,0,0,i,y,k));}
    if(!broken){b.box(-7,67,-7,14,3,14,stone(S0,4,3));b.box(-8,70,-8,16,4,16,stone(D0,5,2));}return b;});}}catch(e){console.error(e);}return r;};
const _dw=doorway;doorway=function(dr){const n0=floorG.children.length;const r=_dw(dr);try{const g=lastProp(n0);if(g){stripAll(g);markP(g);
  const south=dr.side==='s'||dr.side==='e',H=(dr.side==='n'||dr.side==='w')?3.4:.9,hv=Math.round(H/.07);
  if(dr.main)putP(g,'dwM'+hv+south,()=>{const b=VB(.07),S0=C(0xb8b2a2),D0=C(0x8a8476);for(const k of[-1,1]){const cx=Math.round(k*1.85/.07);b.box(cx-4,0,-5,8,hv,11,stone(S0,6,4));b.box(cx-5,0,-6,10,4,12,stone(D0,7,2));}
    if(!south)b.box(-31,hv,-6,62,7,12,stone(D0,8,3));return b;});
  else putP(g,'dwW'+hv+south,()=>{const b=VB(.07),W=C(0x4a3220),I=C(0x4a4844),BO=C(0xd8d0b8);for(const k of[-1,1]){const cx=Math.round(k*1.7/.07);b.box(cx-2,0,-2,5,hv,5,plank(W,9));for(let y=7;y<hv;y+=11)b.box(cx-3,y,-3,7,1,7,I);}
    if(!south){b.box(-26,hv,-3,53,4,6,plank(W,10));b.box(-2,hv-4,2,5,4,4,BO).set(-1,hv-2,6,[.05,.03,.03]).set(1,hv-2,6,[.05,.03,.03]);}return b;});}}catch(e){console.error(e);}return r;};

// ================= round 2: the eye, the rust eater, and every remaining prop =================
const glowOf=m=>((m.material&&m.material.uniforms&&m.material.uniforms.uEmit?m.material.uniforms.uEmit.value:0)||0);
function stripKeep(root){const rm=[];root.traverse(o=>{if(o.isMesh&&!(glowOf(o)>.35||(o.material&&o.material.transparent)))rm.push(o);});for(const o of rm)o.parent.remove(o);}
function line(b,x0,y0,z0,x1,y1,z1,c,th=0){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0))|0;for(let t=0;t<=n;t++){const u=n?t/n:0,x=Math.round(x0+(x1-x0)*u),y=Math.round(y0+(y1-y0)*u),z=Math.round(z0+(z1-z0)*u);
  b.set(x,y,z,typeof c==='function'?c(t,n):c);if(th)for(const[a,d]of[[1,0],[0,1],[1,1]])b.set(x+a,y,z+d,typeof c==='function'?c(t,n):c);}}
function cyl(b,cx,y0,cz,r,h,f,hollow=0){for(let y=0;y<h;y++)for(let i=-Math.ceil(r);i<=Math.ceil(r);i++)for(let k=-Math.ceil(r);k<=Math.ceil(r);k++){const d=Math.hypot(i,k);if(d<=r+.3&&(!hollow||d>=r-hollow))b.set(cx+i,y0+y,cz+k,typeof f==='function'?f(i,y,k,d):f);}}
// ---- the gazer: a bloodshot eyeball with lids and dangling tendrils ----
function vGazer(st){const M=mt(st),WH=C(0xe8e0d0),FL=C(0x8a5a60),FD=C(0x6a3a44),IR=C(0xb02020),VE=C(0x8a2030);stripAll(st.g);
  put(st,st.body,'gzB',()=>{const b=VB(.05);b.ell(0,0,0,8,8,8,(i,j,k)=>{if(k>=5&&i*i+j*j<=4)return(i*i+j*j<=1)?[2.4,2,.6]:IR;if(k>=4&&i*i+j*j<=9)return IR;if(k<-2)return noisy(FL,.1)(0,0,0,0,0,0,i,j,k);
    return hsh(i,j,k,5)>.9?VE:noisy(WH,.05)(0,0,0,0,0,0,i,j,k);});return b;},M);
  put(st,st.lidT,'gzLT',()=>{const b=VB(.05);for(let i=-9;i<=9;i++)for(let j=4;j<=9;j++)for(let k=-9;k<=9;k++){const r=Math.hypot(i,j,k);if(r>=8.2&&r<=9.4&&k>-4)b.set(i,j,k,noisy(FL,.1)(0,0,0,0,0,0,i,j,k));}return b;},M);
  put(st,st.lidB,'gzLB',()=>{const b=VB(.05);for(let i=-9;i<=9;i++)for(let j=-9;j<=-5;j++)for(let k=-9;k<=9;k++){const r=Math.hypot(i,j,k);if(r>=8.2&&r<=9.4&&k>-4)b.set(i,j,k,noisy(FD,.1)(0,0,0,0,0,0,i,j,k));}return b;},M);
  for(const p of st.tend)put(st,p,'gzT',()=>{const b=VB(.04);for(let y=0;y<16;y++){const w=y<6?1:0;b.box(-w,-y,-w,1+w,1,1+w,y%3?FL:FD);}return b;},M);
  return st;}
// ---- the rust eater: a segmented, rust-plated crawler ----
function vRust(st){const M=mt(st),SH=C(0x8a4a24),SD=C(0x5a3018),BE=C(0xb89a70),LG=C(0x6a4a30),FE=C(0xd8a070),EY=[2.2,1.8,.6];stripAll(st.g);
  put(st,st.body,'reB',()=>{const b=VB(.05);for(let i=0;i<4;i++){const z=Math.round((.35-i*.24)/.05),r=Math.round((.34-Math.abs(i-1.2)*.05)/.05);
    b.ell(0,1,z,r,Math.round(r*.6),Math.round(r*.6),(a,bb,c,X,Y,Z)=>Y<=-1?BE:((X+Z)%4===0&&Y>1)?sh(i%2?SD:SH,1.25):noisy(i%2?SD:SH,.1)(0,0,0,0,0,0,X,Y,Z));}return b;},M);
  put(st,st.head,'reH',()=>{const b=VB(.05);b.ell(0,0,1,3,2,3,noisy(SD,.1));b.set(-2,1,4,EY).set(2,1,4,EY);b.box(-1,-1,4,3,1,1,[.1,.05,.03]);return b;},M);
  for(const f of st.feelers){put(st,f,'reF',()=>{const b=VB(.03);for(let z=0;z<25;z++)b.set(0,0,z,z%4?FE:sh(FE,.8));return b;},M);const tip=f.children.find(c=>!c.isMesh);if(tip)put(st,tip,'reFt',()=>VB(.03).box(-1,-1,-1,2,2,2,FE),M);}
  for(const L of st.legs)put(st,L.p,'reL'+L.s,()=>{const b=VB(.04);line(b,0,0,0,L.s*8,-6,0,(t)=>t%3?LG:sh(LG,.8));return b;},M);
  return st;}
const _gz=gazer;gazer=function(){const st=_gz();try{return vGazer(st);}catch(e){console.error(e);return st;}};
const _re=rustEater;rustEater=function(){const st=_re();try{return vRust(st);}catch(e){console.error(e);return st;}};
// ---- props ----
const WD=C(0x8a6034),WDD=C(0x5c3c1e),IRN=C(0x58534c),STN=C(0x8a857c),BRK=C(0x8a8478),BRL=C(0xa49e90),BONE=C(0xd8d0b8),CLO=C(0x4a3a2c),CLD=C(0x2e2620);
const wrapP=(name,model)=>{try{const f0=eval(name);if(typeof f0!=='function')return;eval(name+'=function(...a){const n0=floorG.children.length;const r=f0(...a);try{model(floorG.children.slice(n0),a,r);}catch(e){console.error(e);}return r;}');}catch(e){console.error(e);}};
const redo=(g,key,fn,keep=true)=>{(keep?stripKeep:stripAll)(g);markP(g);return putP(g,key,fn);};
wrapP('crate',(G,a)=>{const s=a[2]||1,n=Math.round(18*s);redo(G[0],'crate'+n,()=>{const b=VB(.05);b.box(-n/2,0,-n/2,n,n,n,(i,j,k,w,h,d)=>{const e=(i===0||i===w-1)+(j===0||j===h-1)+(k===0||k===d-1)>=2;
  if(e)return WDD;const fr=(k===d-1||k===0)&&(Math.abs(i-j)<=1);const sd=(i===0||i===w-1)&&(Math.abs(k-j)<=1);return fr||sd?sh(WDD,1.1):plank(WD,3)(i,j,k,w,h,d,i,j,k);});return b;});});
wrapP('bones',G=>redo(G[0],'bones',()=>{const b=VB(.04);b.box(-3,0,-3,6,5,6,noisy(BONE,.08));b.set(-2,2,3,[.05,.04,.03]).set(1,2,3,[.05,.04,.03]);line(b,4,0,4,16,0,9,BONE);line(b,-4,0,-5,-14,0,-9,sh(BONE,.9));return b;}));
wrapP('barrel',G=>redo(G[0],'barrel',()=>{const b=VB(.05),RD=C(0x8a2a1a);cyl(b,0,0,0,7,20,(i,y,k)=>{if(y===19&&Math.hypot(i,k)<6)return[.08,.05,.03];if(y===2||y===3||y===16||y===17)return RD;
  const a=Math.atan2(k,i),st=Math.floor((a+Math.PI)/(Math.PI/8));return sh(C(0x5a3a22),.85+.25*hsh(st,0,4)+(y%5===0?-.06:0));});
  for(let i=-6;i<=9;i++)for(let k=-5;k<=10;k++)if(Math.hypot(i-2,(k-3)*.8)<7&&Math.hypot(i,k)>7.4)b.set(i,0,k,[.06,.04,.03]);return b;}));
wrapP('torch',G=>redo(G[0],'torch',()=>{const b=VB(.04);b.box(-1,45,0,3,10,2,IRN);b.box(-1,46,2,3,2,8,IRN);line(b,0,50,7,0,60,12,(t)=>t%3?C(0x6a4a2c):sh(C(0x6a4a2c),.8),0);
  b.box(-2,60,10,5,3,5,(i,j,k)=>j===2&&i>0&&i<4&&k>0&&k<4?[2.2,1.1,.4]:IRN);return b;}));
wrapP('brazier',G=>redo(G[0],'brazier',()=>{const b=VB(.05);for(let t=0;t<3;t++){const a=t/3*6.283;line(b,Math.round(Math.cos(a)*7),0,Math.round(Math.sin(a)*7),Math.round(Math.cos(a)*5),18,Math.round(Math.sin(a)*5),IRN);}
  for(let y=0;y<6;y++)cyl(b,0,17+y,0,6+y*.5,1,(i,yy,k,d)=>d>=4.6+y*.5?noisy(IRN,.12)(0,0,0,0,0,0,i,y,k):(y===5?[2.2,.9,.3]:[.3,.1,.05]));cyl(b,0,23,0,9.5,1,IRN,1.2);return b;}));
wrapP('bonfire',G=>redo(G[0],'bonfire',()=>{const b=VB(.05);cyl(b,0,0,0,12,1,(i,y,k)=>noisy(C(0x3a342e),.15)(0,0,0,0,0,0,i,0,k));
  for(let t=0;t<10;t++){const a=t/10*6.283;b.ell(Math.round(Math.cos(a)*15),1,Math.round(Math.sin(a)*15),2,2,2,noisy(STN,.12,t));}
  for(let t=0;t<5;t++){const a=t/5*6.283+.3;line(b,Math.round(Math.cos(a)*9),1,Math.round(Math.sin(a)*9),0,14,0,(u)=>u%4?C(0x5a3a22):C(0x3a2414),1);}
  for(let t=0;t<12;t++)b.set(Math.round(Math.cos(t)*4),1,Math.round(Math.sin(t*1.7)*4),[2.4,1,.35]);return b;}));
wrapP('pews',G=>{for(const g of G)redo(g,'pew',()=>{const b=VB(.05);b.box(-26,6,-5,52,2,10,plank(C(0x5a3c24),5));b.box(-26,8,4,52,8,2,plank(C(0x5a3c24),6));for(const x of[-24,22])b.box(x,0,-5,2,6,10,C(0x3e2818));return b;});});
wrapP('church',G=>redo(G[0],'altar',()=>{const b=VB(.05),S0=C(0xb0a898),D0=C(0x6a645a),CL=C(0x6a2a24);b.box(-16,0,-7,32,18,14,stone(S0,11,4));b.box(-18,18,-8,36,2,16,D0);b.box(-12,20,-8,24,1,17,(i)=>i%6===0?C(0xc8a040):CL);
  b.box(-1,20,-6,3,32,3,D0);b.box(-7,42,-6,15,3,3,D0);for(const[dx,h]of[[-12,4],[-7,6],[7,4],[12,6]])b.box(dx,20,3,1,h,1,C(0xe8e0c8));return b;}));
wrapP('peddler',G=>redo(G[0],'peddler',()=>{const b=VB(.05);for(let y=0;y<21;y++){const r=8-y*.25;cyl(b,0,y,0,r,1,(i,yy,k)=>noisy(y%7===0?CLD:CLO,.1)(0,0,0,0,0,0,i,y,k));}
  b.ell(0,23,0,5,5,5,(i,j,k)=>k>=3&&Math.abs(i)<=3&&j<=1&&j>=-3?[.04,.03,.03]:noisy(CLD,.08)(0,0,0,0,0,0,i,j,k));
  b.box(-5,13,-11,10,14,7,plank(C(0x6a4a2a),7));b.box(-6,26,-11,12,2,8,IRN);line(b,8,0,2,8,34,2,C(0x6a4a2a));b.box(7,31,2,3,4,3,IRN);return b;}));
wrapP('buildStairs',G=>redo(G[0],'stairs',()=>{const b=VB(.07);for(let i=0;i<7;i++){const h=Math.round(.34*(i+1)/.07);b.box(-23,0,-Math.round(i*.5/.07)-4,46,h,7,stone(BRK,20+i,3));b.box(-24,h,-Math.round(i*.5/.07)+2,48,1,1,C(0x6e685e));}
  for(const s of[-1,1])b.box(s*25-3,Math.round(2.3/.07),-50,7,46,7,stone(BRL,30,4));
  for(let t=0;t<=24;t++){const a=t/24*Math.PI;b.box(Math.round(-Math.cos(a)*25)-3,Math.round((5.5+Math.sin(a)*1.1)/.07),-50,7,7,7,stone(BRL,31,4));}return b;}));
wrapP('exitDoor',(G,a,r)=>{const g=G[0];if(!g)return;stripKeep(g);markP(g);const S0=C(0x8e887c),WD2=C(0x5e3e24),I2=C(0x4a4640);
  putP(g,'exitF',()=>{const b=VB(.07);for(const s of[-1,1])b.box(s*20-4,0,-2,7,43,8,stone(S0,40,4));b.box(-24,43,-2,48,7,9,stone(S0,41,3));b.box(-16,0,-2,32,41,1,[.06,.05,.04]);return b;});
  for(const[L,s]of[[EXIT.L,1],[EXIT.R,-1]]){stripKeep(L);putP(L,'exitL'+s,()=>{const b=VB(.07);const x0=s>0?0:-16;b.box(x0,0,-1,16,40,2,(i,j,k,w,h,d,X,Y)=>(Y===8||Y===32)?I2:plank(WD2,42)(0,0,0,0,0,0,Y,X,0));b.box(s>0?12:-14,19,1,2,2,1,I2);return b;});}});
wrapP('plate',G=>{if(G[0])redo(G[0],'plate',()=>{const b=VB(.05);b.box(-9,0,-9,18,1,18,C(0x5a564c));b.box(-8,1,-8,16,1,16,(i,j,k)=>(i===7||i===8||k===7||k===8)?C(0x5a564c):stone(C(0xc8c0aa),50,3)(0,0,0,0,0,0,i,j,k));return b;});
  if(G[1])redo(G[1],'darter',()=>{const b=VB(.05);b.box(-4,9,-2,8,8,3,noisy(IRN,.1));b.box(-1,12,1,2,2,1,[.03,.03,.03]);return b;});});
wrapP('spike',G=>redo(G[0],'spike',()=>{const b=VB(.05);for(let y=0;y<30;y++){const r=Math.max(0,4.5*(1-y/30));cyl(b,0,y,0,r,1,(i,yy,k)=>sh(BONE,.9+.15*hsh(i,y,k)+(y>24?.15:0)));}return b;}));
}
