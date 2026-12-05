# 灰守の騎士 (Ash Warden) — section-1 prototype on the MC-standard body (head 8, body 8x12x4, limbs 4 MC px; grid = half px).
# Free-angle parts: a 45°-turned great helm with corner spikes along the diagonals, tilted pauldron plates, diamond knee cops,
# a cape hanging at a slight angle, V-shaped guard on the greatsword.
from px import *
from mckit import plates,H,B
from mckit import abox as _abox
def bevel(ramp,seed):
    # one clean plate per face: bright top edge, light left, dark bottom/right, flat interior with a little wear
    def t(i,j,k,w,h,d):
        if k in(0,d-1):u,v,W_=(i if k==d-1 else w-1-i)//B,j//B,(w+1)//B
        elif i in(0,w-1):u,v,W_=(k if i==0 else d-1-k)//B,j//B,(d+1)//B
        else:return ramp[2] if (i+k)//B%3 else ramp[3]
        Hh=(h+1)//B
        if v==Hh-1:return ramp[3]
        if v==0:return ramp[0]
        if u==0:return ramp[3] if v>Hh//2 else ramp[2]
        if u==W_-1:return ramp[1]
        return ramp[1] if H(u,v,seed)<.12 else ramp[2]
    return t
def abox(pt,x,y,z,w,h,d,ramp,seed=0,relief=True,**kw):pt.box(x,y,z,w,h,d,bevel(ramp,seed))

import json,base64,numpy as np
p=1.95/64
PV={'hips':(0,.772,0),'torso':(0,.822,0),'head':(0,1.464,0),'shR':(.366,1.342,0),'elR':(.366,1.098,0),'handR':(.366,.854,0),'hpR':(.122,.732,0),'knR':(.122,.366,0),'anR':(.122,.03,0)}
for k in list(PV):
    if k.endswith('R'):x,y,z=PV[k];PV[k[:-1]+'L']=(-x,y,z)
RIG={'lift':.772-.88,'up':.244,'fore':.244,'thigh':.366,'shin':.336,'sh':[.366,.52],'hip':.122,'neck':.622}
ST=[(.34,.36,.39),(.5,.52,.55),(.62,.64,.67),(.76,.78,.81)]      # ash steel
IR=[(.07,.07,.08),(.14,.14,.15),(.22,.22,.23),(.32,.32,.33)]      # dark iron
CL=[(.06,.055,.06),(.12,.11,.12),(.18,.17,.18),(.26,.24,.25)]     # charcoal cloth
EM=(1.7,.62,.18);EMD=(.9,.3,.08)
def solid(c):return lambda *a:c
def piece(slot,piv,org,rot):pt=M.part(slot,piv);pt.xf=(org,rot);return pt
def cloth(i,j,k,w,h,d):return CL[[1,2,1,0,2][int(H(i//2,j//2,k//2,5)*5)]]
def build_ashwarden():
    global M
    M=Model(p)
    # ---------------- legs (4x12x4 px -> 8x24x8 vox) ----------------
    for s,sd in((1,'R'),(-1,'L')):
        x0=0 if s>0 else -8;g=M.part('legs','hp'+sd)
        g.box(x0,0,-4,8,24,8,solid(IR[1]))
        abox(g,x0-1,2,-5,10,10,10,ST,20+s)                       # greave
        abox(g,x0-1,0,-5,10,2,12,IR,21+s,relief=False)           # sabaton
        abox(g,x0-1,14,-5,10,10,10,ST,22+s)                      # cuisse
        k=piece('legs','kn'+sd,(x0+4,12,5),(0,0,45))            # diamond knee cop (turned 45° in the face plane)
        abox(k,x0+1,9,5,6,6,2,ST,23+s,relief=False);k.box(x0+3,11,7,2,2,1,solid(EM))
    # ---------------- hips: faulds + angled tassets + front cloth ----------------
    hp=M.part('body','hips')
    abox(hp,-9,19,-5,18,6,10,IR,30,relief=False)
    hp.box(-4,6,4,8,13,1,lambda i,j,k,w,h,d:EMD if j==0 else (IR[2] if i in(0,w-1) else cloth(i,j,k,w,h,d)))
    for s in(1,-1):
        t=piece('body','hips',(8*s,24,0),(0,0,16*s));abox(t,(5 if s>0 else -11),13,-5,6,10,10,ST,31+s)
    # ---------------- torso: breastplate with a diamond keel, ember sigil, gorget; ragged cape behind ----------------
    tor=M.part('body','torso')
    tor.box(-8,24,-4,16,24,8,solid(IR[1]))
    abox(tor,-9,30,-5,18,17,10,ST,40)
    abox(tor,-9,26,-5,18,4,10,IR,41,relief=False)
    kl=piece('body','torso',(0,38,5),(0,0,45))                   # a keel turned 45°: an edge, not a face, points forward
    abox(kl,-3,35,4,6,6,3,ST,42,relief=False)
    for (x,y) in[(0,37),(0,38),(0,39),(-1,40),(1,40),(-2,41),(2,41),(0,36),(0,35),(-1,34),(1,34)]:tor.v[(x,y,6)]=EM
    abox(tor,-7,46,-5,14,3,10,IR,43,relief=False)                 # gorget
    cp=piece('body','torso',(0,47,-5),(8,0,0))                   # cape, falling back a little
    for x in range(-8,8):
        bot=4+int(H(x,0,7)*5)*2
        for y in range(bot,47):cp.v[(x,y,-6)]=cloth(x,y,0,0,0,0) if y>bot+1 else EMD
        cp.v[(x,46,-5)]=CL[3]
    # ---------------- arms: rerebrace, vambrace, flared gauntlet cuffs; two tilted pauldron plates + a raked spike ----------------
    for s,sd in((1,'R'),(-1,'L')):
        a=M.part('body','sh'+sd);x0=8 if s>0 else -16
        a.box(x0,24,-4,8,24,8,solid(IR[1]))
        abox(a,x0-1,22,-5,10,6,10,IR,50+s,relief=False)          # gauntlet
        c=piece('body','hand'+sd,(x0+4,28,0),(12,0,0));abox(c,x0-2,28,-6,12,2,12,ST,51+s,relief=False)   # flared cuff, tipped forward
        abox(a,x0-1,30,-5,10,8,10,ST,52+s)                        # vambrace
        abox(a,x0-1,38,-5,10,6,10,IR,53+s,relief=False)
        for n,(dy,ang,w) in enumerate(((44,18,12),(40,34,11))):
            xo=x0-2 if s>0 else x0;org=((x0+3) if s>0 else (x0+5),dy,0)
            q=piece('body','sh'+sd,org,(0,0,-ang*s));abox(q,(x0-3 if s>0 else x0-1),dy,-6,w,4,12,ST,55+n+s*3,relief=False)
            q.slab(((x0-3 if s>0 else x0-1),dy+3.4,5.9),((x0-3 if s>0 else x0-1)+w,dy+4,6.2),EMD)
        sp=piece('body','sh'+sd,(x0+4,48,0),(-25,0,-28*s))          # spike raked back and out
        for j in range(8):
            w=2 if j<4 else 1;sp.box(x0+4-w//2,48+j,-1-w//2,w,1,w,solid(IR[3] if j>5 else IR[2]))
    # ---------------- helm: a great helm turned 45° (corner to the front), vertical slits on the two front faces,
    #                  corner spikes rising along the diagonals, an ember-lit brow ----------------
    hb=piece('head','head',(0,56,0),(0,-45,0))
    _ht=bevel(ST,60)
    def helm(i,j,k,w,h,d):
        front=(k==d-1) or (i==w-1)                                 # the two faces that meet at the front corner
        if front and 6<=j<=12:
            u=(w-1-i) if k==d-1 else (d-1-k)
            if u%3==1 and u>2:return (.02,.02,.02)
            if j==12:return EMD
        if j>=h-2:return IR[2]
        return _ht(i,j,k,w,h,d)
    hb.box(-7,47,-7,14,16,14,helm)
    hb.box(-6,63,-6,12,1,12,solid(IR[2]));hb.box(-4,64,-4,8,1,8,solid(IR[3]))
    for (cx,cz) in((7,7),(-7,7),(7,-7),(-7,-7)):                    # spikes at the 4 top corners, leaning out along the diagonal
        ang=np.degrees(np.arctan2(cx,cz))
        sk=piece('head','head',(0,56,0),(0,-45,0))
        for j in range(7):
            r=1 if j<3 else 0
            for dx in range(-r,r+1):
                for dz in range(-r,r+1):
                    t=j*.45;x=cx/7*(7+t);z=cz/7*(7+t)
                    sk.v[(int(round(x))+dx,63+j,int(round(z))+dz)]=IR[3] if j>4 else ST[3]
    cr=piece('head','head',(0,64,0),(-12,0,0))                     # a low crest from brow to nape, raked back
    for z in range(-7,8):
        h=3 if abs(z)<4 else 2
        for y in range(65,65+h):cr.v[(0,y,z)]=EM if (y==65+h-1 and z>3) else IR[3]
    n=M.build('../../sets/ashwarden.json',{'_vox':1,'_v':2,'_rig':RIG},PV);print('ashwarden tris',n)

def build_ashgs():
    # ---------------- greatsword: fullered blade, V guard (arms raked up), diamond pommel, ember gem ----------------
    W=Model(.03)
    bl=W.part('w','x')
    for j in range(7,47):
        half=2 if j<43 else (1 if j<45 else 0)
        for i in range(-half,half+1):
            c=ST[3] if abs(i)==half else (IR[2] if i==0 and j<40 else ST[2])
            bl.v[(i,j,0)]=c
    for y in range(-6,6):
        for (a,b) in((0,0),(0,1),(0,-1),(1,0),(-1,0)):bl.v[(a,y,b)]=CL[2] if (y+a+b)%2 else CL[1]
    for s in(1,-1):
        ga=W.part('w','x');ga.xf=((0,6,0),(0,0,-22*s))
        for i in range(1,8):ga.v[(i*s,6,0)]=IR[3] if i>5 else IR[2];ga.v[(i*s,6,1)]=IR[1];ga.v[(i*s,6,-1)]=IR[1]
        ga.v[(8*s,7,0)]=IR[3]
    for (a,b,c) in[(0,6,0),(0,6,1),(0,6,-1),(0,5,0)]:bl.v[(a,b,c)]=IR[3]
    bl.v[(0,6,2)]=EM;bl.v[(0,7,1)]=EM
    po=W.part('w','x');po.xf=((0,-8,0),(0,0,45))
    po.box(-1,-9,-1,3,3,3,solid(IR[2]));po.v[(0,-8,2)]=EMD
    Vs=[];Cs=[]
    for pt in W.parts:
        V,C=W.mesh(pt.v);V=V.reshape(-1,3)
        if pt.xf is not None:
            og,(rx,ry,rz)=pt.xf;og=np.array(og,float)*W.p;a,b,c=np.radians([rx,ry,rz])
            Rx=np.array([[1,0,0],[0,np.cos(a),-np.sin(a)],[0,np.sin(a),np.cos(a)]]);Ry=np.array([[np.cos(b),0,np.sin(b)],[0,1,0],[-np.sin(b),0,np.cos(b)]]);Rz=np.array([[np.cos(c),-np.sin(c),0],[np.sin(c),np.cos(c),0],[0,0,1]])
            V=(V-og)@(Rz@Ry@Rx).T+og
        Vs.append(V);Cs+=list(C)
    V=np.concatenate(Vs)+np.array([-.015,0,-.015])
    f='../../sets/_vweapons.json';D=json.load(open(f))
    D['ashgs']={'p':base64.b64encode(np.round(V*2000).astype('<i2').tobytes()).decode(),'c':base64.b64encode(np.clip(np.array(Cs).reshape(-1,3)*255,0,255).astype('u1').tobytes()).decode(),'tip':47*.03,'mid':26*.03}
    json.dump(D,open(f,'w'),separators=(',',':'));print('ashgs tris',len(V)//3)

if __name__=='__main__':
    build_ashwarden();build_ashgs()
