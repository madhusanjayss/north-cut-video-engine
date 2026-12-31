exec(open('update.py',encoding='utf-8-sig').read().split("edit('master_rig'")[0])
edit('placement_solver',(' pos=Vector(pos)',' pos=Vector(pos);origin=pos.copy()'),(' raise ValueError',""" # A narrow aisle can cause alternating contact normals. Search boundary intersections.
 candidates=[{origin[i]} for i in (0,1)]
 for key,(a,z) in boxes.items():
  if key in allow or origin.z>=z.z or origin.z+height<=a.z:continue
  for i in (0,1):candidates[i].update([a[i]-radius-margin-.0001,z[i]+radius+margin+.0001])
 for x,y in sorted(((x,y) for x in candidates[0] for y in candidates[1]),key=lambda v:(v[0]-origin.x)**2+(v[1]-origin.y)**2):
  q=Vector((x,y,origin.z))
  if not any(overlap(q,radius,height,box) for k,box in boxes.items() if k not in allow):return q
 raise ValueError"""))
edit('scene_builder',("c.data.angle=math.radians(drift(d['fov'],age,hi-lo,len(d['agents'])<=3))","c.data.lens=c.data.sensor_height/(2*math.tan(math.radians(drift(d['fov'],age,hi-lo,len(d['agents'])<=3))/2))"),
("if g=='desk' or (g==","if g=='desk' or (g=='boat' and key=='soft' and x>3 and z>.4 and any(a['z']==0 and not a['dead'] for a in d['agents'])) or (g=="),
("if 'desk' in anchors and held:","if 'desk' in anchors and a['hands'] and not crowd:"),
("""   M.translation.y=low.y-radius-.151
   M.translation.x=held[0].location.x-.22*size
   M.translation=ps.clear(M.translation,radius,2.05*size,boxes,shot=d['id'],name=name)
   pts[-1]=orig.inverted()@held[0].location""","""   stand=anchors['desk']['Stand_Front']
   stand.location.y=(high.y-low.y)*.5+radius+.155
   stand.location.x=orig.translation.x-desk.location.x
   b.context.view_layer.update()
   M.translation=stand.matrix_world.translation
   if held:M.translation.x=held[0].location.x-.22*size
   M.translation=ps.clear(M.translation,radius,2.05*size,boxes,shot=d['id'],name=name)
   orig=M.copy()
   if held:pts[-1]=orig.inverted()@held[0].location
   elif hero:pts[-1]=orig.inverted()@Vector((desk.location.x-.42,desk.location.y+.36,1.3))"""),
("if a['hug']==None:M.translation=M@shift","""if a['hug']==None:M.translation=M@shift
   if 'wheel' in stands and not a['feet']:
    center=stands['wheel'].location
    pair=[orig@v for v in pts];mid=(pair[0]+pair[1])*.5
    M.translation=Vector((mid.x,center.y-.49,M.translation.z))
    M=Matrix.Translation(M.translation)@Matrix.Scale(size,4)
    pts=sorted(pts,key=lambda p:(orig@p).x,reverse=True)"""),
("   for k,t in zip('LR',pts):","""   if a['hug']==None and 'desk' in stands:
    pts[0]=Vector((.22,.32,1.04))
   for k,t in zip('LR',pts):"""),
("   if a['hug']!=None and name=='June':","""   if a['hug']!=None and name=='June':"""),
("  if a['hug'] is not None:\n   mate","  if a.get('hug') is not None:\n   mate"))
edit('world',("  actor(0 if i!=78 else 2","  if i==78:cam((-1.9,-4.3,2.2),(0,0,1.12),37)\n  actor(0 if i!=78 else 2"),("if i in [42,45]:deck()","if i in [42,45]:deck()\n  if i==45:push((0,2.82,0))"),("  if i in [34,39,38,45","  if i==45:pop()\n  if i in [34,39,38,45"))

