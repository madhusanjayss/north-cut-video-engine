import math,subprocess as sp
from PIL import Image,ImageDraw
def ease(x):
 x=max(0,min(1,x));return x*x*(3-2*x)
shots=[(2,280,284.5,287.4),(3,654,657.8,660.6),(5,774,788.4,792.45),(6,874,944.8,948.5)]
def points(t):
 if t<300:
  q=.92*(1-ease((t-284.48)/1.73));x=514+272*math.sin(q);y=272*math.cos(q)-56
  z=1.77 if t>=286.03 else 1
  return [(z*(x+dx)-(340 if z>1 else 0),z*(y+dy)-(215 if z>1 else 0)) for dx,dy in [(0,0),(-55,33),(-30,34)]]
 if t<700:
  h=min(1,max(0,(t-657.98)/.56))**2;v=ease((t-658.54)/2.05);z=1.62 if t>658.6 else 1
  return [((474+39*h+273*v)*z-(417 if z>1 else 0),(226+167*h-25*abs(math.sin(v*10))*(1-v))*z-(269 if z>1 else 0))]
 if t<800:
  q=math.radians(-65*ease((t-788.4)/2.98));return [(428-114*math.sin(q),107+114*math.cos(q))]
 q=math.radians(105*ease((t-945)/2.8)-43)
 return [(543-86*math.cos(q+v),235+86*math.sin(q+v)) for v in [-.48,.48]]
p=sp.Popen('ffmpeg -v error -y -f rawvideo -s 960x540 -r 15 -pix_fmt rgb24 -i pipe:0 -c:v libx264 -threads 2 -crf 18 -pix_fmt yuv420p ../../R4_Targets.mp4'.split(),stdin=sp.PIPE)
for j,base,start,end in shots:
 n=round((end-start)*30);trail=[]
 proc=sp.Popen(f'ffmpeg -v error -threads 2 -ss {start-base} -i test{j}.mp4 -frames:v {n} -vf scale=960:540 -pix_fmt rgb24 -f rawvideo pipe:1'.split(),stdout=sp.PIPE)
 for k in range(n):
  im=Image.frombytes('RGB',(960,540),proc.stdout.read(960*540*3));d=ImageDraw.Draw(im);t=start+k/30
  trail.append(points(t))
  for l,(x,y) in enumerate(trail[-1]):
   if k:d.line([z[l] for z in trail[-10:]],fill='cyan',width=2)
   d.ellipse((x-6,y-6,x+6,y+6),outline='yellow',width=3)
  d.text((25,30),f'FRAME {round(t*30)}   /   TARGET TRAILS   /   HALF SPEED',fill='white')
  p.stdin.write(im.tobytes())
 assert proc.wait()==0
p.stdin.close();assert p.wait()==0
