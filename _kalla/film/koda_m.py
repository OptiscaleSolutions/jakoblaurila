# Mellanstora filmer för vanliga bärbara skärmar: python3 koda_m.py L_sv [klipp,klipp]; nyckelbild varannan ruta så att scrollen svarar snabbt
import sys,json,os,subprocess,cv2
src=sys.argv[1]; O,LG=src.split('_'); only=[int(a) for a in sys.argv[2].split(',')] if len(sys.argv)>2 else None; UT=os.environ.get('UT','film'); W,H=(1280,666); FPS=30; X=15; CRF=int(os.environ.get('CRF',28)); STEG=int(os.environ.get('STEG',2)); BYT={7:3,8:3,11:1,13:2}
os.makedirs(UT,exist_ok=True); tot=0
for m in [json.loads(l) for l in open(f'{src}/tider.jsonl')]:
    i=m['i']; d=f'{src}/{i:02d}'
    if not os.path.isdir(d) or (only and i not in only): continue
    N=m['N']; a=round(m['A']*FPS); t=round(m['T']*FPS); kf=','.join(['%.4f'%(f/FPS) for f in range(0,t+1,STEG)]+['%.4f'%(a/FPS)]) if t else '0,%.4f'%(a/FPS); namn=f'{UT}/{O}-{i:02d}'+('' if LG=='sv' else '-'+LG)+'-m'
    p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','slow','-tune','fastdecode','-crf',str(CRF+BYT.get(i,0)),'-profile:v','high','-level','4.0','-bf','0','-refs','1','-g','300','-keyint_min','1','-sc_threshold','0','-force_key_frames',kf,'-x264-params','ipratio=1.1:deblock=1,1'+(f':zones=0,{t},b=0.8' if t else ''),'-color_primaries','bt709','-color_trc','iec61966-2-1','-colorspace','bt709','-color_range','tv','-movflags','+faststart','-an',namn+'.tmp.mp4'],stdin=subprocess.PIPE)
    las=lambda f:cv2.resize(cv2.imread(f'{d}/{f:04d}.jpg'),(W,H),interpolation=cv2.INTER_AREA)
    for f in range(N):
        im=las(f)
        if f>=N-X: u=(f-(N-X)+1)/(X+1); im=cv2.addWeighted(im,1-u,las(a-(N-f)),u,0)
        p.stdin.write(im.tobytes())
    p.stdin.close(); assert p.wait()==0; os.rename(namn+'.tmp.mp4',namn+'.mp4'); s=os.path.getsize(namn+'.mp4'); tot+=s; print(namn,s//1000,'kB',flush=True)
print('summa',tot//1000)
