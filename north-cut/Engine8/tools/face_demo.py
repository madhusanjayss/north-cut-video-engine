import bpy as b,sys,os,wave,json
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1];sys.path.insert(0,str(root));os.chdir(root)
import master_rig as rig,facial_system as face,lighting_system as light
s=b.context.scene
for o in list(s.objects):b.data.objects.remove(o,do_unlink=True)
s.render.engine='BLENDER_EEVEE';s.render.fps=30;s.render.resolution_percentage=100;s.render.resolution_x=512;s.render.resolution_y=384;s.eevee.taa_render_samples=3;s.view_settings.exposure=.65
light.setup(s)
r=rig.create('Test speaker',facial=face)
c=b.data.objects.new('Portrait',b.data.cameras.new('Lens'));s.collection.objects.link(c);s.camera=c;c.location=(.09,1.59,1.71);c.rotation_euler=(Vector((0,0,1.68))-c.location).to_track_quat('-Z','Y').to_euler()
for i,key in enumerate(face.presets):
 face.set_expression(r,key,frame_start=-8+i*16)
face.life(r,1,300,target=c.location,seed=29)
count=face.apply_lipsync(r,root/'test.wav',161,30)
assert count>0
s.frame_start=1;s.frame_end=268
dest=root/'facial_qa';dest.mkdir(exist_ok=True)
s.render.image_settings.file_format='PNG'
for i,key in enumerate(face.presets):
 s.frame_set(i*16+5);s.render.filepath=str(dest/(key+'.png'));b.ops.render.render(write_still=True)
 assert all(x.is_valid for x in r.animation_data.drivers)
s.frame_set(161);s.render.filepath=str(dest/'speech')+'/'
b.ops.wm.save_as_mainfile(filepath=str(dest/'Speaker.blend'),compress=True)
print('Rhubarb',count,flush=True)
s.frame_start=161;s.frame_end=268
b.ops.render.render(animation=True)


