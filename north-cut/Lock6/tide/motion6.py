from pathlib import Path
import subprocess as sp,csv,numpy as np,sys,json
ref=sorted((Path.home()/'.gemini/antigravity/scratch/LegitExplainer_Videos').glob('2026*.mp4'))
windows=[(0,838),(1,5),(2,567),(3,1360),(0,221),(1,117),(2,6),(3,443)]
scenes=[(22,3,1360),(134,1,5),(150,2,567),(285,2,1014),(386,3,443),(658,3,1360),(676,0,221),(789,2,567),(919,1,5),(946,1,199),(955,3,443),(959,3,443),(965,0,838),(996,3,1157)]
def sample(path,t):
 data=sp.check_output(['ffmpeg','-loglevel','error','-threads','2','-ss',str(t),'-i',path,'-vf','scale=320:180,format=gray','-frames:v','91','-f','rawvideo','-'])
 im=np.frombuffer(data,'uint8').reshape(-1,180,320)
 diff=np.abs(np.diff(im[:,:144].astype('int16'),axis=0))
 return len(diff),sum((diff>10).mean(axis=(1,2))>.005)
with open('motion.csv','w',newline='') as f:
 w=csv.writer(f);w.writerow(['Source','Start second','Pairs','Changed pairs'])
 for i,t in sorted(set(windows+[(i,r) for _,i,r in scenes])):
  w.writerow([ref[i].name[:8],t,*sample(ref[i],t)])
 for label in ['Edit','R6']:
  for t,i,r in scenes:
   if label=='R6' and 'early' in sys.argv:continue
   w.writerow([label,t,*sample('../../NorthCut_'+label+'_Clean.mp4',t)])

