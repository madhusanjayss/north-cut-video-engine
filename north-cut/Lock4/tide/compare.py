from batch import *
from PIL import Image, ImageDraw, ImageFont
import numpy as np
files=sorted((P.home()/'.gemini/antigravity/scratch/LegitExplainer_Videos').glob('*.mp4'))
def frames(p,t):
 raw=sp.check_output(['ffmpeg','-threads','2','-v','error','-ss',str(t),'-i',str(p),'-frames:v','91','-an','-vf','scale=320:180:flags=area','-pix_fmt','gray','-f','rawvideo','-'])
 x=np.frombuffer(raw,np.uint8).reshape(-1,180,320)[:,:144].astype(float)
 return int(((abs(np.diff(x,axis=0))>10).mean(axis=(1,2))>.005).sum())
def still(p,t):
 raw=sp.check_output(['ffmpeg','-threads','2','-v','error','-ss',str(t),'-i',str(p),'-frames:v','1','-vf','scale=384:216','-pix_fmt','rgb24','-f','rawvideo','-'])
 return Image.frombytes('RGB',(384,216),raw)
font=ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',16)
out=P('review');out.mkdir(exist_ok=True)
marks=[[22,25,30,33],[134.74,135.96,137.2,140,147,154],[282,286,287,288,291,297],[655,657.98,658.54,660.6],[676,680,682.36,684],[777,783,789,791.4,792.1],[876,886,895,911,913,916,920,923,945,955,960,962,966]]
before='../../Lock_Final.mp4'
res=[]
for j,t in enumerate([838,5,567,1360]):res.append((files[j].stem[:8],t,frames(files[j],t)))
for j,(l,h) in enumerate(tests):
 label=['A','B','C','D1','D2','E','F'][j]
 ref=['Island 22:40','Train 00:04 / Bridge 09:27','Island 07:23','Island 03:59','Train 01:57','Bridge 09:27','Island 19:17 / Crane 13:58'][j]
 s=Image.new('RGB',(1152,48+256*((len(marks[j])+2)//3)),'#101d2a')
 dr=ImageDraw.Draw(s);dr.text((12,13),f'R4   /   Test {label}      Reference cue    {ref}',font=font,fill='#fbc856')
 for k,at in enumerate(marks[j]):
  f=round(at*30);x=k%3*384;y=k//3*256+48
  s.paste(still(f'test{j}.mp4',(f-l*30)/30),(x,y))
  dr.text((x+10,y+222),f'{f:05}    {int(at//60):02}:{at%60:05.2f}',font=font,fill='white')
 s.save(out/(label+'.jpg'),quality=94)
 sp.run(['ffmpeg','-v','error','-y','-ss',str(l),'-i',before,'-t',str(h-l),'-c:v','libx264','-preset','ultrafast','-threads','2','-crf','18','-c:a','aac',out/(label+'-R3.mp4')],check=True)
 for at in [22,134,285,658,919,959]:
  if l<=at<h:res.append(('R3',at,frames(before,at)));res.append(('R4',at,frames(f'test{j}.mp4',at-l)))
 print(label,res[-1],flush=True)
P('changes.json').write_text(json.dumps(res,indent=2))
