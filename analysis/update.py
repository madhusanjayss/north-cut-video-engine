import json,zipfile,shutil,csv
from pathlib import Path
o=Path('outputs')
def save(name,s): (o/name).write_text(s,encoding='utf8')
with zipfile.ZipFile(o/'North_Cut_R5_Kit.zip') as z:old=z.read('R5_Master_Prompt.md').decode('utf-8-sig')
old=old[old.index('Rebuild North Cut'):].replace('original dialogue timing','revised voice windows').replace('Keep original narration timing. Mark the voice relationship ambiguity around NC105, NC109 and NC122 for editorial review.','Implement the documented pickups for the relationship and bell code.').replace('Do not silently rewrite recorded dialogue.','Log the chosen voice takes.')
save('R5_Master_Prompt.md',Path('work/director.md').read_text(encoding='utf8')+'\n'+old)
b=json.loads((o/'R5_Beat_Plan.json').read_text(encoding='utf8'))['beats']
vo={0:'Somebody just rang the bell at the bottom of your stairs.',1:'That landing’s sixteen feet underwater. It’s three in the morning. You’re alone on watch.',2:'Two more rings. Then three.',3:'A thousand dead stand on the ferry pier.',4:'They all turn toward your window.',5:'The alarm’s dead. You cut the wire. Yesterday.',6:'So who’s down there?',7:'Day one. You take the worst job in the city.',98:'There’s a handle just inside the tunnel, past the last steel door. A rod runs to the stair bell. No electricity needed.',99:'Nell’s brother tells you the signal. “Two rings. Wait. Then three. That means we’re at your door.”',105:'June has food. Nell’s brother has both lamps. The upper tunnel’s dry.',109:'Nell’s brother leads them through six steel partitions. One by one, they close the doors behind them.',122:'An hour later, the stair bell rings. Twice. A pause. Then three. The signal.',140:'You tell him yes. He asks you to come get it. You ask why.',141:'“It’s been going in circles for twenty minutes. And it’s bringing half the city with it.”'}
groups=[
(6,'A','What made the sound?','dark stair to warm booth','ring and deliberate silence'),
(14,'B','Where can danger enter?','wide harbor to tactile details','ferry noise leads its appearance'),
(25,'B','Can Nell get across?','fast travel to still reaction','impact then water then breath'),
(33,'C','What limits survival?','pantry to wet gate','use real switch and water sounds'),
(48,'C','Can the boat wait and what will rescue cost?','drifting wide to eye-level insert','let hull contact decay into the shoe question'),
(61,'D/G','Can the canteen answer?','crowd movement to still handwriting','wheel squeal stops with heads'),
(71,'D','Can they supply each other?','small paper to repeated crossings','match on pulley rhythm'),
(79,'A/E','Why does Nell hesitate?','heavy delivery to silent face','stop trolley sound and hold'),
(88,'D/F','Can they reconnect after the storm?','storm wide to small tool','let signal loss create contrast'),
(97,'E','What happened nine years ago?','cold section to close reaction','carry the greeting into silence'),
(102,'A','How does the signal reach the booth?','hidden passage to visible striker','one demonstration strike then quiet code'),
(110,'F','Can the group stay safe?','tightening doors and shrinking light','build knocks then remove voice'),
(120,'F','What will low water reveal?','empty pane to crowded landing','wind and submerged movement'),
(125,'A/F','Who is at the hatch?','opening angle reversed','match the original signal exactly'),
(133,'G','How can the sound move?','stationary bell to moving wake','separate fixed and traveling bell by perspective'),
(136,'E/D','Will Nell act in time?','tight control to shared embrace','latch then quiet breathing'),
(141,'B/G','What became of the boat?','warm interior to expanding aerial','radio hesitation then wake tail')]
rows=[];script=['# North Cut • R5 performance script','', 'Source windows guide the first assembly. PICKUP replaces R4 dialogue. KEEP retains it. Record NC000–006 continuously. Read only the dialogue. Use the master prompt for pauses and picture cues.','']
for i,r in enumerate(b):
 end,loop,q,contrast,sound=next(g for g in groups if i<=g[0])
 x,y=r['frames'];line=vo.get(i,r['voice'])
 script.extend([f"**{r['id']} · {r['time']} · {'PICKUP' if i in vo else 'KEEP'}**",'',line,''])
 rows.append(dict(id=r['id'],frames=[x,y],voice=line,replace_voice=i in vo,loop=loop,viewer_question=q,sequence_contrast=contrast,sequence_sound=sound,asset_work=r['asset_work'],picture=r['animation_work']))
for i,fix in {1:'Show the sixteen-foot stair section first, then reverse into the booth.',2:'Wake before the first pair. Hold the face for the pause and triple.',4:'Start the reach at 25.40 after revealing the threatened booth.',5:'Stop short. Reveal severed wire at 28.43. Let yesterday land alone.',6:'Hold the dark stair. Match to intact wiring on day one.',98:'Locate the dry-side handle beyond the last partition. Trace the rod to the stair bell.',99:'Return to the radio conversation and show the agreed two, pause, three with fingers.',122:'Reprise the exact opening rhythm. Match to the tunnel-side handle.',141:'Leave a real pause, show one section of wake, then the orbit, then the crowd.'}.items():rows[i]['picture']=fix
assert [k for r in rows for k in range(*r['frames'])]==list(range(30030))
save('R5_Voice_Script.md','\n'.join(script))
save('R5_Edit_Overlay.json',json.dumps(dict(fps=30,frames='R4 half-open source windows. Re-conform after recording.',beats=rows),indent=2,ensure_ascii=False))
shutil.copyfile('work/full.csv',o/'R4_Clean_Scan.csv')
with zipfile.ZipFile(o/'R5_Psychological_Editing_Kit.zip','w',zipfile.ZIP_DEFLATED) as z:
 for f in ['R5_Master_Prompt.md','R5_Beat_Plan.json','R5_Edit_Overlay.json','R5_Voice_Script.md','R4_Clean_Scan.csv','R4_Motion_Review.html']:z.write(o/f,f)
with zipfile.ZipFile(o/'R5_Psychological_Editing_Kit.zip') as z: assert z.testzip()==None
print(len(rows),len(vo),len(old))
