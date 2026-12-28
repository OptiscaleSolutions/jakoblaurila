# Filmar vägen: python3 film.py <L|P> <sv|fi|en> <utmapp> [förhandsvisning] ; klippen = en per textruta
import sys,json,os,base64,time,threading,http.server,functools
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from pw import B
O,LANG,UT=sys.argv[1:4]; PRE=len(sys.argv)>4 and sys.argv[4]=='pre'; ONLY=set(map(int,sys.argv[5].split(','))) if len(sys.argv)>5 else None
FPS=30; LOOP=4.0; X=.5
W,H,D=(1536,800,1) if O=='L' else (390,737,2); PR=1600/1536 if O=='L' else 2 # 1600x833 / 780x1474
# klipp: scen, p där man stannar, tid för förflyttningen, tid att landa
K=[('affisch',.30,0,6.6),('pedersore',.5,2.0,1.4),('mynt',.18,2.0,1.4),('mynt',.5,1.3,1.4),('mynt',.85,1.3,1.5),('byra',.28,2.0,1.4),('byra',.85,1.4,2.2),('forsvar',.28,2.0,1.6),('forsvar',.8,1.3,1.6),('ai',.25,2.0,1.4),('ai',.88,1.4,1.8),('folk',.93,2.4,1.2),('rosta',.6,2.0,1.3),('riksdag',.96,3.0,1.7)]
H0=functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.path.dirname(os.path.abspath(__file__))+'/3d/dist/artefakt'); http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H0); threading.Thread(target=srv.serve_forever,daemon=True).start()
b=B(W,H,dpr=D if not PRE else 1); P=b.p; P.add_init_script("window.stilla=true;Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>8})"); P.goto(f'http://127.0.0.1:{srv.server_port}/?lang={LANG}'); P.wait_for_function('window.klar===true',timeout=120000)
P.evaluate("""([pre,pr])=>{const st=scen, sz=st.size.bind(st); st.size=()=>{sz(); st.pr=pre?.6*pr:pr; st.r.setPixelRatio(st.pr); st.r.setSize(st.W,st.H,false); if(st.bild)st.bild.storlek(st.r);}; st.size(); const st0=document.createElement('style'); st0.textContent='header,footer,#vag{visibility:hidden}'; document.head.append(st0);
 window.YP=(k,p)=>{const s=st.secs.find(s=>s.k===k);return s.a+(s.h-st.vh)*p};
 window.bild=async(y,dt,rita,q)=>{scrollTo(0,y);await new Promise(f=>requestAnimationFrame(()=>requestAnimationFrame(f)));const r=st.r.render; if(!rita)st.r.render=()=>{}; st.step(dt); st.r.render=r; if(!rita)return null; const l=st.locate(scrollY); return [st.cv.toDataURL('image/jpeg',q),l.i,l.tau]}}""",[PRE,PR])
print('duk',P.evaluate("[scen.cv.width,scen.cv.height,scen.low,!!scen.bild,scen.secs.map(s=>[s.k,Math.round(s.a),s.h])]"))
ease=lambda u:.55*u+.45*u*u*(3-2*u) # nästan rakt: filmen följer scrollen
meta=[]; y0=0.; t0=time.time(); nf=0
STOP=int(os.environ.get("STOP","99"))
for i,(k,p,T,S) in enumerate(K):
    if i>STOP: break
    y1=P.evaluate("([k,p])=>YP(k,p)",[k,p]) if i else 0.
    A=T+S; N=round((A+LOOP)*FPS); a=round(A*FPS); rita=ONLY is None or i in ONLY; d=f'{UT}/{i:02d}'; os.makedirs(d,exist_ok=True) if rita else None
    # pekar under ankomsten, vilar mitt i slingan och pekar igen när slingan börjar om
    P.evaluate("([T,A])=>{const st=scen;st.kl=0;st.pekar=()=>{const u=st.kl-A;return u<.6||u>2.3}}",[T,A]); taus=[]
    for f in range(N):
        t=(f+1)/FPS; y=y0+(y1-y0)*ease(min(1,t/T)) if T else y1
        r=rita and (not PRE or f%6==0); res=P.evaluate("async([y,r,t,q])=>{scen.kl=t;return bild(y,1/30,r,q)}",[y,r,t,.8 if PRE else .94])
        if r:
            open(f'{d}/{f:04d}.jpg','wb').write(base64.b64decode(res[0].split(',')[1])); nf+=1
        if i and t<=T+.05:
            l=P.evaluate("(()=>{const l=scen.locate(scrollY);return [scen.secs[l.i].k,l.tau]})()"); tau=0 if l[0]!=k and not l[1] else 1 if l[0]==k else l[1]; taus.append(round(tau,3))
    y0=y1; meta.append(dict(i=i,scen=k,A=round(a/FPS,3),N=N,T=T,tau=taus)); print(i,k,A,N,round(time.time()-t0),'s',nf,flush=True)
json.dump(meta,open(f'{UT}/meta.json','w')); print([x for x in b.log if 'KHR' not in x][:5]); b.close()
