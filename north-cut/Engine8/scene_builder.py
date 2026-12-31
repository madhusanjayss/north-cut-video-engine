import bpy as b,math,json
from pathlib import Path
from mathutils import Vector,Matrix
import master_rig as rig,facial_system as face,asset_anchors as sockets,structure,lighting_system as lights,water_shader,placement_solver as ps
from crowd_system import variation
from camera_system import drift
from mesh_polish import polish
from animation_retargeter import strip
colors='1769d0 f47726 17816e b59552 9f5366 389599 9a5038 95a1af 388471 c78d48 607395 665375 893b74 446683'.split()
def build(d,w=768):
 s=b.context.scene
 for o in list(s.objects):b.data.objects.remove(o,do_unlink=True)
 s.render.engine='BLENDER_EEVEE';s.render.resolution_percentage=100;s.render.resolution_x=w;s.render.resolution_y=w*9//16;s.render.fps=30;s.render.image_settings.file_format='PNG';s.render.film_transparent=False
 s.eevee.taa_render_samples=4 if w<1920 else 32
 s.view_settings.view_transform='AgX';s.view_settings.exposure=.72
 lights.setup(s,d['dawn'])
 eye=Vector(d['eye']);look=Vector(d['look']);f=d['frame'];lo,hi=d['span'];age=f-lo
 c=b.data.objects.new('Director',b.data.cameras.new('Lens'));s.collection.objects.link(c);s.camera=c;c.location=eye;c.rotation_euler=(look-eye).to_track_quat('-Z','Y').to_euler()
 c.data.sensor_fit='VERTICAL';c.data.lens=c.data.sensor_height/(2*math.tan(math.radians(drift(d['fov'],age,hi-lo,len(d['agents'])<=3))/2))
 lamp=b.data.lights.new('Practical','POINT');lamp.color=(1,.71,.45);lamp.energy=86;lamp.shadow_soft_size=.65
 o=b.data.objects.new('Practical',lamp);s.collection.objects.link(o);o.location=d['light']
 boxes={};roots=[];ground=[];furniture=[];stands={};hero=None;parts=[];props=[];held=[];seats=[];wheel=[];planted=[]
 outside=any(v[3]==2 for v in d['objects'])
 s.frame_set(f+1)
 if d['wake']!=None:structure.wake(d['wake'])
 for key,m,col,mode,g in d['objects']:
  M=Matrix(m);x,y,z=M.to_scale()*2;p=M.translation
  if key=='rod' and z>3 and x<.1 and col=='ffb941' and g=='Set':
   o=sockets.rope(M@Vector((0,0,-1)),M@Vector((0,0,1)));continue
  o=rig.shape(g,key,(0,0,0),(1,1,1),col,wet=d['storm']);o.matrix_world=M
  if mode or g.startswith('Rain'):
   mat=o.active_material.copy();o.active_material=mat;bs=mat.node_tree.nodes.get('Principled BSDF')
   if mode==2:water_shader.water(mat)
   elif mode==1:bs.inputs['Emission Color'].default_value=lights.rgb(col);bs.inputs['Emission Strength'].default_value=2
   else:bs.inputs['Alpha'].default_value=float(g[4:])
  if g in ('handset','heldcup'):held.append(o)
  if g=='wheel':wheel.append(o)
  if g=='desk' or (g=='boat' and key=='soft' and x>3 and z>.4 and any(a['z']==0 and not a['dead'] for a in d['agents'])) or (g=='room' and p.y>2.4 and z>.5):furniture.append(o)
  if g=='desk' and x>1:stands['desk']=o
  if g=='wheel' and key=='rim':stands['wheel']=o
  if g=='Set' and key=='rod' and col=='ffb941' and abs(p.z)<1 and z>1.7:stands['ladder']=o
  if g in ('mug','heldcup') and key=='rod' or key=='oval' and x>1 and y<.2 and z>1:hero=o
  if g in ('wheel','bell','mug') or g=='boat' and x>2 or key=='soft' and col=='d94436' or hero==o:polish(o)
  if g=='Set' and key=='soft' and col=='d94436':props.append(o)
  if g=='Set' and key=='panel' and col=='674531':stands[o.name]=o;seats.append(o)
  if g=='Set' and key=='panel' and x>1 and y<.7 and z>1.8:parts.append(o)
  if outside and g=='Set' and key=='panel' and x>1 and y<.7 and z>1.8:ground.append(o)
  if (outside or g in ('stairs','cabin')) and ((g in ('Set','pier','cabin','stairs') and key in ('box','panel') and x>1 and y>.4 and (p.z<.5 or z>2 or col=='17816e' or g=='cabin' and z<.4 and x<4.15)) or (g=='Set' and key=='rod' and z>2 and x>=.12)):ground.append(o)
 b.context.view_layer.update()
 anchors={k:sockets.register(o,k if k in ('desk','wheel','ladder') else 'chair') for k,o in stands.items()}
 if wheel:
  rim=stands['wheel'];center=rim.matrix_world.translation
  for block in list(parts)+[o for o in s.objects if o.type=='MESH' and o.name.startswith('cabin')]:
   low,high=ps.bounds(block)
   if low.x-rim.scale.x<center.x<high.x+rim.scale.x and low.z-rim.scale.x<center.z<high.z+rim.scale.x and low.y<=center.y+.04<=high.y:
    offset=center.y-low.y+.12
    for item in wheel:item.location.y-=offset
    # Bridge the clearance gap with a spindle fixed to the supporting plate.
    rig.shape('Valve shaft','rod',(center.x,center.y-offset/2,center.z),(.046,.046,offset/2+.055),'768899',angle=(math.pi/2,0,0))
    center.y-=offset
  b.context.view_layer.update()
 ground=list(dict.fromkeys(ground))
 for o in ground:structure.foundation(o,rig.shape)
 for o in furniture:boxes[o.name]=ps.bounds(o)
 for chair in seats:boxes[chair.name]=ps.bounds(chair)
 for block in parts:boxes[block.name]=ps.bounds(block)
 for o in props:o.location=ps.clear(o.location,o.dimensions.x/2,o.dimensions.z,boxes,shot=d['id'],name=o.name)

 if d['agents']:
  with b.data.libraries.load(str(Path('assets/animations/ActionLibrary.blend').resolve())) as (src,dst):dst.actions=[k for k in src.actions if k.startswith(('walk_','idle_','zombie_','hug_'))]
 for a in d['agents']:
  j=a['j'];dead=a['dead'];crowd=dead or len(d['agents'])>=6
  name=('Drifter'+str(j) if dead else {0:'Keeper',1:'Nell',2:'Kit',12:'June',13:'Surveyor'}.get(j,'Passenger'+str(j)))
  dx,dy,turn,scale,phase,variant=variation(d['id'],name)
  coat=colors[j%14] if not dead else ['48546a','804754','587268','786a59','4d676c'][j%5]
  skin=['ffe8cc','c98562','edaa7a','a8694d','f3c29c'][j%5] if not dead else ['859994','92a193','8b9da9'][j%3]
  r=rig.create(name,coat,skin,name=='June',face)
  if name=='Surveyor':rig.shape('Beard','oval',(0,.15,1.57),(.197,.11,.111),'aca6a1',r,'Head')
  if name=='Nell':rig.shape('Tie','oval',(0,-.193,1.772),(.099,.12,.207),'392934',r,'Head')
  for child in list(r.children):
   if child.name.startswith(('Hood','Face')):polish(child)
   if a['bare'] and child.parent_bone=='Foot.L':
    if child.name.startswith('Sole'):b.data.objects.remove(child,do_unlink=True)
    else:child.active_material=b.data.materials[skin+'False']
  M=Matrix(a['matrix']);size=a['sz']*(.765 if name=='Kit' else 1)*(scale if crowd else 1)
  if crowd and not a['feet']:M.translation+=Vector((dx,dy,0));M=M@Matrix.Rotation(turn,4,'Z')
  M=M@Matrix.Scale(size,4)
  if a.get('hug') is not None:
   mate=next(p for p in d['agents'] if p is not a);partner=Matrix(mate['matrix']).translation
   delta=partner-M.translation;delta.z=0
   v=a['hug']
   M=M@Matrix.Rotation(v*math.atan2(-(M.to_3x3().inverted()@delta).x,(M.to_3x3().inverted()@delta).y),4,'Z')
   if delta.length<.69:M.translation+=(delta.normalized()*(delta.length-.565)*.5)*v
   if name=='June':M.translation.z-=v*.21
   sockets.register(r,'hug')
  if a['feet'] and not a['hands']:
   a['hands']=[(-.32,-.23,.94),(.32,-.24,1.08)]
   if 'ladder' in stands:
    M.translation.y=stands['ladder'].location.y-.28*size
  if a['hands']:
   pts=[Vector((-x,-y,z)) for x,y,z in a['hands']]
   if a['hug'] is not None:
    level=(1.36 if name=='Nell' else 1.16 if name=='Surveyor' else 1.48 if name=='Kit' else 1.09)
    pts=[v.lerp(Vector((side*.32,.64,level)),a['hug']) for v,side in zip(pts,[1,-1])]
   shoulders=[r.data.bones['UpperArm.'+k].head_local for k in 'LR']
   shift,_=rig.solve(shoulders,pts);orig=M.copy()
   if a['hug']==None:M.translation=M@shift
   if 'wheel' in stands and not a['feet']:
    center=stands['wheel'].location
    pair=[orig@v for v in pts];mid=(pair[0]+pair[1])*.5
    mark=anchors['wheel']['Wheel_Stand_Anchor']
    mark.matrix_world=Matrix.Translation((mid.x,center.y-.49,M.translation.z))
    M.translation=mark.matrix_world.translation
    M=Matrix.Translation(M.translation)@Matrix.Scale(size,4)
    pts=sorted(pts,key=lambda p:(orig@p).x,reverse=True)
  radius=.31*M.to_scale().x
  M.translation=ps.clear(M.translation,radius,2.05*size,boxes,shot=d['id'],name=name)
  if 'desk' in anchors and a['hands'] and not crowd:
   desk=stands['desk'];low,high=ps.bounds(desk)
   stand=anchors['desk']['Stand_Front']
   stand.location.y=(high.y-low.y)*.5+radius+.155
   stand.location.x=orig.translation.x-desk.location.x
   b.context.view_layer.update()
   M.translation=stand.matrix_world.translation
   if held:M.translation.x=held[0].location.x-.22*size
   M.translation=ps.clear(M.translation,radius,2.05*size,boxes,shot=d['id'],name=name)
   orig=M.copy()
   if held:pts[-1]=orig.inverted()@held[0].location
   elif hero:pts[-1]=orig.inverted()@Vector((desk.location.x-.42,desk.location.y+.36,1.3))
  r.matrix_world=M
  if a['hands'] and a['walk'] is not None:
   st=strip(r,b.data.actions['walk_normal'],lo-15,phase=phase);st.repeat=100
   r['IK']=1.
   for side in 'LR':
    joint=r.pose.bones['Shin.'+side].constraints[0]
    joint.driver_remove('influence');joint.influence=0.
   planted.append((r,M.translation.copy()))
  if a['hands']:
   if a['hug']==None and 'desk' in stands:
    pts[0]=Vector((.22,.32,1.04))
   for k,t in zip('LR',pts):
    p=r.pose.bones['IK_Hand.'+k];v=M.inverted()@orig@t
    p.location=p.bone.matrix_local.to_3x3().inverted()@(v-p.bone.head_local)
   if a['hug']!=None and name=='June':
    for side in 'LR':
     p=r.pose.bones['IK_Foot.'+side];p.location=p.bone.matrix_local.to_3x3().inverted()@Vector((0,0,a['hug']*.21))
   for k,(x,y,z) in zip('LR',a['feet'] or []):
    p=r.pose.bones['IK_Foot.'+k];p.location=p.bone.matrix_local.to_3x3().inverted()@(Vector((-x,-y,z))-p.bone.head_local)
  else:
   motion=('zombie_shamble_'+variant if dead else 'walk_normal') if a['walk']!=None else 'idle_'+('calm' if variant=='a' else 'alert')
   st=strip(r,b.data.actions[motion],lo-15,phase=phase);st.repeat=max(2,math.ceil((hi-lo+100)/max(1,st.frame_end-st.frame_start)))
   planted.append((r,M.translation.copy()))
  b.context.view_layer.update()
  emotion={'smile':'RELIEVED','shock':'PANICKED','sad':'SAD'}.get(a['mood'],'NEUTRAL')
  r['emotion']=emotion;face.set_expression(r,emotion,frame_start=lo-7)
  face.life(r,lo-7,max(hi+8,lo+180),target=orig@pts[-1] if a['hands'] else eye,seed=j)
  if a.get('dialogue'):face.apply_lipsync(r,a['dialogue'],lo+1,30)
  roots.append((r,radius,2.05*size))
 s.frame_set(f+1);b.context.view_layer.update()
 for r,pos in planted:
  low=min((r.matrix_world@r.pose.bones['Foot.'+k].head).z for k in 'LR')
  r.location.z+=pos.z+.09*r.scale.x-low
 b.context.view_layer.update()
 if held and roots:
  r=roots[0][0];wrist=r.matrix_world@r.pose.bones['Hand.R'].head
  if held[0].name.startswith('heldcup'):
   wrist+=r.matrix_world.to_3x3().normalized()@Vector((-.115,0,0))
  anchor=sockets.anchor(r,'Prop_Socket',r.matrix_world.to_3x3().normalized().inverted()@(wrist-r.location))
  center=held[0].location.copy()
  delta=wrist-center
  for item in held:item.location+=delta
  held[0].location=center;sockets.snap(held[0],anchor)
 if hero is not None:assert structure.frame_hero(s,c,hero)
 return s,roots,boxes,ground

