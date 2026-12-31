from voice import *
import numpy as np, wave,math
fps=30
cuts=[]; subs=[];at=0;vo=[]
def ts(x):
 m,s=divmod(round(x*1000),60000);return f'00:{m:02d}:{s//1000:02d},{s%1000:03d}'
for j,(a,b) in enumerate(zip(groups,groups[1:])):
 file=p/f'cue{j}.json'
 if file.exists():
  cues=json.loads(file.read_text())
  raw=subprocess.check_output(['ffmpeg','-v','error','-i',str(p/f'{j}.wav'),'-ar','24000','-ac','1','-f','s16le','-'])
  vo.append((int(at*24000),np.frombuffer(raw,'<i2')/32768))
 else:
  cues=[];l=0
  for n in range(a,b):
   words=v[n].split();dur=max(1.5,len(words)*.36+.38)
   cues.append(dict(key=str(n+1),start=l,end=l+dur,words=[[x,l+k*dur/len(words),l+(k+1)*dur/len(words)] for k,x in enumerate(words)]));l+=dur
 for c in cues:
  i=int(c['key']);cuts.append([i,round((at+c['start'])*fps)])
  words=c['words'];n=len(words);step=math.ceil(n/math.ceil(n/8))
  for k in range(0,n,step):
   sub=words[k:k+step];subs.append(f'{len(subs)+1}\n{ts(at+sub[0][1])} --> {ts(at+sub[-1][2])}\n'+ ' '.join(z[0] for z in sub))
 at+=(len(raw)/48000 if file.exists() else l)+.27
cuts[0][1]=0;cuts.append([105,round((at+.85)*fps)])
assert len(cuts)==105
Path=pathlib.Path
Path('timeline.json').write_text(json.dumps(cuts))
Path('Marble.srt').write_text('\n\n'.join(subs),encoding='utf8')
print(at)
audio=np.zeros(cuts[-1][1]*800)
for a,vv in vo:audio[a:a+len(vv)]=vv
def wav(name,sig):
 with wave.open(name,'wb') as z:z.setparams((1,2,24000,0,'NONE','NONE'));z.writeframes((np.clip(sig,-.98,.98)*32767).astype('<i2').tobytes())
wav('dialogue.wav',audio);fx=np.zeros_like(audio)
rng=np.random.default_rng(34)
def hit(a,f,g=.13,L=.32):
 t=np.arange(int(L*24000))/24000
 Y=g*np.exp(-6*t/L)*(np.sin(6.283*f*t*(1-.32*t/L))+.18*rng.normal(size=len(t)))
 k=int(a*24000);fx[k:k+len(Y)]+=Y
for (i,a),(_,b) in zip(cuts,cuts[1:]):
 if i in (1,4,6,9,10,11,15,23,25,28,29,30,31,34,40,42,44,45,46,47,48,53,55,58,60,69,71,73,76,79,82,88,89,90,93,94,96,100,103,104):
  hit((a+.45*(b-a))/30,850 if i in (9,53,96,104) else 95 if i in (1,6,29,42,58,73,76,89) else 360)
 for k in range(a,b,120):
  if i in (12,21,59,62,94,95):
   t=np.arange(48000)/24000;fx[k*800:k*800+48000]+=.014*rng.normal(size=len(t))*np.sin(t*math.pi/2)**2
wav('fx.wav',fx);wav('mix.wav',audio+fx)

