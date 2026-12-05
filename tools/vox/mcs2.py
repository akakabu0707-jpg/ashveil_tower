# Section 2 kit (沈黙の聖堂層), same make as the ash warden: MC-standard body, bevelled plates, turned parts.
#  frostmonk : 霜の修道騎士 — silver plate, white surcoat with a blue band, a rounded helm under a cloth mantle (common)
#  belfry    : 鐘楼の聖騎士 — silver and bronze, a helm turned 45° crowned with a bell, flared bronze pauldrons (rare)
#  weapons   : frostgs 霜刃の大剣, bellgs 鐘鳴りの大剣
import math
import mcash
from mcash import *
from mcs1 import wexport,wpart,shield_base
from px import Model
SV=[(.46,.5,.58),(.62,.66,.74),(.76,.8,.88),(.9,.93,1.0)]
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
    hp.box(-6,2,4,12,17,1,lambda i,j,k,w,h,d:BLC[2] if i in(5,6) else (BLC[1] if j==0 else wcloth(i,j,k,w,h,d)))   # surcoat skirt, front
    hp.box(-6,4,-5,12,15,1,lambda i,j,k,w,h,d:wcloth(i,j,k,w,h,d))
    tor=M.part('body','torso');tor.box(-8,24,-4,16,24,8,solid(IR[1]));abox(tor,-9,30,-5,18,17,10,SV,40)
    tor.box(-7,24,5,14,22,1,lambda i,j,k,w,h,d:BLC[2] if i in(6,7) else wcloth(i,j,k,w,h,d))                        # surcoat over the plate
    for y in(32,40):tor.box(-1,y,6,2,2,1,solid(ICE))
    abox(tor,-7,46,-5,14,3,10,SV,43,relief=False)
    for s,sd in((1,'R'),(-1,'L')):                                                                                  # rounded pauldron, one plate tilted
        x0=8 if s>0 else -16
        q=mcash.piece('body','sh'+sd,((x0+3) if s>0 else (x0+5),44,0),(0,0,-22*s));abox(q,(x0-3 if s>0 else x0-1),42,-6,12,5,12,SV,55+s,relief=False)
        q.slab(((x0-3 if s>0 else x0-1),46.4,5.9),((x0-3 if s>0 else x0-1)+12,47,6.2),BLC[2])
    hd=M.part('head','head')
    def helm(i,j,k,w,h,d):
        if k==d-1 and 6<=j<=9 and 3<=i<=w-4:return (.02,.02,.03) if j<9 else ICED
        return bevel(SV,62)(i,j,k,w,h,d)
    hd.box(-7,47,-7,14,14,14,helm);hd.box(-6,61,-6,12,2,12,bevel(SV,63))
    mt=M.part('head','head')                                                                                        # cloth mantle over the shoulders of the helm
    for x in range(-9,9):
        for z in range(-9,9):
            if max(abs(x+.5),abs(z+.5))>7.6 and not (z>6 and abs(x+.5)<5):
                for y in range(46,53):mt.v[(x,y,z)]=wcloth(x,y,z,0,0,0) if y>46 else BLC[1]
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
    bl=M.part('head','head')                                                                                        # a small bell for a crest
    for y in range(63,71):
        r=4 if y<64 else 3 if y<67 else 2 if y<69 else 1
        for x in range(-r,r):
            for z in range(-r,r):
                if x in(-r,r-1) or z in(-r,r-1) or y==70:bl.v[(x,y,z)]=BZ[2] if (x+y+z)%4 else BZ[3]
    bl.box(-1,71,-1,2,2,2,solid(BZ[1]))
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
    for j in range(5,44):
        half=3 if j<40 else max(0,3-(j-40))
        for i in range(-half,half+1):b.v[(i,j,0)]=(ICE if j%3 else ICED) if i==0 else SV[3] if abs(i)==half else SV[2] if abs(i)==1 else SV[1]
    for y in range(-6,4):
        for (a,c) in((0,0),(0,1),(0,-1)):b.v[(a,y,c)]=BLC[2] if (y+c)%2 else BLC[1]
    for s in(1,-1):
        g=wpart(W,((0,4,0),(0,0,-18*s)))
        for i in range(1,6):g.v[(i*s,4,0)]=SV[3];g.v[(i*s,4,1)]=SV[2]
        g.v[(6*s,5,0)]=ICED
    b.box(-1,3,-1,3,2,3,solid(SV[2]));b.box(-1,-8,-1,3,2,3,solid(SV[3]))
    wexport('frostgs',W,44,24)
def bellgs():
    W=Model(.03);b=wpart(W)
    for j in range(7,47):
        half=4 if j<41 else max(0,4-(j-41)//2)
        for i in range(-half,half+1):b.v[(i,j,0)]=BZ[2] if i==0 else SV[3] if abs(i)==half else SV[2] if (i+j)%5 else SV[1]
    for y in range(-6,4):
        for (a,c) in((0,0),(0,1),(0,-1)):b.v[(a,y,c)]=(.24,.15,.09) if (y+c)%2 else (.14,.09,.06)
    g=wpart(W)                                                                                                      # the guard is a bell, mouth toward the blade
    for y in range(3,8):
        r=2 if y<4 else 3 if y<6 else 4
        for x in range(-r,r+1):
            for z in range(-r,r+1):
                if abs(x)==r or abs(z)==r or y==3:g.v[(x,y,z)]=BZ[2] if (x+y+z)%3 else BZ[3]
    b.box(-1,-9,-1,3,3,3,solid(BZ[2]))
    wexport('bellgs',W,47,27)
if __name__=='__main__':
    import json
    for name,fn,sh in(('frostmonk',frostmonk,frost_shield),('belfry',belfry,belfry_shield)):
        fn()
        M2=Model(p);mcash.M=M2;sh(M2);tmp=f'/tmp/sh_{name}.json';M2.build(tmp,{},PV)
        d=json.load(open(f'../../sets/{name}.json'));d['shield']=json.load(open(tmp))['shield'];json.dump(d,open(f'../../sets/{name}.json','w'),separators=(',',':'))
    frostgs();bellgs()
