import bpy as b,sys,os,json
from math import pi
sys.path.insert(0,os.getcwd())
import scene
b.ops.wm.read_factory_settings(use_empty=True)
S=b.context.scene
S.render.resolution_x=1920;S.render.resolution_y=1080;S.render.resolution_percentage=100;S.render.fps=30;S.render.engine='BLENDER_WORKBENCH'
S.display.shading.color_type='OBJECT';S.display.shading.light='STUDIO'
b.ops.object.camera_add()
camera=b.context.object;S.camera=camera;camera.name='Editorial camera'
b.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12)
sphere=b.context.object.data
for poly in sphere.polygons:poly.use_smooth=True
b.data.objects.remove(b.context.object,do_unlink=True)
b.ops.mesh.primitive_cube_add()
cube=b.context.object.data;b.data.objects.remove(b.context.object,do_unlink=True)
cuts=json.load(open('timeline.json'));S.frame_end=cuts[-1][1]
pool={}
def obj(k,j):
 if (k,j) not in pool:
  o=b.data.objects.new(('Box' if k else 'Sphere')+str(j),cube if k else sphere);S.collection.objects.link(o);pool[k,j]=o
 return pool[k,j]
for (i,a),(_,e) in zip(cuts,cuts[1:]):
 S.timeline_markers.new('E%03d'%i,frame=a+1)
 for frame in [a,a+(e-a)//3,a+2*(e-a)//3,e-1]:
  shapes,cam=scene.build(i,(frame-a)/(e-a),frame/30)
  camera.location=cam[:3];camera.data.lens=cam[3]*18;camera.keyframe_insert('location',frame=frame+1);camera.data.keyframe_insert('lens',frame=frame+1)
  for k,items in enumerate(shapes):
   for j,z in enumerate(items):
    fresh=(k,j) not in pool; o=obj(k,j)
    if fresh and frame>0:o.scale=(0,0,0);o.keyframe_insert('scale',frame=frame)
    o.location=z[:3];o.scale=z[3:6];o.rotation_euler.z=z[9];o.color=(*(max(.001,v%2)**2.2 for v in z[6:9]),1)
    for f in ['location','scale','rotation_euler','color']:o.keyframe_insert(f,frame=frame+1)
  for (k,j),o in pool.items():
   if j>=len(shapes[k]):o.scale=(0,0,0);o.keyframe_insert('scale',frame=frame+1)
 print(i,flush=True)
for a in b.data.actions:
 for layer in a.layers:
  for strip in layer.strips:
   for bag in strip.channelbags:
    for fc in bag.fcurves:
     for k in fc.keyframe_points:k.interpolation='LINEAR'
S.frame_set(1)
for a in b.context.screen.areas:
 if a.type=='VIEW_3D':
  v=a.spaces.active;v.region_3d.view_perspective='CAMERA';v.shading.color_type='OBJECT';v.overlay.show_overlays=False
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('Last_Marble_Blocking.blend'),compress=True)

