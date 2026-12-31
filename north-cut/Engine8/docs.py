import json,world as w,csv,subprocess as sp
from pathlib import Path as F
with open('Localize.csv','w',encoding='utf-8-sig',newline='') as f:
 c=csv.writer(f);c.writerow(['Key','English','Translation'])
 c.writerow(['Title','You Have 60 Days to Survive Above a Flooded Lock',''])
 c.writerow(['Thumbnail','60 DAYS',''])
 c.writerow(['Description','You hear a bell at the bottom of the stairs. The landing is underwater, and you cut the wire yesterday.',''])
 for r in w.board:c.writerow([r['id'],r['voice'],''])
 for line in F('audio/Edit.srt').read_text(encoding='utf8').strip().split('\n\n'):
  a,b,*rest=line.splitlines();c.writerow(['SRT '+a,' '.join(rest),''])
 for j,word in enumerate(['CANTEEN','FOOD','16 FT','6 FT','MIN','DAY','POWER','DAYS','MEALS','OPEN THE DOOR','UNDERWATER','FLOODED','SERVICE','EXIT','WHAT DO YOU NEED?','SEND BACK EMPTY','STILL PACKING','TRIPS','CANNOT LEAVE','12 OF US','LOCKED','PSI','LIGHT']):c.writerow(['Prop '+str(j),word,''])
shots=[]
for j,r in enumerate(w.board):
 a,b=r['frames'];last=None
 for n in range(a,b,5):
  eye,target,lens,*_=w.build(n);key=(*eye,*target,lens)
  if last==None or sum((x-y)**2 for x,y in zip(last,key))>2:
   if last!=None:shots[-1]['end']=n
   shots.append(dict(parent=r['id'],start=n,end=b,eye=eye,target=target,lens_vertical_degrees=lens,cue=r['voice'],intent=r['target_action']))
  last=key
F('shots.json').write_text(json.dumps(shots,indent=1))
print(len(shots))
F('STYLE.md').write_text("""# North Cut | harbor look development

All dimensions in the mesh choreography use meter-like units. Adult height is approximately 2.02 units including hair. The face ellipsoid measures 0.552 units vertically. This is about 3.7 face heights, shorter in proportion than the requested 4.5–5 starting target. Kit is scaled by 0.765. Turnaround.jpg shows five directions for five principals. Upper-left cool light and localized orange light make the facing side readable. The uniform dark hair caps and simplified material highlights remain a limitation.

Primary costume swatches are cobalt #1769D0, orange #F47726, green #17816E and plum #893B74. Steel #506784, shadows #152238 and signal yellow #FFB941 separate structures from hazards. The 3D font is generated using the Blender built-in font. The sign's final G is deliberately mirrored.

Tutorial samples at 05:47, 09:15, 10:06, 11:43, 11:58 and 12:13 informed pose testing and the warmer palette. Prior direct observations of the crane scale and gear, train pursuit and hand, bridge suspension and overhead, and island control and reaction informed the geographical cutaways, the pier and the signal. No tutorial footage or paid asset package is part of the film.

The first question is who can ring a bell below water. The trolley teaches the sound rule. Nell tests a stationary bell before the drifting boat exploits the same rule. The hatch, family reunions and boat complete the callbacks. The narrator carries the story, with no procedural lip synchronization.
""",encoding='utf8')
