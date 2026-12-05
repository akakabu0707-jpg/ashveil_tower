from mckit import *
from mcsets import core
M=Model(p);SK=[(.3,.28,.26),(.42,.4,.37),(.52,.5,.46),(.6,.58,.54)];CL=[(.18,.14,.1),(.3,.24,.18)]
def skin(i,j,k,w,h,d):return SK[[1,2,2,1,3][int(H(i//2,j//2,k//2,3)*5)]]
for s,sd in((1,'R'),(-1,'L')):
    x0=1 if s>0 else -5;M.part('legs','hp'+sd).box(x0,0,-2,4,24,4,skin)
    M.part('body','sh'+sd).box((7 if s>0 else -11),22,-2,4,24,4,skin)
M.part('body','torso').box(-6,24,-3,12,22,6,skin)
for j in range(30,43,3):M.part('body','torso').box(-5,j,3,10,1,1,lambda *a:SK[0])
M.part('body','hips').box(-6,18,-3,12,7,6,lambda i,j,k,w,h,d:CL[(i+j)%2])
hd=M.part('head','head');hd.box(-4,46,-4,8,9,8,lambda i,j,k,w,h,d:((1.3,.6,.2) if (k==d-1 and j==4 and i in(2,5)) else (.08,.06,.05) if (k==d-1 and j in(3,4,5) and i in(1,2,5,6)) else skin(i,j,k,w,h,d)))
print(M.build('../../sets/bare.json',{'_vox':1,'_v':2,'_rig':RIG},PV))
