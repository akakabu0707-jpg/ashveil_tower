# pixel-voxel kit: boxes and extruded sprites on a pixel grid (p metres per pixel), one colour per voxel, greedy-meshed.
import numpy as np,json,base64,sys
from rig import PIV
class Part:
    def __init__(s,slot,piv):s.slot=slot;s.piv=piv;s.v={};s.slabs=[];s.xf=None
    def slab(s,a,b,c):s.slabs.append((np.array(a,float),np.array(b,float),c))   # raised relief: a small box in pixel units (floats ok)
    def box(s,x0,y0,z0,w,h,d,tex):
        for i in range(int(w)):
            for j in range(int(h)):
                for k in range(int(d)):
                    c=tex(i,j,k,int(w),int(h),int(d))
                    if c is not None:s.v[(x0+i,y0+j,z0+k)]=c
    def sprite(s,rows,x0,y0,z0,pal,axis='z',th=1,flip=False):
        """rows: list of strings top->bottom; chars map to colours in pal ('.' empty). axis: the thin direction"""
        H=len(rows)
        for r,row in enumerate(rows):
            for c,ch in enumerate(row[::-1] if flip else row):
                if ch in('.',' '):continue
                for t in range(th):
                    if axis=='z':key=(x0+c,y0+H-1-r,z0+t)
                    else:key=(x0+t,y0+H-1-r,z0+c)
                    s.v[key]=pal[ch]
class Model:
    def __init__(s,p):s.p=p;s.parts=[]
    def part(s,slot,piv):pt=Part(slot,piv);s.parts.append(pt);return pt
    def jointsplit(s,PV):
        """one-piece limbs -> upper / lower / hand pieces at the joint heights (voxels and slabs by their y); tilted pieces stay whole"""
        new=[]
        for pt in s.parts:
            if pt.xf is not None or not(pt.piv.startswith('sh') or pt.piv.startswith('hp')):continue
            sd=pt.piv[-1];arm=pt.piv.startswith('sh')
            cuts=[('el'+sd,PV['el'+sd][1]/s.p),('hand'+sd,PV['hand'+sd][1]/s.p)] if arm else [('kn'+sd,PV['kn'+sd][1]/s.p)]
            for piv,yc in cuts:
                q=Part(pt.slot,piv)
                for key in [k for k in pt.v if k[1]+.5<yc]:q.v[key]=pt.v.pop(key)
                keep=[]
                for sl in pt.slabs:
                    (q.slabs if (sl[0][1]+sl[1][1])/2<yc else keep).append(sl)
                pt.slabs=keep;new.append(q);pt=q
        s.parts+=new
    def build(s,path,meta=None,piv=None):
        PV=piv or PIV;out=dict(meta or {});tot=0
        if (meta or {}).get('_rig') and not meta['_rig'].get('stiff'):s.jointsplit(PV)
        for pt in s.parts:
            if not pt.v and not pt.slabs:continue
            V,C=s.mesh(pt.v) if pt.v else (np.zeros(0),[]);V2,C2=s.slabmesh(pt.slabs);V=np.concatenate([V,V2]);C=list(C)+C2;tot+=len(V)//9;o=np.array(PV[pt.piv])
            if pt.xf is not None:
                og,(rx,ry,rz)=pt.xf;og=np.array(og,float)*s.p;a,b,c=np.radians([rx,ry,rz])
                Rx=np.array([[1,0,0],[0,np.cos(a),-np.sin(a)],[0,np.sin(a),np.cos(a)]]);Ry=np.array([[np.cos(b),0,np.sin(b)],[0,1,0],[-np.sin(b),0,np.cos(b)]]);Rz=np.array([[np.cos(c),-np.sin(c),0],[np.sin(c),np.cos(c),0],[0,0,1]])
                V=((V.reshape(-1,3)-og)@(Rz@Ry@Rx).T+og).reshape(-1)
            P=(V.reshape(-1,3)-o)*2000;d=out.setdefault(pt.slot,{}).setdefault(pt.piv,{'p':b'','c':b''})
            d['p']+=np.round(P).astype('<i2').tobytes();d['c']+=np.clip(np.array(C).reshape(-1,3)*255,0,255).astype('u1').tobytes()
        for sl in out:
            if sl.startswith('_'):continue
            for pv in out[sl]:out[sl][pv]={k:base64.b64encode(v).decode() for k,v in out[sl][pv].items()}
        json.dump(out,open(path,'w'),separators=(',',':'));return tot
    def slabmesh(s,slabs):
        V=[];C=[];p=s.p
        for a,b,c in slabs:
            a=a*p;b=b*p
            for ax in range(3):
                for sgn in(1,-1):
                    u,v=[k for k in range(3) if k!=ax];q=[0,0,0]
                    def pt(du,dv):
                        r=np.zeros(3);r[ax]=b[ax] if sgn>0 else a[ax];r[u]=a[u] if du==0 else b[u];r[v]=a[v] if dv==0 else b[v];return r
                    p0,p1,p2,p3=pt(0,0),pt(1,0),pt(1,1),pt(0,1);n=np.cross(p1-p0,p2-p0)
                    V+=[p0,p1,p2,p0,p2,p3] if np.sign(n[ax])==sgn else [p0,p2,p1,p0,p3,p2];C+=[c]*6
        return np.array(V).reshape(-1),C
    def mesh(s,vox):
        keys=np.array(list(vox.keys()));lo=keys.min(0);hi=keys.max(0)+1;shape=tuple(hi-lo)
        occ=np.zeros(shape,bool);col=np.zeros(shape+(3,))
        for k,c in vox.items():i=tuple(np.array(k)-lo);occ[i]=True;col[i]=c
        col=np.round(col*40)/40;V=[];Cl=[];p=s.p;pad=np.pad(occ,1)
        for ax in range(3):
            for sgn in(1,-1):
                sh=[0,0,0];sh[ax]=sgn;nb=pad[1+sh[0]:1+sh[0]+shape[0],1+sh[1]:1+sh[1]+shape[1],1+sh[2]:1+sh[2]+shape[2]];face=occ&~nb
                u,v=[a for a in range(3) if a!=ax]
                for i in range(shape[ax]):
                    sl=[slice(None)]*3;sl[ax]=i;F=face[tuple(sl)];
                    if not F.any():continue
                    Cc=col[tuple(sl)];done=np.zeros_like(F);H,W=F.shape
                    for a in range(H):
                        for b in range(W):
                            if not F[a,b] or done[a,b]:continue
                            cc=Cc[a,b];w=1
                            while b+w<W and F[a,b+w] and not done[a,b+w] and (Cc[a,b+w]==cc).all():w+=1
                            h=1
                            while a+h<H and all(F[a+h,b+k] and not done[a+h,b+k] and (Cc[a+h,b+k]==cc).all() for k in range(w)):h+=1
                            done[a:a+h,b:b+w]=True
                            def pt(du,dv):q=[0,0,0];q[ax]=i+(1 if sgn>0 else 0);q[u]=a+du;q[v]=b+dv;return (np.array(q)+lo)*p
                            p0,p1,p2,p3=pt(0,0),pt(h,0),pt(h,w),pt(0,w);n=np.cross(p1-p0,p2-p0)
                            V+=[p0,p1,p2,p0,p2,p3] if np.sign(n[ax])==sgn else [p0,p2,p1,p0,p3,p2];Cl+=[cc]*6
        return np.array(V).reshape(-1),Cl
