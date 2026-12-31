from pathlib import Path as P
import json,csv,subprocess as sp,html,sys,time
from PIL import Image,ImageDraw
import numpy as np
a=json.load(open('edit.json'));staging=json.load(open('board5.json'))
def images(file,r):
 t=r['frames'][0]/30
 args=['ffmpeg','-v','error','-threads','2','-ss',str(t),'-i',str(file),'-frames:v',str(r['frames'][1]-r['frames'][0]),'-vf','scale=224:126','-pix_fmt','rgb24','-f','rawvideo','-']
 return np.frombuffer(sp.check_output(args),np.uint8).reshape(-1,126,224,3)
if not P('still').is_dir():P('still').mkdir()
def inspect(r):
 id=r['id'];lo,hi=r['frames']
 src=images('../../NorthCut_Edit_Clean.mp4',r)
 dst=images('../../NorthCut_R6_Clean.mp4',r)
 assert len(src)==len(dst)==hi-lo
 mask=(np.abs(src.astype('int16')-dst)>14).any(axis=3)
 framechange=mask.mean(axis=(1,2))
 movement=(np.abs(np.diff(dst[:,:101].astype('int16'),axis=0)).max(axis=-1)>10).mean(axis=(1,2))
 samples=[int((hi-lo)*u) for u in [.15,.5,.85]]
 sheet=Image.new('RGB',(672,252))
 for j,col in enumerate(samples):
  for k,ims in enumerate([src,dst]):
   im=Image.fromarray(ims[col]);ImageDraw.Draw(im).text((5,3),str(lo+col),fill='#ffe082',stroke_fill='black',stroke_width=1)
   sheet.paste(im,(224*j,126*k))
 sheet.save('still/'+id+'.jpg',quality=89)
 return [id,lo,hi,'yes' if int(id[2:]) not in {0,1,5,6,7,58,99,128,141} else 'prior edit',round(np.mean(framechange)*100,2),int((movement>.005).sum()),len(movement),int((dst.mean(axis=(1,2,3))<4).sum()),r['text']]
if 'wait' in sys.argv:
 while not P('../../NorthCut_R6_Film.mp4').exists():time.sleep(8)
with open('beats6.csv','w',newline='',encoding='utf-8-sig') as f:
 w=csv.writer(f);w.writerow(['ID','Start','End exclusive','Part of 133','Mean changed area % vs Edit RGB threshold 14','Changed pairs RGB','All internal pairs','Near-black frames','Cue'])
 doc="""<!doctype html><meta charset=utf-8><title>North Cut • Motion review</title><style>body{background:#0c1620;color:#efefef;font:17px system-ui;max-width:900px;margin:auto}header{position:sticky;top:0;background:#0c1620;padding:12px}input{padding:7px}img{width:100%}a{color:#f5be50}section{border-top:1px solid #547888;padding:14px}small{color:#a7bac4}</style><h1>North Cut / R6</h1><header>Previous edit above · R6 below · 15%, 50%, 85% of each beat &nbsp; <input placeholder="Find cue or ID" oninput="document.querySelectorAll('section').forEach(s=>s.hidden=!s.textContent.toLowerCase().includes(this.value.toLowerCase()))"></header>"""
 for r in a:
  row=inspect(r);w.writerow(row);f.flush()
  id,lo,hi=row[:3]
  doc+=f'<section><a href="NorthCut_R6_Film.mp4#t={lo/30:.3f},{hi/30:.3f}">{id} · {lo//1800:02}:{lo//30%60:02}</a> — {html.escape(r["text"])}<p><img loading="lazy" src="still/{id}.jpg"></p><small>Frames {lo}–{hi-1} · {row[4]}% mean changed area · {row[5]}/{row[6]} moving pairs. Measurements indicate image differences only.</small></section>'
P('review6.html').write_text(doc,encoding='utf8')
import base64
for r in a:
 img='still/'+r['id']+'.jpg'
 doc=doc.replace(img,'data:image/jpeg;base64,'+base64.b64encode(P(img).read_bytes()).decode())
P('../../NorthCut_R6_Review.html').write_text(doc,encoding='utf8')

