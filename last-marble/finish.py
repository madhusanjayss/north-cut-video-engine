import subprocess as sp,json
c=json.load(open('timeline.json'))
f='+'.join(f'between(n,{c[i-1][1]},{c[i][1]-1})' for i in [7,9,10,11,15,21,31,32,34,35,38,39,41,42,50,51,54,62,67,68,73,76,82,84,85,86,91,98])
sp.run(['ffmpeg','-v','error','-y','-i','Master.mp4','-i','Clean.mp4','-filter_complex',f"[1:v]scale=1920:1080:flags=bicubic,subtitles=Marble.srt:force_style='FontName=Arial,FontSize=16,Bold=1,Outline=1.2,MarginV=14'[b];[0:v][b]overlay=enable='{f}'[out]",'-map','[out]','-map','0:a','-c:v','libx264','-preset','ultrafast','-crf','19','-c:a','copy','-movflags','+faststart','../../outputs/Last_Marble.mp4'],check=True)
