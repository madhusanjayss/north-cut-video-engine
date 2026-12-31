from PIL import Image,ImageDraw
from pathlib import Path
import json
p=Path('qa_renders');files=sorted(p.glob('[0-9]*.png'));im=Image.new('RGB',(960,202*((len(files)+2)//3)),'#121a29');draw=ImageDraw.Draw(im)
for i,f in enumerate(files):
 x=i%3*320;y=i//3*202;t=int(f.stem)//30
 im.paste(Image.open(f).resize((320,180)),(x,y));draw.text((x+6,y+182),'%02d:%02d   f%s   %s'%(t//60,t%60,f.stem,json.loads(f.with_suffix('.json').read_text())['id']))
im.save(p/'sheet.png')
