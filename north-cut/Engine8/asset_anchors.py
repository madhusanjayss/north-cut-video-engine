import bpy as b
from mathutils import Vector,Matrix
def anchor(obj,name,pos):
 a=b.data.objects.new(name,None);b.context.collection.objects.link(a)
 a.parent=obj;a.matrix_parent_inverse=Matrix.Diagonal((*[1/max(.00001,abs(x)) for x in obj.scale],1));a.location=pos;a.empty_display_size=.075
 return a
def register(o,kind):
 x,y,z=[s/2 for s in o.dimensions]
 pts={'Stand_Front':(0,-y-.52,-o.location.z),'Prop_Socket':(0,0,z)}
 if kind=='chair':pts['Seat_Anchor']=(0,0,z)
 if kind=='wheel':pts['Wheel_Stand_Anchor']=(0,-y-.55,-o.location.z)
 if kind=='ladder':pts['Ladder_Mount_Anchor']=(0,-y-.37,0)
 if kind=='hug':pts.update(Hug_Anchor_A=(-.32,0,0),Hug_Anchor_B=(.32,0,0))
 return {k:anchor(o,k,v) for k,v in pts.items()}
def snap(o,a):
 b.context.view_layer.update();size=o.scale.copy();o.matrix_world=a.matrix_world.copy();o.scale=size
def rope(a,z,walkable=True,sag=.21):
 a,z=Vector(a),Vector(z);c=b.data.curves.new('Cable','CURVE');c.dimensions='3D';c.bevel_depth=.023;c.bevel_resolution=3
 line=c.splines.new('BEZIER');line.bezier_points.add(4)
 for p,v in zip(line.bezier_points,[0,.16,.5,.84,1]):
  q=a.lerp(z,v);q.z-=4*sag*v*(1-v)
  if walkable and v not in [0,1]:q.z=max(q.z,2.45+(.24 if v!=.5 else 0))
  p.co=q;p.handle_left_type=p.handle_right_type='AUTO'
 o=b.data.objects.new('Cable',c);b.context.collection.objects.link(o);return o

