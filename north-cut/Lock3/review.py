import subprocess as sp,pathlib
from PIL import Image
sheet=Image.new('RGB',(960,540))
for j,f in enumerate(sorted((pathlib.Path.home()/'.gemini/antigravity/scratch/LegitExplainer_Videos').glob('*.mp4'))):
 for k,(t,n) in enumerate([[(1,22),(221,1),(838,4)],[(4,5),(117,1),(199,1)],[(1,22),(391,1),(567,4),(1014,1)],[(1,22),(443,1),(1157,1),(1360,4)]][j]):
  z=sp.check_output(['ffmpeg','-v','error','-ss',str(t),'-i',f,'-t',str(n),'-an','-vf','scale=240:135','-pix_fmt','rgb24','-f','rawvideo','-'])
  sheet.paste(Image.frombytes('RGB',(240,135),z[len(z)//97200//2*97200:]),(240*k,135*j))
sheet.save('../../work/revGuide.jpg')
