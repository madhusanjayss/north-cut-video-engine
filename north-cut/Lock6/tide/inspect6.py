from PIL import Image,ImageDraw
from pathlib import Path
import subprocess as sp,json,io,sys,concurrent.futures as cf
a=json.load(open('board5.json'))
def frame(p,t,w=160):
 return Image.open(io.BytesIO(sp.check_output(['ffmpeg','-threads','2','-loglevel','error','-ss',str(t),'-i',p,'-frames:v','1','-vf',f'scale={w}:-1','-vcodec','png','-f','image2pipe','-'])))
def sheet(tasks,n,name,w=160):
 out=Image.new('RGB',(n*w,((len(tasks)+n-1)//n)*w*9//16))
 def get(v):
  j,(f,t,l)=v
  im=frame(f,t,w);ImageDraw.Draw(im).text((0,0),str(l),fill='yellow',stroke_width=1,stroke_fill='black')
  out.paste(im,(j%n*w,j//n*(w*9//16)))
 with cf.ThreadPoolExecutor(4) as pool:list(pool.map(get,enumerate(tasks)))
 out.save(name+'.jpg',quality=90)
if __name__=='__main__':
 if 'refs' in sys.argv:
  files=sorted((Path.home()/'.gemini/antigravity/scratch/LegitExplainer_Videos').glob('2026*.mp4'))
  sheet([(p,t,p.name[:8]+' '+str(t)) for p,ts in zip(files,[[7,221,839],[5,117,199],[6,568,1014],[239,443,1157]]) for t in ts],3,'refs',240)
 else:sheet([(sys.argv[1],sum(r['frames'])/60,j) for j,r in enumerate(a)],10,sys.argv[2],112)
