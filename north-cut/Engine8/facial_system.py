from pathlib import Path
import random,json,subprocess,wave,math,shutil
import numpy as np
names='brow_inner_up brow_inner_down brow_outer_up brow_outer_down brow_squeeze blink_L blink_R eye_wide eye_squint eye_look_x eye_look_y mouth_smile mouth_frown mouth_open mouth_o mouth_wide mouth_tense mouth_smirk'.split()
vis=['viseme_'+v for v in 'ABCDEFGHX']
presets=dict(NEUTRAL={},WORRIED=dict(brow_inner_up=.85,brow_squeeze=.6,mouth_frown=.51,eye_wide=.33),PANICKED=dict(brow_inner_up=1,brow_outer_up=1,eye_wide=1,mouth_open=.95,mouth_tense=1),ANGRY=dict(brow_inner_down=1,brow_squeeze=1,eye_squint=.49,mouth_tense=1,mouth_frown=.81),RELIEVED=dict(brow_inner_up=.45,eye_squint=.43,mouth_smile=.71),HAPPY=dict(brow_outer_up=.51,eye_squint=.6,mouth_smile=1,mouth_open=.26),SAD=dict(brow_inner_up=.98,brow_outer_down=.46,eye_squint=.44,mouth_frown=1),SUSPICIOUS=dict(brow_outer_up=.78,eye_squint=.43),DETERMINED=dict(brow_inner_down=.34,mouth_tense=.91),EXHAUSTED=dict(eye_squint=.89,mouth_open=.24))
def bones(add):
 for k,x in [('L',.094),('R',-.094)]:
  for n,z in [('Brow',1.811),('Eye',1.73),('Corner',1.62)]:
   xx=x if n!='Corner' else x*.34
   add(n+'.'+k,(xx,.25,z),(xx,.28,z),'Head')
 add('Jaw',(0,.25,1.62),(0,.28,1.62),'Head')
def driver(r,p,attr,index,expr,keys):
 d=p.driver_add(attr,index).driver
 for j,name in enumerate(keys.split()):
  v=d.variables.new();v.name='x'+str(j);v.targets[0].id=r;v.targets[0].data_path='["'+name+'"]'
 d.expression=expr
def attach(r,shape):
 for key in names+vis+['asym','energy','nod']:r[key]=0.
 for k,x in [('L',.094),('R',-.094)]:
  side=1 if k=='L' else -1
  for n,z,size in [('Brow',1.811,(.059,.015,.012)),('Eye',1.73,(.027,.018,.051)),('Corner',1.62,(.039,.011,.009))]:
   p=r.pose.bones[n+'.'+k];p.rotation_mode='XYZ'
   shape(n,'oval',(x if n!='Corner' else x*.34,(.232 if n=='Brow' else .245) if n!='Corner' else .24,z),size,'151724',r,p.name)
   if n=='Eye':
    driver(r,p,'scale',2,'max(.07,(1-x0)*(1+.46*x1-.82*x2))','blink_'+k+' eye_wide eye_squint')
    for i in (0,2):driver(r,p,'location',i,'.024*x0','eye_look_x' if not i else 'eye_look_y')
   elif n=='Brow':
    driver(r,p,'location',2,'.032*(x0+x1-x2-x3)+'+str(side*.026)+'*x4','brow_inner_up brow_outer_up brow_inner_down brow_outer_down asym')
    driver(r,p,'rotation_euler',1,str(side*.42)+'*(x0+x1-x2-x3)','brow_inner_up brow_outer_down brow_inner_down brow_outer_up')
    driver(r,p,'location',0,str(-side*.013)+'*x0','brow_squeeze')
   else:
    driver(r,p,'rotation_euler',1,str(-side*.46)+'*(x0-x1+'+str(side)+'*x2)','mouth_smile mouth_frown mouth_smirk')
    driver(r,p,'location',2,'.014*(x0-x1)','mouth_smile mouth_frown')
    driver(r,p,'scale',0,'max(.08,1-.7*(x0+x1+x2))','mouth_o viseme_E viseme_F')
 p=r.pose.bones['Jaw']
 shape('Mouth','oval',(0,.239,1.619),(.061,.015,.049),'3b1826',r,p.name)
 driver(r,p,'scale',2,'max(.09,(1-x0)*(.1+x1+.23*x2+.51*x3+.87*x4+.7*x5+.37*x6+.16*x7+.46*x8+x9))','viseme_A mouth_open viseme_B viseme_C viseme_D viseme_E viseme_F viseme_G viseme_H energy')
 driver(r,p,'scale',0,'max(.27,1+.22*x0-.51*x1-.36*x2-.63*x3+.29*x4-.21*x5)','mouth_wide mouth_o viseme_E viseme_F viseme_C mouth_tense')
 for n,z,col,key in [('Teeth',1.63,'fff1dd','viseme_G'),('Tongue',1.611,'e47779','viseme_H')]:
  o=shape(n,'oval',(0,.257,z),(.041,.006,.013),col,r,'Head');driver(r,o,'scale',2,'.00001+.012*x0',key)
def put(r,k,v,f):
 r[k]=float(v);r.keyframe_insert(data_path='["'+k+'"]',frame=f,group='Face')
def set_expression(character,emotion,intensity=1.,frame_start=1,transition_frames=8):
 r=character;data=presets[emotion];n=min(12,max(6,transition_frames))
 for k in names+['asym']:
  if k.startswith(('blink','eye_look')):continue
  put(r,k,r[k],frame_start);put(r,k,intensity*data.get(k,float(k=='asym' and emotion=='SUSPICIOUS')),frame_start+n)
 for slot in r.animation_data.action.layers[0].strips[0].channelbags:
  for fc in slot.fcurves:
   if fc.data_path.startswith('["'):
    for pt in fc.keyframe_points:pt.interpolation='BEZIER';pt.handle_left_type=pt.handle_right_type='AUTO_CLAMPED'
def life(r,start,end,fps=30,target=None,seed=0):
 rng=random.Random(str(seed)+r.name);t=start+rng.randint(6,round(2.5*fps))
 for k in ['blink_L','blink_R']:put(r,k,0,start)
 while t+6<end:
  for dt,v in [(0,0),(2,1),(3,1),(6,0)]:
   for k in ['blink_L','blink_R']:put(r,k,v,t+dt)
  t+=rng.randint(round(2.5*fps),round(5.5*fps))
 for t in range(start,end,max(1,int(fps*.73))):
  p=target(t) if callable(target) else target
  xy=(0,0)
  if p is not None:
   d=(r.matrix_world@r.pose.bones['Head'].matrix).inverted()@p
   xy=(d.x/max(.4,abs(d.z)),d.y/max(.4,abs(d.z)))
  for k,v in zip(['eye_look_x','eye_look_y'],xy):put(r,k,max(-1,min(1,v+rng.uniform(-.11,.11))),t)
def apply_lipsync(character,audio_path,start_frame,fps):
 r=character;root=Path(__file__).resolve().parent
 exe=next((root/'tools/rhubarb').rglob('rhubarb.exe'),None) or shutil.which('rhubarb')
 with wave.open(str(audio_path)) as f:
  if f.getsampwidth()!=2:raise ValueError('Use PCM16 WAV')
  samples=np.frombuffer(f.readframes(f.getnframes()),'<i2').reshape(-1,f.getnchannels()).astype(float).mean(1)
  hop=round(f.getframerate()/fps)
 cues=[]
 if exe:
  try:cues=json.loads(subprocess.check_output([str(exe),'-f','json',str(audio_path)],stderr=subprocess.DEVNULL))['mouthCues']
  except (subprocess.CalledProcessError,ValueError):pass
 last=start_frame-2
 for c in cues:
  t=max(last+2,start_frame+round(c['start']*fps))
  for key in vis:put(r,key,r[key],t);put(r,key,key=='viseme_'+c['value'],t+2)
  last=t
 for j in range(0,len(samples),hop):
  en=min(1.,np.sqrt(np.mean(samples[j:j+hop]**2))/4800)
  if not cues:put(r,'energy',en,start_frame+j//hop)
  if j//hop%5==0:
   head=r.pose.bones['Head'];head.rotation_mode='XYZ';head.rotation_euler.x=.046*en;head.keyframe_insert('rotation_euler',index=0,frame=start_frame+j//hop,group='Dialogue')
 return len(cues)


