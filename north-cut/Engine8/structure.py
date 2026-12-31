import bpy as b,math
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as ndc
from placement_solver import bounds
def foundation(o,shape):
 lo,hi=bounds(o);o['structural']=True
 if lo.z<=-5:return
 pins=[]
 for ix in [.13,.87]:
  for iy in [.16,.84]:
   x=lo.x+(hi.x-lo.x)*ix;y=lo.y+(hi.y-lo.y)*iy
   p=shape('Pile','box',(x,y,(lo.z-5.02)*.5),(.084,.084,(lo.z+5.02)*.5),'314156')
   p['support_for']=o.name;pins.append(p)
 return pins
def foam(mat,frame):
 n=mat.node_tree.nodes;l=mat.node_tree.links.new
 bs=n.get('Principled BSDF');tex=n.new('ShaderNodeTexCoord');mapping=n.new('ShaderNodeMapping');l(tex.outputs['Object'],mapping.inputs[0])
 mapping.inputs['Location'].default_value[0]=frame*.013
 noise=n.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=3.5;l(mapping.outputs[0],noise.inputs[0])
 r=n.new('ShaderNodeValToRGB');r.color_ramp.interpolation='EASE';r.color_ramp.elements[0].position=.37;r.color_ramp.elements[1].position=.66
 l(noise.outputs[0],r.inputs[0]);l(r.outputs[0],bs.inputs['Alpha'])
def wake(theta,water=0):
 vs=[];faces=[]
 for j in range(81):
  a=theta-.49-j*.061
  for r in [0,.25*(1-j/85)]:vs.append(((4+r)*math.cos(a),(3+r)*math.sin(a),water+.02))
  if j:faces.append((j*2-2,j*2-1,j*2+1,j*2))
 mesh=b.data.meshes.new('Wake');mesh.from_pydata(vs,[],faces)
 o=b.data.objects.new('Foam',mesh);b.context.collection.objects.link(o)
 m=b.data.materials.new('Crest');m.use_nodes=True;foam(m,b.context.scene.frame_current);o.data.materials.append(m)
 return o
def corners(s,c,o):
 return [ndc(s,c,o.matrix_world@Vector(p)) for p in o.bound_box]
def frame_hero(s,c,o):
 for _ in range(18):
  b.context.view_layer.update();p=corners(s,c,o)
  if all(v.z>0 and .2<=v.x<=.8 and .2<=v.y<=.8 for v in p):return True
  target=sum((o.matrix_world@Vector(v) for v in o.bound_box),Vector())/8
  c.rotation_euler=(target-c.location).to_track_quat('-Z','Y').to_euler();c.location=target+(c.location-target)*1.09
 return False
def guard(previous,current,cut=False):
 # Inputs are visible IDs and world positions sampled on consecutive frames.
 if cut:return []
 return [k for k in previous.keys()|current.keys() if k not in current or k not in previous or (Vector(previous[k])-Vector(current[k])).length>.75]
