from batch import *
import shutil
shutil.copy('C:/Windows/Fonts/arialbd.ttf','../../../work/r4font.ttf')
def run(s):sp.run(('ffmpeg -v error -y '+s).split(),check=True)
for j,(l,h) in enumerate(tests):
 label=['A','B','C','D1','D2','E','F'][j]
 title=f"{label}__{l//60:02}m{l%60:02}s"
 ff=f"[0:v]scale=768:432[a];[1:v]scale=768:432[b];[a][b]hstack,pad=1536:500:0:58:color=0x0d1927,drawtext=fontfile=../../../work/r4font.ttf:text=R3__{title}:x=28:y=16:fontsize=23:fontcolor=white,drawtext=fontfile=../../../work/r4font.ttf:text=R4__{title}:x=795:y=16:fontsize=23:fontcolor=0xffcd64[v]"
 run(f'-i review/{label}-R3.mp4 -i test{j}.mp4 -filter_complex_threads 1 -filter_complex {ff} -map [v] -map 1:a -c:v libx264 -preset veryfast -threads 2 -crf 18 -c:a copy compare{j}.mp4')
P('pairs.txt').write_text(''.join(f"file 'compare{j}.mp4'\n" for j in range(7)))
run('-f concat -safe 0 -i pairs.txt -c copy -movflags +faststart ../../R4_Comparison.mp4')
