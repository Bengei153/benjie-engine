"""Renders the logo stills. Run from the project root: python3 scripts/render.py"""
import numpy as np
from PIL import Image
F=np.float32
def norm(v): return v/np.linalg.norm(v,axis=-1,keepdims=True)
def part(p,d2,h=.22,r=.035):
    a=d2+r; b=np.abs(p[:,2])-h+r
    return np.hypot(np.maximum(a,0),np.maximum(b,0))+np.minimum(np.maximum(a,b),0)-r
def bar(p):
    qx=np.abs(p[:,0]+.625)-.225; qy=np.abs(p[:,1])-1.0
    return part(p,np.hypot(np.maximum(qx,0),np.maximum(qy,0))+np.minimum(np.maximum(qx,qy),0))
def bowl(p,cx,cy,hx):
    d=np.hypot(np.maximum(p[:,0]-cx,0),p[:,1]-cy)-.475
    d=np.maximum(d,-.25-p[:,0])
    return part(p,np.maximum(d,hx[1]-np.hypot(p[:,0]-hx[0],p[:,1]-cy)))
def gear(p,spin):
    r=np.hypot(p[:,0],p[:,1]); a=np.arctan2(p[:,1],p[:,0])+spin
    d=np.abs(r-1.85)-.09-.09*np.clip(np.sin(a*28)*3,0,1)*(r>1.85)
    return np.maximum(d,np.abs(p[:,2]+.6)-.07)*.7
def scene(p,t):
    e=(1-min(t/.8,1))**3
    return np.stack([bar(p-F([-1.3,.3,1.1])*e), bowl(p-F([.9,1.0,-.9])*e,.175,.525,(.15,.15)),
                     bowl(p-F([1.1,-1.0,.8])*e,.3,-.525,(.275,.2)), gear(p,t*1.6)])
def render(t,yaw,pitch,dist,W=960,H=540,zoom=2.1,target=(0,0,0)):
    cy,sy,cp,sp=np.cos(yaw),np.sin(yaw),np.cos(pitch),np.sin(pitch)
    fwd=-F([sy*cp,sp,cy*cp]); right=F([cy,0,-sy]); up=np.cross(right,fwd)
    ro=F(target)-fwd*dist
    u,v=np.meshgrid((np.arange(W,dtype=F)-W/2)/H,(H/2-np.arange(H,dtype=F))/H)
    rd=norm(fwd*zoom+u.reshape(-1,1)*right+v.reshape(-1,1)*up).astype(F)
    n=W*H; tr=np.full(n,max(dist-3.2,0),F); glow=np.full(n,9,F); mat=np.full(n,-1); live=np.arange(n)
    for _ in range(64):
        d=scene(ro+rd[live]*tr[live,None],t); m=d.min(0)
        glow[live]=np.minimum(glow[live],d[:3].min(0))
        hit=m<.004; mat[live[hit]]=d[:,hit].argmin(0)
        tr[live]+=m; live=live[~hit&(tr[live]<dist+4)]
        if not live.size: break
    uu,vv=u.ravel(),v.ravel()
    col=F([13,15,18])/255+F([1,.35,.12])*(.22*np.exp(-((uu-.15)**2+vv**2)*3.5))[:,None]
    col+=F([1,.36,.1])*(.35*np.exp(-np.maximum(glow,0)*14))[:,None]
    i=np.where(mat>=0)[0]; p=ro+rd[i]*tr[i,None]
    g=np.stack([scene(p+F(o)*.004,t).min(0) for o in ([1,-1,-1],[-1,-1,1],[-1,1,-1],[1,1,1])],1)
    N=norm(g@F([[1,-1,-1],[-1,-1,1],[-1,1,-1],[1,1,1]]))
    V=-rd[i]; R=2*(N*V).sum(1,keepdims=True)*N-V
    base=np.where((mat[i]<3)[:,None],F([1,.33,.1]),F([.2,.21,.24]))
    L=norm(F([-.5,.8,.6])); diff=np.clip(N@L,0,1)[:,None]
    spec=(np.clip(R@L,0,1)**40)[:,None]+.6*(np.clip(R@norm(F([.9,.1,.4])),0,1)**12)[:,None]
    rim=((1-np.clip((N*V).sum(1),0,1))**3)[:,None]
    col[i]=base*(.22+.8*diff)+spec*F([1,.85,.7])+rim*F([1,.45,.15])
    return Image.fromarray((np.clip(col,0,1).reshape(H,W,3)*255).astype(np.uint8))
for k,a in enumerate([(1,.9,.15,3.6,(.3,.5,0)),(1,-.8,-.3,3.4,(.4,-.5,0)),(.4,.55,.5,5,(0,0,0))]):
    render(a[0],a[1],a[2],a[3],W=2560,H=1440,target=a[4]).resize((1920,1080),Image.LANCZOS).save(f'public/images/art-{k+1}.webp',quality=90)
