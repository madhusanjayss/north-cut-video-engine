import subprocess as sp,sys,json
from pathlib import Path as F
def run(s):sp.run(('ffmpeg -loglevel error -y '+s).split(),check=True)
mode=sys.argv[1]
p=F('delivery');p.mkdir(exist_ok=True)
board=json.load(open('R7_Board.json',encoding='utf8'))['beats']
cnt=3 if mode=='opening' else 142
source='main' if mode=='opening' else mode
seq=F(mode+'_list.txt')
seq.write_text(''.join("file '"+source+'/'+r['id']+".mp4'\n" for r in board[:cnt]))
options='-t 15' if mode=='opening' else ''
file=p/(mode+'.mp4')
run(f'-f concat -safe 0 -i {seq} -i audio/sound.m4a -i audio/chapters.txt -map 0:v -map 1:a -map_chapters 2 -c copy -bsf:v setts=pts=round(PTS/1000)*1000:dts=round(DTS/1000)*1000:duration=1000 {options} -movflags faststart {file}')
if mode=='main':
 run(f'-i {file} -vf ass=audio/captions.ass -c:v libx264 -preset superfast -threads 10 -crf 17 -c:a copy -movflags faststart delivery/NorthCut_R8.mp4')


