import inspect,struct,json,sys,math
import world as w,water_shader
from pathlib import Path
times=[33,100,150,296,306,510,533,650,892,932,956,964,983]
def mat(buf):
 a=struct.unpack('16f',buf);return [a[i::4] for i in range(4)]
sig=inspect.signature(w.actor)
def cast(*a,**kw):
 d=sig.bind(*a,**kw);d.apply_defaults();p=d.arguments
 p['matrix']=mat((w.stack[-1]*w.G.translate(w.V(p['x'],p['y'],p['z']))*w.rot((0,0,p['ang']+math.pi))).to_bytes())
 agents.append(p)
w.actor=cast
def label(key,kind):
 old=getattr(w,key)
 def fn(*a,**kw):
  g=w.group;w.group=kind
  try:return old(*a,**kw)
  finally:w.group=g
 setattr(w,key,fn)
for tag in 'desk room stairs cabin boat bell pier basket radio skyline locker'.split():label(tag,tag)
label('facewheel','wheel')
def sample(f):
 global agents
 agents=[]
 i=next(i for i,v in enumerate(w.board) if f<v['frames'][1]);row=w.board[i];start,end=row['frames']
 eye,look,fov,fog,light,items=w.build(f)
 storm=i in (80,81)
 if storm:water_shader.rain(w,f/30)
 objects=[]
 for k,m,c,g in items:
  r,b,d,v=struct.unpack('4f',c);color=bytes(round(x*255) for x in (r,b,d)).hex()
  if color in ('96baca','9adbe0') and (storm or i==141):continue
  objects.append((k,mat(m),color,v,g))
 return dict(id=row['id'],frame=f,span=[start,end],eye=eye,look=look,fov=fov,dawn=i>=137,storm=storm,light=light,objects=objects,agents=agents,wake=(f-start)/30*.69 if i==141 else None)
if __name__=='__main__':
 out=Path('inputs');out.mkdir(exist_ok=True)
 for f in ([30*t for t in times] if len(sys.argv)==1 else map(int,sys.argv[1:])):
  d=sample(f);d['near']=[]
  for n in (f-1,f+1):
   if 0<=n<30030:
    q=sample(n);d['near'].append({k:q[k] for k in ['eye','look','fov','agents','id']})
  (out/f'{f}.json').write_text(json.dumps(d,default=list))
  print(f,d['id'],len(d['agents']),set(o[-1] for o in d['objects']))
