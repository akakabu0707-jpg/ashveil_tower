# voxel kit: shapes as signed distance fields (numpy), coloured per voxel, meshed with greedy quads per colour.
# game axes: x (rig +x), y up, z forward. output: slot -> pivot -> {p: int16 xyz*2000 (relative to pivot), c: uint8 rgb per vertex}
import numpy as np,json,base64,struct,sys
from rig import PIV
# ---------------- SDF primitives (p: (...,3) array) ----------------
def _l(v):return np.sqrt((v*v).sum(-1))
def sphere(c,r):c=np.array(c);return lambda p:_l(p-c)-r
def ellip(c,r):c=np.array(c);r=np.array(r);return lambda p:(_l((p-c)/r)-1)*r.min()
def box(c,h,rad=0):
    c=np.array(c);h=np.array(h)
    def f(p):q=np.abs(p-c)-h+rad;return _l(np.maximum(q,0))+np.minimum(q.max(-1),0)-rad
    return f
def capsule(a,b,r0,r1=None):
    a=np.array(a,float);b=np.array(b,float);r1=r0 if r1 is None else r1
    def f(p):
        pa=p-a;ba=b-a;h=np.clip((pa*ba).sum(-1)/(ba*ba).sum(),0,1)[...,None];return _l(pa-ba*h)-(r0+(r1-r0)*h[...,0])
    return f
def cone_y(c,r0,r1,h):  # frustum along +y from c, radii r0 at bottom r1 at top
    c=np.array(c)
    def f(p):
        q=p-c;y=q[...,1];r=r0+(r1-r0)*np.clip(y/h,0,1);d=np.sqrt(q[...,0]**2+q[...,2]**2)-r
        return np.maximum(d,np.maximum(-y,y-h))
    return f
def U(*fs):return lambda p:np.min([f(p) for f in fs],0)
def SU(k,*fs):
    def f(p):
        d=fs[0](p)
        for g in fs[1:]:
            e=g(p);h=np.clip(.5+.5*(e-d)/k,0,1);d=e*(1-h)+d*h-k*h*(1-h)
        return d
    return f
def SUB(a,b):return lambda p:np.maximum(a(p),-b(p))
def INT(a,b):return lambda p:np.maximum(a(p),b(p))
def shell(f,t):return lambda p:np.abs(f(p))-t/2
def xf(f,off=(0,0,0),rot=None,scale=1):
    off=np.array(off)
    def g(p):
        q=(p-off)/scale
        if rot is not None:q=q@np.array(rot)
        return f(q)*scale
    return g
def rotx(a):c,s=np.cos(a),np.sin(a);return [[1,0,0],[0,c,-s],[0,s,c]]
def rotz(a):c,s=np.cos(a),np.sin(a);return [[c,-s,0],[s,c,0],[0,0,1]]
def roty(a):c,s=np.cos(a),np.sin(a);return [[c,0,s],[0,1,0],[-s,0,c]]
# ---------------- voxelise + greedy mesh ----------------
class Model:
    def __init__(s,vs):s.vs=vs;s.parts=[]   # (slot,pivot,sdf,colorfn)
    def add(s,slot,piv,sdf,col):s.parts.append((slot,piv,sdf,col))
    def build(s,path,meta=None):
        out=dict(meta or {});ntri=0
        for slot,piv,sdf,col in s.parts:
            V,C=s.mesh(sdf,col);ntri+=len(V)//9
            if not len(V):continue
            o=np.array(PIV[piv]);P=(V.reshape(-1,3)-o)*2000
            d=out.setdefault(slot,{}).setdefault(piv,{'p':b'','c':b''})
            d['p']+=np.round(P).astype('<i2').tobytes();d['c']+=np.clip(C.reshape(-1,3)*255,0,255).astype('u1').tobytes()
        for sl in out:
            if sl.startswith('_'):continue
            for pv in out[sl]:out[sl][pv]={k:base64.b64encode(v).decode() for k,v in out[sl][pv].items()}
        json.dump(out,open(path,'w'),separators=(',',':'));return ntri
    def mesh(s,sdf,col):
        vs=s.vs
        # bounds by coarse search
        g=np.mgrid[-.6:.6:.04,0:2.3:.04,-.5:.5:.04].reshape(3,-1).T;d=sdf(g);inside=g[d<.04]
        if not len(inside):return np.zeros(0),np.zeros(0)
        lo=np.floor((inside.min(0)-.06)/vs)*vs;hi=np.ceil((inside.max(0)+.06)/vs)*vs
        xs=np.arange(lo[0],hi[0],vs)+vs/2;ys=np.arange(lo[1],hi[1],vs)+vs/2;zs=np.arange(lo[2],hi[2],vs)+vs/2
        X,Y,Z=np.meshgrid(xs,ys,zs,indexing='ij');P=np.stack([X,Y,Z],-1);occ=sdf(P)<=0
        c=col(P,sdf);c=np.round(c*20)/20   # quantise colours so faces can merge
        V=[];Cl=[];nx,ny,nz=occ.shape
        pad=np.pad(occ,1)
        for ax in range(3):
            for sgn in(1,-1):
                sh=[0,0,0];sh[ax]=sgn
                nb=pad[1+sh[0]:1+sh[0]+nx,1+sh[1]:1+sh[1]+ny,1+sh[2]:1+sh[2]+nz]
                face=occ&~nb
                # greedy per slice along ax
                for i in range(occ.shape[ax]):
                    sl=[slice(None)]*3;sl[ax]=i;F=face[tuple(sl)].copy()
                    if not F.any():continue
                    Cc=c[tuple(sl)];u_ax,v_ax=[a for a in range(3) if a!=ax];H,W=F.shape
                    done=np.zeros_like(F)
                    for a in range(H):
                        for b in range(W):
                            if not F[a,b] or done[a,b]:continue
                            cc=Cc[a,b];w=1
                            while b+w<W and F[a,b+w] and not done[a,b+w] and (Cc[a,b+w]==cc).all():w+=1
                            h=1
                            while a+h<H and all(F[a+h,b+k] and not done[a+h,b+k] and (Cc[a+h,b+k]==cc).all() for k in range(w)):h+=1
                            done[a:a+h,b:b+w]=True
                            base=[0,0,0];base[ax]=i+(1 if sgn>0 else 0);base[u_ax]=a;base[v_ax]=b
                            def pt(du,dv):
                                q=list(base);q[u_ax]+=du;q[v_ax]+=dv;return lo+np.array(q)*vs
                            p0,p1,p2,p3=pt(0,0),pt(h,0),pt(h,w),pt(0,w)
                            # winding: outward normal along +-ax
                            tri=[p0,p1,p2,p0,p2,p3]
                            nrm=np.cross(p1-p0,p2-p0)
                            if np.sign(nrm[ax])!=sgn:tri=[p0,p2,p1,p0,p3,p2]
                            V+=tri;Cl+=[cc]*6
        return np.array(V).reshape(-1),np.array(Cl).reshape(-1)
# ---------------- colour helpers ----------------
def noise(P,seed=0,scale=1.0):
    k=np.floor(P/ (0.03*scale)).astype(np.int64);h=(k[...,0]*73856093)^(k[...,1]*19349663)^(k[...,2]*83492791)^(seed*2654435761)
    return ((h%1000)/1000.0)
def solid(rgb,var=0.0,seed=0,scale=1.0):
    rgb=np.array(rgb,float)
    def f(P,sdf):n=noise(P,seed,scale);return np.broadcast_to(rgb,P.shape)*(1+var*(np.round(n*3)/3-.5))[...,None]
    return f
