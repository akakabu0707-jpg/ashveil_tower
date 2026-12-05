# shared MC-slim kit: rig, pivots, plate/fabric texturing helpers
from px import *
p=1.95/64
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
def piece(M,slot,piv,org,rot):pt=M.part(slot,piv);pt.xf=(org,rot);return pt
