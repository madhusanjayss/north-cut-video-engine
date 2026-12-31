import subprocess as sp,json
from PIL import Image
import io
a=json.load(open('board5.json'))
out=Image.new('RGB',(800,5*112))
for j,t in enumerate([1,6,10,24,27.9,29,34,39,390,678,683,894,898,913,948,956,992,994,997,1000]):
 r=next(r for r in a if r['frames'][0]<=t*30<r['frames'][1])
 from pathlib import Path
 p=Path('takes/'+r['id']+'.mp4')
 if not p.exists():p=Path('../../Lock5/tide')/p
 im=Image.open(io.BytesIO(sp.check_output(['ffmpeg','-v','error','-ss',str(t-r['frames'][0]/30),'-i',p,'-frames:v','1','-vf','scale=200:112','-f','image2pipe','-vcodec','png','-'])))
 out.paste(im,(j%4*200,j//4*112))
out.save('sheet.jpg',quality=92)
