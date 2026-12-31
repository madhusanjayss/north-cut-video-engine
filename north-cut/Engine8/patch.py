exec(open('update.py',encoding='utf-8-sig').read().split("edit('master_rig'")[0])
edit('world',("lean=0,lite=False):","lean=0,lite=False,hug=None,dialogue=None):"),("bare=child,mood='smile'","bare=child,hug=wrap,mood='smile'"),("mood='smile',head=.13","mood='smile',hug=wrap,head=.13"),("group='mug'","group='mug' if h else 'heldcup'"))
edit('scene_builder',("parts=[];props=[]","parts=[];props=[];held=[];seats=[];wheel=[];planted=[]"),("  if g=='desk' or", """  if g in ('handset','heldcup'):held.append(o)
  if g=='wheel':wheel.append(o)
  if g=='desk' or"""),("if g=='mug' and key=='rod'", "if g in ('mug','heldcup') and key=='rod'"),("stands[o.name]=o","stands[o.name]=o;seats.append(o)"),(" for o in ground:structure", """ if wheel:
  rim=stands['wheel'];center=rim.matrix_world.translation
  for block in parts:
   low,high=ps.bounds(block)
   if low.x<center.x<high.x and low.z<center.z<high.z and low.y<=center.y+.04<=high.y:
    for item in wheel:item.location.y-=center.y-low.y+.08
  b.context.view_layer.update()
 for o in ground:structure"""),(" for o in props:o.location", """ for chair in seats:boxes[chair.name]=ps.bounds(chair)
 for block in parts:boxes[block.name]=ps.bounds(block)
 for o in props:o.location"""),(" if hero is not None:assert structure.frame_hero(s,c,hero)",""),("  if a['hands']:\n   pts=", """  if a['hug'] is not None:
   mate=next(p for p in d['agents'] if p is not a);partner=Matrix(mate['matrix']).translation
   delta=partner-M.translation;delta.z=0
   v=a['hug']
   M=M@Matrix.Rotation(v*math.atan2(-(M.to_3x3().inverted()@delta).x,(M.to_3x3().inverted()@delta).y),4,'Z')
   if delta.length<.69:M.translation+=(delta.normalized()*(delta.length-.565)*.5)*v
   if name=='June':M.translation.z-=v*.21
   sockets.register(r,'hug')
  if a['hands']:
   pts="""),("   shoulders=", """   if a['hug'] is not None:
    level=(1.36 if name=='Nell' else 1.16 if name=='Surveyor' else 1.48 if name=='Kit' else 1.09)
    pts=[v.lerp(Vector((side*.32,.64,level)),a['hug']) for v,side in zip(pts,[1,-1])]
   shoulders="""),("shift,_=rig.solve(shoulders,pts);orig=M.copy();M.translation=M@shift","""shift,_=rig.solve(shoulders,pts);orig=M.copy()
   if a['hug']==None:M.translation=M@shift"""),("  r.matrix_world=M","""  if 'desk' in anchors and held:
   desk=stands['desk'];low,high=ps.bounds(desk)
   M.translation.y=low.y-radius-.151
   M.translation.x=held[0].location.x-.22*size
   M.translation=ps.clear(M.translation,radius,2.05*size,boxes,shot=d['id'],name=name)
   pts[-1]=orig.inverted()@held[0].location
  r.matrix_world=M"""),("   for k,(x,y,z)", """   if a['hug']!=None and name=='June':
    for side in 'LR':
     p=r.pose.bones['IK_Foot.'+side];p.location=p.bone.matrix_local.to_3x3().inverted()@Vector((0,0,a['hug']*.21))
   for k,(x,y,z)"""),("  b.context.view_layer.update()\n  emotion", """   planted.append((r,M.translation.copy()))
  b.context.view_layer.update()
  emotion"""),(" return s,roots,boxes,ground",""" for r,pos in planted:
  low=min((r.matrix_world@r.pose.bones['Foot.'+k].head).z for k in 'LR')
  r.location.z+=pos.z+.09*r.scale.x-low
 b.context.view_layer.update()
 if held and roots:
  r=roots[0][0];wrist=r.matrix_world@r.pose.bones['Hand.R'].head
  anchor=sockets.anchor(r,'Prop_Socket',r.matrix_world.to_3x3().normalized().inverted()@(wrist-r.location))
  center=held[0].location.copy()
  delta=wrist-center
  for item in held:item.location+=delta
  held[0].location=center;sockets.snap(held[0],anchor)
 if hero is not None:assert structure.frame_hero(s,c,hero)
 return s,roots,boxes,ground"""))

