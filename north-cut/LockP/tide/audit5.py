from production import *
import csv,html
from PIL import Image,ImageDraw
import collections
log=collections.defaultdict(list)
for r in csv.DictReader(open('contacts_summary.csv')):log[r['Beat']].append(r)
P('frames5').mkdir(exist_ok=True)
def frame(src,n,scale):
 data=sp.check_output(f'ffmpeg -threads 1 -v error -ss {n/30:.7f} -i {src} -frames:v 1 -vf scale={scale}:{scale*9//16} -pix_fmt rgb24 -f rawvideo -'.split())
 return Image.frombytes('RGB',(scale,scale*9//16),data)
page='<meta charset=utf-8><style>body{background:#112032;color:white;font:16px Arial;margin:4%}article{display:flex;gap:16px;padding:14px;border-bottom:1px solid #536677}img{width:450px;object-fit:contain}b{color:#ffc65a}input{position:sticky;top:8px;padding:14px;width:360px}</style><h1>North Cut / R5 review</h1><p>Direction is the requested action. Range and sample checks are technical. Artistic acceptance remains open.</p><input placeholder="Filter by ID or direction" oninput="for(let x of document.querySelectorAll(\'article\'))x.style.display=x.textContent.toLowerCase().includes(this.value.toLowerCase())?\'flex\':\'none\'">'
sheet=Image.new('RGB',(1200,4*200),'#182336')
boats=[34,36,37,43,45,113,129,130,131,132,133,141]
with open('review5.csv','w',newline='',encoding='utf-8-sig') as fp:
 w=csv.writer(fp);w.writerow(['Beat','Time','First','End exclusive','Sample','Requested asset','Requested direction','Anchor logs','Review'])
 for i,(l,h,id,pr) in enumerate(parts):
  assert P(f'takes/{id}.stamp').read_text()==version
  src=f'takes/{id}.mp4'
  n=(h-l)//2
  im=frame(src,n,640);im.save('frames5/'+id+'.jpg',quality=90)
  if i in boats:
   j=boats.index(i);x=j%3*400;y=j//3*200
   sheet.paste(im.resize((352,198)),(x,y));ImageDraw.Draw(sheet).text((x+4,y+6),id,fill='yellow')
  q=a[i]['work'];info=' / '.join(x['Scope']+' '+x['Samples'] for x in log[id]) or 'No explicit anchor log'
  status='Timed render and still checked automatically. Visual review open.'
  w.writerow([id,q['time'],l,h,n+l,q['asset_work'],q['animation_work'],info,status])
  page+=f'<article><img loading=lazy src="frames5/{id}.jpg"><div><b>{id} • {q["time"]} • F{l+n}</b><h3>{html.escape(q["voice"])}</h3>{html.escape(q["animation_work"])}<p>{info}</p></div></article>'
P('review5.html').write_text(page,encoding='utf8')
sheet.save('../../R5_Boat.jpg',quality=93)
