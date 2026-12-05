# voxel skeleton family (MC style): skull with ember eyes, rib bars, 2-voxel bones; rusty kettle helm, notched sword, plank shield.
# grid p=3cm, texel = 2x2 voxels for skull/shield; bones are 2 voxels thick. Pivots = the existing skeleton rig (world, standing).
from mckit import *
import json,base64,numpy as np
p=.03;M=Model(p)
PV={'hips':(0,.85,0),'torso':(0,.9,0),'head':(0,1.46,-.02),'jaw':(0,1.52,-.02),'shR':(.21,1.4,0),'elR':(.21,1.11,0),'handR':(.21,.84,0),'hpR':(.09,.81,0),'knR':(.09,.4,0),'anR':(.09,.03,0)}
for k in list(PV):
    if k.endswith('R'):x,y,z=PV[k];PV[k[:-1]+'L']=(-x,y,z)
V=lambda x,y,z:(round(x/p),round(y/p),round(z/p))
BO=[(.40,.37,.31),(.64,.6,.52),(.79,.76,.67),(.92,.89,.8)];BD=[(.3,.27,.23),(.48,.45,.39),(.6,.57,.5),(.7,.67,.6)]
RU=[(.18,.1,.06),(.38,.2,.1),(.52,.3,.15),(.66,.42,.22)];WO=[(.17,.11,.07),(.3,.2,.12),(.42,.29,.18),(.52,.38,.24)];IR=[(.1,.09,.09),(.2,.19,.18),(.3,.29,.28),(.42,.4,.38)]
EMB=(1,.55,.2);DK=(.03,.02,.02)
def bonecol(seed):return lambda i,j,k,w,h,d:BO[[1,2,2,1,3][int(H(i//2,j//2,k//2,seed)*5)]]
def bone(pt,x,y0,y1,z,c=BO,s=0,th=2):   # vertical bone from y0 down to y1 (vox), knobs at both ends
    pt.box(x-th//2,y1,z-th//2,th,y0-y1,th,lambda i,j,k,w,h,d:c[2] if (j//2+s)%3 else c[1])
    pt.box(x-th//2-1,y0-2,z-th//2,th+2,2,th,lambda *a:c[3]);pt.box(x-th//2-1,y1,z-th//2,th+2,2,th,lambda *a:c[1])
def part(slot,piv):return M.part(slot,piv)
# ---- skull + jaw ----
hd=part('base','head');hx,hy,hz=V(*PV['head'])
def skull(i,j,k,w,h,d):
    c=bonecol(3)(i,j,k,w,h,d)
    if k==d-1:
        if 4<=j<=6 and i in(2,3,w-4,w-3):return EMB if (j==5 and i in(3,w-4)) else DK     # sockets with ember eyes
        if 2<=j<=3 and i in(w//2-1,w//2):return DK                                          # nose
        if j==0 and i%2==0:return BD[1]
    if j==h-1 and (i+k)%5==0:return BO[1]
    return c
hd.box(hx-6,hy+1,hz-5,12,10,12,skull)
hd.box(hx-5,hy-1,hz-3,10,2,9,bonecol(4))                                   # cheek/upper teeth row
for i in range(-4,5,2):hd.box(hx+i,hy-1,hz+6,1,1,1,lambda *a:BO[3])
jw=part('base','jaw');jx,jy,jz=V(*PV['jaw'])
jw.box(jx-4,jy-3,jz,8,2,7,lambda i,j,k,w,h,d:BD[2] if (i+k)%3 else BD[1])
for i in range(-3,4,2):jw.box(jx+i,jy-1,jz+6,1,1,1,lambda *a:BO[3])
# ---- spine, ribs, collar, pelvis ----
tor=part('base','torso');tx,ty,tz=V(*PV['torso'])
tor.box(tx-1,ty,tz-3,2,18,2,lambda i,j,k,w,h,d:BD[2] if j%2 else BD[1])                 # spine (behind)
for n,y in enumerate((ty+5,ty+8,ty+11,ty+14)):
    w=10 if n<1 else 12;d=7
    for i in range(w):
        for k in range(d):
            if i in(0,w-1) or k in(0,d-1):
                if k==d-1 and abs(i-(w-1)/2)<1:continue
                tor.v[(tx-w//2+i,y,tz-3+k)]=BO[2] if (i+k+n)%4 else BO[3]
tor.box(tx-1,ty+5,tz+3,2,11,1,lambda i,j,k,w,h,d:BO[1] if j%3==0 else BO[2])            # sternum
tor.box(tx-7,ty+16,tz-2,14,2,4,lambda i,j,k,w,h,d:BO[3] if j else BO[2])                # collar bar
hp=part('base','hips');px_,py,pz=V(*PV['hips'])
hp.box(px_-6,py-2,pz-2,12,3,5,lambda i,j,k,w,h,d:DK if (j==1 and k==4 and i in(3,4,7,8)) else bonecol(5)(i,j,k,w,h,d))
hp.box(px_-1,py+1,pz-3,2,2,2,lambda *a:BD[2])
# ---- limbs ----
for sd,s in(('R',1),('L',-1)):
    x,y,z=V(*PV['sh'+sd]);bone(part('base','sh'+sd),x,y+1,y-10,z,BO,1)
    x,y,z=V(*PV['el'+sd]);bone(part('base','el'+sd),x,y,y-8,z,BD,2)
    x,y,z=V(*PV['hand'+sd]);h=part('base','hand'+sd);h.box(x-1,y-3,z-1,3,3,2,lambda *a:BO[2])
    for f in range(3):h.box(x-1+f,y-5,z-1,1,2,1,lambda *a:BO[1])
    x,y,z=V(*PV['hp'+sd]);bone(part('base','hp'+sd),x,y,y-14,z,BO,3)
    x,y,z=V(*PV['kn'+sd]);bone(part('base','kn'+sd),x,y,y-12,z,BD,4)
    x,y,z=V(*PV['an'+sd]);part('base','an'+sd).box(x-2,y-1,z-1,4,2,6,lambda i,j,k,w,h,d:BO[2] if k%2 else BO[1])
# ---- rusty kettle helm (sits on the skull, brim all round, a dent) ----
hm=part('helm','head')
tx_,_=plates(RU,41,14,5,14)
hm.box(hx-7,hy+8,hz-6,14,4,14,tx_);hm.box(hx-8,hy+8,hz-7,16,1,16,lambda i,j,k,w,h,d:RU[2] if (i+k)%3 else RU[1])
hm.box(hx-5,hy+12,hz-4,10,1,10,lambda *a:RU[1]);hm.v.pop((hx+2,hy+11,hz+7),None)
# ---- notched rusty sword in the right hand, blade along +z ----
sw=part('sword','handR');x,y,z=V(*PV['handR']);y-=1
for k in range(3,25):
    for i in(0,1):
        if k in(12,13) and i==1:continue
        c=RU[3] if i==0 else RU[2]
        if H(i,k,7)<.3:c=RU[1]
        sw.v[(x+i,y,z+k)]=c
sw.v[(x,y,z+25)]=RU[2]
for i in range(-2,4):sw.v[(x+i,y,z+3)]=IR[2];sw.v[(x+i,y-1,z+3)]=IR[1]
for k in range(-1,3):sw.v[(x,y,z+k)]=WO[2] if k%2 else WO[1];sw.v[(x+1,y,z+k)]=WO[1]
# ---- plank shield on the left forearm (outside), round-ish ----
sh=part('shield','elL');x,y,z=V(*PV['elL']);x-=3;cy=y-5
for j in range(-8,8):
    for k in range(-8,8):
        r=((j+.5)**2+(k+.5)**2)**.5
        if r>7.8:continue
        c=IR[2] if r>6.6 else WO[1+((k+8)//3)%3] if H(j//2,k,9)>.12 else WO[0]
        if r<1.6:c=IR[3]
        sh.v[(x,cy+j,z+k)]=c;sh.v[(x-1,cy+j,z+k)]=WO[0] if r<=6.6 else IR[1]
for j in range(-1,1):
    for k in range(-1,1):sh.v[(x+1,cy+j,z+k)]=IR[3]

# ---- tower shield (盾の骸): tall iron-banded slab held in the left hand ----
ts=part('tower','handL');x,y,z=V(*PV['handL']);x-=2
for j in range(-12,10):
    for k in range(-7,8):
        edge=k in(-7,7) or j in(-12,9)
        c=IR[2] if edge else (IR[1] if j in(-4,3) else (RU[1+((k+7)//3+j//4)%2] if H(k//2,j//2,11)>.1 else RU[0]))
        ts.v[(x,y+j,z+3+k)]=c;ts.v[(x-1,y+j,z+3+k)]=IR[1]
ts.v[(x+1,y-1,z+3)]=IR[3];ts.v[(x+1,y,z+3)]=IR[3]
# ---- bow (left hand, vertical, bellied forward) + quiver on the back ----
bw=part('bow','handL');x,y,z=V(*PV['handL']);y-=2
for j in range(-16,15):
    zz=int(round(3.2*(1-(j/16)**2)))
    bw.v[(x,y+j,z+zz)]=WO[2] if abs(j)>2 else LE_ if False else WO[1]
    if abs(j)<15:bw.v[(x,y+j,z-1)]=(.75,.72,.62) if abs(j)%3 else (.6,.58,.5)
for j in(-1,0,1):bw.v[(x,y+j,z+3)]=(.25,.16,.1)
qv=part('quiver','torso');x,y,z=V(*PV['torso'])
qv.box(x+1,y+6,z-6,4,12,3,lambda i,j,k,w,h,d:WO[1] if j%4 else WO[0])
for i in range(3):qv.box(x+1+i,y+18,z-5,1,2,1,lambda *a:(.7,.66,.58))
# ---- shaman: ember staff (right hand), ragged hood and robe ----
st_=part('staff','handR');x,y,z=V(*PV['handR']);y-=1
for j in range(-24,22):st_.v[(x,y+j,z)]=WO[2] if j%3 else WO[1]
st_.box(x-2,y+22,z-2,5,4,5,lambda i,j,k,w,h,d:BO[2] if (i+j+k)%3 else BO[3])   # a skull-knob
st_.v[(x-1,y+24,z+3)]=EMB;st_.v[(x+1,y+24,z+3)]=EMB
for (a,b,c) in[(0,26,0),(0,27,0),(1,26,0),(-1,26,0),(0,26,1)]:st_.v[(x+a,y+b,z+c)]=EMB
RB=[(.08,.06,.09),(.16,.12,.17),(.24,.18,.25),(.33,.26,.34)]
hd2=part('hood','head')
def hoodt(i,j,k,w,h,d):
    if k==d-1 and 2<=i<=w-3 and j<=h-4:return None
    return RB[[1,1,2,0,2][int(H(i//2,j//2,k//2,21)*5)]]
for i in range(14):
    for j in range(13):
        for k in range(14):
            if i in(0,13) or k in(0,13) or j==12:
                c=hoodt(i,j,k,14,13,14)
                if c:hd2.v[(hx-7+i,hy+j,hz-6+k)]=c
hd2.box(hx-3,hy+13,hz-4,6,2,6,lambda *a:RB[1])
rb=part('robe','torso');x,y,z=V(*PV['torso'])
for j in range(0,16):
    for i in range(-7,7):
        for k in(-4,4):
            if H(i,j,k,23)<.08:continue
            rb.v[(x+i,y+j,z+k)]=RB[[1,2,1,0][int(H(i//2,j//2,k,24)*4)]]
    for k in range(-4,5):
        for i in(-7,6):rb.v[(x+i,y+j,z+k)]=RB[1]
rh=part('robe','hips');x,y,z=V(*PV['hips'])
for j in range(-12,1):
    for i in range(-7,7):
        for k in range(-4,5):
            if not(i in(-7,6) or k in(-4,4)):continue
            if j<-6 and H(i,k,j//2,25)<(-6-j)*.12:continue
            rh.v[(x+i,y+j,z+k)]=RB[[1,2,1,0][int(H(i//2,j//2,k,26)*4)]]
# ---- export: slot -> pivot -> {p,c} (vertex coords relative to the pivot) ----
out={}
for pt in M.parts:
    if not pt.v:continue
    Vv,C=M.mesh(pt.v);o=np.array(PV[pt.piv]);P=(Vv.reshape(-1,3)-o)*2000
    d=out.setdefault(pt.slot,{}).setdefault(pt.piv,{'p':b'','c':b''})
    d['p']+=np.round(P).astype('<i2').tobytes();d['c']+=np.clip(np.array(C).reshape(-1,3)*255,0,255).astype('u1').tobytes()
for sl in out:
    for pv in out[sl]:out[sl][pv]={k:base64.b64encode(v).decode() for k,v in out[sl][pv].items()}
json.dump(out,open('../../sets/_vskel.json','w'),separators=(',',':'))
print({sl:sum(len(base64.b64decode(v['p']))//18 for v in out[sl].values()) for sl in out})
