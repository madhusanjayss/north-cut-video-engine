from production import *
from PIL import Image,ImageDraw
import csv,collections
log=collections.defaultdict(list)
for r in csv.DictReader(open('contacts.csv')):log[int(r['frame'])].append(r)
p=sp.Popen('ffmpeg -v error -y -f rawvideo -s 960x540 -r 15 -pix_fmt rgb24 -i pipe:0 -c:v libx264 -threads 2 -crf 17 -pix_fmt yuv420p ../../R5_Anchors.mp4'.split(),stdin=sp.PIPE)
for j,t in [(21,135.7),(24,151),(43,286),(69,460),(130,912),(134,945),(135,955),(136,960)]:
 lo,hi,id,_=parts[j];f=round(t*30);n=min(hi-f,60)
 proc=sp.Popen(f'ffmpeg -v error -threads 2 -ss {(f-lo)/30} -i takes/{id}.mp4 -frames:v {n} -vf scale=960:540 -pix_fmt rgb24 -f rawvideo pipe:1'.split(),stdout=sp.PIPE)
 for k in range(f,f+n):
  im=Image.frombytes('RGB',(960,540),proc.stdout.read(960*540*3));d=ImageDraw.Draw(im)
  d.text((12,20),f'{id}  F{k}  /  HALF SPEED  /  nominal rig coordinates',fill='white')
  for z in log[k]:
   x,y=float(z['x'])/2,float(z['y'])/2;err=float(z['error1080'])
   d.ellipse((x-6,y-6,x+6,y+6),outline='cyan',width=3)
   d.text((x+7,y-15),z['socket']+' '+format(err,'.1f')+'px',fill='yellow')
  p.stdin.write(im.tobytes())
 assert proc.wait()==0
p.stdin.close();assert p.wait()==0
