import bpy as b,sys
from pathlib import Path
s=b.context.scene
s.world=b.data.worlds.new('Maritime')
s.render.fps=30;s.render.resolution_x=1920;s.render.resolution_y=1080;s.render.resolution_percentage=100
b.ops.object.camera_add();s.camera=b.context.object
b.ops.object.light_add(type='POINT',location=(0,-2,3));b.context.object.name='Practical';b.context.object.data.energy=210;b.context.object.data.color=(1,.62,.28);b.context.object.data.shadow_soft_size=1.62
b.ops.object.light_add(type='SUN',rotation=(.6,-.64,-.18));b.context.object.data.energy=3;b.context.object.data.angle=.16
s.render.engine='BLENDER_EEVEE';s.eevee.taa_render_samples=5
s['reuse']='reuse' in sys.argv;s.frame_end=269 if s['reuse'] else 30030
s.frame_set(61 if s['reuse'] else 28700)
for screen in b.data.screens:
 for area in screen.areas:
  if area.type=='VIEW_3D':
   a=area.spaces.active;a.region_3d.view_perspective='CAMERA';a.shading.color_type='MATERIAL';a.overlay.show_overlays=False
player=b.data.texts.load(str(Path('player.py').resolve()));player.filepath='//player.py'
import runpy
lib=runpy.run_path('player.py')
if not s['reuse']:
 for r in lib['source']:s.timeline_markers.new(r['id'],frame=1+r['frames'][0])
 for i in [1,460,4100,8600,17129,28853,28990,30030,28700]:
  s.frame_set(i);print(i,len(lib['show'].__globals__['objects']))
s.render.filepath='//render/'
b.ops.wm.save_as_mainfile(filepath=str(Path('Reuse.blend' if s['reuse'] else 'NorthCut_R7.blend').resolve()),compress=True)

