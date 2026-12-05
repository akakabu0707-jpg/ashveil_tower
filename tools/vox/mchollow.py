# 亡者の装い (starter) on the MC-slim body: hood with ember eyes, ragged mantle, rope belt, bandaged forearms and shins.
# No slanted extras — a nobody's clothes. Plus the rusty straight sword (voxel weapon).
from mckit import *
import json,base64,numpy as np
M=Model(p)
CL=[(.13,.11,.09),(.30,.25,.20),(.44,.37,.29),(.6,.51,.4)]      # grey-brown cloth
CL2=[(.16,.15,.14),(.32,.3,.28),(.46,.43,.4),(.6,.56,.52)]         # darker hood/mantle
WR=[(.30,.25,.19),(.50,.43,.33),(.64,.56,.43),(.78,.70,.55)]       # wraps
LE=[(.10,.065,.04),(.22,.14,.09),(.34,.23,.14),(.47,.33,.21)]      # leather
SK=[(.28,.27,.25),(.44,.42,.39),(.57,.55,.5)]                      # dead skin
RO=[(.36,.27,.16),(.56,.44,.27)]
def fabric(ramp,seed):
    """vertical folds: each texel column streaks in its own tone, broken every few texels; rare worn holes"""
    def t(i,j,k,w,h,d):
        u=(i if k in(0,d-1) else k+31)//B;v=j//B;L=2+int(H(u,seed,1)*4);r=H(u,(v+int(H(u,seed,2)*L))//L,seed)
        tn=1 if r<.45 else 2 if r<.8 else 0 if r<.93 else 3
        if H(u,v,seed,7)<.04:tn=0
        return ramp[tn]
    return t
def wraps(ramp,seed):
    def t(i,j,k,w,h,d):
        u=(i if k in(0,d-1) else k)//B;v=j//B;q=(u+v)%3
        return ramp[[3,2,1][q]] if H(u,v,seed)>.1 else ramp[0]
    return t
def rag(pt,x0,x1,z0,z1,y0,depth,seed):
    """tear the bottom edge: remove 0..depth texel rows per texel column around the box"""
    for (x,z) in [(x,z0) for x in range(x0,x1)]+[(x,z1-1) for x in range(x0,x1)]+[(x0,z) for z in range(z0,z1)]+[(x1-1,z) for z in range(z0,z1)]:
        c=((x-x0)//B,(z-z0)//B);n=int(H(c[0],c[1],seed)*(depth+1))*B
        for y in range(y0,y0+n):pt.v.pop((x,y,z),None)
# ---------------- legs: ragged trousers, shin wraps, worn boots ----------------
for s,sd in((1,'R'),(-1,'L')):
    x0=1 if s>0 else -5;g=M.part('legs','hp'+sd)
    g.box(x0,0,-2,4,24,4,fabric(CL,11+s))
    g.box(x0-1,3,-3,6,8,6,wraps(WR,20+s))
    g.box(x0-1,0,-3,6,3,7,fabric(LE,30+s))
# ---------------- hips: rope belt + hanging ragged flaps ----------------
hp=M.part('body','hips')
hp.box(-7,18,-4,14,7,8,fabric(CL,40));rag(hp,-7,7,-4,4,18,2,41)
hp.box(-3,10,3,6,15,1,fabric(CL2,42));rag(hp,-3,3,3,4,10,3,43)          # front flap
hp.box(-4,12,-4,8,13,1,fabric(CL2,44));rag(hp,-4,4,-4,-3,12,3,45)       # back flap
# ---------------- torso: tunic, rope belt with a knot, ragged mantle ----------------
tor=M.part('body','torso')
tor.box(-6,24,-3,12,22,6,fabric(CL,50))
tor.box(-7,27,-4,14,2,8,lambda i,j,k,w,h,d:RO[(i//2+k//2)%2])
tor.box(2,24,4,2,3,1,flat(RO[1]));tor.box(3,22,4,1,3,1,flat(RO[0]))       # knot and a dangling end
tor.box(-7,36,-4,14,10,8,fabric(CL2,51));rag(tor,-7,7,-4,4,36,3,52)       # mantle over the shoulders
tor.box(-5,44,-4,10,3,8,fabric(CL2,53))                                   # bunched collar
# ---------------- arms: sleeves, bandaged forearms, grey hands ----------------
for s,sd in((1,'R'),(-1,'L')):
    a=M.part('body','sh'+sd);cx=9*s
    def X(x0,w):return cx+x0 if s>0 else cx-x0-w
    a.box(X(-2,4),27,-2,4,19,4,fabric(CL,60+s))
    a.box(X(-2,4),22,-2,4,5,4,lambda i,j,k,w,h,d:SK[1] if j<4 else SK[0])
    a.box(X(-3,6),26,-3,6,7,6,wraps(WR,61+s))
    a.box(X(-3,6),38,-3,6,8,6,fabric(CL2,62+s));rag(a,X(-3,6),X(-3,6)+6,-3,3,38,2,63+s)   # mantle over the upper arm
# ---------------- head: deep hood, shadowed face, ember eyes ----------------
hd=M.part('head','head')
def hood(i,j,k,w,h,d):
    if k==d-1 and 2<=i<=w-3 and 1<=j<=h-4:          # the open face: shadow, two ember eyes, a grey jaw
        if j==6 and i in(3,w-4):return (1,.55,.2)
        if j<=2:return SK[0] if i in(3,4,w-5,w-4) else (.05,.04,.04)
        return (.035,.03,.03)
    return fabric(CL2,70)(i,j,k,w,h,d)
hd.box(-5,46,-5,10,11,10,hood)
hd.box(-4,57,-4,8,1,8,fabric(CL2,71));hd.box(-2,58,-3,4,1,5,fabric(CL2,72))  # hood crown, a slumped peak
hd.box(-5,43,-6,10,4,2,fabric(CL2,73))                                       # hood drape down the back
n=M.build('../../sets/hollow.json',{'_vox':1,'_v':2,'_rig':RIG},PV);print('hollow tris',n)
# ---------------- rusty straight sword: grip at origin, blade +y, p=3cm ----------------
W=Model(.03);sw=W.part('w','x')
ST=[(.66,.64,.6),(.48,.46,.44),(.33,.31,.3)];RU=[(.45,.22,.1),(.6,.32,.14),(.3,.15,.08)]
for j in range(4,29):
    half=1 if j<27 else 0
    for i in range(-half,half+1):
        c=ST[0] if i==0 else ST[1]
        r=H(i,j,5)
        if r<.28+.02*(28-j)*.3:c=RU[int(r*7)%3]
        if j in(15,16) and i==1:continue                     # a notch in the edge
        sw.v[(i,j,0)]=c
for i in range(-3,4):sw.v[(i,3,0)]=(.2,.18,.17) if abs(i)<3 else (.28,.2,.15);sw.v[(i,3,1)]=(.16,.14,.13);sw.v[(i,3,-1)]=(.16,.14,.13)
for j in range(-3,3):
    for (a,b) in((0,0),(0,1),(0,-1)):sw.v[(a,j,b)]=LE[2] if (j+b)%2 else LE[1]
for (a,b,c) in[(0,-4,0),(0,-4,1),(0,-4,-1),(1,-4,0),(-1,-4,0)]:sw.v[(a,b,c)]=(.24,.21,.2)
V,C=W.mesh(sw.v);V=V.reshape(-1,3)+np.array([-.015,0,-.015])
f='../../sets/_vweapons.json';d=json.load(open(f))
d['rustsword']={'p':base64.b64encode(np.round(V*2000).astype('<i2').tobytes()).decode(),'c':base64.b64encode(np.clip(np.array(C).reshape(-1,3)*255,0,255).astype('u1').tobytes()).decode(),'tip':.86,'mid':.5}
d['embersword']['tip']=1.4;d['embersword']['mid']=.8
json.dump(d,open(f,'w'),separators=(',',':'));print('sword tris',len(V)//3)
