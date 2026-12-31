import sys,subprocess as sp,time
from pathlib import Path as F
if 'wait' in sys.argv:
 while not F('delivery/main.mp4').exists():time.sleep(5)
 time.sleep(4)
files=[]
for t in [0,6,20,27,90,134,151,284,386,409,570,657,788,912,918,944,954,959,964,995]:
 file='clip_'+str(t)+'.mp4';files.append("file '"+file+"'")
 sp.run(['ffmpeg','-y','-loglevel','error','-ss',str(t),'-i',sys.argv[1],'-ss',str(t),'-i','delivery/main.mp4','-filter_complex','[0:v]scale=720:405[l];[1:v]scale=720:405[r];[l][r]hstack,pad=1440:406[v]','-map','[v]','-map','1:a','-t','4','-c:v','libx264','-threads','3','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac',file],check=True)
F('reel.txt').write_text('\n'.join(files))
sp.run('ffmpeg -v error -y -f concat -safe 0 -i reel.txt -c copy delivery/Compare.mp4'.split(),check=True)
