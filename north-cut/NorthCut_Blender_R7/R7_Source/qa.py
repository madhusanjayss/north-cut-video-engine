from pathlib import Path as F
import subprocess as sp,json,csv,sys,time,hashlib
board=json.load(open('R7_Board.json',encoding='utf8'))['beats']
edit=json.load(open('audio/edit.json'))
assert len(board)==142 and all(a['frames'][1]==b['frames'][0] for a,b in zip(board,board[1:]))
notes={'text_discrepancies':[a['id'] for a,b in zip(board,edit) if a['voice']!=b['text']]}
def probe(p):return json.loads(sp.check_output(['ffprobe','-v','error','-show_entries','stream=codec_type,width,height,avg_frame_rate,nb_frames,sample_rate,duration:chapter=start_time','-of','json',p]))
for n in ['Ball','opening','draft','Reuse','main','NorthCut_R7']:
 p='delivery/'+n+'.mp4'
 if 'wait' in sys.argv:
  for _ in range(460):
   if F(p).exists() and not sp.run(['ffprobe','-v','error',p],stderr=sp.DEVNULL).returncode:break
   time.sleep(4)
 info=probe(p)
 if n in ['main','NorthCut_R7','draft']:
  pts=sorted(map(int,sp.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','packet=pts','-of','csv=p=0',p]).split()))
  info['uniform']=len(pts)==30030 and all(i*pts[1]==t for i,t in enumerate(pts))
  assert info['uniform'] and len(info['chapters'])==8
  info['sha256']=hashlib.sha256(F(p).read_bytes()).hexdigest()
 log=sp.run(['ffmpeg','-nostats','-hide_banner','-xerror','-i',p,'-af','ebur128=peak=true','-f','null','NUL'],capture_output=True,check=True)
 info['decode']=log.stderr.decode(errors='replace').split('Summary:')[-1][-600:];notes[n]=info
 F('review/QA.json').write_text(json.dumps(notes,indent=2))
 print(n,flush=True)
manifest=[json.load(open('main/'+r['id']+'.json')) for r in board]
assert len({r['key'] for r in manifest})==1
F('review/manifest.json').write_text(json.dumps(manifest,indent=1))
