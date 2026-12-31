from pathlib import Path as P
import subprocess as sp
from shutil import copyfile
import sys
# Comparison uses only project media. Local reference links open separately.
windows=[(22,4,3,443),(134,5,1,5),(151,4,2,567),(285,5,2,1014),(388,4,3,443),(657,5,3,1360),(675,4,0,221),(789,5,2,567),(911,5,1,199),(918,7,1,5),(944,5,3,1360),(954,5,0,838),(959,5,3,443),(964,5,0,838),(995,5,3,1157)]
if 'wait' in sys.argv:
 import time
 while not P('../../NorthCut_R6_Film.mp4').exists():time.sleep(10)
files=[]
copyfile('C:/Windows/Fonts/arialbd.ttf','tmpfont.ttf')
for t,n,i,ref in windows:
 fn=f'shot{t}.mp4'
 label=f'{t//60:02}.{t%60:02}     |     R5                                      R6     |     study {["Crane","Moving Train","Bridge","Island"][i]}  {ref//60:02}.{ref%60:02}'
 filt="[0:v]scale=768:432[a];[1:v]scale=768:432[b];[a][b]hstack,pad=1536:480:0:48:color=0x0d1926,drawtext=fontfile=tmpfont.ttf:text='"+label+"':fontcolor=white:fontsize=24:x=90:y=9[v]"
 sp.run(['ffmpeg','-loglevel','error','-y','-ss',str(t),'-i','../../NorthCut_Edit_Clean.mp4','-ss',str(t),'-i','../../NorthCut_R6_Clean.mp4','-filter_complex',filt,'-map','[v]','-map','1:a','-t',str(n),'-c:v','libx264','-threads','3','-preset','veryfast','-crf','18','-c:a','aac',fn],check=True)
 files.append("file '"+fn+"'")
P('reel.txt').write_text('\n'.join(files))
sp.run('ffmpeg -v error -y -f concat -i reel.txt -c copy -movflags +faststart ../../NorthCut_R6_Comparison.mp4'.split(),check=True)

