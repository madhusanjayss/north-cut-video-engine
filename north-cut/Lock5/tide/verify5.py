from production import *
result={}
for f in ['Film','Clean','Comparison','Reuse','Anchors']:
 path='../../R5_'+f+'.mp4'
 q=json.loads(sp.check_output(['ffprobe','-v','error','-show_entries','stream=width,height,r_frame_rate,duration,sample_rate,nb_frames:chapter=start_time,end_time','-of','json',path]))
 if f in ['Film','Clean']:
  v,b=q['streams'][:2]
  assert (v['width'],v['height'],v['nb_frames'],v['r_frame_rate'],b['sample_rate'],len(q['chapters']))==(1920,1080,'30030','30/1','48000',8)
 cmd=['ffmpeg','-hide_banner','-nostats','-xerror','-i',path]
 if f=='Film':cmd+=['-af','ebur128=peak=true']
 a=sp.run(cmd+['-f','null','NUL'],stderr=sp.PIPE,check=True)
 if f=='Film':q['levels']=a.stderr.decode(errors='ignore').split('Summary:')[-1][:380]
 result[f]=q;print(f,flush=True)
P('../../R5_Verification.json').write_text(json.dumps(result,indent=2))
