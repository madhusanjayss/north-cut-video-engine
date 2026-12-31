import subprocess as sp,concurrent.futures as cf,sys
def clip(j):
 lo,hi=([(0,26),(131,143),(653,663),(909,925)][j] if test else (j*60,min(1001,j*60+60)))
 file=('proof' if test else 'part')+str(j)+'.mp4'
 step=2 if test or j in [2,10,15] else 5
 with sp.Popen(['node','render.mjs',str(lo*30),str(hi*30),str(step)],stdout=sp.PIPE) as proc:
  cmd=f'ffmpeg -v error -y -filter_threads 1 -f rawvideo -s 1920x1080 -pix_fmt rgba -r {30//step} -i pipe:0 -ss {lo} -t {hi-lo} -i dialogue.wav -vf format=yuv420p -r 30 -c:v libx264 -preset veryfast -threads 2 -crf 17 -c:a aac -ar 48000 {file}'
  sp.run(cmd.split(),stdin=proc.stdout,check=True)
  assert proc.wait()==0
 print(file,flush=True)
test='test' in sys.argv
with cf.ThreadPoolExecutor(3) as ex:list(ex.map(clip,range(4 if test else 17)))
