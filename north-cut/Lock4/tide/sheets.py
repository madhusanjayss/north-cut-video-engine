from batch import *
from PIL import Image,ImageDraw
sheet=Image.new('RGB',(1000,6*132))
for j,t in enumerate([23,30,135.93,138.8,147,153,282,286.55,288,291,297,658.3,659.8,682.35,777,785,791,877,885,912,916,921,925,947,956,960,962,965,942,968]):
 lo=next(x for x,y in parts if x<=t<y)
 if not P(f'take{lo}.mp4').exists():continue
 raw=sp.check_output(f'ffmpeg -v error -ss {t-lo} -i take{lo}.mp4 -frames:v 1 -vf scale=200:112 -f rawvideo -pix_fmt rgb24 -'.split())
 x=j%5*200;y=j//5*132
 sheet.paste(Image.frombytes('RGB',(200,112),raw),(x,y))
 ImageDraw.Draw(sheet).text((x+2,y+112),str(round(t*30)),fill='white')
sheet.save('../../../work/m44.jpg',quality=92)
