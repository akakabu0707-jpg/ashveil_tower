# 門の銅騎士 v4 — slim MC body (head 5px, limbs 3px), lamellar "brick" texturing with embossed highlights, layered extra armour.
from px import *
p=1.95/64;M=Model(p)
PV={'hips':(0,.772,0),'torso':(0,.822,0),'head':(0,1.464,0),'shR':(.274,1.342,0),'elR':(.274,1.098,0),'handR':(.274,.854,0),'hpR':(.091,.732,0),'knR':(.091,.366,0),'anR':(.091,.03,0)}
for k in list(PV):
    if k.endswith('R'):x,y,z=PV[k];PV[k[:-1]+'L']=(-x,y,z)
RIG={'lift':.772-.88,'up':.244,'fore':.244,'thigh':.366,'shin':.336,'sh':[.274,.52],'hip':.091,'neck':.622}
def H(*a):
    h=0
    for v in a:h=(h*1000003+int(v*7)+12345)&0xffffffff
    h^=h>>13;h=(h*0x5bd1e995)&0xffffffff;h^=h>>15;return (h%10007)/10007
BRZ=[(.20,.08,.05),(.50,.23,.12),(.76,.43,.23),(1,.80,.55)]
GLD=[(.34,.22,.08),(.62,.45,.16),(.86,.68,.30),(1,.9,.58)]
IRN=[(.07,.06,.06),(.16,.14,.14),(.28,.26,.25),(.46,.43,.41)]
RED=[(.18,.04,.03),(.38,.08,.05),(.55,.14,.08),(.75,.28,.14)]
EMB=(1,.5,.15);EMB2=(1,.8,.4);DK=(.03,.02,.02)
W=[.16,.44,.3,.1]
def pick(r):
    a=0
    for i,w in enumerate(W):
        a+=w
        if r<a:return i
    return 3
def panels(w,h,seed,mn=2,mx=5):
    """BSP split of a w x h face into plate panels -> list of (u0,v0,u1,v1)"""
    out=[];st=[(0,0,w,h,0)]
    while st:
        u0,v0,u1,v1,dep=st.pop();W_,H_=u1-u0,v1-v0;r=H(u0,v0,u1,v1,seed)
        if (W_<=mx and H_<=mx and r<.6) or (W_<2*mn and H_<2*mn):out.append((u0,v0,u1,v1));continue
        if (H_>=W_*0.8 and H_>=2*mn) or W_<2*mn:c=v0+mn+int(r*(H_-2*mn+1));st+=[(u0,v0,u1,c,dep+1),(u0,c,u1,v1,dep+1)]
        else:c=u0+mn+int(r*(W_-2*mn+1));st+=[(u0,v0,c,v1,dep+1),(c,v0,u1,v1,dep+1)]
    return out
def facemap(w,h,seed):
    m={};P=panels(w,h,seed)
    for n,(u0,v0,u1,v1) in enumerate(P):
        base=2 if H(n,seed,5)<.28 else 1
        for u in range(u0,u1):
            for v in range(v0,v1):
                t=base
                if v==v1-1:t=3
                elif v==v0:t=0
                elif u==u0:t=min(3,base+1)
                elif u==u1-1:t=max(0,base-1)
                elif H(u,v,seed,6)<.12:t=max(0,base-1)
                m[(u,v)]=t
    return m,P
B=2
def cb(n):return (n+B-1)//B
def plates(ramp,seed,w,h,d):
    F={'z':facemap(cb(w),cb(h),seed),'x':facemap(cb(d),cb(h),seed+1),'y':facemap(cb(w),cb(d),seed+2)}
    def t(i,j,k,*_):
        if k in(0,d-1):return ramp[F['z'][0][((i if k==d-1 else w-1-i)//B,j//B)]]
        if i in(0,w-1):return ramp[F['x'][0][((k if i==0 else d-1-k)//B,j//B)]]
        return ramp[F['y'][0][(i//B,k//B)]]
    return t,F
def abox(pt,x,y,z,w,h,d,ramp,seed=0,rh=2,e=.25,relief=True):
    tx,F=plates(ramp,seed,w,h,d);pt.box(x,y,z,w,h,d,tx)
    if not relief or h<5:return
    for (u0,v0,u1,v1) in F['z'][1]:
        if v1-v0<2:continue
        y0=y+(v1-1)*B;y1=min(y+h,y+v1*B);u0b=u0*B;u1b=min(w,u1*B)
        pt.slab((x+u0b,y0,z+d),(x+u1b,y1,z+d+e),ramp[3]);pt.slab((x+w-u1b,y0,z-e),(x+w-u0b,y1,z),ramp[3])
def lam(ramp,seed=0,rh=1):
    return lambda i,j,k,*_:ramp[[1,1,2,0][int(H(i//B,j//B,k//B,seed)*4)]]
def flat(c):return lambda *a:c
def gate(i,j,k,w,h,d):
    i//=B;j//=B;w=cb(w)
    if i in(0,w-1) or j==0:return GLD[2]
    if j%3==1:return IRN[2]
    return RED[1] if (i+j)%2 else RED[0]
def piece(slot,piv,org,rot):pt=M.part(slot,piv);pt.xf=(org,rot);return pt
# ---------------- legs: 4x24x4 core, 1-voxel plates ----------------
for s,sd in((1,'R'),(-1,'L')):
    x0=1 if s>0 else -5;g=M.part('legs','hp'+sd)
    g.box(x0,0,-2,4,24,4,lam(IRN,11))
    abox(g,x0-1,2,-3,6,9,6,BRZ,20+s)                       # greave
    abox(g,x0-1,0,-3,6,2,7,IRN,30+s,relief=False)          # sabaton
    abox(g,x0-1,14,-3,6,9,6,BRZ,40+s)                      # cuisse
    k=piece('legs','hp'+sd,(x0+2,11,3),(-20,0,0));abox(k,x0,10,3,4,4,2,GLD,50+s,relief=False);k.box(x0+1,11,5,2,2,1,flat(EMB))   # knee cop, tilted
# ---------------- hips: tabard + slanted tassets ----------------
hp=M.part('body','hips')
hp.box(-3,6,3,6,20,1,gate);hp.box(-3,10,-4,6,16,1,gate)
for s in(1,-1):
    t=piece('body','hips',(5*s,24,0),(0,0,18*s))
    abox(t,(4 if s>0 else -8),15,-4,4,9,8,BRZ,60+s);abox(t,(4 if s>0 else -8),13,-4,4,2,8,GLD,70+s,relief=False)
# ---------------- torso ----------------
tor=M.part('body','torso')
tor.box(-6,24,-3,12,22,6,lam(IRN,80))
abox(tor,-7,31,-4,14,14,8,BRZ,81)
abox(tor,-7,27,-4,14,4,8,IRN,82,relief=False)
tor.box(-1,28,4,2,2,1,flat(GLD[3]))
pl=piece('body','torso',(0,31,4),(-8,0,0))                  # plastron, tilted out at the top
abox(pl,-4,31,4,8,12,2,BRZ,83)
for y,w in((36,4),(38,6),(40,4)):pl.box(-w//2,y,6,w,2,1,flat(GLD[2]))
pl.box(-1,37,7,2,4,1,flat(EMB))
abox(tor,-5,45,-4,10,2,8,GLD,86,relief=False)               # gorget
cl=piece('body','torso',(0,46,3),(18,0,0));abox(cl,-5,46,3,10,4,2,BRZ,87,relief=False)     # high collar, flared forward
cb_=piece('body','torso',(0,46,-3),(-18,0,0));abox(cb_,-5,46,-5,10,4,2,BRZ,88,relief=False)
# ---------------- arms: thin core, gauntlet, vambrace; pauldron = separate tilted shingles ----------------
for s,sd in((1,'R'),(-1,'L')):
    a=M.part('body','sh'+sd);cx=9*s
    def X(x0,w):return cx+x0 if s>0 else cx-x0-w
    a.box(X(-2,4),24,-2,4,22,4,lam(IRN,90))
    abox(a,X(-3,6),22,-3,6,5,6,IRN,91+s,relief=False)
    abox(a,X(-3,6),27,-3,6,8,6,BRZ,92+s)
    for n,(dx,y,ang,w,hh) in enumerate(((-2,45,14,9,4),(0,42,28,9,4),(2,39,42,8,4))):
        q=piece('body','sh'+sd,(X(dx,0),y,0),(0,0,-ang*s))
        abox(q,X(dx,w),y,-5,w,hh,10,BRZ,94+n+s*7,relief=False)
        q.slab((X(dx,w),y+hh-.6,-5.1),(X(dx,w)+w,y+hh,5.1),GLD[2])
    sp=piece('body','sh'+sd,(X(0,0),47,0),(0,0,-15*s))
    sp.sprite(['...G','..GG','.GG.','GG..'],X(0,1),47,-2,{'G':GLD[2]},axis='x',th=1)
# ---------------- helm ----------------
hd=M.part('head','head')
_ht,_=plates(BRZ,99,8,10,8)
def helm(i,j,k,w,h,d):
    c=_ht(i,j,k,w,h,d)
    if k==d-1:
        if j in(5,6) and 1<=i<=w-2:return EMB if i in(2,w-3) else DK
        if i in(3,4) and j<5:return DK if j%2 else GLD[2]
    return c
hd.box(-4,46,-4,8,10,8,helm)
abox(hd,-3,56,-3,6,2,6,BRZ,100,relief=False)
abox(hd,-5,46,-5,10,2,10,GLD,101,relief=False)
hd.sprite(['.G.','.G.','GEG','GGG'],-1,58,0,{'G':GLD[2],'E':EMB},axis='z',th=1)
for s in(1,-1):
    f=piece('head','head',(4*s,54,0),(-30,0,10*s))
    f.sprite(['....GG','...GG.','..GG..','.GG...','GG....'],(4 if s>0 else -5),53,-3,{'G':GLD[2]},axis='x',th=1,flip=True)
n=M.build('../../sets/gateknight.json',{'_vox':1,'_v':2,'_rig':RIG},PV);print('tris',n)
