# every weapon as a hand-made voxel model (3 cm grid). grip at the origin, blade / haft along +y. tip/mid saved for trails & hits.
import json,base64,numpy as np
from px import Model
from mckit import H
P=.03
ST=[(.42,.44,.46),(.62,.64,.66),(.78,.8,.82),(.92,.93,.95)];RU=[(.3,.16,.08),(.45,.25,.12),(.6,.36,.18)];IR=[(.12,.12,.12),(.22,.22,.22),(.32,.32,.32)]
WD=[(.2,.13,.08),(.32,.21,.13),(.42,.29,.18)];LE=[(.14,.09,.06),(.24,.15,.09)];BR=[(.55,.4,.15),(.8,.62,.28),(.95,.8,.42)]
def W():M=Model(P);return M,M.part('w','x')
def grip(v,y0,y1,col=LE):
    for y in range(y0,y1):
        for a,b in((0,0),(0,1),(0,-1)):v[(a,y,b)]=col[(y+b)%2]
def blade(v,y0,L,half,cols=ST,notch=(),taper=6,curve=None,rust=0):
    for j in range(L):
        y=y0+j;h=half if j<L-taper else max(0,round(half*(L-j)/taper)-0)
        off=0 if curve is None else int(round(curve(j/L)))
        for i in range(-h,h+1):
            if (j,i) in notch:continue
            c=cols[3] if i==0 else cols[2] if abs(i)<h else cols[1]
            if rust and H(i,j,3)<rust:c=RU[int(H(i,j,4)*3)]
            v[(i+off,y,0)]=c
def guard(v,y,w,col=IR,th=1):
    for i in range(-w,w+1):
        for k in range(-th,th+1):v[(i,y,k)]=col[1 if abs(i)<w else 2]
def pommel(v,y,col=IR):
    for a,b,c in[(0,y,0),(1,y,0),(-1,y,0),(0,y,1),(0,y,-1),(0,y-1,0)]:v[(a,b,c)]=col[2]
def out(name,M,pt,tip,mid,D):
    V,C=M.mesh(pt.v);V=V.reshape(-1,3)+np.array([-P/2,0,-P/2])
    D[name]={'p':base64.b64encode(np.round(V*2000).astype('<i2').tobytes()).decode(),'c':base64.b64encode(np.clip(np.array(C).reshape(-1,3)*255,0,255).astype('u1').tobytes()).decode(),'tip':tip,'mid':mid}
f='../../sets/_vweapons.json';D=json.load(open(f))
# swords
for name,L,half,gw,gc,notch,rust in(('longsword',27,1,4,IR,(),0),('knightsword',31,1,6,BR,(),0),('chipped',27,1,4,IR,((9,1),(10,1),(16,-1),(20,1)),.25)):
    M,s=W();v=s.v;grip(v,-2,4);pommel(v,-3,gc);guard(v,4,gw,gc);blade(v,5,L,half,notch=notch,rust=rust,taper=4)
    if name=='knightsword':v[(-6,5,0)]=BR[2];v[(6,5,0)]=BR[2]
    out(name,M,s,(5+L)*P,(5+L/2)*P,D)
# daggers
for name,L,half in(('dagger',12,1),('stiletto',14,0)):
    M,s=W();v=s.v;grip(v,-1,3);pommel(v,-2);guard(v,3,2);blade(v,4,L,half,taper=5 if half else 2);out(name,M,s,(4+L)*P,(4+L/2)*P,D)
# great swords
M,s=W();v=s.v;grip(v,-6,5);pommel(v,-7);guard(v,5,7,IR,1);blade(v,6,40,2,taper=5)
for j in range(8,40,1):v[(0,j,0)]=IR[2] if j%2 else ST[1]
out('greatsword',M,s,46*P,26*P,D)
M,s=W();v=s.v;grip(v,-6,5);pommel(v,-7);guard(v,5,6,IR,1)
for j in range(40):
    for i in range(-3,4):v[(i,6+j,0)]=(IR[2] if abs(i)==3 else (.36,.36,.35)) if j<38 else IR[1]
for i in(-1,0,1):
    for j in(32,33,34):v.pop((i,6+j,0),None)                               # the executioner's hole
out('execgs',M,s,46*P,26*P,D)
# spears: shaft from -20 to 43, head above
for name in('spear','hookspear'):
    M,s=W();v=s.v
    for y in range(-20,44):v[(0,y,0)]=WD[1+(y//4)%2]
    for y in range(44,46):
        for i in(-1,0,1):v[(i,y,0)]=IR[1]
    blade(v,46,10,1,taper=6)
    v[(0,-21,0)]=IR[2];v[(0,-22,0)]=IR[2]
    if name=='hookspear':
        for t in range(5):v[(1+t,45+(t>2)+(t>3),0)]=ST[2]
    out(name,M,s,56*P,33*P,D)
# curved: scimitar & twin
for name in('scimitar','twin'):
    M,s=W();v=s.v;grip(v,-1,4);pommel(v,-2,BR);guard(v,4,2,BR)
    blade(v,5,27,1,taper=5,curve=lambda u:3*u*u)
    out(name,M,s,32*P,18*P,D)
# hammers / axe
def haft(v,y0,y1):
    for y in range(y0,y1):v[(0,y,0)]=WD[1+(y//5)%2]
M,s=W();v=s.v;haft(v,-5,26)
for i in range(-4,5):
    for j in range(22,30):
        for k in range(-3,4):v[(i,j,k)]=IR[2] if (abs(i)==4 or j in(22,29)) else IR[1]
for t in range(4):v[(0,25,-4-t)]=IR[2]
out('warhammer',M,s,29*P,18*P,D)
M,s=W();v=s.v;haft(v,-5,32)
for i in range(-6,7):
    for j in range(27,37):
        for k in range(-4,5):v[(i,j,k)]=IR[2] if (abs(i)==6 or abs(k)==4) else IR[1]
out('greatmaul',M,s,36*P,20*P,D)
M,s=W();v=s.v;haft(v,-5,20)
for j in range(15,22):
    w=3+(j-15)//2 if j<19 else 6
    for i in range(1,w+1):v[(i,j,0)]=ST[2] if i==w else IR[2]
for j in range(14,22):v[(0,j,0)]=IR[1]
out('handaxe',M,s,21*P,12*P,D)
json.dump(D,open(f,'w'),separators=(',',':'));print(sorted(D))
