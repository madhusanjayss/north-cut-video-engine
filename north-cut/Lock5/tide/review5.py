from pathlib import Path as P
import json,subprocess as sp,base64,re,io
from PIL import Image,ImageDraw,ImageFont
a=json.load(open('board5.json'))
def frame(src,t,w=336):
 raw=sp.check_output(['ffmpeg','-threads','1','-v','error','-ss',str(t),'-i',src,'-frames:v','1','-vf',f'scale={w}:{w*9//16}','-f','rawvideo','-pix_fmt','rgb24','-'])
 return Image.frombytes('RGB',(w,w*9//16),raw)
if __name__=='__main__':
 v=re.findall('data:image/[^;]+;base64,([A-Za-z0-9+/=]+)',open('../../../work/R5/R4_Motion_Review.html',encoding='utf8').read())[-28:]
 sheet=Image.new('RGB',(1120,7*158))
 for j,k in enumerate(range(14)):
  for n in range(2):
   im=Image.open(io.BytesIO(base64.b64decode(v[j*2+n])));w,h=im.size
   im=im.crop((w//3,h//2,2*w//3,h//2+h//8));im.thumbnail((280,158));sheet.paste(im,(j%2*560+n*280,j//2*158))
 sheet.save('../../../work/ref5.jpg')

