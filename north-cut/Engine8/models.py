import gpu,world as w
from PIL import Image,ImageDraw,ImageFont
gpu.start(320,340)
out=Image.new('RGB',(1600,1700))
for r,j in enumerate([0,1,2,12,13]):
 for k,ang in enumerate([0,.86,1.55,2.26,3.14159]):
  w.items=[];w.stack=[w.G.mat4(1)];w.group='Study'
  w.actor(j,0,0,0,ang)
  v=gpu.draw(((0,-3.46,1.12),(0,0,.99),39,w.rgb('243647'),(-1.5,-1.3,3),w.items),320,340,0)
  im=Image.frombytes('RGB',(320,340),v)
  if not k:ImageDraw.Draw(im).text((11,9),['Keeper','Nell','Kit','June','Surveyor'][r],fill='#ffcc66',font=ImageFont.truetype('C:/Windows/Fonts/Arialbd.ttf',19))
  out.paste(im,(320*k,340*r))
out.save('review/Turnaround.jpg',quality=94)
out.resize((400,425)).save('models.jpg')
