import json,zipfile
from pathlib import Path
o=Path('outputs')
z=zipfile.ZipFile('../new-chat-4/outputs/NorthCut_R6_Source.zip')
e=json.loads(z.read('tide/edit.json'))
p=json.loads((o/'R5_Beat_Plan.json').read_text(encoding='utf8'))['beats']
rows=[]
for a,r in zip(e,p):
 assert a['id']==r['id']
 rows.append(dict(id=a['id'],frames=a['frames'],chapter=a['title'],voice=a['text'],words=a['words'],model_or_rig=r['asset_work'],target_action=r['animation_work']))
assert len(rows)==142 and [i for r in rows for i in range(*r['frames'])]==list(range(30030))
(o/'R7_Board.json').write_text(json.dumps(dict(fps=30,range_rule='Exclusive end. R6 edit.json voice and words. Art and action fields are goals from the prior review. Retain improvements already achieved. Master overrides conflicts.',beats=rows),ensure_ascii=False,indent=1),encoding='utf8')
s=(o/'Earth_Pilot.md').read_text(encoding='utf8')
for a,b in [('Tonight there are eight thousand.', 'Tonight there are eight thousand. Behind you, a little silver cargo crate creaks open. You miss it.'),('Same stadium. Same angle.', 'Same stadium. Same angle.'),('You try a live feed.', 'Imani calls the groundskeeper on the stadium video link. “Stay on the line,” she tells him. You try a live feed.'),('Tap. Tap.','The pod drops one silver coin in the slot. Tap. Tap.'),('The pod taps three times. The machine gives it a second bag.', 'The pod offers two coins this time. Three taps. Two bags drop together.'),('One minute left.', 'Fifty seconds left.'),('Twelve seconds.\n\nA groundskeeper answers','The groundskeeper answers'),('three enormous white lines form three sides of a box','three bright white lines form three sides of a box two metres across'),('The first bucket touches the water.', 'Twelve seconds. A thin sheet of seawater lifts toward the first bucket.'),('The whole Pacific falls back into the Pacific.', 'The Pacific settles back into place.'),('Replace “three enormous white lines” with “three bright white lines” in the recording. ','')]:s=s.replace(a,b)
(o/'Earth_Pilot.md').write_text(s,encoding='utf8')
with zipfile.ZipFile(o/'Blender_Director_Kit.zip','w',zipfile.ZIP_DEFLATED) as out:
 for n in ['Blender_R7_Master.md','R7_Board.json','Earth_Pilot.md','psychological-video-editing.zip']:out.write(o/n,n)
with zipfile.ZipFile(o/'Blender_Director_Kit.zip') as out:print(out.testzip(),out.namelist())
