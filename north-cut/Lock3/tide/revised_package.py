from pathlib import Path as P
import json,zipfile
a=json.load(open('timeline.json'))
with open('../../North_Cut_Revised_Story.md','w',encoding='utf8') as f:
 print('# North Cut — 60 Days at a Flooded Lock',file=f)
 for j,x in enumerate(a):
  t=round(x['begin'])
  if not j or x['chapter']!=a[j-1]['chapter']: print(f"\n## {t//60:02}:{t%60:02}  {x['title']}\n",file=f)
  print(x['text']+'\n',file=f)
r=P.cwd().parent
dest='../../North_Cut_Revised_Project.zip'
with zipfile.ZipFile(dest,'w',8,compresslevel=2) as z:
 for x in r.rglob('*'):
  if not x.is_file() or x.relative_to(r).parts[0] not in ['assets','engine','invasionscript','ivs.js','tide','presets','world','package.json','package-lock.json']:continue
  if x.suffix in ['.mp4','.pyc'] or x.name in ['voice.py','reel.txt','add.txt','align.py','join.txt','chapter.ffmeta'] or x.stem.isdigit() and x.suffix=='.json':continue
  z.write(x,x.relative_to(r))
assert zipfile.ZipFile(dest).testzip() is None
print('Archive verified')

