import subprocess as sp,json,time,sys
from pathlib import Path as P
for name in ['Textless','Film']:
 f='../../NorthCut_R6_'+name+'.mp4'
 for j in range(140):
  if sp.run(['ffprobe','-v','error',f],stderr=sp.DEVNULL).returncode==0:break
  time.sleep(4)
 pts=sorted(map(int,sp.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','packet=pts','-of','csv=p=0',f]).split()))
 info=json.loads(sp.check_output(f'ffprobe -v error -show_entries stream=nb_frames,avg_frame_rate,duration,width,height,sample_rate:chapter=start_time -of json {f}'.split()))
 info['all_pts_uniform']=len(pts)==30030 and all(i*pts[1]==v for i,v in enumerate(pts))
 assert info['all_pts_uniform'] and len(info['chapters'])==8
 with open(name+'6.log','w') as log:sp.run(f'ffmpeg -hide_banner -nostats -xerror -i {f} -af ebur128=peak=true -f null NUL'.split(),stderr=log,check=True)
 info['measurements']=P(name+'6.log').read_text().split('Summary:')[-1]
 P(name+'6.json').write_text(json.dumps(info,indent=2))
 print(name,'passed',flush=True)
