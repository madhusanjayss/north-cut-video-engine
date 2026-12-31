from gpu import *
from pathlib import Path
import json,wave
cuts=json.load(open('timeline.json'))
start(480,270)
a=Image.new('RGB',(1280,1170))
for (i,k),(_,end) in zip(cuts,cuts[1:]):
 x=Image.frombytes('RGB',(480,270),render(i,.48,(k+.48*(end-k))/30)).transpose(Image.Transpose.FLIP_TOP_BOTTOM)
 a.paste(x.resize((160,90)),((i-1)%8*160,(i-1)//8*90))
a.save('review.jpg',quality=92)
start(1920,1080)
for i in (1,14,38,73,85,93):
 k=cuts[i-1][1];end=cuts[i][1]
 Image.frombytes('RGB',(1920,1080),render(i,.56,(k+.56*(end-k))/30)).transpose(Image.Transpose.FLIP_TOP_BOTTOM).save(f'Proof{i}.jpg',quality=94)
a=np.zeros(120000)
for j,f in enumerate([16,46,76]):
 t=np.arange(11000)/24000;k=f*1200;a[k:k+len(t)]=.4*np.sin(6.283*(140*t-115*t*t))*np.exp(-t*12)/(1+j*.5)
with wave.open('ball.wav','wb') as z:z.setparams((1,2,24000,0,'NONE','NONE'));z.writeframes((a*32767).astype('<i2').tobytes())
