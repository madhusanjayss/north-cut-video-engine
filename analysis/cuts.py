from rfour import *
import subprocess,re
for i in [0,1,2,3,6]:
 a=subprocess.run(['ffmpeg','-hide_banner','-t','30','-i',f[i],'-vf',"scale=256:144,crop=256:116:0:0,select='gt(scene,0.12)',showinfo",'-an','-f','null','-'],capture_output=True)
 print(i,re.findall(r'pts_time:([0-9.]+)',a.stderr.decode(errors='ignore')))
