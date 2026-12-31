import re,json,sys,subprocess as sp,os,wave
from pathlib import Path
from pocketsphinx import Decoder
for i in range(8):
 path=Path(f'{i}.wav')
 if not path.exists() or Path(f'cue{i}.json').exists():continue
 d=Decoder(lm=None,beam=1e-100,wbeam=1e-100,bestpath=False,loglevel='ERROR')
 rows=[r.split('|',1) for r in Path(f'{i}.txt').read_text('utf-8-sig').splitlines() if '|' in r]
 words=' '.join(p for k,p in rows).split()
 tokens=[re.sub("[^a-z']",'',w.lower()) for w in words]
 for w,t in zip(words,tokens):
  if not d.lookup_word(t):
   phones=' '.join(d.lookup_word(q) or 'AH' for q in re.sub("[^a-z'-]",'',w.lower()).split('-'))
   d.add_word(t,phones,True)
 pcm=sp.check_output(['ffmpeg','-v','error','-i',str(path),'-ar','16000','-ac','1','-f','s16le','-'])
 d.set_align_text(' '.join(tokens));d.start_utt();d.process_raw(pcm,False,True);d.end_utt()
 times=[(x.start_frame/100,x.end_frame/100+.01) for x in d.seg() if not x.word.startswith('<')]
 print(i,len(words),len(times),len(pcm)/32000,flush=True)
 if len(times)!=len(words):continue
 out=[];j=0
 for k,p in rows:
  n=len(p.split())
  out.append(dict(key=k,text=p,start=times[j][0],end=times[j+n-1][1],words=[[words[l],*times[l]] for l in range(j,j+n)]))
  j+=n
 Path(f'cue{i}.json').write_text(json.dumps(out))

