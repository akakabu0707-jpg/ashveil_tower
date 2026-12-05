# Section 2 kit (沈黙の聖堂層), same make as the ash warden: MC-standard body, bevelled plates, turned parts.
#  frostmonk : 霜の修道騎士 — silver plate, white surcoat with a blue band, a rounded helm under a cloth mantle (common)
#  belfry    : 鐘楼の聖騎士 — silver and bronze, a helm turned 45° crowned with a bell, flared bronze pauldrons (rare)
#  weapons   : frostgs 霜刃の大剣, bellgs 鐘鳴りの大剣
import math
import mcash
from mcash import *
from mcs1 import wexport,wpart,shield_base
from px import Model
SV=[(.32,.36,.44),(.46,.5,.6),(.6,.64,.74),(.74,.78,.88)]
BZ=[(.32,.2,.08),(.52,.34,.14),(.7,.5,.22),(.88,.7,.36)]
BLC=[(.05,.08,.18),(.09,.14,.3),(.14,.22,.42),(.22,.32,.56)]
WHC=[(.56,.58,.64),(.72,.74,.8),(.84,.86,.9),(.94,.95,.98)]
ICE=(.75,1.15,1.9);ICED=(.4,.65,1.1)
def wcloth(i,j,k,w,h,d):return WHC[[1,2,1,0,2][int(H(i//2,j//2,k//2,8)*5)]]
def legs_and_arms(M,PL,TR,seed):
    for s,sd in((1,'R'),(-1,'L')):
        x0=0 if s>0 else -8;g=M.part('legs','hp'+sd)
        g.box(x0,0,-4,8,24,8,solid(IR[1]));abox(g,x0-1,2,-5,10,10,10,PL,seed+s);abox(g,x0-1,0,-5,10,2,12,TR,seed+1+s,relief=False);abox(g,x0-1,14,-5,10,10,10,PL,seed+2+s)
        k=mcash.piece('legs','kn'+sd,(x0+4,12,5),(0,0,45));abox(k,x0+1,9,5,6,6,2,TR,seed+3+s,relief=False)
    for s,sd in((1,'R'),(-1,'L')):
        a=M.part('body','sh'+sd);x0=8 if s>0 else -16
        a.box(x0,24,-4,8,24,8,solid(IR[1]));abox(a,x0-1,22,-5,10,6,10,PL,seed+10+s,relief=False)
        c=mcash.piece('body','hand'+sd,(x0+4,28,0),(12,0,0));abox(c,x0-2,28,-6,12,2,12,TR,seed+11+s,relief=False)
        abox(a,x0-1,30,-5,10,8,10,PL,seed+12+s);abox(a,x0-1,38,-5,10,6,10,IR,seed+13+s,relief=False)
def frostmonk():
    M=Model(p);mcash.M=M
    legs_and_arms(M,SV,IR,20)
    hp=M.part('body','hips');abox(hp,-9,19,-5,18,6,10,IR,30,relief=False)
    for z0 in(5,-6):                                                                                                 # tabard skirt, front and back, to the knee
        hp.box(-6,6,z0,12,13,1,lambda i,j,k,w,h,d:BLC[2] if i in(5,6) else (BLC[1] if j==0 else wcloth(i,j,k,w,h,d)))
    for x in range(-9,9):hp.v[(x,21,5)]=SV[3] if x%2 else SV[1]                                                       # a chain belt
    tor=M.part('body','torso');tor.box(-8,24,-4,16,24,8,solid(IR[1]));abox(tor,-9,30,-5,18,17,10,SV,40)
    for z0 in(5,-6):tor.box(-6,24,z0,12,20,1,lambda i,j,k,w,h,d:BLC[2] if i in(5,6) else wcloth(i,j,k,w,h,d))        # tabard over the plate
    for (x,y) in[(0,36),(-1,36),(0,37),(-1,37),(0,35),(-1,38)]:tor.v[(x,y,6)]=ICE
    for s_,sd in((1,'R'),(-1,'L')):                                                                                 # pauldron with icicles growing up and out of it
        x0=8 if s_>0 else -16
        q=mcash.piece('body','sh'+sd,((x0+3) if s_>0 else (x0+5),44,0),(0,0,-22*s_));abox(q,(x0-3 if s_>0 else x0-1),42,-6,12,5,12,SV,55+s_,relief=False)
        for n,(dz,h) in enumerate(((-3,6),(1,8),(4,5))):
            ic=mcash.piece('body','sh'+sd,((x0+4),47,dz),(0,0,-(18+n*8)*s_))
            for t in range(h):
                r=1 if t<h-3 else 0
                for a in range(-r,r+1):ic.v[(x0+4+a,47+t,dz)]=ICE if t>=h-2 else ICED if t>h//2 else SV[3]
    hd=M.part('head','head')                                                                                        # steel mask under a white hood
    def mask(i,j,k,w,h,d):
        if k==d-1 and j==7 and 3<=i<=w-4:return ICE
        if k==d-1 and j in(6,8) and 3<=i<=w-4:return (.02,.02,.03)
        return bevel(SV,62)(i,j,k,w,h,d)
    hd.box(-6,47,-6,12,13,12,mask)
    hood=M.part('head','head')
    for x in range(-8,8):
        for y in range(48,64):
            for z in range(-8,9):
                shell=(x in(-8,7) or z in(-8,8) or y==63)
                if not shell:continue
                if z==8 and -5<=x<=4 and y<=59:continue                                                             # the face opening
                peak=(z==8 and y>=60 and -2<=x<=1)
                hood.v[(x,y,z)]=BLC[1] if (z==8 and (y==60 or x in(-6,5))) else wcloth(x,y,z,0,0,0)
        hood.v[(x,64,7)]=wcloth(x,64,7,0,0,0)
    for x in range(-2,2):hood.v[(x,64,8)]=WHC[3];hood.v[(x,65,7)]=WHC[2]                                         # a little peak at the brow
    cp=mcash.piece('body','torso',(0,47,-5),(6,0,0))                                                                 # short shoulder cape, white over blue
    for x in range(-9,9):
        for y in range(36,48):cp.v[(x,y,-6)]=BLC[1] if y<38 else wcloth(x,y,0,0,0,0)
    M.build('../../sets/frostmonk.json',{'_vox':1,'_v':2,'_rig':RIG},PV);print('frostmonk')
    return M
def belfry():
    M=Model(p);mcash.M=M
    legs_and_arms(M,SV,BZ,120)
    hp=M.part('body','hips');abox(hp,-9,19,-5,18,6,10,BZ,130,relief=False)
    hp.box(-4,4,4,8,15,1,lambda i,j,k,w,h,d:BZ[2] if j==0 or i in(0,w-1) else BLC[(j//3)%2+1])
    for s in(1,-1):t=mcash.piece('body','hips',(8*s,24,0),(0,0,18*s));abox(t,(5 if s>0 else -11),12,-5,6,11,10,SV,131+s)
    tor=M.part('body','torso');tor.box(-8,24,-4,16,24,8,solid(IR[1]));abox(tor,-9,30,-5,18,17,10,SV,140);abox(tor,-9,26,-5,18,4,10,BZ,141,relief=False)
    kl=mcash.piece('body','torso',(0,38,5),(0,0,45));abox(kl,-3,35,4,6,6,3,BZ,142,relief=False)                     # a keel turned 45°, bronze
    for (x,y) in[(0,37),(0,38),(0,39),(-1,38),(1,38)]:tor.v[(x,y,6)]=ICE
    abox(tor,-7,46,-5,14,3,10,BZ,143,relief=False)
    cp=mcash.piece('body','torso',(0,47,-5),(8,0,0))                                                                 # long blue cape
    for x in range(-8,8):
        bot=2+int(H(x,0,17)*3)*2
        for y in range(bot,47):cp.v[(x,y,-6)]=BLC[[1,2,1,0][int(H(x//2,y//2,0,9)*4)]] if y>bot else BZ[2]
    for s,sd in((1,'R'),(-1,'L')):                                                                                  # bell-mouthed pauldrons: three bronze rings flaring out
        x0=8 if s>0 else -16
        for n,(dy,ang,w) in enumerate(((45,16,12),(41,30,13),(37,44,14))):
            q=mcash.piece('body','sh'+sd,((x0+3) if s>0 else (x0+5),dy,0),(0,0,-ang*s));abox(q,(x0-3 if s>0 else x0-1)-(n if s<0 else 0),dy,-6-n//2,w,4,12+n,BZ if n==2 else SV,155+n+s*3,relief=False)
    hb=mcash.piece('head','head',(0,56,0),(0,-45,0))                                                                 # great helm turned 45°, slits on the two front faces
    _ht=bevel(SV,160)
    def helm(i,j,k,w,h,d):
        front=(k==d-1) or (i==w-1)
        if front and 6<=j<=12:
            u=(w-1-i) if k==d-1 else (d-1-k)
            if u%3==1 and u>2:return (.02,.02,.03)
            if j==12:return ICED
        if j>=h-2:return BZ[1]
        return _ht(i,j,k,w,h,d)
    hb.box(-7,47,-7,14,16,14,helm)
    bl=M.part('head','head')                                                                                        # a bell for a crest: flared lip, waist, shoulder, crown loop
    for y in range(63,73):
        r=5.2 if y<64 else 4.4 if y<65 else 3.6 if y<68 else 3.1 if y<70 else 2.2 if y<72 else 1.2
        for x in range(-6,6):
            for z in range(-6,6):
                if (x+.5)**2+(z+.5)**2<=r*r:bl.v[(x,y,z)]=BZ[3] if y==63 else BZ[1] if y==64 else BZ[2] if (x+z)%3 else BZ[3]
    for x in(-1,0):bl.v[(x,73,0)]=BZ[1];bl.v[(x,74,0)]=BZ[1]
    M.build('../../sets/belfry.json',{'_vox':1,'_v':2,'_rig':RIG},PV);print('belfry')
    return M
def frost_shield(M):
    cx,cy=-18,30;pts=[]
    for y in range(cy-13,cy+12):
        t=(cy+12-y)/25;hw=int(round(9*(1-max(0,t-.5)/.5*0.95))) if t>.5 else 9
        for z in range(-hw,hw+1):pts.append((y,z))
    S=set(pts)
    def face(y,z):
        if any((y+a,z+b) not in S for a,b in((1,0),(-1,0),(0,1),(0,-1))):return SV[3]
        if (y-cy+2)**2+z*z<=14:return WHC[3] if (y-cy+2)**2+z*z>6 else ICED
        return BLC[2] if ((y//2)+(z//2))%5 else BLC[1]
    shield_base(M,'elL',cx,cy,pts,face,lambda y,z,b:SV[1])
def belfry_shield(M):
    cx,cy=-18,30;pts=[(y,z) for y in range(cy-11,cy+12) for z in range(-11,12) if (y-cy)**2+z*z<=121]
    def face(y,z):
        r=math.hypot(y-cy,z)
        if r>10:return BZ[3]
        if r<2.5:return ICE
        if 5.5<r<7:return BZ[2]
        return SV[2] if (int(math.atan2(y-cy,z)*4/math.pi)+int(r/3))%2 else SV[1]
    shield_base(M,'elL',cx,cy,pts,face,lambda y,z,b:BZ[1])
def frostgs():
    W=Model(.03);b=wpart(W)
    for j in range(5,45):
        half=3 if j<40 else max(0,3-(j-40))
        for i in range(-half,half+1):b.v[(i,j,0)]=(ICE if j%3 else ICED) if i==0 else SV[3] if abs(i)==half else SV[2] if abs(i)==1 else SV[1]
        if j>8 and j<40 and H(j,0,5)<.3:                                                                             # ice crystals grown along the edges
            s_=1 if H(j,1,6)<.5 else -1;L=1+int(H(j,2,7)*3)
            for t in range(L):b.v[(s_*(half+1+t),j+t,0)]=ICE if t==L-1 else ICED
    for y in range(-6,4):
        for (a,c) in((0,0),(0,1),(0,-1)):b.v[(a,y,c)]=BLC[2] if (y+c)%2 else BLC[1]
    for s_ in(1,-1):                                                                                                 # a guard of ice shards swept up
        for n,ang in enumerate((20,40,62)):
            g=wpart(W,((0,4,0),(0,0,-ang*s_)))
            for i in range(1,7-n):g.v[(i*s_,4,0)]=ICE if i>3 else SV[3]
    b.box(-1,3,-1,3,2,3,solid(SV[2]));b.box(-1,-8,-1,3,2,3,solid(ICED))
    wexport('frostgs',W,45,24)
def bellgs():
    W=Model(.03);b=wpart(W)
    for j in range(8,48):
        half=4 if j<42 else max(0,4-(j-42)//2)
        for i in range(-half,half+1):
            c=SV[3] if abs(i)==half else SV[2] if (i+j)%5 else SV[1]
            if i==0 or (abs(i)==2 and j%6 in(0,1)):c=BZ[2]                                                          # a bronze inlay down the middle, rungs across
            b.v[(i,j,0)]=c
    for y in range(-7,4):
        for (a,c) in((0,0),(0,1),(0,-1)):b.v[(a,y,c)]=(.24,.15,.09) if (y+c)%2 else (.14,.09,.06)
    g=wpart(W)                                                                                                      # the guard: a real bell, its mouth toward the blade
    for y in range(2,9):
        r=1.6 if y<3 else 2.6 if y<5 else 3.4 if y<7 else 4.4
        for x in range(-5,6):
            for z in range(-5,6):
                if x*x+z*z<=r*r:g.v[(x,y,z)]=BZ[3] if y==8 else BZ[1] if y==7 else BZ[2] if (x+z+y)%3 else BZ[3]
    pm=wpart(W)                                                                                                      # and a small bell for a pommel
    for y in range(-11,-7):
        r=1.2 if y>-9 else 2.2
        for x in range(-3,3):
            for z in range(-3,3):
                if x*x+z*z<=r*r:pm.v[(x,y,z)]=BZ[2]
    wexport('bellgs',W,48,27)
if __name__=='__main__':
    import json
    for name,fn,sh in(('frostmonk',frostmonk,frost_shield),('belfry',belfry,belfry_shield)):
        fn()
        M2=Model(p);mcash.M=M2;sh(M2);tmp=f'/tmp/sh_{name}.json';M2.build(tmp,{},PV)
        d=json.load(open(f'../../sets/{name}.json'));d['shield']=json.load(open(tmp))['shield'];json.dump(d,open(f'../../sets/{name}.json','w'),separators=(',',':'))
    frostgs();bellgs()

# ---------- 無音の聖女の遺物 ----------
def silgs():
    W=Model(.03);b=wpart(W);VE=[(.12,.18,.36),(.2,.3,.56),(.32,.44,.72)]
    for j in range(6,48):
        half=3 if j<43 else max(0,3-(j-43))
        for i in range(-half,half+1):b.v[(i,j,0)]=WHC[3] if abs(i)==half else (ICE if (i==0 and j>20 and j%2) else WHC[2] if (i+j)%4 else WHC[1])
    for j in range(7,22):                                                                                            # a blue veil wound round the lower blade
        for i in range(-4,5):
            if (i+j)%5 in(0,1) and abs(i)<=4:
                for z in(-1,1):b.v[(i,j,z)]=VE[(i+j)%3]
    for (x,z) in((-5,0),(5,0)):                                                                                       # loose ends of the veil, hanging
        for t in range(6):b.v[(x+(1 if x<0 else -1)*(t//3),12-t,0)]=VE[1]
    for y in range(-6,4):
        for (a,c) in((0,0),(0,1),(0,-1)):b.v[(a,y,c)]=VE[1] if (y+c)%2 else VE[0]
    for s_ in(1,-1):                                                                                                 # a guard like folded wings, a closed eye of ice between them
        for n,ang in enumerate((8,26)):
            g=wpart(W,((0,4,0),(0,0,-ang*s_)))
            for i in range(1,8-n*2):g.v[(i*s_,4,0)]=WHC[3];g.v[(i*s_,5,0)]=WHC[2] if i<5 else None or WHC[2]
    b.box(-2,3,-1,5,3,3,solid(SV[3]));b.v[(-1,4,2)]=ICE;b.v[(0,4,2)]=ICE;b.v[(1,4,2)]=ICE
    pm=wpart(W)
    for y in range(-10,-6):
        r=1.2 if y>-8 else 2.2
        for x in range(-3,3):
            for z in range(-3,3):
                if x*x+z*z<=r*r:pm.v[(x,y,z)]=SV[3]
    wexport('silgs',W,48,26)
def vermveil():
    M=Model(p);mcash.M=M;VE=[(.12,.18,.36),(.2,.3,.56)]
    hd=M.part('head','head')
    def mask(i,j,k,w,h,d):
        if k==d-1 and j==7 and i in(3,4,w-5,w-4):return ICE
        if k==d-1 and j==6 and 2<=i<=w-3:return SV[0]
        return bevel(SV,64)(i,j,k,w,h,d)
    hd.box(-6,47,-6,12,13,12,mask)
    ve=M.part('head','head')                                                                                        # the veil over the head, falling to the shoulders behind
    for x in range(-8,8):
        for y in range(44,64):
            for z in range(-8,9):
                if not (x in(-8,7) or z==-8 or y==63):continue
                if y<52 and z>2:continue
                ve.v[(x,y,z)]=VE[1] if y==52 and z>=0 else wcloth(x,y,z,0,0,0)
    for x in range(-8,8):ve.v[(x,60,8)]=VE[1] if x%2 else (.84,.74,.46)                                             # embroidered brow
    for n in range(6):                                                                                               # six small bells round the crown, frozen
        t=n/6*math.pi*2;cx=round(math.cos(t)*7);cz=round(math.sin(t)*7)
        for y in range(64,67):
            r=1 if y<66 else 0
            for a in range(-r,r+1):
                for c in range(-r,r+1):ve.v[(cx+a,y,cz+c)]=BZ[2] if (a+c+y)%2 else BZ[3]
        ve.v[(cx,63,cz)]=ICE
    M.build('../../sets/vermveil.json',{'_vox':1,'_v':2,'_rig':RIG},PV);print('vermveil')
if __name__=='__main__':
    silgs();vermveil()
