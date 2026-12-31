from pocketsphinx import Decoder
import re,subprocess,json
d=Decoder(loglevel='ERROR')
a=open('pickup.txt',encoding='utf8').read().splitlines()
txt=re.sub("[^a-z' ]"," "," ".join(a).lower().replace("’","'")).split()
for w in txt:
 if not d.lookup_word(w): print(w);d.add_word(w,{'nell\'s':'N EH L Z'}.get(w,'AH'))
d.set_align_text(' '.join(txt))
d.start_utt();d.process_raw(subprocess.check_output('ffmpeg -v error -i pickup.wav -ar 16000 -f s16le -'),False,True);d.end_utt()
v=[[s.word,s.start_frame/100,s.end_frame/100] for s in d.seg() if s.word[0].isalpha()]
json.dump(v,open('aligned.json','w'))
for s in a:
 if s:
  n=len(s.split());print(s[:10],v[0],v[n-1]);v=v[n:]
