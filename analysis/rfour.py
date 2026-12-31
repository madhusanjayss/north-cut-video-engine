from rev import *
from pathlib import Path
f.append(f[4].replace('North_Cut_Revised','R4_Film'))
b=json.load(open('../new-chat-4/outputs/Lock4/tide/performance.json',encoding='utf8'))
cs=[c for r in b for c in r['children']]
def mid(c):return sum(c['frames'])/60
def cache(c):
 a=frame((6,mid(c),480))
 a.save('work/'+c['id']+'.jpg',quality=89)
if __name__=='__main__':
 for start in range(0,len(cs),60):
  part=cs[start:start+60]
  a=Image.new('RGB',(1080,1360))
  with concurrent.futures.ThreadPoolExecutor(4) as e:list(e.map(cache,part))
  for j,c in enumerate(part):
   x=j%5*216;y=j//5*136
   a.paste(Image.open('work/'+c['id']+'.jpg').resize((216,121)),(x,y));ImageDraw.Draw(a).text((x,y+121),c['id']+' %02d:%04.1f'%(mid(c)//60,mid(c)%60))
  a.save('work/view%d.jpg'%start,quality=91)
