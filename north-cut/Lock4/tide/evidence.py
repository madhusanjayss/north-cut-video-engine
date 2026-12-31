from batch import *
import html,csv
a=json.load(open('performance.json'))
rows=[]
for r in a:
 for c in r['children']:
  start,end=c['frames']
  assert end>start and (not rows or rows[-1][3]==start)
  rows.append((r['id'],c['id'],start,end,(start+end-1)//2,r['brief']['priority'],c['cue'],r['brief']['benchmark'],c['direction']))
assert rows[-1][3]==30030
tests_by_name=['A','B','C','D1','D2','E','F']
with open('audit.csv','w',encoding='utf-8-sig',newline='') as fp:
 w=csv.writer(fp);w.writerow(['Parent','Shot','Start','End exclusive','Evidence','Priority','Cue','Reference','Requested direction','Test','Status'])
 body='<meta charset=utf-8><style>body{background:#111e2b;color:white;font:16px Arial;margin:4%}article{display:flex;gap:20px;padding:1em;border-bottom:1px solid #506272}b{color:#ffce62}img{width:420px;object-fit:contain}input{padding:10px;width:400px;position:sticky;top:10px}</style><h1>North Cut • Revision 4</h1><p>Frame coverage is automatic. The requested direction is shown for comparison. Each entry remains open for visual acceptance.</p><input placeholder="Filter by cue, ID or benchmark" oninput="for(let a of document.querySelectorAll(\'article\'))a.style.display=a.textContent.toLowerCase().includes(this.value.toLowerCase())?\'flex\':\'none\'">'
 for j,row in enumerate(rows):
  id,child,x,y,f,priority,cue,bench,direction=row
  test=next(('Motion sample '+tests_by_name[k] for k,(l,h) in enumerate(tests) if l*30<=f<h*30),'Frame continuity')
  w.writerow([*row,test,'Frame range checked / visual acceptance open'])
  body+=f'<article><img loading=lazy src="evidence/{j+1}.jpg"><div><b>{child} • {priority} • {x}–{y-1} • still {f}</b><h3>{html.escape(cue)}</h3>{html.escape(direction)}<p>{bench} / {test}</p></div></article>'
P('audit.html').write_text(body,encoding='utf8')
print(len(rows),flush=True)
if 'plan' in sys.argv:quit()
P('evidence').mkdir(exist_ok=True)
def tree(q):return q[0] if len(q)==1 else '('+tree(q[:len(q)//2])+'+'+tree(q[len(q)//2:])+')'
expr='+'.join('eq(n\\,'+str(c[4])+')' for c in rows)
expr=tree(expr.split('+'))
sp.run(['ffmpeg','-v','error','-xerror','-y','-i','../../R4_Film.mp4','-vf','select='+expr+',scale=640:360','-fps_mode','vfr','-q:v','3','evidence/%d.jpg','-map','0:a','-af','ebur128=peak=true','-f','null','NUL'],check=True)
assert len(list(P('evidence').glob('*.jpg')))==len(rows)

