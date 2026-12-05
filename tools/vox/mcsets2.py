# the other ten armour sets, each its own design on the MC body
from mckit import *
from mcsets import core,X
import colorsys
def ramp(hexc,spread=.33):
    r,g,b=((hexc>>16)&255)/255,((hexc>>8)&255)/255,(hexc&255)/255
    return [tuple(min(1,v*f) for v in(r,g,b)) for f in(.5,.8,1.,1.25)]
DK=(.03,.02,.02)
def cloth(R,seed):return lambda i,j,k,w,h,d:R[[1,2,1,0,2][int(H(i//2,j//2,k//2,seed)*5)]]
def chain(R,seed):return lambda i,j,k,w,h,d:R[2] if ((i//2+j//2+k//2)%2==0) else R[1]
def leather(R,seed):return lambda i,j,k,w,h,d:R[1] if (j//2)%3==0 else R[[2,2,1,3][int(H(i//2,j//2,k//2,seed)*4)]]
def legs(M,fn_thigh,fn_shin,fn_boot,wide=0):
    for s,sd in((1,'R'),(-1,'L')):
        x0=1 if s>0 else -5;g=M.part('legs','hp'+sd)
        g.box(x0-1,3,-3,6,9,6,fn_shin);g.box(x0-1-wide,0,-3-wide,6+2*wide,3,7+wide,fn_boot);g.box(x0-1,13,-3,6,10,6,fn_thigh)
def arms(M,fn_up,fn_fore,fn_hand,ext=None):
    for s,sd in((1,'R'),(-1,'L')):
        a=M.part('body','sh'+sd);a.box(X(s,-3,6),22,-3,6,4,6,fn_hand);a.box(X(s,-3,6),26,-3,6,9,6,fn_fore);a.box(X(s,-3,6),36,-3,6,10,6,fn_up)
        if ext:ext(M,a,s,sd)
def build(name,M):print(name,M.build(f'../../sets/{name}.json',{'_vox':1,'_v':2,'_rig':RIG},PV))
def face(hd,x0,y0,z,eyes=(1.4,1.2,.8)):hd.box(x0,y0,z,6,3,1,lambda *a:DK);hd.v[(x0+1,y0+1,z)]=eyes;hd.v[(x0+4,y0+1,z)]=eyes
# ---- 放浪騎士 wander (plate): battered plate under a torn travelling cloak, one tilted pauldron (left), open bascinet
def wander():
    M=Model(p);A,Bc,Cc=ramp(0x8c8880),ramp(0x5a2a22),ramp(0x6a5838);core(M,ramp(0x3a3836))
    legs(M,lambda i,j,k,w,h,d:A[[1,2,2,3][int(H(i//2,j//2,k,1)*4)]],lambda i,j,k,w,h,d:A[2] if j%3 else A[1],lambda *a:Cc[1])
    hp=M.part('body','hips');hp.box(-7,15,-4,14,10,8,cloth(Bc,3))
    for x in range(-7,7):
        if H(x,1,4)>.45:hp.v.pop((x,15,3),None);hp.v.pop((x,15,-4),None)
    tor=M.part('body','torso');abox(tor,-7,30,-4,14,15,8,A,5);tor.box(-7,27,-4,14,3,8,lambda *a:Cc[1]);tor.box(-1,28,4,2,2,1,lambda *a:Cc[3])
    tor.box(-7,36,-5,14,10,1,cloth(Bc,6));tor.box(-7,44,-5,14,2,10,cloth(Bc,7))                # cloak over the back and shoulders
    def ext(M,a,s,sd):
        if s<0:q=piece(M,'body','sh'+sd,(X(s,0,0),43,0),(0,0,25));abox(q,X(s,-1,10),42,-5,10,4,10,A,9,relief=False)
    arms(M,lambda i,j,k,w,h,d:A[2],lambda i,j,k,w,h,d:A[1+(j%2)],lambda *a:Cc[1],ext)
    hd=M.part('head','head');_ht,_=plates(A,11,8,10,8)
    hd.box(-4,46,-4,8,10,8,lambda i,j,k,w,h,d:(SKF if (k==d-1 and 1<=i<=w-2 and 2<=j<=6) else _ht(i,j,k,w,h,d)))
    face(hd,-3,49,4,(.15,.12,.1));hd.box(-3,56,-3,6,1,6,lambda *a:A[2])
    build('wander',M)
SKF=(.42,.36,.3)
# ---- 傭兵 merc (chain): mail shirt, red sash, kettle hat with a wide brim, leather vambraces
def merc():
    M=Model(p);A,Bc,Cc=ramp(0x6a6e74),ramp(0x7a2020),ramp(0x4a3020);core(M,ramp(0x2a2a2c))
    legs(M,chain(A,1),lambda i,j,k,w,h,d:Cc[1+(j%2)],lambda *a:Cc[0])
    hp=M.part('body','hips');hp.box(-7,16,-4,14,9,8,chain(A,2))
    tor=M.part('body','torso');tor.box(-7,27,-4,14,19,8,chain(A,3))
    for t in range(16):tor.box(-7+t,44-t,4,2,2,1,lambda *a:Bc[2])                               # red sash across the chest
    tor.box(-7,27,-4,14,2,8,lambda *a:Cc[1])
    arms(M,chain(A,4),lambda i,j,k,w,h,d:Cc[2] if j%3 else Cc[1],lambda *a:Cc[1])
    hd=M.part('head','head');hd.box(-4,46,-4,8,9,8,lambda i,j,k,w,h,d:SKF if (k==d-1 and 1<=i<=w-2 and j<=6) else chain(A,5)(i,j,k,w,h,d))
    face(hd,-3,49,4,(.12,.1,.08));hd.box(-6,54,-6,12,1,12,lambda i,j,k,w,h,d:A[2] if (i+k)%4 else A[1]);hd.box(-4,55,-4,8,3,8,lambda *a:A[2]);hd.box(-3,58,-3,6,1,6,lambda *a:A[3])
    build('merc',M)
# ---- 衛兵 guard (chain): blue tabard with a gold key emblem, nasal helm, mail coif
def guard():
    M=Model(p);A,Bc,Cc=ramp(0x7a7e84),ramp(0x24346a),ramp(0xa08840);core(M,ramp(0x303034))
    legs(M,chain(A,1),lambda i,j,k,w,h,d:A[2] if j%3 else A[1],lambda *a:(.15,.1,.06))
    hp=M.part('body','hips');hp.box(-7,15,-4,14,10,8,chain(A,2));hp.box(-4,8,4,8,17,1,lambda i,j,k,w,h,d:Cc[2] if i in(0,w-1) or j==0 else Bc[2]);hp.box(-4,10,-5,8,15,1,lambda *a:Bc[1])
    tor=M.part('body','torso');tor.box(-7,27,-4,14,19,8,chain(A,3));tor.box(-5,28,4,10,16,1,lambda i,j,k,w,h,d:Cc[2] if i in(0,w-1) else Bc[2])
    for (x,y) in[(0,38),(0,37),(-1,39),(1,39),(0,40),(0,36),(1,34),(0,35),(0,34)]:tor.v[(x,y,5)]=Cc[3]          # key emblem
    arms(M,chain(A,4),chain(A,6),lambda *a:(.15,.1,.06))
    hd=M.part('head','head');hd.box(-5,45,-5,10,7,10,chain(A,7));_ht,_=plates(A,8,8,6,8);hd.box(-4,51,-4,8,6,8,_ht)
    hd.box(-3,47,4,6,4,1,lambda *a:SKF);face(hd,-3,48,5,(.12,.1,.08));hd.box(0,47,5,1,6,1,lambda *a:A[3]);hd.box(-1,57,-1,2,1,2,lambda *a:A[3])
    build('guard',M)
# ---- 処刑人 exec (chain): black hood mask, bare-armed leather harness, heavy apron
def exec_():
    M=Model(p);A,Bc,Cc=ramp(0x3a3a3e),ramp(0x1a1416),ramp(0x5a3020);core(M,ramp(0x6a5a50))
    legs(M,lambda i,j,k,w,h,d:Bc[2] if (j//2)%2 else Bc[1],lambda *a:Cc[1],lambda *a:Bc[1])
    hp=M.part('body','hips');hp.box(-7,15,-4,14,10,8,lambda *a:Bc[2]);hp.box(-5,4,4,10,21,1,leather(Cc,3))   # long leather apron
    tor=M.part('body','torso');tor.box(-7,27,-4,14,19,8,lambda i,j,k,w,h,d:(.55,.42,.36) if (j//2+i//2)%5 else (.48,.36,.3))   # bare chest
    for t in range(18):tor.box(-7+t*14//18,28+t,4,2,1,1,lambda *a:Cc[1]);tor.box(-7+t*14//18,28+t,-5,2,1,1,lambda *a:Cc[1])
    tor.box(-7,27,-4,14,2,8,lambda *a:Cc[0])
    arms(M,lambda *a:(.55,.42,.36),lambda i,j,k,w,h,d:Cc[1+(j%2)],lambda *a:Bc[1])
    hd=M.part('head','head');hd.box(-5,45,-5,10,13,10,lambda i,j,k,w,h,d:Bc[[1,2,1][int(H(i//2,j//2,k//2,9)*3)]])
    hd.v[(-2,51,5)]=(1.3,.25,.15);hd.v[(1,51,5)]=(1.3,.25,.15);hd.box(-2,58,-2,4,3,4,lambda *a:Bc[1])
    build('exec',M)
# ---- 狩人 hunter (leather): green hooded cape, fur collar, quiver strap, tall boots
def hunter():
    M=Model(p);A,Bc,Cc=ramp(0x6a4a2a),ramp(0x3a4a2a),ramp(0x2a2018);core(M,ramp(0x3a2e24))
    legs(M,leather(A,1),leather(A,2),lambda *a:Cc[2],wide=0)
    hp=M.part('body','hips');hp.box(-7,16,-4,14,9,8,leather(A,3))
    for x in(-5,4):hp.box(x,15,4,2,3,1,lambda *a:Cc[2])                                         # pouches
    tor=M.part('body','torso');tor.box(-7,27,-4,14,19,8,leather(A,4))
    for t in range(16):tor.box(6-t,44-t,4,2,2,1,lambda *a:Cc[2])
    tor.box(-8,43,-5,16,3,10,lambda i,j,k,w,h,d:(.55,.5,.42) if (i+k+j)%3 else (.4,.36,.3))      # fur collar
    tor.box(-7,30,-6,14,14,1,cloth(Bc,5))
    for x in range(-7,7):
        if H(x,2,6)>.5:tor.v.pop((x,30,-6),None)
    arms(M,leather(A,6),lambda i,j,k,w,h,d:Cc[1+(j%2)],lambda *a:Cc[1])
    hd=M.part('head','head')
    def hood(i,j,k,w,h,d):
        if k==d-1 and 2<=i<=w-3 and j<=h-4:return DK if not(j==5 and i in(3,w-4)) else (.9,.85,.6)
        return cloth(Bc,7)(i,j,k,w,h,d)
    hd.box(-5,46,-5,10,11,10,hood);hd.box(-2,57,-5,4,2,4,cloth(Bc,8))
    build('hunter',M)
# ---- 盗賊 thief (leather): black wraps, red scarf over the mouth, many straps and buckles
def thief():
    M=Model(p);A,Bc,Cc=ramp(0x2a2628),ramp(0x4a2020),ramp(0x1a1818);core(M,ramp(0x1e1c1e))
    legs(M,lambda i,j,k,w,h,d:A[2] if (i+j)%4 else A[1],lambda i,j,k,w,h,d:A[1+((j+i)%3==0)],lambda *a:Cc[2])
    for s in(1,-1):M.part('legs','hp'+('R' if s>0 else 'L')).box((1 if s>0 else -5)-1,18,-3,6,1,6,lambda *a:(.5,.4,.2))
    hp=M.part('body','hips');hp.box(-7,17,-4,14,8,8,leather(A,3))
    tor=M.part('body','torso');tor.box(-7,27,-4,14,19,8,leather(A,4))
    for y in(30,35,40):tor.box(-7,y,4,14,1,1,lambda *a:Cc[2]);tor.v[(2,y,5)]=(.6,.5,.25)
    arms(M,leather(A,5),lambda i,j,k,w,h,d:A[1] if (i+j)%2 else A[2],lambda *a:Cc[2])
    hd=M.part('head','head');hd.box(-4,46,-4,8,10,8,lambda i,j,k,w,h,d:(SKF if (k==d-1 and 1<=i<=w-2 and 4<=j<=6) else A[1+int(H(i//2,j//2,k//2,7)*2)]))
    face(hd,-3,49,4,(.15,.12,.1));hd.box(-5,46,-5,10,4,10,lambda i,j,k,w,h,d:Bc[2] if (i+j)%3 else Bc[1])
    hd.box(-1,44,-6,3,4,1,lambda *a:Bc[1])                                                     # scarf tail
    build('thief',M)
# ---- 残火の巡礼 emberp (leather): rust-red travel coat, ember lantern on the belt, wide pilgrim hat
def emberp():
    M=Model(p);A,Bc,Cc=ramp(0x7a3420),ramp(0x3a2a20),ramp(0xd08040);core(M,ramp(0x2a1e18))
    legs(M,leather(Bc,1),leather(Bc,2),lambda *a:Bc[0])
    hp=M.part('body','hips');hp.box(-7,8,-4,14,17,8,leather(A,3))
    for x in range(-7,7):
        if H(x,3,4)>.5:hp.v.pop((x,8,3),None);hp.v.pop((x,8,-4),None)
    hp.box(4,14,4,2,3,2,lambda *a:(1.6,.8,.3));hp.box(4,17,4,2,1,2,lambda *a:Bc[1])               # ember lantern
    tor=M.part('body','torso');tor.box(-7,27,-4,14,19,8,leather(A,4));tor.box(-1,28,4,2,17,1,lambda *a:Bc[1])
    for y in(30,34,38,42):tor.v[(0,y,5)]=Cc[2]
    arms(M,leather(A,5),leather(A,6),lambda *a:Bc[1])
    hd=M.part('head','head');hd.box(-4,46,-4,8,9,8,lambda i,j,k,w,h,d:SKF if (k==d-1 and 1<=i<=w-2 and j<=6) else Bc[1]);face(hd,-3,49,4,(1.2,.6,.2))
    hd.box(-7,54,-7,14,1,14,lambda i,j,k,w,h,d:Bc[2] if (i+k)%5 else Bc[1]);hd.box(-3,55,-3,6,4,6,lambda *a:Bc[2]);hd.box(-3,55,3,6,1,1,lambda *a:Cc[2])
    build('emberp',M)
# ---- 巡礼者 pilgrim (cloth): deep blue robe, pale mantle, rosary, cowl
def pilgrim():
    M=Model(p);A,Bc,Cc=ramp(0x2e3a5a),ramp(0xb8a888),ramp(0x6a5030);core(M,ramp(0x1e2638))
    legs(M,cloth(A,1),cloth(A,2),lambda *a:Cc[1])
    hp=M.part('body','hips');hp.box(-7,4,-4,14,21,8,cloth(A,3))
    for x in range(-7,7):
        if H(x,4,5)>.55:hp.v.pop((x,4,3),None)
    tor=M.part('body','torso');tor.box(-7,27,-4,14,19,8,cloth(A,4));tor.box(-8,38,-5,16,8,10,cloth(Bc,5))
    for t,(x,y) in enumerate([(-3,37),(-2,35),(-1,34),(0,33),(1,34),(2,35),(3,37)]):tor.v[(x,y,4)]=Cc[3] if t!=3 else (.9,.85,.7)
    arms(M,cloth(Bc,6),cloth(A,7),lambda *a:SKF)
    hd=M.part('head','head')
    def cowl(i,j,k,w,h,d):
        if k==d-1 and 2<=i<=w-3 and 1<=j<=h-4:return SKF if j<=3 else (DK if j>4 else SKF)
        return cloth(A,8)(i,j,k,w,h,d)
    hd.box(-5,46,-5,10,11,10,cowl);hd.v[(-2,51,5)]=(.15,.12,.1);hd.v[(1,51,5)]=(.15,.12,.1)
    build('pilgrim',M)
# ---- 灰祭司 ashpriest (cloth): ash-grey vestments, gold-trimmed stole, tall mitre
def ashpriest():
    M=Model(p);A,Bc,Cc=ramp(0x9a968c),ramp(0x4a4640),ramp(0xc8b070);core(M,ramp(0x4a4640))
    legs(M,cloth(A,1),cloth(A,2),lambda *a:Bc[1])
    hp=M.part('body','hips');hp.box(-7,2,-4,14,23,8,cloth(A,3));hp.box(-2,2,4,4,23,1,lambda i,j,k,w,h,d:Cc[2] if i in(0,w-1) else Bc[2])
    tor=M.part('body','torso');tor.box(-7,27,-4,14,19,8,cloth(A,4))
    for sx in(-3,2):tor.box(sx,28,4,2,18,1,lambda i,j,k,w,h,d:Cc[2] if j%4==0 else Bc[2])
    tor.box(-7,44,-4,14,2,8,lambda *a:Cc[2])
    arms(M,cloth(A,5),cloth(A,6),lambda *a:(.6,.58,.55))
    hd=M.part('head','head');hd.box(-4,46,-4,8,9,8,lambda i,j,k,w,h,d:(.62,.6,.56) if not(k==d-1 and j==4 and i in(2,5)) else (.2,.2,.2))
    for j in range(9):w=4-j//3;hd.box(-w,55+j,-3+j//4,2*w,1,6-j//2,lambda i,jj,k,ww,h,d:Cc[2] if i in(0,ww-1) else A[3])
    hd.box(0,63,0,1,2,1,lambda *a:Cc[3])
    build('ashpriest',M)
# ---- 襤褸 rags (cloth): sacking and twine, a burlap hood with ragged eye-holes
def rags():
    M=Model(p);A,Bc,Cc=ramp(0x5a4a3a),ramp(0x3a3028),ramp(0x6a5a48);core(M,ramp(0x5a5048))
    legs(M,cloth(A,1),lambda i,j,k,w,h,d:Cc[2] if (i+j)%3 else Cc[1],lambda *a:Bc[1])
    hp=M.part('body','hips');hp.box(-7,14,-4,14,11,8,cloth(Bc,3))
    for x in range(-7,7):
        for z in(-4,3):
            for y in range(14,14+int(H(x,z,5)*4)):hp.v.pop((x,y,z),None)
    tor=M.part('body','torso');tor.box(-7,27,-4,14,19,8,cloth(A,4))
    for y in range(29,45,3):tor.v[(-7+(y%5),y,4)]=Bc[0]
    tor.box(-7,30,-4,14,1,8,lambda *a:Cc[1])
    arms(M,cloth(A,5),lambda i,j,k,w,h,d:Cc[2] if (i+j)%3 else Cc[1],lambda *a:(.45,.43,.4))
    hd=M.part('head','head');hd.box(-5,46,-5,10,11,10,lambda i,j,k,w,h,d:DK if (k==d-1 and j==5 and i in(2,3,6,7)) else cloth(Cc,7)(i,j,k,w,h,d))
    hd.box(-1,57,-1,2,1,2,lambda *a:Bc[1]);hd.box(-5,48,-5,10,1,10,lambda *a:Bc[1])
    build('rags',M)
for f in(wander,merc,guard,exec_,hunter,thief,emberp,pilgrim,ashpriest,rags):f()
