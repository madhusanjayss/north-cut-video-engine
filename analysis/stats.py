from rev import *
import numpy as np
def stats(item):
 i,t=item
 a=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-threads','3','-ss',str(t),'-i',f[i],'-frames:v','91','-vf','scale=320:180,crop=320:144:0:0,format=gray','-f','rawvideo','-']),np.uint8).reshape(-1,144,320)
 diff=(abs(np.diff(a.astype('i2'),axis=0))>10).mean((1,2))
 return i,t,[int((diff>x).sum()) for x in [.002,.005,.01]]
with concurrent.futures.ThreadPoolExecutor(3) as e:
 for res in e.map(stats,[(0,838),(1,5),(2,567),(3,1360),(5,22),(5,134),(5,285),(5,658),(5,919),(5,959)]):print(res)
