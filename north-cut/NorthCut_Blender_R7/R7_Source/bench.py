import bpy as b,math,time,sys
from pathlib import Path
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.resolution_x=1280;s.render.resolution_y=720;s.render.resolution_percentage=100;s.render.fps=20;s.frame_end=100
def mat(col):
 m=b.data.materials.new('paint');m.diffuse_color=(*col,1);m.use_nodes=True;m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=(*col,1);return m
for i in range(18):
 b.ops.mesh.primitive_cube_add(location=(0,i*.6-5,-.12));o=b.context.object;o.dimensions=(18,.595,.24);b.ops.object.transform_apply(location=False,rotation=False,scale=True);m=o.modifiers.new('edge','BEVEL');m.width=.012;m.segments=3;o.data.materials.append(mat((.48+.12*math.sin(i*31.7),.19+.05*math.sin(i*31.7),.06)))
b.ops.mesh.primitive_uv_sphere_add(radius=.5);o=b.context.object;b.ops.object.shade_smooth();o.data.materials.append(mat((.86,.014,.01)))
for i in range(100):
 t=i/20;z=max([0]+[4.905*(t-a)*(h-t) for a,h in [(-.69,.7),(.7,1.7),(1.7,2.4),(2.4,2.9),(2.9,3.2),(3.2,3.4)] if a<=t<=h]);v=.9 if i in (14,34,48,58) else 1
 o.location=(-2.4+4.6*(1-(1-t/5)**2),0,z+.5*v);o.scale=(v**-.5,v**-.5,v)
 for k in ['location','scale']:o.keyframe_insert(data_path=k,frame=i+1)
b.ops.object.camera_add(location=(2,-11,4.4));c=s.camera=b.context.object;c.rotation_euler=(Vector((0,0,1.45))-c.location).to_track_quat('-Z','Y').to_euler()
b.ops.object.light_add(type='AREA',location=(-3,-3,7));l=b.context.object;l.data.energy=1400;l.data.size=4
s.world=b.data.worlds.new('sky');s.world.color=(.34,.34,.44)
s.render.engine='BLENDER_EEVEE';s.eevee.taa_render_samples=4
b.ops.wm.save_as_mainfile(filepath=str(Path('Ball.blend').resolve()))
for engine in ['BLENDER_EEVEE','CYCLES']:
 s.render.engine=engine;s.cycles.samples=3;s.frame_set(11);st=time.time();s.render.filepath=str(Path(engine+'.png').resolve());b.ops.render.render(write_still=True);print(engine,time.time()-st,flush=True)


