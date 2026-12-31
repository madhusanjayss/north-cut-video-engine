import bpy as b,math
from mathutils import Matrix,Vector
from lighting_system import surface,rgb
def shape(name,key,center,size,color,rig=None,bone=None,angle=None,wet=False):
 mesh=b.data.meshes[key];o=b.data.objects.new(name,mesh);b.context.collection.objects.link(o)
 if not mesh.materials:mesh.materials.append(None)
 slot=o.material_slots[0];slot.link='OBJECT'
 tag=color+str(wet)
 m=b.data.materials.get(tag)
 if not m:
  m=b.data.materials.new(tag);m.use_nodes=True;m.diffuse_color=rgb(color);surface(m,'STORM' if wet else 'DRY')
 slot.material=m
 if rig:
  o.parent=rig;o.parent_type='BONE';o.parent_bone=bone
  p=rig.data.bones[bone];o.matrix_parent_inverse=(p.matrix_local@Matrix.Translation((0,p.length,0))).inverted()
 o.location=center;o.scale=size
 if angle:o.rotation_euler=angle
 return o
def segment(name,rig,bone,r,c,key='coat'):
 k=rig.data.bones[bone]
 o=shape(name,key,(k.head_local+k.tail_local)/2,(r,r,k.length/2+.022),c,rig,bone)
 for poly in o.data.polygons:poly.use_smooth=abs(poly.normal.z)<.93
 o.rotation_euler=(k.tail_local-k.head_local).to_track_quat('Z','Y').to_euler()
 return o
def solve(shoulders,targets,length=.68):
 shift=Vector((0,0,0))
 for _ in range(5):
  for s,t in zip(shoulders,targets):
   d=Vector(t)-Vector(s)-shift
   if d.length>.85*length:
    xy=Vector((d.x,d.y,0));reach=math.sqrt(max(.0001,(.85*length)**2-d.z**2))
    shift+=xy.normalized()*max(0,xy.length-reach)
 return shift,[Vector(s)+(Vector(t)-Vector(s)-shift).normalized()*min(length*.998,(Vector(t)-Vector(s)-shift).length) for s,t in zip(shoulders,targets)]
def create(name='Keeper',coat='1769d0',skin='ffe8cc',glasses=False,facial=None):
 data=b.data.armatures.new(name);rig=b.data.objects.new(name,data);b.context.collection.objects.link(rig)
 b.context.view_layer.objects.active=rig;rig.select_set(True);b.ops.object.mode_set(mode='EDIT')
 def bone(n,a,z,p=None):
  k=data.edit_bones.new(n);k.head=a;k.tail=z
  if p:k.parent=data.edit_bones[p]
  return k
 bone('Root',(0,0,0),(0,0,.18));bone('Hips',(0,0,.85),(0,0,.98),'Root');bone('Spine',(0,0,.98),(0,0,1.5),'Hips');bone('Head',(0,0,1.5),(0,0,1.93),'Spine')
 for s,x in [('L',1),('R',-1)]:
  for upper,lower,end,start,mid,tip,to,parent,pole in [
   ('UpperArm','Forearm','Hand',(.22*x,0,1.4),(.24*x,-.06,1.065),(.24*x,0,.73),(.24*x,0,.62),'Spine',-1),
   ('Thigh','Shin','Foot',(.14*x,0,.93),(.14*x,.065,.51),(.14*x,0,.09),(.14*x,.19,.09),'Hips',1)]:
   bone(upper+'.'+s,start,mid,parent);bone(lower+'.'+s,mid,tip,upper+'.'+s);bone(end+'.'+s,tip,to,lower+'.'+s)
   bone('IK_'+end+'.'+s,tip,Vector(tip)+Vector((0,0,.14)),'Root')
   bone('Pole_'+end+'.'+s,(mid[0],pole,mid[2]),(mid[0],pole,mid[2]+.13),'Root')
 if facial:facial.bones(bone)
 b.ops.object.mode_set(mode='OBJECT')
 rig['IK']=1.
 for p in rig.pose.bones:
  p.ik_stretch=0
  if p.name.split('.')[0] in ('Forearm','Shin'):
   c=p.constraints.new('IK');c.chain_count=2;c.use_stretch=False;c.target=rig;c.pole_target=rig
   suffix=('Hand' if p.name.startswith('Forearm') else 'Foot')+p.name[-2:]
   c.subtarget='IK_'+suffix;c.pole_subtarget='Pole_'+suffix
   base=p.parent.bone;axis=p.bone.tail_local-base.head_local;pole=data.bones[c.pole_subtarget].head_local-base.head_local
   proj=axis.cross(pole).cross((base.tail_local-base.head_local));c.pole_angle=-math.atan2((base.tail_local-base.head_local).normalized().dot(base.x_axis.cross(proj)),base.x_axis.dot(proj))
   drv=c.driver_add('influence').driver;v=drv.variables.new();v.name='weight';v.targets[0].id=rig;v.targets[0].data_path='["IK"]';drv.expression='weight'
 ink='152238'
 for s,x in [('L',1),('R',-1)]:
  for n,r,col in [('UpperArm',.111,coat),('Forearm',.095,coat),('Thigh',.11,'364864'),('Shin',.099,ink)]:
   segment(n,rig,n+'.'+s,r,col)
  shape('Cuff','oval',(.24*x,-.005,.779),(.1,.097,.069),coat,rig,'Forearm.'+s)
  shape('Elbow','oval',(.24*x,-.06,1.065),(.106,.106,.106),coat,rig,'UpperArm.'+s)
  shape('Palm','oval',(.24*x,0,.69),(.079,.083,.097),ink if name.startswith('Keeper') else skin,rig,'Hand.'+s)
  for n,dims,z,c in [('Boot',(.109,.174,.078),.095,ink),('Sole',(.104,.167,.018),.019,'9ca4a8')]:
   shape(n,'soft',(.14*x,.045,z),dims,c,rig,'Foot.'+s)
 jacket=shape('Jacket','coat',(0,0,1.17),(.291,.203,.337),coat,rig,'Spine')
 belt=shape('Belt','rod',(0,0,.956),(.282,.198,.027),'384259',rig,'Spine')
 mod=belt.modifiers.new('Seam','SHRINKWRAP');mod.target=jacket;mod.wrap_method='NEAREST_SURFACEPOINT';mod.offset=.004
 shape('Hood','oval',(0,0,1.471),(.27,.2,.102),coat,rig,'Spine')
 shape('Face','oval',(0,.03,1.733),(.247,.23,.261),skin,rig,'Head')
 shape('Hair','oval',(0,.016,1.907),(.256,.229,.134),'392934',rig,'Head')
 if glasses:
  for x in [-.097,.097]:shape('Glasses','rim',(x,.274,1.734),(.086,)*3,ink,rig,'Head',(math.pi/2,0,0))
 if facial:facial.attach(rig,shape)
 b.context.view_layer.update()
 return rig


