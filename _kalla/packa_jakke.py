# Packar om Jakke-figuren: trianglarna sorteras så att grannar ligger bredvid varandra, allt sparas som skillnader mot
# grannarna och komprimeras. Halva storleken, samma figur. Avkodas av data.js på sidan.
import json,base64,zlib,sys,numpy as np
src,out=sys.argv[1],sys.argv[2]; d=json.load(open(src)); D=lambda s,t:np.frombuffer(base64.b64decode(s),t)
V=d['v']; P=D(d['p'],'<u2').reshape(-1,3).astype(np.int64); N=D(d['n'],'i1').reshape(-1,3).astype(float); C=D(d['c'],'u1').reshape(-1,4).astype(int); SI=D(d['si'],'u1').reshape(-1,4).astype(int); SW=D(d['sw'],'u1').reshape(-1,4).astype(int); I=D(d['i'],'<u2').reshape(-1,3).astype(int)
BITS=14; P=np.round(P/65535*((1<<BITS)-1)).astype(int)
# oktaederkodade normaler, 8+8 bitar
n=N/np.maximum(np.abs(N).sum(1,keepdims=True),1e-9); ox,oy=n[:,0].copy(),n[:,1].copy(); m=n[:,2]<0; ax=(1-np.abs(oy))*np.where(ox>=0,1,-1); ay=(1-np.abs(ox))*np.where(oy>=0,1,-1); ox[m],oy[m]=ax[m],ay[m]; O=np.stack([np.round((ox+1)*127.5),np.round((oy+1)*127.5)],1).astype(int)
# vikterna i storleksordning; den sista räknas ut
o=np.argsort(-SW,1,kind='stable'); SW=np.take_along_axis(SW,o,1); SI=np.take_along_axis(SI,o,1); SI[SW==0]=0; print('viktsumma',SW.sum(1).min(),SW.sum(1).max())
SW[:,0]+=255-SW.sum(1)
# triangelordning per del: girig, fortsätter alltid med en triangel som delar flest redan använda hörn
def order(T):
    adj={}; 
    for k,t in enumerate(T):
        for v in t: adj.setdefault(int(v),[]).append(k)
    used=np.zeros(len(T),bool); res=[]; cache=[]; nxt=0; S=32
    left={v:len(a) for v,a in adj.items()}
    def score(k):
        s=0
        for v in T[k]:
            v=int(v)
            if v in pos: p=pos[v]; s+=.75 if p<3 else (1-(p-3)/(S-3))**1.5
            s+=2*left[v]**-.5
        return s
    pos={}
    while len(res)<len(T):
        cand={k for v in cache for k in adj[v] if not used[k]}
        if cand: b=max(cand,key=score)
        else:
            while used[nxt]: nxt+=1
            b=nxt
        used[b]=True; res.append(b)
        for v in T[b]: left[int(v)]-=1
        t=[int(v) for v in T[b]]; cache=t+[v for v in cache if v not in t]; cache=cache[:S]; pos={v:i for i,v in enumerate(cache)}
    return np.array(res)
I2=I.copy()
for name,a,c in d['parts']: I2[a:a+c]=I[a:a+c][order(I[a:a+c])]
I=I2; idx=np.full(V,-1); code=[]; new=[]; hw=0; pred=[]
zz=lambda x:(x<<1)^(x>>63)
def med(q,known): # förutsägelse: medel av de redan kända hörnen i triangeln, annars förra hörnet
    return known
R=[]; prevs=[]
for t in I:
    # rotera så att nya hörn kommer sist
    k=[idx[v]>=0 for v in t]
    r=0
    for s in range(3):
        kk=k[s:]+k[:s]
        if kk==sorted(kk,reverse=True): r=s; break
    t=np.roll(t,-r); kn=[]
    for v in t:
        if idx[v]<0:
            idx[v]=hw; new.append(int(v)); pred.append(tuple(kn)); code.append(0); hw+=1
        else: code.append(hw-idx[v])
        kn.append(int(idx[v]))
assert hw==V; new=np.array(new); P,O,C,SI,SW=P[new],O[new],C[new],SI[new],SW[new]
dp=np.zeros((V,3),int); do=np.zeros((V,2),int); dc=np.zeros((V,4),int); ds=np.zeros((V,4),int); dw=np.zeros((V,3),int)
for v in range(V):
    k=pred[v]; 
    if len(k)==2: a,b=k; pp=(P[a]+P[b])>>1; po=(O[a]+O[b])>>1; pc=(C[a]+C[b])>>1; q=b
    else: q=k[0] if k else v-1; pp,po,pc=(P[q],O[q],C[q]) if q>=0 else (np.zeros(3,int),np.zeros(2,int),np.zeros(4,int))
    dp[v]=P[v]-pp; do[v]=O[v]-po; dc[v]=C[v]-pc; ds[v]=SI[v]-SI[q] if q>=0 else SI[v]; dw[v]=(SW[v]-SW[q] if q>=0 else SW[v])[1:]
code=np.array(code); print('störst kod',code.max(),'pos',np.abs(dp).max())
p=zz(dp).T.ravel(); parts=[(code&255).astype('u1'),(code>>8).astype('u1'),(p&255).astype('u1'),(p>>8).astype('u1'),zz(do).T.ravel()%256,None,dc.T.ravel()%256,ds.T.ravel()%256,dw.T.ravel()%256]
parts[4]=(do.T.ravel()%256).astype('u1'); parts=[x.astype('u1') for x in parts if x is not None]
def defl(b):
    best=None
    for s in (0,1,2,3):
        z=zlib.compressobj(9,zlib.DEFLATED,-15,9,s); r=z.compress(b)+z.flush()
        if best is None or len(r)<len(best): best=r
    return best
for nme,x in zip(['kod lo','kod hi','pos lo','pos hi','normal','farg','ben','vikt'],parts): print(nme,len(x),'->',len(defl(x.tobytes())))
raw=b''.join(x.tobytes() for x in parts); z=defl(raw); o={k:d[k] for k in('v','t','box','bones','parts','finger','frame')}; o['bits']=BITS; o['raw']=len(raw); o['z']=base64.b64encode(z).decode()
s=json.dumps(o,separators=(',',':')); open(out,'w').write(s); import gzip; print('fil',len(s),'gzip',len(gzip.compress(s.encode(),9)))
