from pathlib import Path as F
import sys,subprocess as sp,hashlib,time,json
import world,gpu
mode=sys.argv[1];w,h=(640,360) if mode=='draft' else (1920,1080)
gpu.start(w,h)
folder=F(mode);folder.mkdir(exist_ok=True)
start=time.time()
key=hashlib.sha256(b''.join(F(f).read_bytes() for f in ['gpu.py','world.py','geo.npz','R7_Board.json','render.py'])).hexdigest()
for i in range(int(sys.argv[2]),int(sys.argv[3])):
 r=world.board[i];a,b=r['frames'];f=folder/(r['id']+'.mp4');stamp=f.with_suffix('.json')
 if stamp.exists() and f.exists() and json.loads(stamp.read_text())['key']==key:continue
 cmd=f'ffmpeg -v error -y -filter_threads 2 -f rawvideo -s {w}x{h} -r 30 -pix_fmt rgb24 -i pipe:0 -c:v libx264 -threads 6 -preset veryfast -crf 16 -pix_fmt yuv420p -video_track_timescale 30000 {f}'
 with sp.Popen(cmd.split(),stdin=sp.PIPE) as p:
  for n in range(a,b):p.stdin.write(gpu.draw(world.build(n),w,h,n/30))
  p.stdin.close();assert p.wait()==0
 assert int(sp.check_output(f'ffprobe -v error -show_entries stream=nb_frames -of csv=p=0 {f}'.split()))==b-a
 stamp.write_text(json.dumps(dict(key=key,frames=[a,b],size=[w,h])))
 print(i,round(time.time()-start,1),flush=True)

