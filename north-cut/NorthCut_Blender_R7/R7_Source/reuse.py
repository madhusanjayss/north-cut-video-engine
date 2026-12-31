import world as w,cache
from math import *
def scene(n):
 w.stack=[w.G.mat4(1)];w.items=[];w.group='Yard';v=w.E;t=n/30
 w.box(0,0,-.21,10,4,.39,'654637')
 for j in range(4):w.box(.42+j*.54,0,.08*(j+1),.56,1.9,.16*(j+1),w.M)
 a=v(t*.53)*1.42
 w.facewheel(-1.64,0,1.32,.37,a)
 x=-.93+2.57*v((t-3)/3.25);z=.64*v((t-4.27)/2.11)
 give=v((t-6.26)/1.3)
 p=x+.45+.16*give;h=1.19+z
 if t<2.18:w.actor(12,-.93,0,0,-pi/2,hands=[(0,-.71+.37*cos(a+k),1.32+.37*sin(a+k)) for k in [0,1.1]])
 else:w.actor(12,x,0,z,pi/2,walk=x*5.61 if t<6.23 else None,hands=[(-.16,-.24,.91),(0,-.45+.33*give,1.19)])
 w.actor(1,2.74,0,.64,-pi/2,hands=[(-.14,-.19,.91),(0,-.19-.31*give,1.21)])
 w.box(2.74,0,.32,1,2,.64,w.M);w.lamp(p,0,h-.24)
 return ((-3,-5,2.73) if t<4 else (4,-5,3.17),(x,0,z+1),40,w.rgb('95576a'),(0,-2,2.5),w.items)
if __name__=='__main__':
 import gpu,subprocess as sp
 cache.save('Reuse',0,269,scene)
 gpu.start(960,540)
 with sp.Popen('ffmpeg -y -v error -f rawvideo -pix_fmt rgb24 -s 960x540 -r 30 -i pipe:0 -c:v libx264 -preset veryfast -pix_fmt yuv420p delivery/Reuse.mp4'.split(),stdin=sp.PIPE) as p:
  for i in range(269):p.stdin.write(gpu.draw(scene(i),960,540,i/30))

