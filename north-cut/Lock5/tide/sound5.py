import json,subprocess as sp,numpy as np,wave,pathlib as pl,sys
P=pl.Path
a=json.load(open('board5.json'))
def run(s):sp.run(['ffmpeg','-y','-v','error']+s.split(),check=True)
def tm(t):
 h=round(t*100)
 return f'0:{h//6000:02}:{h//100%60:02}.{h%100:02}'
meta=';FFMETADATA1\n'
ass="""[Script Info]
PlayResX: 1920
PlayResY: 1080
ScriptType: v4.00+
[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding
Style: Base,Arial,86,&H00FFFFFF,&H00FFFFFF,&H00130D08,&H70000000,-1,0,0,0,100,100,0,0,1,5,3,2,70,70,68,1
[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
"""
for r in a:
 for group in r['groups']:
  best=max(group,key=lambda w:len(w[0])+10*w[0].isdigit())
  words=' '.join((r'{\c&H50CDFF&}'+w[0]+r'{\r}' if w==best else w[0]) for w in group)
  ass+=f"Dialogue: 0,{tm(group[0][1])},{tm(group[-1][2])},Base,,0,0,0,,{words}\n"
for i in range(8):
 q=[r for r in a if r['chapter']==i]
 meta+=f"[CHAPTER]\nTIMEBASE=1/1000\nSTART={round(q[0]['begin']*1000)}\nEND={round(q[-1]['end']*1000)}\ntitle={q[0]['title']}\n"
P('chapters.txt').write_text(meta)
P('captions.ass').write_text(ass,encoding='utf8')
sr=24000
fx=np.zeros(sr*1001,dtype='float32')
rng=np.random.default_rng(74)
def hit(t,hz,amp,decay,noise=.03):
 k=round(t*sr);x=np.arange(round(decay*5*sr))/sr
 fx[k:k+len(x)]+=amp*np.exp(-x/decay)*(np.sin(6.283*hz*x)+.29*np.sin(6.283*hz*2.16*x)+noise*rng.normal(size=len(x)))
for t in [0.16,13.35,13.83,16,16.47,17,840,840.48,842.65,843.12,843.65,884,887,682.36]:hit(t,323,.089,.51)
for t in [876,916.5,918.82,921.48,927,936]:hit(t,791,.074,.34)
for t in [658.54,658.83,659.12,659.5]:hit(t,461,.048/(1+(t-658.54)*4),.048,.73)
for t in [134,134.33,134.65,136,138.35,123,124,546,551,943.7,950]:hit(t,88,.063,.11,.66)
for t in [118.7,122.27,137.25,151.4,152.25,153.11,154.03,286,287.55,288.35,290.85,292.44,684.4,731,732.9,736,736.4,738,738.42,746,747,788,791.4,911.1,914,915.95,949,950.43]:
 hit(t,99 if t>290 else 622,.066,.14,.68)
for r in a:
 if r['key']=='radio':hit(r['start'],1164,.019,.17,1.4)
 if r['key']=='boat':hit(r['start'],52,.046,.94)
with wave.open('contact.wav','wb') as f:
 f.setparams((1,2,sr,0,'NONE',''));f.writeframes((fx*32767).astype('<i2').tobytes())
run('-f lavfi -i anoisesrc=color=pink:amplitude=0.028:sample_rate=24000:duration=1001:seed=82 -af lowpass=f=550 air.wav')
run('-i dialogue.wav -i contact.wav -i air.wav -filter_complex [0:a]acompressor=threshold=0.11:ratio=2.5:attack=10:release=150[v];[v][1:a][2:a]amix=inputs=3:normalize=0,loudnorm=I=-13:TP=-1.65:LRA=3,volume=3dB,alimiter=limit=0.81:attack=5:release=65:level=false:latency=true -ar 48000 mix.wav')
if 'sound' in sys.argv:quit()
