import subprocess as sp,json,pathlib
P=pathlib.Path
def probe(p):
 return json.loads(sp.check_output(['ffprobe','-v','error','-show_entries','stream=codec_type,width,height,r_frame_rate,nb_frames,duration,sample_rate:chapter=start_time,end_time','-of','json',p]))
report={}
for x in ['Clean','Film','Comparison','Targets','Reuse']:
 f='../../R4_'+x+'.mp4'
 report[x]=probe(f)
 if x in ['Clean','Film']:
  v,a=report[x]['streams'][:2]
  assert (v['nb_frames'],v['width'],v['height'],v['r_frame_rate'],a['sample_rate'])==('30030',1920,1080,'30/1','48000')
  assert len(report[x]['chapters'])==8
 if x=='Film':
  log=sp.run(['ffmpeg','-nostats','-hide_banner','-xerror','-i',f,'-af','ebur128=peak=true','-f','null','NUL'],stderr=sp.PIPE,check=True)
  report[x]['loudness']=log.stderr.decode(errors='ignore').split('Summary:')[-1][:420]
 else:sp.run(['ffmpeg','-v','error','-xerror','-i',f,'-an','-f','null','NUL'],check=True)
 print(x,flush=True)
report['motion']=json.load(open('changes.json'))
P('../../R4_Verification.json').write_text(json.dumps(report,indent=2))
