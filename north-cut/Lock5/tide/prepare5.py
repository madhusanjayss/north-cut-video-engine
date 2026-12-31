import json,pathlib
P=pathlib.Path
a=json.load(open('performance.json'));q=json.load(open('plan5.json',encoding='utf8'))['beats']
plan={v['id']:v for v in q};end=0
cams={'face':(420,191,1.12,'reaction'),'room':(402,255,1.04,'interior'),'map':(480,270,1,'section'),'runner':(413,281,1,'side'),'bell':(552,233,1.06,'detail'),'wire':(479,207,1.09,'detail'),'radio':(630,250,1.08,'insert'),'depth':(551,307,1.03,'waterline'),'key':(565,244,1.08,'detail')}
for j,r in enumerate(a):
 p=plan[r['id']];l,h=p['frames'];assert l==end and h>l and p['voice']==r['text'];end=h
 x,y,k,v=cams.get(r['key'],(480,270,1,'master'))
 if j in [3,4,21,22,24,43,44,69,95,96,130,134,135,136,137,141]:x,y,k,v=480,270,1,'fixed action'
 r.update(work=p,camera=dict(x=x,y=y,scale=k,view=v,subject=p['asset_work'],reason=p['animation_work'],safe=[45,35,915,449],horizon=273))
assert end==30030 and len(a)==142
P('board5.json').write_text(json.dumps(a,indent=1))

