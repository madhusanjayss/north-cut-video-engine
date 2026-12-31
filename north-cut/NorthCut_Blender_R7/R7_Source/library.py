import bpy as b, numpy as np, math
from pathlib import Path
b.ops.wm.read_factory_settings(use_empty=True)
pool={}
def mesh(n,smooth=True):
 o=b.context.object;o.name=n;o.data.name=n
 if smooth:b.ops.object.shade_smooth()
 m=o.data;m.calc_loop_triangles()
 pool[n]=np.array([[*m.vertices[i].co,*(m.vertices[i].normal if smooth else f.normal)] for f in m.loop_triangles for i in f.vertices],dtype='f')
 o.hide_render=True;o.hide_set(True)
for name,r in [('panel',.065),('soft',.32)]:
 b.ops.mesh.primitive_cube_add();o=b.context.object;mod=o.modifiers.new('Stitched','BEVEL');mod.width=r;mod.segments=2;b.ops.object.modifier_apply(modifier=mod.name);mesh(name,False)
b.ops.mesh.primitive_cube_add();mesh('box',False)
for n,v in [('oval',16),('small',8)]:
 b.ops.mesh.primitive_uv_sphere_add(segments=v,ring_count=v//2,radius=1);mesh(n)
for n,r in [('rod',1),('coat',.75),('shade',.38)]:
 b.ops.mesh.primitive_cone_add(vertices=14,radius1=1,radius2=r,depth=2);mesh(n,False)
b.ops.mesh.primitive_torus_add(major_segments=28,minor_segments=6,major_radius=1,minor_radius=.09);mesh('rim')
for char in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789=.+-?!/':
 b.ops.object.text_add();o=b.context.object;o.data.body=char;o.data.align_x='CENTER';o.data.align_y='CENTER';o.data.extrude=.018;o.data.resolution_u=3;b.ops.object.convert(target='MESH');mesh('g'+str(ord(char)),False)
np.savez('geo.npz',**pool)
b.ops.wm.save_as_mainfile(filepath=str(Path('Library.blend').resolve()))


