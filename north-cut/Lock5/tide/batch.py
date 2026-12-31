import subprocess as sp,concurrent.futures as cf,sys,pathlib,json
P=pathlib.Path
tests=[(18,36),(132,159),(280,305),(654,663),(674,688),(774,795),(874,972)]
edges=sorted(set([0,1001]+[n for q in tests for n in q]+list(range(30,1001,30))))
parts=list(zip(edges,edges[1:]))
def clip(pair):
 lo,hi=pair
 file=f'take{lo}.mp4'
 if P(file).exists():return
 with sp.Popen(['node','--expose-gc','film4.mjs',str(lo*30),str(hi*30)],stdout=sp.PIPE) as proc:
  cmd=f'ffmpeg -v error -y -filter_threads 1 -f rawvideo -s 1920x1080 -pix_fmt rgba -r 30 -i pipe:0 -vf format=yuv420p -c:v libx264 -preset veryfast -threads 2 -crf 17 -video_track_timescale 30000 work{lo}.mp4'
  sp.run(cmd.split(),stdin=proc.stdout,check=True)
  assert proc.wait()==0
 n=int(sp.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',f'work{lo}.mp4']))
 assert n==30*(hi-lo)
 P(f'work{lo}.mp4').replace(file)
 print(lo,hi,flush=True)
def subset(ts):return [q for q in parts if any(q[0]>=l and q[1]<=h for l,h in ts)]
if __name__=='__main__':
 ts={'early':tests[:5],'late':tests[5:],'all':[(0,1001)]}[sys.argv[1]]
 with cf.ThreadPoolExecutor(3) as ex:list(ex.map(clip,subset(ts)))
