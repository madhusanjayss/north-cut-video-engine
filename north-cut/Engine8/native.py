"""Build input records in CPython, use Blender Python for all visible geometry."""
import os,sys,subprocess as sp,json
from pathlib import Path
import capture
def run(a):
 def python(*args):sp.run([sys.executable,*map(str,args)],check=True)
 if a.stage=='assemble':return python('assembly.py',a.quality)
 qa=a.stage=='test'
 if qa:python('audit.py')
 def frames(numbers,path,width,save=''):
  path.mkdir(exist_ok=True,parents=True)
  for i in range(0,len(numbers),60):
   seq=list(map(str,numbers[i:i+60]))
   python('capture.py',*seq)
   sp.run([a.blender,'-b','Library.blend','--python-exit-code','1','-P','tools/qa_verify_scene.py','--',*seq],check=True,env=dict(os.environ,WIDTH=str(width),OUTPUT=str(path),SAVE=str(save)))
 if a.stage in ('test','blender','still'):
  samples=sorted([30*t for t in capture.times]+[8950,11850,23490,23580,19730,29960,944*30,16320,19742,28350,28707,28864,29820]) if qa else [a.frame]
  frames(samples,Path('qa_renders' if qa else 'stills'),768 if qa else 640 if a.quality=='draft' else 1920,28707 if qa else a.frame)
  if qa:python('sheet.py')
  return
 folder=Path(a.quality);folder.mkdir(exist_ok=True)
 for row in capture.w.board[a.first:a.end]:
  lo,hi=row['frames'];path=folder/row['id'];frames(range(lo,hi),path,640 if a.quality=='draft' else 1920)
  sp.run(['ffmpeg','-v','error','-y','-framerate','30','-start_number',str(lo),'-i',str(path/'%05d.png'),'-frames:v',str(hi-lo),'-c:v','libx264','-crf','16','-pix_fmt','yuv420p','-video_track_timescale','30000',str(path.with_suffix('.mp4'))],check=True)
 if a.stage=='full' and a.first==0 and a.end==142:python('assembly.py',a.quality)

