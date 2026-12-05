# 門の銅騎士 — original design. a bronze gate-warden of the tower: banded bronze plate, an ember crown crest,
# winged pauldrons, a checked war-skirt with a red tabard. boxes + per-pixel colour + extruded pixel sprites. p = 4cm.
from px import *
p=.04;M=Model(p)
BR=[(.93,.70,.40),(.74,.47,.23),(.54,.31,.14),(.32,.16,.07)]   # highlight, light, mid, dark
GO=(.95,.78,.32);GOD=(.62,.44,.14);EM=(1.0,.45,.12);DK=(.06,.04,.04);ASH=(.56,.52,.47);BLK=(.12,.1,.1);RED=(.62,.12,.08);REDD=(.4,.07,.05)
LTH=(.26,.17,.11);LTHL=(.42,.28,.17)
def bronze(period=4,trim=True,ridge=False):
    def t(i,j,k,w,h,d):
        if trim and (i in(0,w-1)) and (k in(0,d-1)):return GO
        if trim and j==h-1 and (i in(0,w-1) or k in(0,d-1)):return GO
        c=BR[(h-1-j)%period]
        if ridge and i in(w//2-1,w//2) and k==d-1:c=BR[max(0,(h-1-j)%period-1)]
        return c
    return t
def leather(i,j,k,w,h,d):return LTHL if j==h-1 else LTH
# ---------- legs ----------
for s,sd in((1,'R'),(-1,'L')):
    x0=0 if s>0 else -4
    M.part('legs','hp'+sd).box(x0,13,-2,4,11,4,bronze())
    kn=M.part('legs','kn'+sd);kn.box(x0,7,-2,4,6,4,bronze());kn.box(x0,2,-2,4,5,4,leather)
    kn.box(x0-(0 if s>0 else 0),6,-2,4,1,4,lambda *a:GO)
    M.part('legs','an'+sd).box(x0,0,-2,4,2,6,lambda i,j,k,w,h,d:LTHL if k==d-1 else LTH)
# ---------- war-skirt: black/ash checks, gold-and-ember hem, a red tabard down the front ----------
def skirt(i,j,k,w,h,d):
    if j<=1:return GO if (i+k+j)%2==0 else EM
    if k==d-1 and 4<=i<=7:return GOD if i in(4,7) else (RED if j%3 else REDD)
    return BLK if ((i+k)//2+j//2)%2==0 else ASH
M.part('body','hips').box(-6,15,-4,12,11,8,skirt)
# ---------- torso: banded bronze, a centre ridge, a gold belt with an ember buckle ----------
tor=M.part('body','torso');tor.box(-6,26,-4,12,12,8,bronze(ridge=True));tor.box(-4,38,-3,8,2,6,bronze(period=2))
tor.box(-6,26,-4,12,1,8,lambda *a:GOD)
tor.sprite(['.GG.','GEEG','GEEG','.GG.'],-2,25,4,{'G':GO,'E':EM})
# ---------- pauldrons with gold wings, banded arms, gauntlets ----------
for s,sd in((1,'R'),(-1,'L')):
    x0=5 if s>0 else -11
    sh=M.part('body','sh'+sd);sh.box(x0,34,-4,6,6,8,bronze(period=3));sh.box(x0+(1 if s>0 else 1),30,-2,4,4,4,bronze())
    sh.sprite(['G.......','GG....G.','GGG..GG.','GGGGGGG.','GGGGGGGG','.GGGGGG.'],x0+(5 if s>0 else 0),38,-4,{'G':GO},axis='x',flip=s<0)
    M.part('body','el'+sd).box(x0+1,23,-2,4,7,4,bronze(period=3))
    M.part('body','hand'+sd).box(x0+1,20,-2,4,3,4,lambda i,j,k,w,h,d:BR[2] if j==h-1 else BR[3])
# ---------- helm: banded bronze, a T visor with ember eyes, the ember crown ----------
def helm(i,j,k,w,h,d):
    if k==d-1:
        if j==4 and 1<=i<=w-2:return EM if i in(2,w-3) else DK
        if 1<=j<=3 and i in(w//2-1,w//2):return DK
    if j==0:return GO
    return BR[(h-1-j)%3] if not(i in(0,w-1) and k in(0,d-1)) else GOD
M.part('head','head').box(-4,39,-4,8,9,8,helm)
M.part('head','head').sprite(['......E......','.....EEE.....','..E..EGE..E..','.EEE.GGG.EEE.','.EGE.GGG.EGE.','..GG.GGG.GG..','..GGGGGGGGG..','..G.G.G.G.G..','..GGGGGGGGG..','...DDDDDDD...'],-6,47,0,{'G':GO,'E':EM,'D':GOD})
n=M.build('../../sets/gateknight.json',{'_vox':1,'_v':2,'_mats':{}});print('tris',n)
# ---------- the warden's greatsword: a banded blade, an ember-flame guard, a gem pommel. p = 3cm, blade along +y ----------
W=Model(.03);sw=W.part('w','x');B=[(.95,.9,.82),(.75,.72,.68),(.5,.48,.46),(.28,.26,.26)]
L=40
for j in range(L):
    half=3 if j<L-6 else max(0,3-(j-(L-6))//2)
    for i in range(-half,half+1):
        c=B[0] if i==0 else (B[3] if abs(i)==half else (B[1] if abs(i)==1 else B[2]))
        if i==0 and j%6==5:c=B[2]
        sw.v[(i,j+6,0)]=c
sw.sprite(['G.......G','GG.E.E.GG','.GGGEGGG.','..GGGGG..'],-4,3,0,{'G':GO,'E':EM})
for j in range(-5,3):sw.v[(0,j,0)]=LTHL if j%2 else LTH;sw.v[(0,j,-1)]=LTH;sw.v[(0,j,1)]=LTH
for (a,b,c) in[(0,-6,0),(-1,-6,0),(1,-6,0),(0,-7,0),(0,-6,1),(0,-6,-1)]:sw.v[(a,b,c)]=EM
import numpy as np,base64,json
V,C=W.mesh(sw.v);V=V.reshape(-1,3)+np.array([-.015,0,-.015])
d={'embersword':{'p':base64.b64encode(np.round(V*2000).astype('<i2').tobytes()).decode(),'c':base64.b64encode(np.clip(np.array(C).reshape(-1,3)*255,0,255).astype('u1').tobytes()).decode()}}
json.dump(d,open('../../sets/_vweapons.json','w'),separators=(',',':'));print('sword tris',len(V)//3)
