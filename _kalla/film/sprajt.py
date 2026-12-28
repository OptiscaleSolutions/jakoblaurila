# Ritar Jakke och hyllorna till undersidorna som genomskinliga bilder
import sys,json,os,base64,io,threading,http.server,functools
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from pw import B
from PIL import Image; import numpy as np
os.makedirs('sprajt',exist_ok=True); FPS=12
H0=functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.path.dirname(os.path.abspath(__file__))+'/../dist/artefakt'); http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H0); threading.Thread(target=srv.serve_forever,daemon=True).start()
W,H=1277,700; b=B(W,H,dpr=2); P=b.p; P.add_init_script("window.stilla=true;Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>8})"); P.goto(f'http://127.0.0.1:{srv.server_port}/?version=3d&lang=sv#rosta'); P.wait_for_function('window.klar===true',timeout=120000)
P.evaluate("""()=>{const st=scen,sz=st.size.bind(st); st.size=()=>{sz(); st.pr=2; st.r.setPixelRatio(2); st.r.setSize(st.W,st.H,false); if(st.bild)st.bild.storlek(st.r);}; scrollTo(0,0);
 const mk=(css)=>{const e=document.createElement('div'); e.style.cssText='position:absolute;pointer-events:none;'+css; document.body.append(e); return e};
 window.HY=mk('left:468px;top:20px;width:340px;height:430px'); window.TS=mk('left:900px;top:150px;width:420px;height:120px'); window.TSv=mk('left:-40px;top:150px;width:420px;height:120px'); window.TNv=mk('left:130px;top:520px;width:420px;height:60px'); window.TN=mk('left:720px;top:520px;width:420px;height:60px');
 window.sätt=(färg,sak,mal,side=1)=>{st.shelf([{el:HY,target:mal,color:färg,prop:sak,side}]); steg(5,1/30)};
 window.ruta=(x0,x1,y0,y1,dt)=>{st.step(dt||1/240);const k=st.k*2, cx=(468+170)*2, cy=(450+st.off)*2, c=document.createElement('canvas'); c.width=Math.round((x1-x0)*k); c.height=Math.round((y1-y0)*k); c.getContext('2d').drawImage(st.cv,-(cx+x0*k),-(cy-y1*k)); return c.toDataURL('image/png')};
 st.pointer.t=-99; window.tyst=false; const q=st.bild.rita.bind(st.bild); st.bild.rita=(...a)=>{if(window.tyst)return; if(window.utanJ)st.j.root.visible=false; q(...a)}; window.steg=(n,dt)=>{window.tyst=true;for(let i=0;i<n;i++)st.step(dt);window.tyst=false}}""")
def bild(box,dt=0): return Image.open(io.BytesIO(base64.b64decode(P.evaluate("b=>ruta(...b)",box+[dt]).split(',')[1]))).convert('RGBA')
print('k',P.evaluate("(sätt('#007AC9','coin',TS),scen.k)"),P.evaluate("[scen.cv.width,scen.cv.height,scen.off]"))
what=sys.argv[1] if len(sys.argv)>1 else 'allt'
SB=[-1.5,2.1,-2.2,1.85]; JB=[-.95,1.3,-.12,2.13]
if what in('allt','hylla'):
    K=[('FFFFFF','signpost'),('007AC9',''),('FFB81C','coin'),('94CAED','papers'),('007AC9','podium'),('007AC9','drone'),('94CAED','shield'),('FFFFFF','robot'),('007AC9','megaphone'),('007AC9','camera'),('0F1A33','podium'),('94CAED','code'),('FFB81C','cap'),('007AC9','house'),('FFB81C','camera'),('0F1A33','ballot'),('007AC9','signpost'),('FFB81C','house'),('0F1A33','megaphone'),('FFB81C',''),('0F1A33','')]
    for c,p in K:
        for sd in ((1,-1) if p else (1,)):
            P.evaluate("([c,p,sd])=>{sätt('#'+c,p||undefined,TS,sd); scen.j.root.visible=false; scen.j.mesh.castShadow=false; steg(30,1/30); window.utanJ=true; scen.fx.update(3)}",[c,p,sd])
            im=bild(SB); im.save(f"sprajt/h-{c}{'-'+p if p else ''}{'' if sd>0 or not p else '-v'}.webp",quality=84,method=6,alpha_quality=90)
    print('hyllor',sum(os.path.getsize('sprajt/'+f) for f in os.listdir('sprajt') if f.startswith('h-'))//1000,'kB')
if what in('allt','jakke'):
    P.evaluate("()=>{window.utanJ=false; sätt('#007AC9',undefined,TS); scen.ledges[0].g.children.forEach(m=>{m.material=m.material.clone();}); const l=scen.ledges[0]; l.g.scale.setScalar(.0001); const s=scen.stepShelf.bind(scen); scen.stepShelf=(a,b)=>{s(a,b); l.g.visible=false;}; scen.j.root.visible=true; scen.j.mesh.castShadow=true}")
    def anim(namn,mal,pose,sek,varm=2.0,q=58):
        P.evaluate("([m,p])=>{const st=scen; st.la=null; st.cur=0; st.beat=window[m]; st.ledges[0].target=st.beat; st.pekar=()=>false; st.waveT=0; st.cheerT=0; for(let i=0;i<60;i++){st.ledges[0].bob=0; steg(1,1/30)}}",[mal,pose])
        P.evaluate("(p)=>{const st=scen; st.beatT=0; st.kl=0; st.pekar=()=>p==='peka'&&st.kl<2.5; if(p==='vinka')st.waveT=1.5; if(p==='jubla')st.cheerT=9; }",pose)
        fr=[]
        for i in range(round(sek*FPS)): P.evaluate("()=>{scen.kl+=1/12; steg(1,1/24)}"); fr.append(np.asarray(bild(JB,1/24)).astype(np.float32))
        X=5; n=len(fr)
        if pose!='vinka':
            f0=fr[0]
            for j in range(X):
                u=(j+1)/(X+1); a,bb=fr[n-X+j],f0; pa=a.copy(); pa[...,:3]*=a[...,3:]/255; pb=bb.copy(); pb[...,:3]*=bb[...,3:]/255; m=pa*(1-u)+pb*u; al=np.maximum(m[...,3:],1e-3); m[...,:3]=m[...,:3]*255/al; fr[n-X+j]=np.clip(m,0,255)
        im=[Image.fromarray(np.uint8(np.round(f))) for f in fr]; im[0].save(f'sprajt/{namn}.webp',save_all=True,append_images=im[1:],duration=round(1000/FPS),loop=0,quality=q,method=6,alpha_quality=70,minimize_size=False); im[len(im)//3].save(f'sprajt/{namn}-still.png'); print(namn,im[0].size,os.path.getsize(f'sprajt/{namn}.webp')//1000,'kB',flush=True)
    anim('peka','TS','peka',4); anim('peka-v','TSv','peka',4); anim('ner','TN','peka',4); anim('ner-v','TNv','peka',4); anim('jubla','TS','jubla',2)
    P.evaluate("()=>{const st=scen; st.cheerT=0; st.waveT=0; st.pekar=()=>false; st.beat=null; steg(40,1/30); const u=st.j.update.bind(st.j); st.j.update=(a,b)=>{st.j.air=1; st.j.crouch=0; u(a,b)}; steg(20,1/30)}"); im=bild(JB); im.save('sprajt/luft.webp',quality=82,method=6); print('luft',os.path.getsize('sprajt/luft.webp')//1000)
print([x for x in b.log if 'KHR' not in x and 'GL Driver' not in x][:5]); b.close()
