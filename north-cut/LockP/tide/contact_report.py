import json,csv,math,collections
from pathlib import Path as P
a=json.load(open('board5.json'))
ids=[r['id'] for r in a for f in range(*r['frames'])]
seated={'NC002','NC011','NC037','NC136','NC137'}
out=collections.defaultdict(list)
with open('contacts.csv') as f:
 for v in csv.DictReader(f):
  key=ids[int(v['frame'])]
  xy=[float(v[k]) for k in ('x','y','targetX','targetY')]
  err=math.dist(xy[:2],xy[2:]);assert math.isfinite(err)
  group='explicit palm' if v['socket'].startswith('palm') else 'mixed support' if key in seated else 'standing sole'
  out[(key,group)].append((int(v['frame']),err))
with open('contacts_summary.csv','w',newline='') as f:
 w=csv.writer(f);w.writerow(['Beat','Scope','Samples','First','Last','Peak pixels','Frames over 3px'])
 for (key,group),data in sorted(out.items()):w.writerow([key,group,len(data),min(t for t,e in data),max(t for t,e in data),max(e for t,e in data),len(set(t for t,e in data if e>3))])
for group in ['explicit palm','standing sole','mixed support']:
 data=[row for (k,g),rows in out.items() if g==group for row in rows]
 print(group,len(data),max(x[1] for x in data),len(set(t for t,e in data if e>3)))
