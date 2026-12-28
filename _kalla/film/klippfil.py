# Skriver klipp.js: tider för texten och färger i kanterna, ur bildrutornas uppgifter
import json,cv2,os
Lm=json.load(open('L_sv/meta.json')); Pm=json.load(open('P_sv/meta.json')) if os.path.exists('P_sv/meta.json') else Lm
SIDA=dict(affisch='left',pedersore='right',mynt='left',byra='right',forsvar='left',ai='right',folk='left',rosta='right',riksdag='left'); TON=dict(affisch='dark',pedersore='light',mynt='dark',byra='light',forsvar='dark',ai='light',folk='light',rosta='light',riksdag='light')
FI={1,2,5,6,7,12,13}; EN={5,6,7,12,13}; ut=[]
hexa=lambda c:'#%02X%02X%02X'%tuple(int(round(v)) for v in c[::-1])
def tid(tau,g):
    for i,v in enumerate(tau):
        if v>=g: return (i+1)/30
    return len(tau)/30
r=lambda x:round(max(0,x),2)
for i,m in enumerate(Lm):
    T=m['T']; s=m['scen']; same=i and Lm[i-1]['scen']==s; d=dict(s=s,sida=SIDA[s],ton=TON[s],T=T,A=m['A'],N=round(m['N']/30,3))
    for F,mm,a,b in(('L',Lm,.12,.72),('P',Pm,.015,.52)):
        tau=mm[i]['tau']
        if not i: d[F]=dict(ut=[0,0],ton=0); d[F]['in']=[0,0]; continue
        if same: d[F]=dict(ut=[r(.08*T),r(.38*T)],ton=0); d[F]['in']=[r(.5*T),r(.88*T)]
        else:
            e=max(.38,tid(tau,a)); n=tid(tau,b); d[F]=dict(ut=[r(e-.45),r(e)],ton=r(tid(tau,.95))); d[F]['in']=[r(n),r(min(T,n+.6))]
    im=cv2.imread(f'film/L-{i:02d}.webp'); d['f']=[hexa(im[:6].mean((0,1))),hexa(im[-6:].mean((0,1)))]
    if s=='riksdag': d['f'][1]='#F3E7DD' # trappan i underkanten är blå, marken beige
    if i in FI: d['sprak']=dict(fi='fi',en='en' if i in EN else 'fi')
    ut.append(d)
open(os.path.dirname(os.path.abspath(__file__))+'/../sajt/js/klipp.js','w').write('// Skapad av _kalla/film/klippfil.py: scen, sida, tider i sekunder (T framme, A slingan börjar, N slut), textens in- och uttoning och färgerna i filmens över- och underkant.\nexport const KLIPP = [\n'+',\n'.join('  '+json.dumps(d,ensure_ascii=False) for d in ut)+'\n];\n')
for d in ut: print(d['s'],d['T'],d['A'],d['N'],d['L'],d['P'],d['f'])
