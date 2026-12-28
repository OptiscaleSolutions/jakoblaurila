# Gör filmer av bildrutorna: python3 koda.py L_sv [crf] ; skriver film/L-03.mp4 + L-03.webp (+ -fi/-en för de språkberoende)
import sys,json,os,glob,subprocess,cv2,numpy as np
src=sys.argv[1]; CRF=sys.argv[2] if len(sys.argv)>2 else '26'; O,LG=src.split('_'); UT='film'; os.makedirs(UT,exist_ok=True); FPS=30; X=15
K=json.load(open(f'{src}/meta.json')) if os.path.exists(f'{src}/meta.json') else None
only=[int(a) for a in sys.argv[3].split(',')] if len(sys.argv)>3 else None
S=[(0,6.6),(2.0,1.4),(2.0,1.4),(1.3,1.4),(1.3,1.5),(2.0,1.4),(1.4,2.2),(2.0,1.6),(1.3,1.6),(2.0,1.4),(1.4,1.8),(2.4,1.2),(2.0,1.3),(3.0,1.7)]
BYT={7:3,8:3,11:1,13:2}; tot=0
for d in sorted(glob.glob(f'{src}/[0-9][0-9]')):
    i=int(d[-2:]); T,s=S[i]; a=round((T+s)*FPS); N=round((T+s+4)*FPS); t=round(T*FPS)
    if only and i not in only: continue
    fs=[f'{d}/{f:04d}.jpg' for f in range(N)]
    if not all(os.path.exists(f) for f in fs): print('ofärdig',d); continue
    h,w=cv2.imread(fs[0]).shape[:2]; h2,w2=h//2*2,w//2*2; namn=f'{UT}/{O}-{i:02d}'+('' if LG=='sv' else '-'+LG)
    kf=','.join(['%.4f'%(f/FPS) for f in range(0,t+1,5)]+['%.4f'%(a/FPS)])
    p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w2}x{h2}','-r',str(FPS),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryslow','-crf',str(int(CRF)+BYT.get(i,0)),'-profile:v','high','-level','4.0','-bf','0','-refs','2','-g','300','-keyint_min','1','-sc_threshold','0','-force_key_frames',kf,'-x264-params','ipratio=1.15:deblock=1,1','-color_primaries','bt709','-color_trc','iec61966-2-1','-colorspace','bt709','-color_range','tv','-movflags','+faststart','-an',namn+'.tmp.mp4'],stdin=subprocess.PIPE)
    first=None
    for f in range(N):
        im=cv2.imread(fs[f])[:h2,:w2]
        if f>=N-X: b=cv2.imread(fs[a-(N-f)])[:h2,:w2]; u=(f-(N-X)+1)/(X+1); im=cv2.addWeighted(im,1-u,b,u,0)
        if f==a or (i==0 and f==0): cv2.imwrite(namn+('-f' if f==0 else '')+'.webp',im,[cv2.IMWRITE_WEBP_QUALITY,80])
        p.stdin.write(im.tobytes())
    p.stdin.close(); assert p.wait()==0; os.rename(namn+'.tmp.mp4',namn+'.mp4'); z=os.path.getsize(namn+'.mp4'); tot+=z; print(namn,w2,h2,z//1000,'kB',os.path.getsize(namn+'.webp')//1000,'kB bild',flush=True)
print('summa',tot//1000,'kB')
