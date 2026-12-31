from PIL import Image,ImageDraw
import json,subprocess as sp,concurrent.futures as cf
from pathlib import Path as P
a=json.load(open('board5.json'))
def sample(j):
 i,u=j;r=a[i]
 n=int((1-u)*r['frames'][0]+u*r['frames'][1])
 sp.run(['node','native.mjs',str(n),str(n+1),'png'],check=True)
 im=Image.open(f'check{n}.png').resize((208,117))
 ImageDraw.Draw(im).text((2,1),f'{i}',fill='yellow',stroke_fill='black',stroke_width=1)
 return im
ids=[9,10,17,18,27,29,30,36,38,39,40,41,59,63,70,71,90,91,97,110,125,115,137,58]
pic=Image.new('RGB',(832,702))
with cf.ThreadPoolExecutor(2) as pool:
 for j,im in enumerate(pool.map(sample,[(i,.74) for i in ids])):pic.paste(im,(208*(j%4),117*(j//4)))
pic.save('new.jpg',quality=92)
