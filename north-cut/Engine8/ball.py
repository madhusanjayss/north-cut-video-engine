import numpy as np,wave,subprocess as sp
a=np.zeros(240000);r=np.random.default_rng(340)
for j,k in enumerate([14,34,48,58,64,68]):
 t=np.arange(7100)/48000
 a[k*2400:k*2400+7100]+=.69*(.71**j)*np.exp(-t*37)*(np.sin(6.283*(116-158*t)*t)+.14*r.normal(size=len(t))*np.exp(-72*t))
with wave.open('bounce.wav','wb') as f:f.setparams((1,2,48000,0,'NONE',''));f.writeframes((a*29000).astype('<i2').tobytes())
sp.run('ffmpeg -v error -y -framerate 20 -start_number 1 -i ball/%04d.png -i bounce.wav -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -c:a aac delivery/Ball.mp4'.split(),check=True)
