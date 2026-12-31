import moderngl as gl,glm as g,numpy as np
from collections import defaultdict
def start(w,h):
 global ctx,fbo,prog,batch
 ctx=gl.create_standalone_context();ctx.enable(gl.DEPTH_TEST)
 fbo=ctx.simple_framebuffer((w,h));fbo.use()
 prog=ctx.program(vertex_shader="""#version 330
 uniform mat4 vp;
 in vec3 pos,norm; in mat4 world; in vec4 paint;
 out vec4 tint;out vec3 n,p;
 void main(){p=(world*vec4(pos,1)).xyz;n=normalize(transpose(inverse(mat3(world)))*norm);tint=paint;gl_Position=vp*vec4(p,1);gl_Position.y=-gl_Position.y;}
 """,fragment_shader="""#version 330
 uniform vec3 eye,fog,light;uniform float t;
 in vec4 tint;in vec3 n,p;out vec4 color;
 void main(){
 vec3 v=normalize(eye-p),nn=normalize(n);float l=dot(nn,normalize(vec3(-.55,-.6,.87)));
 float rim=pow(1.-abs(dot(nn,v)),3.);
 vec3 c=tint.xyz*(vec3(.52,.63,.79)+vec3(.63,.54,.38)*max(l,0.)) +rim*.092*vec3(.4,.79,1);
 vec3 ld=light-p;c+=vec3(1,.55,.21)*min(1.,3./(dot(ld,ld)+.32))*(.18+.75*max(dot(normalize(ld),nn),0.))*(tint.xyz+.18);
 if(tint.a>0.5)c=tint.xyz;
 if(tint.a>1.5){
 float q=sin(p.y*27.+sin(p.x*3.+t)*2.+t*2.)*.45+.35*sin(p.y*18.+p.x*2.-2.*t)+.2*sin(p.y*59.+t);
 c=mix(tint.xyz,fog,.37)+vec3(.07,.13,.19)*q+smoothstep(.69,1.,q)*(.26+vec3(.72,.37,.07)*exp(-abs(p.x-light.x)));}
 float dist=length(eye-p);c=mix(c,fog,smoothstep(10.,65.,dist)*.85);
 color=vec4(c,1);}
 """)
 batch={}
 for k,v in np.load('geo.npz').items():
  buf=ctx.buffer(reserve=80*12000)
  vao=ctx.vertex_array(prog,[(ctx.buffer(v),'3f 3f','pos','norm'),(buf,'16f 4f /i','world','paint')])
  batch[k]=vao,buf
def draw(sc,w,h,t):
 eye,look,lens,fog,light,items=sc
 fbo.clear(*fog,1)
 prog['eye'].value=eye;prog['fog'].value=fog;prog['light'].value=light;prog['t'].value=t
 vp=g.perspective(g.radians(lens),w/h,.035,180.)*g.lookAt(g.vec3(eye),g.vec3(look),g.vec3(0,0,1))
 prog['vp'].write(vp.to_bytes())
 data=defaultdict(bytearray)
 for k,mat,col,group in items:data[k]+=mat+col
 for k,v in data.items():
  a,b=batch[k];b.write(v);a.render(instances=len(v)//80)
 return fbo.read(components=3,alignment=1)


