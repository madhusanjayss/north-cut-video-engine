from PIL import Image,ImageDraw
from pathlib import Path
p=Path('facial_qa')
im=Image.new('RGB',(1100,374),'#111623');draw=ImageDraw.Draw(im)
for j,key in enumerate('NEUTRAL WORRIED PANICKED ANGRY RELIEVED HAPPY SAD SUSPICIOUS DETERMINED EXHAUSTED'.split()):
 x=j%5*220;y=j//5*187;im.paste(Image.open(p/(key+'.png')).resize((220,165)),(x,y));draw.text((x+10,y+168),key)
im.save(p/'Expressions.jpg',quality=95)
