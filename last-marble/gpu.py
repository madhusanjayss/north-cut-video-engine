from math import *
import moderngl as gl,numpy as np
from PIL import Image
import scene
def mesh(box):
 a=[]
 if box:
  for i in range(3):
   for s in (-1,1):
    for j,k in [(-1,-1),(1,-1),(1,1),(-1,-1),(1,1),(-1,1)]:
     a.append([*np.roll([s,j,k],i),*np.roll([s,0,0],i)])
 else:
  for j in range(12):
   for i in range(20):
    for x,y in ((0,0),(1,0),(1,1),(0,0),(1,1),(0,1)):
     u=(i+x)*pi/10;v=(j+y)*pi/12-pi/2
     a.append([cos(v)*cos(u),sin(v),cos(v)*sin(u)]*2)
 return np.array(a,'f4')
def start(w=960,h=540):
 global ctx,pr,va,fb
 ctx=gl.create_standalone_context()
 fb=ctx.simple_framebuffer((w,h));fb.use();ctx.enable(gl.DEPTH_TEST)
 pr=ctx.program(vertex_shader="""#version 330
 in vec3 v,n,pos,sz,col; in float rz;uniform vec4 cam;out vec3 N,C,P;
 void main(){float c=cos(rz),s=sin(rz);mat3 m=mat3(c,s,0,-s,c,0,0,0,1);
 vec3 p=pos+m*(sz*v);N=m*(n/sz);C=col;P=p;
 float z=cam.z-p.z;gl_Position=vec4((p.xy-cam.xy)*vec2(1.,1.77778)*cam.w,z*1.002-.3,z);}
 """,fragment_shader="""#version 330
 in vec3 N,C,P;out vec4 frag;
 void main(){vec3 n=normalize(N),l=normalize(vec3(-.55,.85,.65));
 float rim=pow(1.-abs(n.z),3.);vec3 a=C*(vec3(.49,.44,.57)+vec3(.58,.58,.5)*max(0.,dot(n,l)))+vec3(.29,.46,.65)*rim*max(0.,n.x+.2)+vec3(1.,.92,.81)*.24*pow(max(dot(normalize(l+vec3(0,0,1)),n),0.),34.);
 if(C.b>.88 && C.r<.1 && C.g<.58){
 vec3 k=n*6.;float f=sin(k.x+sin(k.y*2.))+cos(k.y*1.3+sin(k.z*1.6))+sin(k.z*2.+k.x*.4)+.24*sin(k.x*7.+k.z*8.)+.16*cos(k.y*10.);
 float light=.65+.34*dot(l,n);
 a=mix(vec3(.035,.35,.79),vec3(.18,.77,.53),smoothstep(.41,.58,f))*light+vec3(.22,.56,.81)*rim;
 a+=vec3(.7)*smoothstep(.94,.99,abs(n.y));
 }
 if(C.r>1.1)a=C-vec3(2.,0.,0.);
 frag=vec4(a,1.);}
 """)
 va=[]
 for b in (0,1):
  buf=ctx.buffer(reserve=400000);vao=ctx.vertex_array(pr,[(ctx.buffer(mesh(b)),'3f 3f','v','n'),(buf,'3f 3f 3f 1f /i','pos','sz','col','rz')]);va.append((buf,vao))
def render(i,u,t):
 objs,cam=scene.build(i,u,t)
 pr['cam'].value=cam;fb.clear(.045,.047,.14,1)
 for k,(buf,vao) in enumerate(va):
  if objs[k]:
   buf.write(np.asarray(objs[k],'f4'));vao.render(instances=len(objs[k]))
 return fb.read(components=3)
