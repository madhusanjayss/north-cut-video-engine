import bpy as b,sys,json,math
from pathlib import Path
from mathutils import Vector,Quaternion,Matrix
root=Path(__file__).resolve().parent;sys.path.insert(0,str(root))
import master_rig,facial_system
base=root/'assets/animations'
mapping={'Hips':['pelvis','Hips'],'Head':['head','Head'],'Spine':['spine_01','Spine']}
for s,f in [('L','Left'),('R','Right')]:
 for tgt,one,two in [('UpperArm','upperarm','Arm'),('Forearm','lowerarm','ForeArm'),('Hand','hand','Hand'),('Thigh','thigh','UpLeg'),('Shin','calf','Leg'),('Foot','foot','Foot')]:
  mapping[tgt+'.'+s]=[one+'_'+s.lower(),f+two]
file=root/'bone_mapping.json'
if file.exists():mapping=json.loads(file.read_text())
else:file.write_text(json.dumps(mapping,indent=2))
curated=dict(idle_calm='idle-subtle',idle_alert='idle-listening',idle_seated='sitting-idle',walk_normal='walk',walk_hurried='walk-formal',run_cycle='run-female',carry_toolbox_walk='walk-carry',climb_ladder='climb-ladder',talk_gestures_a='idle-talking',talk_gestures_b='sitting-talking',zombie_shamble_a='zombie-walk',zombie_shamble_b='zombie-walk-2',zombie_reach='zombie-scratch')
def load(f):
 before=set(b.data.objects)
 if f.suffix.lower()=='.bvh':b.ops.import_anim.bvh(filepath=str(f),use_fps_scale=True)
 elif f.suffix.lower()=='.fbx':b.ops.import_scene.fbx(filepath=str(f),use_anim=True)
 else:b.ops.import_scene.gltf(filepath=str(f))
 new=set(b.data.objects)-before
 src=next(o for o in new if o.type=='ARMATURE' and o.animation_data and o.animation_data.action)
 return src,new
def action(r,name):
 r.animation_data_create();r.animation_data.action=None
 for p in r.pose.bones:p.matrix_basis=Matrix.Identity(4)
 a=b.data.actions.new(name);a.use_fake_user=True;r.animation_data.action=a
 return a
def mapped(src):
 d={k.name.split(':')[-1].lower():k for k in src.pose.bones}
 return {key:next(d[n.lower()] for n in opts if n.lower() in d) for key,opts in mapping.items()}
def transfer(src,r,name,rate=1):
 sc=b.context.scene;M=mapped(src);a=action(r,name);r['IK']=0.
 lo,hi=map(round,src.animation_data.action.frame_range);sc.frame_set(lo)
 size=(src.matrix_world.to_3x3()@(M['Thigh.L'].bone.tail_local-M['Thigh.L'].bone.head_local)).length
 scale=.425/size
 X=src.matrix_world.to_3x3()@(M['Thigh.L'].bone.head_local-M['Thigh.R'].bone.head_local)
 X.z=0;turn=Quaternion((0,0,1),-math.atan2(X.y,X.x))
 start=None;count=max(2,round((hi-lo)/rate)+1);history={}
 for n in range(count):
  sc.frame_set(round(lo+(hi-lo)*n/(count-1)))
  hips=turn@(src.matrix_world@M['Hips'].head)*scale
  if start is None:start=hips.copy()
  for key,p in M.items():
   dst=r.pose.bones[key];rest=dst.bone.matrix_local.to_quaternion()
   axis=turn@(src.matrix_world.to_3x3()@p.vector)
   axis.y*=-1
   if name.startswith('zombie_shamble') and key.startswith(('Thigh','Shin')):
    axis=Vector((0,0,-1)).lerp(axis.normalized(),.61)
   if key in ('Hips','Head','Spine'):
    d=turn@(src.matrix_world.to_3x3()@(M['Head'].head-M['Hips'].head))
    d.y*=-1
    if name.startswith('zombie_shamble'):d=Vector((0,0,1)).lerp(d.normalized(),.49)
    orient=Vector((0,0,1)).rotation_difference(d)@rest if key!='Hips' else rest
   elif key.startswith('Hand'):
    basis=turn@src.matrix_world.to_quaternion()
    orient=basis@p.matrix.to_quaternion()@p.bone.matrix_local.to_quaternion().inverted()@basis.inverted()@rest
   elif key.startswith('Foot'):orient=rest
   else:orient=(dst.bone.tail_local-dst.bone.head_local).rotation_difference(axis)@rest
   par=dst.parent
   local=par.bone.matrix_local.to_quaternion() if par else Quaternion()
   q=rest.inverted()@local@history.get(par.name if par else '',local).inverted()@orient
   history[key]=orient
   if n:q.make_compatible(dst.rotation_quaternion)
   dst.rotation_quaternion=q;dst.keyframe_insert('rotation_quaternion',frame=n+1,group=key)
  dst=r.pose.bones['Hips'];dst.location=(0,hips.z-start.z,0);dst.keyframe_insert('location',frame=n+1,group='Hips')
 a['meters_per_second']=(hips-start).xy.length*30/(count-1)
 a['source']=src.name
 return a
def manual(r,name):
 a=action(r,name)
 for f in range(1,62):
  u=(f-1)/60;v=min(1,u*4);v=v*v*(3-2*v)
  for side,l in [('L',1),('R',-1)]:
   sh=Vector((l*.22,0,1.4))
   if name=='turn_valve_wheel':
    t=math.pi*(.18+.62*u)+(math.pi if l<0 else 0)
    wrist=Vector((.28*math.cos(t),.42,1.37+.28*math.sin(t)))
   elif name=='point_gesture':wrist=Vector((l*.26,.61 if l==1 else .12,1.46 if l==1 else .82))
   else:wrist=Vector((l*.29,.57,(1.47 if name.endswith('_a') else 1.21)))
   elbow=(sh+wrist)*.5+Vector((l,0,-.3)).normalized()*math.sqrt(max(.001,.34**2-(sh-wrist).length_squared/4))
   prev=r.data.bones['Spine'].matrix_local.to_quaternion()
   for key,start,end in [('UpperArm',sh,elbow),('Forearm',elbow,wrist)]:
    dst=r.pose.bones[key+'.'+side];rest=dst.bone.matrix_local.to_quaternion()
    q=(dst.bone.tail_local-dst.bone.head_local).rotation_difference(end-start)@rest
    loc=rest.inverted()@dst.parent.bone.matrix_local.to_quaternion()@prev.inverted()@q
    dst.rotation_quaternion=Quaternion().slerp(loc,v);dst.keyframe_insert('rotation_quaternion',frame=f,group=dst.name);prev=q
 return a
def strip(r,a,start,upper=False,blend=10,phase=0):
 blend=max(8,min(15,blend));r['IK']=0.;ad=r.animation_data_create()
 if upper:
  a=a.copy();a.name+=' upper'
  for bag in a.layers[0].strips[0].channelbags:
   for fc in list(bag.fcurves):
    if not any(s in fc.data_path for s in ['UpperArm','Forearm','Spine','Hand']):bag.fcurves.remove(fc)
 tr=ad.nla_tracks.new();tr.name='Upper' if upper else 'Movement'
 st=tr.strips.new(a.name,int(start-phase),a);st.extrapolation='NOTHING';st.blend_type='REPLACE';st.blend_in=st.blend_out=min(blend,(st.frame_end-st.frame_start)/2)
 return st
def main():
 s=b.context.scene;s.render.fps=30;r=master_rig.create(facial=facial_system)
 r['IK']=0.;dest=b.context.window.scene
 for f in sorted((base/'external').glob('*'))+list((base/'mixamo').glob('*')):
  if f.suffix.lower() not in ('.glb','.fbx','.bvh'):continue
  temp=b.data.scenes.new('Retarget');temp.render.fps=30;b.context.window.scene=temp
  try:
   src,new=load(f);srcact=src.animation_data.action
   name=next((n for n,stem in curated.items() if stem==f.stem),'external_'+f.stem)
   clip=transfer(src,r,name,1.4 if name=='walk_hurried' else 1)
   clip['source']=f.name
   for o in new:b.data.objects.remove(o,do_unlink=True)
   b.data.actions.remove(srcact)
  finally:
   b.context.window.scene=dest;b.data.scenes.remove(temp)
 for n in ['turn_valve_wheel','point_gesture','hug_embrace_a','hug_embrace_b']:manual(r,n)
 r.animation_data.action=None
 for p in r.pose.bones:p.matrix_basis=Matrix.Identity(4)
 for i,k in enumerate(['idle_calm','walk_normal','talk_gestures_a']):strip(r,b.data.actions[k],[1,25,28][i],i==2)
 for n in list(curated)+['turn_valve_wheel','point_gesture','hug_embrace_a','hug_embrace_b']:
  a=b.data.actions[n];assert a.frame_range[1]>1;a.asset_mark()
 print('actions',len(b.data.actions))
 b.ops.wm.save_as_mainfile(filepath=str(base/'ActionLibrary.blend'),compress=True)
if __name__=='__main__':main()


