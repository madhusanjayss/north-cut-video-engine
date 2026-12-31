import subprocess as sp,json,concurrent.futures as cf,pathlib
a=json.load(open('timeline.json'))
def run(s):sp.run(['ffmpeg','-v','error','-y']+s.split(),check=True)
def render(i):
 print('Drawing',i,flush=True)
 with sp.Popen(['node','film.mjs',str(i)],stdout=sp.PIPE) as p:
  sp.run(['ffmpeg','-v','error','-y','-filter_threads','1','-f','rawvideo','-pix_fmt','rgba','-s','960x540','-framerate','8','-i','pipe:0','-vf','fps=24,scale=1280:720:flags=bicubic,format=yuv420p','-c:v','libx264','-preset','veryfast','-threads','2','-crf','18','-video_track_timescale','24000',f'ch{i}.mp4'],stdin=p.stdout,check=True)
  assert p.wait()==0
 print('Done',i,flush=True)
with cf.ThreadPoolExecutor(4) as ex:list(ex.map(render,[7,0,4,2,1,3,5,6]))
pathlib.Path('join.txt').write_text(''.join(f"file 'ch{i}.mp4'\n" for i in range(8)))
meta=';FFMETADATA1\n'
for i in range(8):
 q=[r for r in a if r['chapter']==i]
 meta+=f"[CHAPTER]\nTIMEBASE=1/1000\nSTART={round(q[0]['begin']*1000)}\nEND={round(q[-1]['end']*1000)}\ntitle={q[0]['title']}\n"
pathlib.Path('chapter.ffmeta').write_text(meta)
run(f"-f concat -safe 0 -i join.txt -i dialogue.wav -i effects.wav -f lavfi -i anoisesrc=color=pink:amplitude=0.065:seed=77:duration={a[-1]['end']} -i chapter.ffmeta -filter_complex [3:a]lowpass=f=480[n];[1:a][2:a][n]amix=inputs=3:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=10[a] -map 0:v -map [a] -map_chapters 4 -c:v copy -c:a aac -ar 48000 -b:a 160k -movflags +faststart ../../North_Cut_60_Days.mp4")

