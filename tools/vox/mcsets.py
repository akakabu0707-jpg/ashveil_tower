# three more armour sets on the MC body (each designed on its own): 灰の騎士 knight, 墓守 grave, 黒鉄 blackiron
from mckit import *
DKc=(.03,.02,.02)
def core(M,ramp_in):
    for s,sd in((1,'R'),(-1,'L')):
        x0=1 if s>0 else -5;M.part('legs','hp'+sd).box(x0,0,-2,4,24,4,lam(ramp_in,11))
        M.part('body','sh'+sd).box((7 if s>0 else -11),24,-2,4,22,4,lam(ramp_in,90))
    M.part('body','torso').box(-6,24,-3,12,22,6,lam(ramp_in,80))
def X(s,x0,w):cx=9*s;return cx+x0 if s>0 else cx-x0-w
# ======== 灰の騎士 (knight): pale steel, red tabard and plume, two tilted pauldron plates ========
def knight():
    M=Model(p);ST=[(.22,.23,.25),(.45,.47,.5),(.66,.68,.71),(.88,.9,.92)];RD=[(.25,.03,.03),(.48,.07,.06),(.62,.12,.09),(.78,.24,.16)];CH=[(.1,.1,.11),(.2,.2,.21),(.3,.3,.31),(.42,.42,.44)]
    core(M,CH)
    for s,sd in((1,'R'),(-1,'L')):
        x0=1 if s>0 else -5;g=M.part('legs','hp'+sd)
        abox(g,x0-1,2,-3,6,9,6,ST,20+s);abox(g,x0-1,0,-3,6,2,7,ST,30+s,relief=False);abox(g,x0-1,14,-3,6,9,6,ST,40+s)
        k=piece(M,'legs','hp'+sd,(x0+2,11,3),(-18,0,0));abox(k,x0,10,3,4,4,2,ST,50+s,relief=False)
    hp=M.part('body','hips');hp.box(-4,8,3,8,18,1,lambda i,j,k,w,h,d:ST[3] if i in(0,w-1) else RD[1+((j//2)%2)]);hp.box(-4,10,-4,8,16,1,lambda *a:RD[1])
    for s in(1,-1):abox(hp,(4 if s>0 else -8),16,-4,4,8,8,ST,60+s)
    tor=M.part('body','torso');abox(tor,-7,30,-4,14,16,8,ST,81);abox(tor,-7,27,-4,14,3,8,CH,82,relief=False);tor.box(-1,28,4,2,2,1,flat(ST[3]))
    tor.box(-4,30,4,8,10,1,lambda i,j,k,w,h,d:RD[2] if not(i in(0,w-1)) else ST[3]);tor.box(-1,32,5,2,6,1,flat(ST[3]));tor.box(-3,35,5,6,2,1,flat(ST[3]))   # red tabard with a pale cross
    abox(tor,-5,45,-4,10,3,8,ST,86,relief=False)
    for s,sd in((1,'R'),(-1,'L')):
        a=M.part('body','sh'+sd);abox(a,X(s,-3,6),22,-3,6,5,6,CH,91+s,relief=False);abox(a,X(s,-3,6),27,-3,6,8,6,ST,92+s)
        for n,(dx,y,ang,w,hh) in enumerate(((-1,44,16,9,4),(1,40,32,8,4))):
            q=piece(M,'body','sh'+sd,(X(s,dx,0),y,0),(0,0,-ang*s));abox(q,X(s,dx,w),y,-5,w,hh,10,ST,94+n+s*7,relief=False);q.slab((X(s,dx,w),y+hh-.6,-5.1),(X(s,dx,w)+w,y+hh,5.1),RD[2])
    hd=M.part('head','head');_ht,_=plates(ST,99,8,10,8)
    def helm(i,j,k,w,h,d):
        if k==d-1 and j==5 and 1<=i<=w-2:return DKc
        if k==d-1 and j in(2,3) and i in(2,5):return DKc
        return _ht(i,j,k,w,h,d)
    hd.box(-4,46,-4,8,10,8,helm);abox(hd,-3,56,-3,6,1,6,ST,100,relief=False);hd.box(-5,49,-5,10,1,10,flat(ST[1]))
    pl=piece(M,'head','head',(0,57,0),(-20,0,0))
    for j in range(8):pl.box(-1,57+j,-2-j//2,2,1,3+j//3,lambda *a:RD[2] if j%2 else RD[3])
    print('knight',M.build('../../sets/knight.json',{'_vox':1,'_v':2,'_rig':RIG},PV))
# ======== 墓守 (grave): grave-keeper's rags, leather, bone charms; no plates ========
def grave():
    M=Model(p);CL=[(.06,.07,.06),(.14,.16,.14),(.22,.25,.21),(.32,.36,.3)];LE=[(.1,.07,.05),(.22,.15,.1),(.33,.23,.15),(.45,.33,.22)];BO=[(.5,.48,.42),(.7,.67,.6),(.82,.8,.72),(.92,.9,.84)]
    core(M,CL)
    for s,sd in((1,'R'),(-1,'L')):
        x0=1 if s>0 else -5;g=M.part('legs','hp'+sd)
        g.box(x0-1,2,-3,6,9,6,lambda i,j,k,w,h,d:LE[[1,2,1,3][(i+j)%4]] if (j//2)%2 else LE[1]);g.box(x0-1,0,-3,6,2,7,flat(LE[0]))
        g.box(x0-1,14,-3,6,9,6,lambda i,j,k,w,h,d:CL[1+((i//2+j//2)%2)])
    hp=M.part('body','hips');hp.box(-7,12,-4,14,13,8,lambda i,j,k,w,h,d:CL[[1,2,1,0][int(H(i//2,j//2,k//2,7)*4)]])
    for x in range(-7,7):
        if H(x,0,9)>.5:hp.v.pop((x,12,3),None)
    for x in(-5,-1,3):hp.box(x,8,4,1,5,1,flat(BO[2]))                                           # bone charms on cords
    tor=M.part('body','torso');tor.box(-7,27,-4,14,19,8,lambda i,j,k,w,h,d:CL[[1,2,1,3][int(H(i//2,j//2,k//2,8)*4)]])
    for t in range(14):tor.box(-6+t,44-t,4,1,2,1,flat(LE[2]))                                     # bandolier
    tor.box(-2,38,5,3,3,1,flat(BO[3]));tor.set=None
    for s,sd in((1,'R'),(-1,'L')):
        a=M.part('body','sh'+sd);a.box(X(s,-3,6),22,-3,6,9,6,lambda i,j,k,w,h,d:LE[1+(j%2)]);a.box(X(s,-3,6),38,-3,6,8,6,lambda *z:CL[2])
    hd=M.part('head','head')
    def hood(i,j,k,w,h,d):
        if k==d-1 and 2<=i<=w-3 and j<=h-4:return (.03,.03,.03) if not(j==5 and i in(3,w-4)) else (1.6,1.5,1.0)
        return CL[[1,2,1,0][int(H(i//2,j//2,k//2,21)*4)]]
    hd.box(-5,46,-5,10,11,10,hood);hd.box(-6,47,-6,12,2,12,lambda *a:LE[1])                       # wide-brimmed hat band
    hd.box(-8,52,-8,16,1,16,lambda i,j,k,w,h,d:LE[2] if (i+k)%5 else LE[1]);hd.box(-4,53,-4,8,4,8,flat(LE[1]))
    print('grave',M.build('../../sets/grave.json',{'_vox':1,'_v':2,'_rig':RIG},PV))
# ======== 黒鉄 (blackiron): heavy black iron, ember seams, horned great helm, three spiked shingle pauldrons ========
def blackiron():
    M=Model(p);BI=[(.04,.04,.045),(.1,.1,.11),(.17,.17,.18),(.3,.29,.3)];EM=(1.6,.55,.15);CH=[(.05,.05,.05),(.1,.1,.1),(.16,.16,.16),(.24,.24,.24)]
    core(M,CH)
    for s,sd in((1,'R'),(-1,'L')):
        x0=1 if s>0 else -5;g=M.part('legs','hp'+sd)
        abox(g,x0-1,2,-3,6,9,6,BI,20+s);abox(g,x0-2,0,-4,8,2,9,BI,30+s,relief=False);abox(g,x0-1,14,-3,6,9,6,BI,40+s)
        k=piece(M,'legs','hp'+sd,(x0+2,11,3),(-25,0,0));abox(k,x0-1,10,3,6,5,2,BI,50+s,relief=False);k.box(x0+1,12,5,2,1,1,flat(EM))
    hp=M.part('body','hips')
    for s in(1,-1):
        t=piece(M,'body','hips',(6*s,24,0),(0,0,22*s));abox(t,(4 if s>0 else -9),12,-5,5,12,10,BI,60+s);t.box((4 if s>0 else -9),12,5,5,1,1,flat(EM))
    hp.box(-4,6,4,8,19,1,lambda i,j,k,w,h,d:EM if (i in(3,4) and j%4==0) else BI[1])
    tor=M.part('body','torso');abox(tor,-8,29,-5,16,17,10,BI,81);abox(tor,-7,26,-4,14,3,8,BI,82,relief=False)
    for y in(33,38,43):tor.box(-6,y,5,12,1,1,flat(EM))                                            # glowing seams
    pl=piece(M,'body','torso',(0,30,5),(-10,0,0));abox(pl,-5,30,5,10,13,2,BI,83)
    cl=piece(M,'body','torso',(0,46,3),(25,0,0));abox(cl,-6,46,3,12,5,2,BI,87,relief=False)
    for s,sd in((1,'R'),(-1,'L')):
        a=M.part('body','sh'+sd);abox(a,X(s,-3,6),22,-3,6,6,6,BI,91+s,relief=False);abox(a,X(s,-3,6),28,-3,6,8,6,BI,92+s)
        for n,(dx,y,ang,w,hh) in enumerate(((-2,45,12,10,5),(0,41,26,10,5),(2,37,40,9,4))):
            q=piece(M,'body','sh'+sd,(X(s,dx,0),y,0),(0,0,-ang*s));abox(q,X(s,dx,w),y,-6,w,hh,12,BI,94+n+s*7,relief=False);q.slab((X(s,dx,w),y+hh-.6,-6.1),(X(s,dx,w)+w,y+hh,6.1),EM)
        sp=piece(M,'body','sh'+sd,(X(s,0,0),50,0),(0,0,-20*s))
        for j in range(7):sp.box(X(s,1,2-j//3),50+j,-1-(1 if j<3 else 0),2-j//3 or 1,1,2,lambda *a:BI[2])
    hd=M.part('head','head');_ht,_=plates(BI,99,10,11,10)
    def helm(i,j,k,w,h,d):
        if k==d-1 and j==5 and 2<=i<=w-3:return EM
        if k==d-1 and j<5 and i in(4,5) and j%2:return DKc
        return _ht(i,j,k,w,h,d)
    hd.box(-5,46,-5,10,11,10,helm);abox(hd,-4,57,-4,8,2,8,BI,100,relief=False)
    for s in(1,-1):
        h=piece(M,'head','head',(5*s,54,0),(0,0,-25*s))
        for t in range(9):h.box((5+t if s>0 else -6-t),54+t//2+(t>5)*(t-5),-1,1,2 if t<6 else 1,2,lambda *a:BI[3] if t>6 else BI[2])
    print('blackiron',M.build('../../sets/blackiron.json',{'_vox':1,'_v':2,'_rig':RIG},PV))
if __name__=="__main__":knight();grave();blackiron()
