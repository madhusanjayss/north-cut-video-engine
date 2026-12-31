import world as w, gpu
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path as F
from math import pi
F('poster').mkdir(exist_ok=True)
gpu.start(1920,1080)
def start():
 w.items=[];w.stack=[w.G.mat4(1)];w.group='Thumbnail'
def picture(cam,look,fog,light):
 return Image.frombytes('RGB',(1920,1080),gpu.draw((cam,look,35,w.rgb(fog),light,w.items),1920,1080,0))
start();w.skyline();w.water(-1.42);w.cabin(-3,0,2.12);w.stairs()
w.box(5.1,1,.56,6,2,.24,w.M)
for j in range(13):
 w.actor(j,2.44+(j%7)*.74,1.24-(j//7)*1.13,.69,-1.1+.73*(j%3),.84,dead=True)
back=picture((2,-12,4.4),(0,0,2.31),'132440',(-3,-1,3.2))
back.save('poster/Harbor.png')
start()
w.push((.25,0,-.31));w.rod((1.4,0,-.8),(.44,0,.05),.22,w.B)
w.orb((.38,0,.11),(.27,.21,.21),w.D)
for k in range(4):w.rod((.28,-.11,.13+.063*k),(.05,-.11,.14+.068*k),.048,w.D)
w.pop()
for l in [-1,1]:
 w.rod((l*2,0,.17*l),(l*.31,0,.17*l),.095,w.R)
 for j in range(6):w.rod((l*.31,0,.17*l),(l*(.052+.008*j),-.02*j,.11*l+.033*j),.019,'ffb55f')
im=picture((0,-2.4,.5),(0,0,.32),'00ff00',(-1,-1,2))
import numpy as np
a=np.array(im);alpha=Image.fromarray(np.where((a[:,:,1]>240)&(a[:,:,0]<20),0,255).astype('uint8'));im.putalpha(alpha);im.save('poster/Glove.png');back.paste(im,mask=alpha)
title=Image.new('RGBA',back.size);d=ImageDraw.Draw(title)
d.text((1910,27),'60 DAYS',anchor='ra',font=ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',187),stroke_width=11,stroke_fill='#0d1726',fill='#ffcf49')
title.save('poster/Type.png');back.paste(title,mask=title);back.save('delivery/Thumbnail.jpg',quality=94);back.resize((480,270)).save('cover.jpg')


