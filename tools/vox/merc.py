# 傭兵 in three voxel styles: A = smooth shapes, fine voxels (img2) | B = blocky boxes with pixel-art colour (img1) | C = chunky boxes, painted gradient + outline (img3)
import sys;from vox import *
ST=sys.argv[1];NAME=sys.argv[2]
VS={'A':.028,'B':.031,'C':.04}[ST]
LIN=np.array([.78,.66,.46]);LIND=np.array([.52,.42,.29]);MAIL=np.array([.5,.52,.55]);STL=np.array([.38,.4,.44]);STLL=np.array([.82,.66,.3])
LTH=np.array([.27,.19,.13]);LTHL=np.array([.42,.3,.2]);RED=np.array([.75,.15,.1]);BR=np.array([.75,.58,.25]);SKIN=np.array([.62,.48,.38])
M=Model(VS)
def lim(a,b,r0,r1=None):
    if ST=='A':return capsule(a,b,r0,r1)
    a=np.array(a);b=np.array(b);c=(a+b)/2;h=np.abs(b-a)/2;r=max(r0,r1 or r0)*(1.15 if ST=='C' else 1.0)
    return box(c,np.maximum(h,r)*np.array([1,1,1])*0+np.array([r if h[0]<r else h[0],h[1]+(.0 if ST=='B' else .01),r if h[2]<r else h[2]]))
def blob(c,r):return ellip(c,r) if ST=='A' else box(c,np.array(r)*(1.2 if ST=='C' else .95))
def col(base,stripes=None,mail=False,dark_edge=.0,grad=0):
    def f(P,sdf):
        b=np.broadcast_to(base,P.shape).copy()
        if ST=='B':   # pixel art: 4-step ramp speckle + dark rim
            n=np.round(noise(P,3,1.0)*3)/3;b*= (0.78+0.34*n)[...,None]
            d=sdf(P);b*=np.where(d>-VS*1.2,.78,1.0)[...,None]
        if ST=='C':   # painted: light from the top, darker toward the part's edges
            y=P[...,1];b*=(0.82+0.3*((y-y.min())/(np.ptp(y)+1e-6)))[...,None]
            d=sdf(P);b*=np.where(d>-VS*1.1,.8,1.0)[...,None]
        if ST=='A':
            d=sdf(P);b*=np.where(d>-VS*1.1,.88,1.0)[...,None]
        if stripes:
            k=np.floor(P[...,1]/stripes).astype(int);sp=(np.abs(P[...,1]/stripes-k-.5)>.36);b*=np.where(sp,.82,1)[...,None]
        if mail:
            ijk=np.floor(P/VS).astype(int);b*=np.where((ijk.sum(-1)%2)==0,.8,1.06)[...,None]
        return b
    return f
# ---------------- head ----------------
helm=cone_y((0,1.84,0),.158,.012,.23) if ST=='A' else box((0,1.93,0),(.15,.095,.15))
if ST!='A':helm=U(helm,box((0,2.05,0),(.08,.04,.08)))
M.add('head','head',helm,col(STL))
M.add('head','head',SUB(shell(cone_y((0,1.83,0),.172,.167,.04),.024),box((0,1.85,0),(.13,.05,.13))) if ST=='A' else box((0,1.85,0),(.165,.02,.165)),col(STLL))
M.add('head','head',box((0,1.77,.165),(.014,.07,.012)),col(STLL))
av=shell(cone_y((0,1.47,0),.3,.15,.35),.035) if ST=='A' else SUB(box((0,1.64,0),(.21,.19,.19)),box((0,1.64,0),(.17,.3,.15)))
av=SUB(av,box((0,1.76,.15),(.09,.09,.1)))
M.add('head','head',av,col(MAIL,mail=True))
M.add('head','head',blob((0,1.78,.03),(.075,.095,.09)),col(SKIN))
# ---------------- torso ----------------
jack=SU(.05,blob((0,1.34,0),(.25,.2,.165)),blob((0,1.14,0),(.17,.14,.13)),blob((0,1.5,0),(.18,.08,.13))) if ST=='A' else U(blob((0,1.36,0),(.25,.17,.16)),blob((0,1.15,0),(.17,.1,.13)))
M.add('body','torso',jack,col(LIN,stripes=.055))
belt=INT(shell(cone_y((0,1.04,0),.185,.185,.07),.04),box((0,1.075,0),(.3,.035,.3))) if ST=='A' else SUB(box((0,1.075,0),(.19,.035,.15)),box((0,1.075,0),(.16,.1,.12)))
M.add('body','torso',belt,col(LTH))
M.add('body','torso',box((0,1.075,.16),(.03,.03,.015)),col(BR))
M.add('body','torso',box((.17,1.0,.08),(.045,.05,.035)),col(LTHL))
sash=U(*[capsule(a,b,.032) for a,b in[((-.2,1.2,.08),(-.1,1.15,.16)),((-.1,1.15,.16),(.1,1.08,.16)),((.1,1.08,.16),(.2,1.04,.08)),((.2,1.04,.09),(.21,.78,.1))]]) if ST=='A' else U(box((0,1.12,.165),(.2,.03,.02)),box((.19,.92,.13),(.03,.14,.02)))
M.add('body','torso',sash,col(RED))
skirt=SUB(shell(cone_y((0,.66,0),.3,.17,.4),.04),box((0,.72,.25),(.04,.08,.1))) if ST=='A' else SUB(box((0,.86,0),(.25,.2,.19)),U(box((0,.86,0),(.21,.3,.15)),box((0,.75,.2),(.04,.1,.05))))
M.add('body','hips',skirt,col(LIN))
# ---------------- arms ----------------
for s,sd in((1,'R'),(-1,'L')):
    x=.27*s
    M.add('body','sh'+sd,SU(.03,lim((x,1.48,0),(x,1.24,0),.072,.055),blob((x,1.42,0),(.085,.08,.08))) if ST=='A' else lim((x,1.5,0),(x,1.22,0),.075),col(LIN,stripes=.05))
    M.add('body','el'+sd,lim((x,1.18,0),(x,.95,0),.045,.036),col(LIND))
    M.add('body','el'+sd,lim((x,1.1,0),(x,.95,0),.052,.046),col(LTH))
    M.add('body','hand'+sd,blob((x,.86,.01),(.045,.055,.04)),col(LTH))
# ---------------- legs ----------------
for s,sd in((1,'R'),(-1,'L')):
    x=.1*s
    M.add('legs','hp'+sd,lim((x,.96,0),(x,.55,0),.082,.062),col(LIND))
    M.add('legs','kn'+sd,lim((x,.5,0),(x,.42,0),.058),col(LIND))
    M.add('legs','kn'+sd,lim((x,.4,0),(x,.1,0),.062,.052),col(LTH))
    M.add('legs','kn'+sd,INT(shell(cone_y((x,.36,0),.07,.075,.07),.025),box((x,.4,0),(.2,.04,.2))) if ST=='A' else box((x,.4,0),(.075,.035,.075)),col(LTHL))
    M.add('legs','an'+sd,blob((x,.05,.04),(.06,.05,.11)),col(LTH))
n=M.build('../../sets/%s.json'%NAME,{'_vox':1,'_v':2,'_outline':1 if ST=='C' else 0});print(NAME,'tris',n)
