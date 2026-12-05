# Section 1 uniques: 陽喰らいの大剣 — a broad black blade with a molten seam and a black-sun guard
from mcs1 import *
def sunclv():
    W=Model(.03);b=wpart(W);BL=(.09,.07,.07);BD=(.16,.13,.12);EMH=(1,.82,.45)
    for j in range(6,48):
        half=4 if j<40 else max(0,4-(j-40)//2)
        for i in range(-half,half+1):
            a=abs(i)
            b.v[(i,j,0)]=(EMH if j%2 else EM) if a==0 else EMD if (a==1 and (j*7+i)%5==0) else BD if a==half else BL
    for y in range(-7,5):
        for (a,c) in((0,0),(0,1),(0,-1)):b.v[(a,y,c)]=(.3,.2,.1) if (y+c)%2 else (.18,.12,.06)
    # the guard: a black disc ringed with embers
    g=wpart(W)
    for x in range(-5,6):
        for y in range(-5,6):
            r=(x*x+y*y)**.5
            if r>5.4:continue
            g.v[(x,y+4,-1)]=EM if r>4.4 else BL
    for k in range(8):
        import math
        t=k/8*math.pi*2
        for d in (6,7):g.v[(round(math.cos(t)*d),round(math.sin(t)*d)+4,-1)]=EM if d==6 else EMD
    po=wpart(W);po.box(-1,-10,-1,3,3,3,lambda *a:BL);po.v[(0,-9,2)]=EM
    wexport('sunclv',W,48,27)
sunclv()
