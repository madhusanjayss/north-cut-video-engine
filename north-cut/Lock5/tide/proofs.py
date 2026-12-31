from production import *
import shutil,csv,collections,math
proofs=[('Harbor',0,1,4),('Pier',3,19,4),('Grip',21,134,4),('Climb',24,151,5),('Nell',42,280,4),('Basket',43,285,4),('Wheel',44,296,3),('Moon',69,460,3),('Cup',96,658,4),('Ladder',115,789,4),('Window',130,912,4),('Lure',132,925,5),('Hatch',134,945,4),('Hug',135,953,4),('Steps',136,959,4),('Crew',137,965,4),('Wake',141,994,5)]
def run(s):sp.run(('ffmpeg -v error -y '+s).split(),check=True)
out=P('../../../work/r5proof');out.mkdir(exist_ok=True)
shutil.copy('C:/Windows/Fonts/arialbd.ttf',out/'type.ttf')
probes=collections.defaultdict(list)
for r in csv.DictReader(open('contacts.csv')):
 probes[int(r['frame'])].append(r)
for j,(name,i,at,dur) in enumerate(proofs):
 lo,hi,id,pr=parts[i];start=max(at*30,lo);n=min(dur*30,hi-start)
 clip=out/f'clip{j}.mp4'
 if clip.exists() and clip.stat().st_size>10000:continue
 stamp=P(f'takes/{id}.stamp')
 if not stamp.exists() or stamp.read_text()!=version:continue
 graph=f'[0:v]scale=720:405,pad=720:406[a];[1:v]scale=720:405,pad=720:406[b];[a][b]hstack,pad=1440:480:0:56:color=0x0e1d2a,drawtext=fontfile={out.as_posix()}/type.ttf:text=R4___{name}:x=24:y=16:fontsize=24:fontcolor=white,drawtext=fontfile={out.as_posix()}/type.ttf:text=R5___{id}___{at//60:02}m{at%60:02}s:x=741:y=16:fontsize=24:fontcolor=0xffce69[v]'
 run(f'-threads 2 -ss {start/30} -i ../../R4_Clean.mp4 -threads 2 -ss {(start-lo)/30} -i takes/{id}.mp4 -ss {start/30} -t {n/30} -i mix.wav -filter_complex_threads 1 -filter_complex {graph} -t {n/30} -map [v] -map 2:a -c:v libx264 -preset veryfast -threads 2 -crf 18 -c:a aac -b:a 160k {clip}')
 print(name,n,flush=True)
if all((out/f'clip{j}.mp4').exists() for j in range(len(proofs))):
 (out/'list.txt').write_text(''.join(f"file 'clip{j}.mp4'\n" for j in range(len(proofs))))
 run(f'-f concat -safe 0 -i {out}/list.txt -c copy -movflags +faststart ../../R5_Comparison.mp4')

