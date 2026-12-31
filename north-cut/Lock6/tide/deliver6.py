import json,subprocess as sp,time,sys,concurrent.futures as cf
from pathlib import Path as P
a=json.load(open('board5.json'))
assert len(a)==142 and a[0]['frames'][0]==0 and a[-1]['frames'][1]==30030 and all(l['frames'][1]==r['frames'][0] for l,r in zip(a,a[1:]))
assert all(r['id']==f'NC{i:03}' for i,r in enumerate(a))
def run(s):sp.run(('ffmpeg -y -hide_banner -loglevel error '+s).split(),check=True)
def check(r):
 p='takes/'+r['id']+'.mp4'
 assert int(sp.check_output(f'ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 {p}'.split()))==r['frames'][1]-r['frames'][0],p
 return "file '"+p+"'\nduration %.9f\n"%((r['frames'][1]-r['frames'][0])/30)
if 'wait' in sys.argv:
 for _ in range(420):
  if all(P('takes/'+r['id']+'.stamp').exists() for r in a):break
  time.sleep(5)
with cf.ThreadPoolExecutor(4) as pool:P('picture.txt').write_text(''.join(pool.map(check,a)))
run('-f concat -safe 0 -i picture.txt -i ../../NorthCut_Edit_Clean.mp4 -map 0:v -map 1:a -map_chapters 1 -c copy -bsf:v setts=pts=round(PTS/1000)*1000:dts=round(DTS/1000)*1000:duration=1000 -movflags +faststart ../../NorthCut_R6_Textless.mp4' if not P('sound.m4a').exists() else '-f concat -safe 0 -i picture.txt -i sound.m4a -i chapters.txt -map 0:v -map 1:a -map_chapters 2 -c copy -bsf:v setts=pts=round(PTS/1000)*1000:dts=round(DTS/1000)*1000:duration=1000 -movflags +faststart ../../NorthCut_R6_Textless.mp4')
print('clean',flush=True)
run('-i ../../NorthCut_R6_Textless.mp4 -vf ass=captions.ass -c:v libx264 -threads 12 -crf 17 -preset superfast -c:a copy -movflags +faststart ../../NorthCut_R6_Film.mp4')
print('film',flush=True)
for name in ['Clean','Film']:
 f='../../NorthCut_R6_'+name+'.mp4'
 pts=sorted(map(int,sp.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','packet=pts','-of','csv=p=0',f]).split()))
 data=json.loads(sp.check_output(f'ffprobe -v error -show_entries stream=nb_frames,avg_frame_rate,duration,width,height,sample_rate:chapter=start_time -of json {f}'.split()))
 data['constant_cadence']=len(pts)==30030 and all(i*pts[1]==v for i,v in enumerate(pts))
 with open(name+'.log','w') as log:sp.run(f'ffmpeg -hide_banner -nostats -xerror -i {f} -af ebur128=peak=true -f null NUL'.split(),stderr=log,check=True)
 data['ebur128']=P(name+'.log').read_text().split('Summary:')[-1]
 P(name+'.json').write_text(json.dumps(data,indent=2))
 assert data['constant_cadence'] and len(data['chapters'])==8
 print(name,'passed',flush=True)

