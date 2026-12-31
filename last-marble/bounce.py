import bpy as b,os
from math import *
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene;s.render.engine='BLENDER_WORKBENCH';s.display.shading.color_type='OBJECT';s.display.shading.show_shadows=True;s.display.shading.show_cavity=True
s.render.resolution_x=1280;s.render.resolution_y=720;s.render.resolution_percentage=100;s.render.fps=20;s.frame_end=100
b.ops.object.camera_add(location=(0,-10,4),rotation=(1.27,0,0));s.camera=b.context.object;s.camera.data.lens=39
for j in range(23):
 b.ops.mesh.primitive_cube_add(location=(j-11,0,-.12));o=b.context.object;o.scale=(.494,18,.12);o.color=(.46+.045*sin(j*13),.215,.063,1)
b.ops.mesh.primitive_uv_sphere_add(radius=.5)
o=b.context.object;o.color=(.92,.018,.022,1);b.ops.object.shade_smooth()
for k in range(100):
 y=abs(sin((k-16)*pi/30))*exp(-k*.026)*3.4;h=1-.09*exp(-y*20)
 o.location=(-3.6+.07*k,0,y+.5*h);o.scale=(1/h**.5,1/h**.5,h)
 o.keyframe_insert('location',frame=k+1);o.keyframe_insert('scale',frame=k+1)
s.render.filepath=os.path.abspath('ballframes')+'/';s.render.image_settings.file_format='PNG'
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('Bounce.blend'))
b.ops.render.render(animation=True)
