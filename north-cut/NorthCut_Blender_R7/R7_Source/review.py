from pathlib import Path as F
import subprocess as sp,numpy as np,world,json,csv
from PIL import Image,ImageDraw,ImageFont
out=F('review');out.mkdir(exist_ok=True)
font=ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',15)
sm=ImageFont.truetype('C:/Windows/Fonts/arial.ttf',14)
records=[];chapters=list(dict.fromkeys(r['chapter'] for r in world.board))
for ci,title in enumerate(chapters):
 rows=[r for r in world.board if r['chapter']==title]
 page=Image.new('RGB',(1080,263*len(rows)+65),'#0d1826')
 d=ImageDraw.Draw(page);d.text((19,16),f'R7    /    {ci+1:02}     {title}',font=ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',25),fill='#f8c560')
 for j,r in enumerate(rows):
  lo,hi=r['frames'];y=63+j*263
  v=np.frombuffer(sp.check_output(f"ffmpeg -v error -threads 2 -i draft/{r['id']}.mp4 -vf scale=352:198 -pix_fmt rgb24 -f rawvideo -".split()),np.uint8).reshape(-1,198,352,3)
  assert len(v)==hi-lo
  change=(np.abs(np.diff(v[:,:158,::2,0].astype('int16'),axis=0))>10).mean(axis=(1,2))
  vals=[round((len(v)-1)*u) for u in [.15,.52,.85]]
  for k,n in enumerate(vals):
   page.paste(Image.fromarray(v[n]),(8+k*356,y))
   d.text((14+356*k,y+6),str(lo+n),font=font,fill='white',stroke_width=2,stroke_fill='#121f31')
  d.text((12,y+201),f"{r['id']}    {lo//1800:02}:{lo//30%60:02}     {r['model_or_rig'][:102]}",font=font,fill='#ffca64')
  d.text((12,y+223),r['voice'][:151],font=sm,fill='#f2f3ff')
  records.append([r['id'],lo,hi,len(v),int((change>.005).sum()),int((v.mean(axis=(1,2,3))<3).sum()),r['voice']])
 page.save(out/f'Chapter_{ci+1:02}.jpg',quality=91)
with open(out/'Draft.csv','w',newline='',encoding='utf-8-sig') as f:
 w=csv.writer(f);w.writerow(['Beat','Start','End exclusive','Decoded','Moving pairs red channel threshold','Near black','Cue']);w.writerows(records)
print(len(records),sum(x[3] for x in records),sum(x[5] for x in records))
