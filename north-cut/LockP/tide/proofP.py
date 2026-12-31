import subprocess as sp
from pathlib import Path
files=[]
for t in [4,27,386,683,894,995]:
 f=f'proof{t}.mp4'
 sp.run(f'ffmpeg -v error -y -ss {t} -i ../../R5_Film.mp4 -ss {t} -i ../../NorthCut_Edit_Film.mp4 -filter_complex [0:v]scale=640:360[l];[1:v]scale=640:360[r];[l][r]hstack,drawtext=fontfile=local.ttf:text=R5:fontsize=21:fontcolor=white:box=1:boxcolor=black@0.6:x=20:y=12,drawtext=fontfile=local.ttf:text={t}s:fontsize=21:fontcolor=white:x=593:y=12,drawtext=fontfile=local.ttf:text=EDIT:fontsize=21:fontcolor=white:box=1:boxcolor=black@0.6:x=665:y=12[v] -map [v] -map 1:a -t 5 -preset ultrafast -c:v libx264 -c:a aac {f}'.split(),check=True)
 files.append("file '"+f+"'")
Path('proof.txt').write_text('\n'.join(files))
sp.run('ffmpeg -v error -y -f concat -i proof.txt -c copy ../../NorthCut_Edit_Compare.mp4'.split(),check=True)


