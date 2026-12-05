# Section 1 kit on the MC-standard body: 朽ちた鎧 (starter), 門の銅騎士 (remade), shields for all three, one-handed great weapons.
import mcash
from mcash import *
from px import Model,Part
import json,base64,numpy as np
def rot(V,og,r,pp):
    og=np.array(og,float)*pp;a,b,c=np.radians(r)
    Rx=np.array([[1,0,0],[0,np.cos(a),-np.sin(a)],[0,np.sin(a),np.cos(a)]]);Ry=np.array([[np.cos(b),0,np.sin(b)],[0,1,0],[-np.sin(b),0,np.cos(b)]]);Rz=np.array([[np.cos(c),-np.sin(c),0],[np.sin(c),np.cos(c),0],[0,0,1]])
    return (V-og)@(Rz@Ry@Rx).T+og
def wexport(name,W,tip,mid):
    Vs=[];Cs=[]
    for pt in W.parts:
        if not pt.v:continue
        V,C=W.mesh(pt.v);V=V.reshape(-1,3)
        if pt.xf is not None:V=rot(V,pt.xf[0],pt.xf[1],W.p)
        Vs.append(V);Cs+=list(C)
    V=np.concatenate(Vs)+np.array([-W.p/2,0,-W.p/2])
    f='../../sets/_vweapons.json';D=json.load(open(f))
    D[name]={'p':base64.b64encode(np.round(V*2000).astype('<i2').tobytes()).decode(),'c':base64.b64encode(np.clip(np.array(Cs).reshape(-1,3)*255,0,255).astype('u1').tobytes()).decode(),'tip':tip*W.p,'mid':mid*W.p}
    json.dump(D,open(f,'w'),separators=(',',':'));print(name,'tris',len(V)//3)
def wpart(W,xf=None):pt=W.part('w','x');pt.xf=xf;return pt
# ---------- shields: on the left forearm (pivot elL), plane facing out (-x). Coordinates: grid p, absolute like the body ----------
def shield_base(M,piv,cx,cy,shape,face,rim,boss=None,extra=None):
    sh=M.part('shield',piv);S=set(shape)
    for (y,z) in shape:
        edge=any((y+a,z+b) not in S for a,b in((1,0),(-1,0),(0,1),(0,-1)))
        sh.v[(cx,y,z)]=face(y,z)                                   # front face
        sh.v[(cx+1,y,z)]=face(y,z) if edge else rim(y,z,True)       # body: 4 voxels deep, the rim wraps round the edge
        sh.v[(cx+2,y,z)]=rim(y,z,True)
        if edge:sh.v[(cx-1,y,z)]=face(y,z);sh.v[(cx+3,y,z)]=rim(y,z,True)
    for (y,z) in shape:                                             # a grip block on the inside, against the forearm
        if abs(y-cy)<=3 and abs(z)<=1:sh.v[(cx+3,y,z)]=(.12,.08,.05)
    if boss:boss(sh)
    if extra:extra(sh)
    return sh
def ash_shield(M):
    # kite shield: wide top, pointed foot; a diagonal ember sigil; a horn from the centre raked slightly down
    cx,cy=-18,30;pts=[]
    for y in range(cy-14,cy+12):
        t=(cy+12-y)/26;hw=int(round(10*(1-max(0,t-.45)/.55*0.95))) if t>.45 else 10
        for z in range(-hw,hw+1):pts.append((y,z))
    S=set(pts)
    def face(y,z):
        edge=any((y+a,z+b) not in S for a,b in((1,0),(-1,0),(0,1),(0,-1)))
        if edge:return IR[3]
        if abs((y-cy)-(z))<=1 and -8<y-cy<8:return EM if (y+z)%3 else EMD
        return ST[2] if ((y//2)+(z//2))%5 else ST[1]
    sh=shield_base(M,'elL',cx,cy,pts,face,lambda y,z,b:IR[1])
    hn=M.part('shield','elL');hn.xf=((cx,cy,0),(0,0,12))
    for t in range(7):
        r=1 if t<3 else 0
        for a in range(-r,r+1):
            for b in range(-r,r+1):hn.v[(cx-1-t,cy+a,b)]=IR[3] if t>4 else ST[3]
def rust_shield(M):
    cx,cy=-18,30;RU=[(.2,.11,.06),(.36,.2,.1),(.5,.3,.16),(.62,.42,.26)];WD=[(.2,.13,.08),(.3,.2,.12),(.4,.27,.16),(.5,.36,.22)]
    pts=[(y,z) for y in range(cy-10,cy+10) for z in range(-10,10) if (y-cy+.5)**2+(z+.5)**2<=97]
    def face(y,z):
        r=((y-cy+.5)**2+(z+.5)**2)**.5
        if r>8.4:return RU[2] if (y+z)%3 else RU[1]
        if abs(z+2*(y-cy)//3-1)<1 and y>cy:return (.05,.04,.03)                   # a split in the planks
        return WD[1+((z+10)//4)%2] if H(y//2,z,3)>.1 else WD[0]
    shield_base(M,'elL',cx,cy,pts,face,lambda y,z,b:WD[0])
    bs=M.part('shield','elL');bs.xf=((cx,cy,0),(0,0,-10))
    bs.box(cx-2,cy-2,-2,2,4,4,lambda *a:RU[2]);bs.v[(cx-3,cy,0)]=RU[3]
def gate_shield(M):
    cx,cy=-18,28;BR=[(.3,.16,.08),(.52,.3,.14),(.72,.47,.24),(.92,.7,.42)];GO=(.95,.78,.32)
    pts=[(y,z) for y in range(cy-20,cy+13) for z in range(-11,12)]
    def face(y,z):
        if z in(-11,11) or y in(cy-20,cy+12):return GO
        if (z%4==0) or ((y-cy)%6==0):return BR[0]                                  # portcullis grid
        return BR[2] if H(y//2,z//2,8)>.15 else BR[1]
    shield_base(M,'elL',cx,cy,pts,face,lambda y,z,b:BR[1])
    for s in(1,-1):                                                              # two spikes at the top corners, raked out
        sp=M.part('shield','elL');sp.xf=((cx,cy+12,11*s),(-28*s,0,0))
        for t in range(7):sp.v[(cx,cy+13+t,11*s)]=GO if t<5 else BR[3]
    M.part('shield','elL').box(cx-1,cy-1,-1,1,3,3,lambda *a:EM)
# ---------- 朽ちた鎧 (starter): rust-eaten plate over rags; a dented sallet; one pauldron hanging askew ----------
def rusted():
    M=Model(p);mcash.M=M;RU=[(.2,.12,.07),(.36,.22,.12),(.48,.31,.18),(.6,.42,.27)];RG=[(.1,.09,.08),(.18,.16,.14),(.26,.23,.2),(.34,.3,.26)]
    def rag(i,j,k,w,h,d):return RG[[1,2,1,0][int(H(i//2,j//2,k//2,9)*4)]]
    for s,sd in((1,'R'),(-1,'L')):
        x0=0 if s>0 else -8;g=M.part('legs','hp'+sd)
        g.box(x0,0,-4,8,24,8,rag);abox(g,x0-1,2,-5,10,8,10,RU,20+s);g.box(x0-1,0,-5,10,2,11,lambda *a:RG[0])
    hp=M.part('body','hips');hp.box(-9,15,-5,18,10,10,rag)
    for x in range(-9,9):
        if H(x,2,4)>.5:hp.v.pop((x,15,4),None)
    tor=M.part('body','torso');tor.box(-8,24,-4,16,24,8,rag);abox(tor,-9,31,-5,18,14,10,RU,40)
    tor.box(-9,28,-5,18,2,10,lambda *a:(.3,.2,.12))
    for (x,y) in[(-4,36),(-3,37),(3,40),(5,34)]:tor.v[(x,y,5)]=RG[0]                    # holes in the plate
    for s,sd in((1,'R'),(-1,'L')):
        a=M.part('body','sh'+sd);x0=8 if s>0 else -16
        a.box(x0,24,-4,8,24,8,rag);abox(a,x0-1,24,-5,10,5,10,RG,50+s,relief=False)
        if s>0:
            q=piece('body','sh'+sd,(x0+4,44,0),(8,0,-30));abox(q,x0-2,41,-6,11,5,12,RU,55)   # a lone pauldron, slipped
    hd=piece('head','head',(0,56,0),(-6,0,0))
    def sallet(i,j,k,w,h,d):
        if k==d-1 and j in(7,8) and 2<=i<=w-3:return (.03,.03,.03)
        return bevel(RU,61)(i,j,k,w,h,d)
    hd.box(-8,47,-8,16,15,16,sallet);hd.box(-7,62,-7,14,1,13,lambda *a:RU[2])
    for z in range(-9,-5):hd.box(-8,47,z,16,1,1,lambda *a:RU[1])                        # flared tail
    hd.v.pop((5,61,8),None);hd.v.pop((6,61,8),None);hd.v[(5,60,7)]=RU[0]
    n=M.build('../../sets/rusted.json',{'_vox':1,'_v':2,'_rig':RIG},PV);print('rusted',n)
    M2=Model(p);mcash.M=M2;rust_shield(M2);print('rusted shield',M2.build('/tmp/x.json',{},PV))
    return M2
# ---------- 門の銅騎士 remade: banded bronze, a T-visor bucket helm with an ember crown fanning out ----------
def gateknight():
    M=Model(p);mcash.M=M;BR=[(.3,.16,.08),(.52,.3,.14),(.72,.47,.24),(.92,.7,.42)];GO=[(.5,.36,.1),(.75,.58,.22),(.95,.78,.32),(1,.92,.6)];RD=[(.3,.05,.04),(.5,.1,.07)]
    for s,sd in((1,'R'),(-1,'L')):
        x0=0 if s>0 else -8;g=M.part('legs','hp'+sd)
        g.box(x0,0,-4,8,24,8,lambda *a:IR[1]);abox(g,x0-1,2,-5,10,10,10,BR,20+s);abox(g,x0-1,0,-5,10,2,12,BR,21+s,relief=False);abox(g,x0-1,14,-5,10,10,10,BR,22+s)
        k=piece('legs','kn'+sd,(x0+4,12,5),(0,0,45));abox(k,x0+1,9,5,6,6,2,GO,23+s,relief=False)
    hp=M.part('body','hips');abox(hp,-9,19,-5,18,6,10,BR,30,relief=False)
    hp.box(-4,5,4,8,14,1,lambda i,j,k,w,h,d:GO[2] if i in(0,w-1) or j==0 else RD[(j//2)%2])
    for s in(1,-1):t=piece('body','hips',(8*s,24,0),(0,0,20*s));abox(t,(5 if s>0 else -11),12,-5,6,11,10,BR,31+s)
    tor=M.part('body','torso');tor.box(-8,24,-4,16,24,8,lambda *a:IR[1]);abox(tor,-9,30,-5,18,17,10,BR,40);abox(tor,-9,26,-5,18,4,10,GO,41,relief=False)
    for y,w in((35,4),(37,8),(39,4)):tor.box(-w//2,y,6,w,2,1,lambda *a:GO[2])
    tor.box(-1,36,7,2,4,1,lambda *a:EM)
    for s,sd in((1,'R'),(-1,'L')):
        a=M.part('body','sh'+sd);x0=8 if s>0 else -16
        a.box(x0,24,-4,8,24,8,lambda *z:IR[1]);abox(a,x0-1,22,-5,10,6,10,BR,50+s,relief=False);abox(a,x0-1,30,-5,10,8,10,BR,52+s)
        for n,(dy,ang,w) in enumerate(((44,20,12),(40,36,11),(36,50,10))):
            q=piece('body','sh'+sd,((x0+3) if s>0 else (x0+5),dy,0),(0,0,-ang*s));abox(q,(x0-3 if s>0 else x0-1),dy,-6,w,4,12,BR,55+n+s*3,relief=False)
            q.slab(((x0-3 if s>0 else x0-1),dy+3.4,5.9),((x0-3 if s>0 else x0-1)+w,dy+4,6.2),GO[2])
    hd=M.part('head','head')
    def helm(i,j,k,w,h,d):
        if k==d-1:
            if j==8 and 3<=i<=w-4:return EM if i in(5,w-6) else (.03,.02,.02)
            if 2<=j<=8 and i in(w//2-1,w//2):return (.03,.02,.02)
        return bevel(BR,62)(i,j,k,w,h,d)
    hd.box(-8,47,-8,16,15,16,helm);hd.box(-9,47,-9,18,2,18,lambda i,j,k,w,h,d:GO[2] if (i+k)%3 else GO[1])
    for n,ang in enumerate((-50,-25,0,25,50)):                                     # crown blades fanning out from the brow
        c=piece('head','head',(0,62,4),(0,0,ang));L=6 if n==2 else 5
        for t in range(L):c.v[(0,62+t,4)]=EM if t>=L-2 else GO[2];c.v[(0,62+t,3)]=GO[1]
    M.build('../../sets/gateknight.json',{'_vox':1,'_v':2,'_rig':RIG},PV);print('gateknight rebuilt')
# ---------- one-handed great weapons ----------
def rustgs():
    W=Model(.03);b=wpart(W);RU=[(.3,.16,.08),(.45,.25,.12),(.6,.36,.18)]
    for j in range(5,40):
        half=2 if j<36 else (1 if j<38 else 0)
        for i in range(-half,half+1):
            c=ST[2] if i==0 else ST[1]
            if H(i,j,3)<.35:c=RU[int(H(i,j,4)*3)]
            if (j in(14,15) and i==2) or (j in(26,27) and i==-2):continue
            b.v[(i,j,0)]=c
    for y in range(-5,4):
        for (a,c) in((0,0),(0,1),(0,-1)):b.v[(a,y,c)]=(.24,.15,.09) if (y+c)%2 else (.14,.09,.06)
    for s in(1,-1):
        g=wpart(W,((0,4,0),(0,0,-10*s)))
        for i in range(1,6):g.v[(i*s,4,0)]=IR[2];g.v[(i*s,4,1)]=IR[1]
    b.v[(0,4,0)]=IR[2];b.box(-1,-7,-1,3,2,3,lambda *a:IR[2])
    wexport('rustgs',W,40,22)
def embersword():
    W=Model(.03);b=wpart(W);BR=[(.3,.16,.08),(.52,.3,.14),(.72,.47,.24)];GO=(.95,.78,.32)
    for j in range(6,46):
        half=3 if j<41 else max(0,3-(j-41))
        for i in range(-half,half+1):b.v[(i,j,0)]=(EM if (i==0 and j%3) else (.75,.72,.68)) if abs(i)<2 else (.95,.9,.82) if abs(i)==half else (.55,.52,.5)
    for y in range(-6,5):
        for (a,c) in((0,0),(0,1),(0,-1)):b.v[(a,y,c)]=BR[1] if (y+c)%2 else BR[0]
    for s in(1,-1):                                                                  # flame-shaped guard, two prongs swept up
        for n,ang in enumerate((28,52)):
            g=wpart(W,((0,5,0),(0,0,-ang*s)))
            for i in range(1,6-n):g.v[(i*s,5,0)]=GO if i<4 else EM
    b.box(-1,4,-1,3,2,3,lambda *a:GO);b.v[(0,5,2)]=EM
    po=wpart(W,((0,-8,0),(0,0,45)));po.box(-1,-9,-1,3,3,3,lambda *a:BR[2]);po.v[(0,-8,2)]=EM
    wexport('embersword',W,46,26)
def warhammer():
    W=Model(.03);b=wpart(W)
    for y in range(-6,30):b.v[(0,y,0)]=(.3,.2,.12) if (y//4)%2 else (.22,.14,.08)
    hd=wpart(W,((0,30,0),(0,0,0)))
    def face(i,j,k,w,h,d):
        if i in(0,w-1) or j in(0,h-1):return IR[3]
        return IR[1] if (j+k)%3 else IR[2]
    hd.box(-5,26,-4,10,9,8,face)
    for s in(1,-1):                                                                    # flared striking faces, a little turned
        f=wpart(W,((5*s,30,0),(0,-15*s,0)));f.box((5 if s>0 else -7),27,-5,2,7,10,lambda *a:ST[2])
    sp=wpart(W,((0,35,0),(0,0,0)))
    for t in range(5):sp.v[(0,35+t,0)]=ST[3]
    b.box(-1,-8,-1,3,2,3,lambda *a:IR[2]);b.v[(0,30,5)]=EM
    wexport('warhammer',W,38,22)
if __name__=='__main__':
    # shields go into each set's json as slot 'shield'
    def add_shield(setname,fn):
        M=Model(p);mcash.M=M;fn(M);tmp=f'/tmp/sh_{setname}.json';M.build(tmp,{},PV)
        d=json.load(open(f'../../sets/{setname}.json'));d['shield']=json.load(open(tmp))['shield'];json.dump(d,open(f'../../sets/{setname}.json','w'),separators=(',',':'))
    mcash.build_ashwarden();rusted();gateknight()
    add_shield('ashwarden',ash_shield);add_shield('rusted',rust_shield);add_shield('gateknight',gate_shield)
    rustgs();embersword();warhammer();mcash.build_ashgs()
