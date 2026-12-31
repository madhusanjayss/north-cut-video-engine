from pathlib import Path
def edit(f,*pairs):
 p=Path(f+'.py');s=p.read_text(encoding='utf-8-sig')
 for a,z in pairs:
  assert a in s,a
  s=s.replace(a,z)
 p.write_text(s,encoding='utf8')
edit('master_rig',('c.pole_angle=math.atan2','c.pole_angle=-math.atan2'),("  shape('Palm'", """  shape('Cuff','oval',(.24*x,-.005,.779),(.1,.097,.069),coat,rig,'Forearm.'+s)
  shape('Elbow','oval',(.24*x,-.06,1.065),(.106,.106,.106),coat,rig,'UpperArm.'+s)
  shape('Palm'"""))
edit('animation_retargeter',("   if key in ('Hips'", """   axis.y*=-1
   if name.startswith('zombie_shamble') and key.startswith(('Thigh','Shin')):
    axis=Vector((0,0,-1)).lerp(axis.normalized(),.61)
   if key in ('Hips'"""),("    orient=Vector((0,0,1))","    d.y*=-1\n    if name.startswith('zombie_shamble'):d=Vector((0,0,1)).lerp(d.normalized(),.49)\n    orient=Vector((0,0,1))"))
edit('world',("   obj('rod',(.91,0,1.07),(.131,.13,.18),R)","""   tin(.91,0,1.07)"""),('def locker():',"""def tin(x,y,z):
 obj('rod',(x,y,z),(.131,.13,.18),R)
 for h in [-.173,.173]:obj('rod',(x,y,z+h),(.136,.136,.014),'b8cbcf')
 obj('rod',(x,y,z),(.133,.132,.071),W)
 obj('rim',(x,y,z+.19),.046,M)
def locker():"""),("if i not in (83,110,139,99,100,92):box(-.018,-.42,z,.16,.13,.27,D,'soft')","if i not in (83,110,139,99,100,92):group='handset';box(-.018,-.42,z,.16,.13,.27,D,'soft');group='Set'"),('if i==128:\n   actor','if i==128:\n   actor'),('def facewheel(x,y,z,r,a=0):','def facewheel(x,y,z,r,a=0,mount=False):\n if mount:rod((x,y+.12,0),(x,y+.12,z),.061,M);rod((x,y+.12,z),(x,y,z),.062,D)'),('facewheel(.51,0,1.97,.36)','facewheel(.51,0,1.97,.36,mount=True)'),("for j in range(10):actor(j+2,-3+j*.61,-1.36","for j in range(10):actor(j+2,-3+j*.61,-.99"),("if j%3:box(x,y,.29,.52,.53,.52,'674531')","if j%3:box(x,y+.31,.29,.52,.53,.52,'674531')"))

