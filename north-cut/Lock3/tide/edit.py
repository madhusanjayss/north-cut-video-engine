from pathlib import Path
import subprocess as sp, json, wave, math, random, array, struct
from bisect import bisect
rate=24000
titles=['The wire','Ten on the roof','The long way in','The green basket','Below the landing','The second tunnel','Low water','Off duty']
timeline=[]
audio=bytearray()
def mark(t):
 ms=round(t*1000)
 return f'00:{ms//60000:02}:{ms//1000%60:02},{ms%1000:03}'
subs=[]
for i in range(8):
 path=Path(f'cue{i}.json')
 if not path.exists():break
 rows=json.loads(path.read_text())
 raw=sp.check_output(['ffmpeg','-v','error','-i',str(i)+'.wav','-af','atempo=0.93','-ar',str(rate),'-ac','1','-f','s16le','-'])
 end=len(raw)//2
 scale=end/rate/(float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(i)+'.wav'])))
 first=0
 for n,r in enumerate(rows):
  last=round(rate*scale*(rows[n+1]['start']+r['end'])/2) if n+1<len(rows) else end
  r['chapter']=i;r['title']=titles[i]
  r['begin']=len(audio)/(2*rate)
  if n==0:audio+=bytes(2*int(rate*1.45))
  offset=(len(audio)//2-first)/rate
  clip=array.array('h',raw[first*2:last*2])
  for q in range(min(165,len(clip)//2)):
   clip[q]=int(clip[q]*q/165);clip[-1-q]=int(clip[-1-q]*q/165)
  audio+=clip.tobytes()
  gap=1.65 if n==len(rows)-1 else .54 if last-first>rate*4 else .36
  audio+=bytes(2*int(rate*gap))
  r['end']=len(audio)/(2*rate)
  first=last
  r['words']=[[w,offset+a*scale,offset+b*scale] for w,a,b in r['words']]
  r['start']=r['words'][0][1]
  group=[];r['groups']=[]
  for j,w in enumerate(r['words']):
   group.append(w)
   if len(group)==5 or w[0].endswith(('.',',','?','!')) or j==len(r['words'])-1:
    r['groups'].append(group)
    subs.append(str(len(subs)+1)+'\n'+mark(group[0][1])+' --> '+mark(group[-1][2])+'\n'+' '.join(v[0] for v in group)+'\n')
    group=[]
  timeline.append(r)
def save(name,pcm):
 with wave.open(name,'wb') as f:
  f.setparams((1,2,rate,0,'NONE','not compressed'));f.writeframes(pcm)
save('dialogue.wav',audio)
Path('timeline.json').write_text(json.dumps(timeline,indent=1))
Path('North_Cut.srt').write_text('\n'.join(subs))
print(len(timeline),len(audio)/(2*rate),len(subs),flush=True)
random.seed(184)
fx=array.array('h',bytes(len(audio)))
def hit(start,freq,volume,decay,noise=.05):
 pos=int(start*rate)
 for j in range(min(len(fx)-pos,int(rate*decay*4))):
  t=j/rate
  amp=min(1,t*500)*math.exp(-t/decay)
  fx[pos+j]=max(-31000,min(31000,int(fx[pos+j]+volume*amp*(math.sin(6.283185*freq*t)+noise*random.uniform(-1,1)))))
for n,r in enumerate(timeline):
 k=r['key'];t=r['start']
 if k=='bell':
  for dt in (.15,.61,1.4):
   for freq,vol in [(627,1800),(1270,600),(1811,320)]:hit(t+dt,freq,vol,.52)
 elif k in ['gate','door','lever','box','key','battery']:
  for dt in [0,.13,.32]:hit(t+dt,85,2200,.09,.85)
 elif k in ['radio','wire']:hit(t,1670,630,.22,2)
 elif k in ['boat','depth','wide','crowd']:hit(t,49,900,1.1,.1)
 elif k in ['runner','ladder','tunnel']:
  for j in range(5):hit(t+j*.34,119,1200,.065,1)
save('effects.wav',fx.tobytes())
