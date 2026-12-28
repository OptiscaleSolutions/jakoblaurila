# Gör filmer av bildrutorna: python3 koda.py L_sv [crf] [klipp,klipp] ; skriver film/L-03.mp4, L-03-s.mp4 (liten) och L-03.webp (+ -fi/-en för de språkberoende)
import sys,json,os,glob,subprocess,time,cv2
src=sys.argv[1]; CRF=int(sys.argv[2]) if len(sys.argv)>2 else 27; O,LG=src.split('_'); UT='film'; os.makedirs(UT,exist_ok=True); FPS=30; X=15
only=[int(a) for a in sys.argv[3].split(',')] if len(sys.argv)>3 else None
S=[json.loads(l) for l in open(f'{src}/tider.jsonl')]; BYT={7:3,8:3,11:1,13:2}; tot=[0,0]
def ffm(w,h,ut,crf,kf,t,skala=''):
    return subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-r',str(FPS),'-i','-','-vf',skala+'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','slower','-crf',str(crf),'-profile:v','high','-level','4.0','-bf','0','-refs','2','-g','300','-keyint_min','1','-sc_threshold','0','-force_key_frames',kf,'-x264-params',f'ipratio=1.15:deblock=1,1'+(f':zones=0,{t},b=0.8' if t else ''),'-color_primaries','bt709','-color_trc','iec61966-2-1','-colorspace','bt709','-color_range','tv','-movflags','+faststart','-an',ut],stdin=subprocess.PIPE)
for m in S:
    i=m['i']; d=f'{src}/{i:02d}'
    if not os.path.isdir(d) or (only and i not in only): continue
    N=m['N']; a=round(m['A']*FPS); t=round(m['T']*FPS); fs=[f'{d}/{f:04d}.jpg' for f in range(N)]
    if not all(os.path.exists(f) for f in fs): print('ofärdig',d); continue
    h,w=cv2.imread(fs[0]).shape[:2]; h2,w2=h//2*2,w//2*2; namn=f'{UT}/{O}-{i:02d}'+('' if LG=='sv' else '-'+LG); lw,lh=(960,500) if O=='L' else (468,884)
    kf=','.join(['%.4f'%(f/FPS) for f in range(0,t+1,6)]+['%.4f'%(a/FPS)]) if t else '0,%.4f'%(a/FPS); c=CRF+BYT.get(i,0)
    p=ffm(w2,h2,namn+'.tmp.mp4',c,kf,t); q=ffm(w2,h2,namn+'-s.tmp.mp4',c+3,kf,t,f'scale={lw}:{lh}:flags=area,')
    for f in range(N):
        im=cv2.imread(fs[f])[:h2,:w2]
        if f>=N-X: b=cv2.imread(fs[a-(N-f)])[:h2,:w2]; u=(f-(N-X)+1)/(X+1); im=cv2.addWeighted(im,1-u,b,u,0)
        if f==a or (i==0 and f==0): cv2.imwrite(namn+('-f' if f==0 else '')+'.webp',im,[cv2.IMWRITE_WEBP_QUALITY,80])
        raw=cv2.cvtColor(im,cv2.COLOR_BGR2RGB).tobytes(); p.stdin.write(raw); q.stdin.write(raw)
    for z,n,e in ((p,0,''),(q,1,'-s')): z.stdin.close(); assert z.wait()==0; os.rename(namn+e+'.tmp.mp4',namn+e+'.mp4'); tot[n]+=os.path.getsize(namn+e+'.mp4')
    print(namn,w2,h2,os.path.getsize(namn+'.mp4')//1000,'kB, liten',os.path.getsize(namn+'-s.mp4')//1000,'kB',flush=True)
print('summa',tot[0]//1000,'kB, små',tot[1]//1000,'kB')
