import subprocess as sp
from PIL import Image,ImageDraw
from pathlib import Path
times=[22.9,32,66,92,135.97,152,249,286.24,301,461,524,537,573,750,787,893,913,922,946,956,960,966,981,998]
im=Image.new('RGB',(1120,6*157))
for j,t in enumerate(times):
 f=round(t*30)
 sp.run(['node','native.mjs',str(f),str(f+1),'png'],check=True)
 p=Path('check%d.png'%f);im.paste(Image.open(p).resize((280,157)),(j%4*280,j//4*157));p.unlink()
im.save('../../../work/look5.jpg',quality=93)
