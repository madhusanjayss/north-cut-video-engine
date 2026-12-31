"""Optional flattened export on a disposable skeleton. Never remove live rig constraints."""
import bpy as b,sys
from pathlib import Path
def flatten(rig,clip):
 ctx=b.context;sc=ctx.scene
 temp=b.data.objects.new('Visual bake',rig.data.copy());sc.collection.objects.link(temp)
 b.ops.object.select_all(action='DESELECT');temp.select_set(True);ctx.view_layer.objects.active=temp
 ad=temp.animation_data_create();ad.action=clip
 if clip.slots:ad.action_slot=clip.slots[0]
 lo,hi=map(int,clip.frame_range);sc.frame_set(lo)
 b.ops.object.mode_set(mode='POSE')
 b.ops.pose.select_all(action='SELECT')
 b.ops.nla.bake(frame_start=lo,frame_end=hi,step=1,only_selected=True,visual_keying=True,clear_constraints=True,bake_types={'POSE'})
 baked=ad.action
 b.ops.object.mode_set(mode='OBJECT')
 assert baked and baked!=clip and baked.frame_range[1]>=hi
 baked.use_fake_user=True;baked.name=clip.name+'_visual'
 for k in clip.keys():baked[k]=clip[k]
 b.data.objects.remove(temp,do_unlink=True)
 return baked
if __name__=='__main__':
 target=sys.argv[sys.argv.index('--')+1]
 rig=next(r for r in b.context.scene.objects if r.type=='ARMATURE' and 'UpperArm.L' in r.pose.bones)
 baked=flatten(rig,b.data.actions[target])
 b.data.libraries.write(str(Path(__file__).resolve().parents[1]/'assets/animations'/('Baked_'+target+'.blend')),{baked},fake_user=True)
 print(baked.name,list(baked.frame_range))
