import bpy as b,numpy as np,struct,zlib,json,math
from pathlib import Path
from mathutils import Matrix,Vector
root=Path(b.data.filepath).parent
s=b.context.scene
source=json.loads((root/'R7_Board.json').read_text(encoding='utf8'))['beats']
cache={};pool={};cur=None;objects=[o for o in s.objects if ':' in o.name]
def layer(name):
 c=b.data.collections.get(name)
 if not c:c=b.data.collections.new(name);s.collection.children.link(c)
 return c
def item(name):
 if name in pool:return pool[name]
 category,k,raw,em,j=name.split(':')
 if name in b.data.objects:o=b.data.objects[name]
 else:
  o=b.data.objects.new(name,b.data.meshes[k])
  layer(category).objects.link(o)
  col=np.frombuffer(bytes.fromhex(raw),dtype='<f4')
  if not o.data.materials:o.data.materials.append(None)
  slot=o.material_slots[0];slot.link='OBJECT'
  mat=b.data.materials.get(raw+em)
  if mat is None:
   mat=b.data.materials.new(raw+em);mat.diffuse_color=(*[float(v)**2.2 for v in col],1)
   mat.use_nodes=True;mat.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=mat.diffuse_color
   if int(em)==1:
    mat.use_nodes=True;bs=mat.node_tree.nodes.get('Principled BSDF');bs.inputs['Emission Color'].default_value=mat.diffuse_color;bs.inputs['Emission Strength'].default_value=1.45
  slot.material=mat
 pool[name]=o;return o
def show(s,*args):
 global cur,objects,cache
 n=min(30029,max(0,s.frame_current-1))
 if s.get('reuse',False):id='Reuse';index=min(268,n)
 else:
  r=next(x for x in source if n<x['frames'][1]);id=r['id'];index=n-r['frames'][0]
 if id!=cur:
  for o in objects:o.hide_viewport=o.hide_render=True
  raw=zlib.decompress((root/'animation'/(id+'.bin')).read_bytes())
  off=struct.unpack_from('<I',raw)[0]+4
  labels,bounds,frames=json.loads(raw[4:off])
  objects=[item(k) for k in labels]
  for o in objects:o.hide_viewport=o.hide_render=True
  cache=dict(buf=raw[off:],frames=frames,bounds=bounds,n=-1)
  cur=id
 if index<cache['n']:
  cache['n']=-1
  for o in objects:o.hide_viewport=o.hide_render=True
 for k in range(cache['n']+1,index+1):
  eye,look,lens,fog,light,hide,change,count=cache['frames'][k]
  for j in hide:objects[j].hide_render=objects[j].hide_viewport=True
  a=np.frombuffer(cache['buf'],dtype='<f4',offset=cache['bounds'][k],count=len(change)*16).reshape(-1,4,4)
  for j,m in zip(change,a):
   o=objects[j];o.hide_render=o.hide_viewport=False;o.matrix_world=Matrix(m.T.tolist())
  c=s.camera;c.location=eye;c.rotation_euler=(Vector(look)-Vector(eye)).to_track_quat('-Z','Y').to_euler();c.data.lens=36/(2*math.tan(math.radians(lens/2))*16/9)
  s.world.color=tuple(x**2.2 for x in fog)
  b.data.objects['Practical'].location=light
 cache['n']=index
for h in list(b.app.handlers.frame_change_pre):
 if getattr(h,'__name__','')=='show':b.app.handlers.frame_change_pre.remove(h)
b.app.handlers.frame_change_pre.append(show)
show(s)



