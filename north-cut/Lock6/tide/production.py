from pathlib import Path as P
import hashlib,json,subprocess as sp,concurrent.futures as cf,sys
a=json.load(open('board5.json'))
parts=[(r['frames'][0],r['frames'][1],r['id'],r['work']['priority']) for r in a]
P('takes').mkdir(exist_ok=True)
deps=['film5.mjs','native.mjs','scenes.mjs','stage.mjs','cast.mjs','direct.mjs','quay.mjs','sockets.mjs','../assets/harbor.js','../engine/source/art.js','../engine/field.js','board5.json','production.py']
version=hashlib.sha256(b''.join(P(p).read_bytes() for p in deps)).hexdigest()
def build(part):
 lo,hi,id,pr=part
 f=P('takes/'+id+'.mp4');stamp=f.with_suffix('.stamp')
 if f.exists() and stamp.exists() and stamp.read_text()==version:return
 with sp.Popen(['node','film5.mjs',str(lo),str(hi)],stdout=sp.PIPE) as proc:
  sp.run(f'ffmpeg -v error -y -filter_threads 1 -f rawvideo -s 1920x1080 -pix_fmt rgba -r 30 -i pipe:0 -vf format=yuv420p -c:v libx264 -preset veryfast -threads 2 -crf 17 -video_track_timescale 30000 {f}'.split(),stdin=proc.stdout,check=True)
  assert proc.wait()==0
 assert int(sp.check_output(['ffprobe','-v','error','-show_entries','stream=nb_frames','-of','csv=p=0',f]))==hi-lo
 stamp.write_text(version)
 print(id,flush=True)
if __name__=='__main__':
 with cf.ThreadPoolExecutor(4) as pool:
  for phase in ['First','Full pass']:
   list(pool.map(build,[v for v in parts if v[3]==phase]))
   if sys.argv[-1]=='first':break

