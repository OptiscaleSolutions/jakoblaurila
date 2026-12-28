import base64,sys,json,time
from playwright.sync_api import sync_playwright
ARGS=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage','--no-sandbox','--mute-audio']
class B:
    def __init__(s,w=1000,h=800,dpr=1,mobile=False,reduced=False,url=None,args=()):
        s.pw=sync_playwright().start(); s.br=s.pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=ARGS+list(args)); s.ctx=s.br.new_context(viewport=dict(width=w,height=h),device_scale_factor=dpr,is_mobile=mobile,has_touch=mobile,reduced_motion='reduce' if reduced else 'no-preference'); s.p=s.ctx.new_page(); s.log=[]
        s.p.on('console',lambda m:s.log.append(m.type+': '+m.text[:600]) if m.type in('error','warning') else None); s.p.on('pageerror',lambda e:s.log.append('PAGEERROR '+str(e)[:900]+' '+(e.stack or '')[:600]))
        if url: s.p.goto(url)
    def save(s,data,path): open(path,'wb').write(base64.b64decode(data.split(',')[1]))
    def close(s): s.br.close(); s.pw.stop()
