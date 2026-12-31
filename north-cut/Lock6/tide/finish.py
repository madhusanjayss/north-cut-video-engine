import subprocess as sp,json
from pathlib import Path as P
def run(s):sp.run(('ffmpeg -y -v error '+s).split(),check=True)
run('-i mix.wav -c:a aac -b:a 192k corrected.m4a')
for name in ['Clean','Film']:
 out='../../NorthCut_Edit_'+name+'.mp4'
 fix='-bsf:v setts=pts=round(PTS/1000)*1000:dts=round(DTS/1000)*1000:duration=1000' if name=='Clean' else ''
 run(f'-i ../../NorthCut_P_{name}.mp4 -i corrected.m4a -i chapters.txt -map 0:v -map 1:a -map_chapters 2 -c copy {fix} -movflags +faststart {out}')
 info=json.loads(sp.check_output(f'ffprobe -v error -show_entries stream=nb_frames,avg_frame_rate,duration,width,height,sample_rate:chapter=start_time -of json {out}'.split()))
 print(info,flush=True)
 assert info['streams'][0]['nb_frames']=='30030'
 P(name+'.json').write_text(json.dumps(info))
for name in ['Film','Clean']:
 with open(name+'.log','w') as f:sp.run(f'ffmpeg -hide_banner -nostats -xerror -i ../../NorthCut_Edit_{name}.mp4 -af ebur128=peak=true -f null NUL'.split(),stderr=f,check=True)
