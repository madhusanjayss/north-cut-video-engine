import json,numpy as np,wave
from pathlib import Path as P
a=json.load(open('board5.json'))
b=json.load(open('R5_Edit_Overlay.json'))['beats']
v=json.load(open('aligned.json'))
def read(f):
 with wave.open(f+'.wav') as w:
  assert w.getframerate()==24000 and w.getnchannels()==1
  return np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)
x=read('dialogue')[:24024000];q=read('pickup')
def lvl(y):return np.percentile(np.abs(y),97)
q*=lvl(x)/lvl(q)
for i,r in enumerate(a):
 assert b[i]['id']==r['id']
 if not b[i]['replace_voice'] and i not in (8,9,10):continue
 words=b[i]['voice'].split();w=v[:len(words)];v=v[len(words):]
 if i in (8,9,10):continue
 if i==3:w[0][1:]=[14.72,14.93]
 l,h=r['frames'];start=l/30
 offset={0:.51,1:.22,2:1.06,3:.36,4:.32,5:.18,6:.54,7:1.1,98:.4,99:.56,105:.16,109:.41,122:.39,140:.24,141:1.68}[i]
 shift=start+offset-w[0][1]
 lo=max(0,round((w[0][1]-.15)*24000));hi=round((w[-1][2]+.19)*24000)
 y=q[lo:hi].copy()
 if i:y[:240]*=np.linspace(0,1,240)
 y[-240:]*=np.linspace(1,0,240)
 k=round(shift*24000)+lo
 assert k>=800*l and k+len(y)<=800*h,(i,k+len(y)-800*h)
 x[l*800:h*800]=0;x[k:k+len(y)]=y
 r['text']=b[i]['voice'];r['words']=[[s,u+shift,z+shift] for s,(_,u,z) in zip(words,w)]
 r['groups']=[];group=[]
 for j,o in enumerate(r['words']):
  group.append(o)
  if o[0][-1] in '.?!' or len(group)>=4 and len(words)-j!=2 or j==len(words)-1:r['groups'].append(group);group=[]
assert not v
x[21707*800:round(723.86*24000)]=0
with wave.open('new.wav','wb') as f:
 f.setparams((1,2,24000,0,'NONE',''));f.writeframes(np.clip(x,-32767,32767).astype('<i2').tobytes())
P('edit.json').write_text(json.dumps(a))
def st(t):
 m=round(t*1000);return f'00:{m//60000:02}:{m//1000%60:02},{m%1000:03}'
P('Edit.srt').write_text(''.join(f"{i+1}\n{st(g[0][1])} --> {st(g[-1][2])}\n"+' '.join(w[0] for w in g)+'\n\n' for i,g in enumerate(g for r in a for g in r['groups'])),encoding='utf8')
s=P('sound5.py').read_text().replace('board5.json','edit.json').replace('dialogue.wav','new.wav').replace('13.35,13.83,16,16.47,17,840,840.48,842.65,843.12,843.65','12.41,12.89,15.06,15.53,16.06,841.7,842.18,844.35,844.82,845.35').replace('682.36','677.63').replace('for r in a:\n if r',"""for i in [57,58,128,130,132]:
 t=a[i]['begin']
 if i==128:t+=6.4
 for j in range(9):
  hit(t+j*.111,543+57*np.sin(j*.51),.018,.093,.45)
for r in a:
 if r""")
s=s.replace('684.4,','').replace('amplitude=0.028','amplitude=0.018').replace('746,747','747.6,749.3')
exec(s)


