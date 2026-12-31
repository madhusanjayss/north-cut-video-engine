exec(open('update.py',encoding='utf-8-sig').read().split("edit('master_rig'")[0])
edit('world',("for j in range(4):actor(14+j,-5+.77*u-.54*j,.36*cos(j),0,1.57,.91,u*6,dead=True)","""for j in range(4):
    advance=E((t-board[15]['frames'][0]/30)/24)
    actor(14+j,-5+1.6*advance-.54*j,.36*cos(j),0,1.57,.91,advance*12,dead=True)"""),("if x<6.1:actor(j,x","actor(j,x"),("def cam(p,target,f=40):","""def cut_axis(frac=.22):
 eye,target,f=camera
 d=V(eye)-V(target)
 cam(tuple(V(target)+V(d.x*cos(frac)-d.y*sin(frac),d.x*sin(frac)+d.y*cos(frac),d.z)),target,f*.91)
def cam(p,target,f=40):"""),(" return (*camera,rgb(fog),light,items)",""" # Alternate the view on a new subject or an ownership transfer.
 if i in (23,91,101) or i==43 and 287.46<=t<=289.35 or i==94:cut_axis()
 return (*camera,rgb(fog),light,items)"""))
edit('scene_builder',("if g=='Set' and key=='panel' and x>1 and y<.7 and z>2:parts.append(o)","""if g=='Set' and key=='panel' and x>1 and y<.7 and z>1.8:parts.append(o)
  if outside and g=='Set' and key=='panel' and x>1 and y<.7 and z>1.8:ground.append(o)"""),
("or col=='17816e'","or z>2 or col=='17816e'"),("  for block in parts:","""  for block in list(parts)+[o for o in s.objects if o.type=='MESH' and o.name.startswith('cabin')]:"""),("if low.x<center.x<high.x and low.z<center.z<high.z and low.y<=center.y+.04<=high.y:","if low.x-rim.scale.x<center.x<high.x+rim.scale.x and low.z-rim.scale.x<center.z<high.z+rim.scale.x and low.y<=center.y+.04<=high.y:"),
("    for item in wheel:item.location.y-=center.y-low.y+.08","""    offset=center.y-low.y+.12
    for item in wheel:item.location.y-=offset
    center.y-=offset"""),
("  if a['hands']:\n   pts=","""  if a['feet'] and not a['hands']:
   a['hands']=[(-.32,-.23,.94),(.32,-.24,1.08)]
   if 'ladder' in stands:
    M.translation.y=stands['ladder'].location.y-.28*size
  if a['hands']:
   pts="""),
("  if crowd:M.translation", "  if crowd and not a['feet']:M.translation"),
("  if a['hands']:\n   if a['hug']==None", """  if a['hands'] and a['walk'] is not None:
   st=strip(r,b.data.actions['walk_normal'],lo-15,phase=phase);st.repeat=100
   r['IK']=1.
   for side in 'LR':
    joint=r.pose.bones['Shin.'+side].constraints[0]
    joint.driver_remove('influence');joint.influence=0.
   planted.append((r,M.translation.copy()))
  if a['hands']:
   if a['hug']==None"""))
edit('tools/qa_verify_scene',("or abs(q['fov']-d['fov'])>2","or (Vector(q['look'])-Vector(d['look'])).length>.5 or abs(q['fov']-d['fov'])>2"),(" if idx:b.ops"," if idx:b.ops"))
edit('water_shader',("tex.outputs['Object']","tex.outputs['Object']"),("tex=n.new('ShaderNodeTexCoord');link(tex.outputs['Object'],wave.inputs['Vector'])","tex=n.new('ShaderNodeNewGeometry');link(tex.outputs['Position'],wave.inputs['Vector'])"))

