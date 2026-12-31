import bpy as b,sys,os,json
from pathlib import Path
root=Path(__file__).resolve().parents[1];os.chdir(root);sys.path.insert(0,str(root))
import scene_builder as engine,placement_solver as ps,structure
from mathutils import Matrix,Vector
out=root/os.getenv('OUTPUT','qa_renders');out.mkdir(exist_ok=True)
def check(d,s,actors,boxes,ground):
 errors=[];peak=0
 for o in ground:
  if min([ps.bounds(o)[0].z]+[ps.bounds(x)[0].z for x in s.objects if x.get('support_for')==o.name])>0:errors.append(o.name+' ungrounded')
 for r,rad,h in actors:
  for n,v in boxes.items():
   if ps.overlap(r.matrix_world.translation,rad,h,v):errors.append('overlap '+r.name+n)
  curves=r.animation_data.action.layers[0].strips[0].channelbags[0].fcurves
  if not any('blink_L' in fc.data_path and max(k.co.y for k in fc.keyframe_points)>0 for fc in curves) or not any('brow_' in fc.data_path for fc in curves):errors.append('face '+r.name)
  if r['emotion'] in ('NEUTRAL','RELIEVED') and r['brow_inner_down']>.1:errors.append('angry '+r.name)
  for p in r.pose.bones:
   if p.name.startswith(('UpperArm','Forearm','Thigh','Shin')):
    ratio=(p.tail-p.head).length/p.bone.length;peak=max(peak,ratio)
    if ratio>1.02:errors.append('stretch '+p.name)
 for o in s.objects:
  if o.animation_data and o.animation_data.action:
   for layer in o.animation_data.action.layers:
    for strip in layer.strips:
     for bag in strip.channelbags:
      for curve in bag.fcurves:
       if curve.data_path in ('hide_render','hide_viewport') and any(d['span'][0]+1<key.co.x<=d['span'][1] for key in curve.keyframe_points):errors.append('visibility '+o.name)
  if o.hide_render:errors.append('hidden '+o.name)
 def positions(x):return {(str(a['dead'])+str(a['j'])):Matrix(a['matrix']).translation for a in x['agents']}
 for q in d.get('near',[]):
  cut=(Vector(q['eye'])-Vector(d['eye'])).length>.6 or (Vector(q['look'])-Vector(d['look'])).length>.5 or abs(q['fov']-d['fov'])>2
  errors.extend(structure.guard(positions(d),positions(q),cut))
 return dict(frame=d['frame'],id=d['id'],actors=len(actors),obstacles=len(boxes),structures=len(ground),peak=peak,errors=errors)
failed=[]
for idx,arg in enumerate(sys.argv[sys.argv.index('--')+1:]):
 if idx:b.ops.wm.open_mainfile(filepath=str(root/'Library.blend'))
 d=json.loads((root/'inputs'/f'{arg}.json').read_text())
 s,*qa=engine.build(d,int(os.getenv('WIDTH',768)))
 result=check(d,s,*qa);print(result,flush=True)
 stem=out/('%05d'%int(arg))
 stem.with_suffix('.json').write_text(json.dumps(result,indent=2))
 if result['errors']:failed.append(arg)
 if os.getenv('SAVE')==arg:b.ops.wm.save_as_mainfile(filepath=str(stem.with_suffix('.blend')),compress=True)
 if os.getenv('CHECK_ONLY'):continue
 s.render.filepath=str(stem.with_suffix('.png'));b.ops.render.render(write_still=True)
assert not failed,failed
