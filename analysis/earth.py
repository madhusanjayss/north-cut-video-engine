from pathlib import Path
import re,json,zipfile
o=Path('outputs')
p=o/'Earth_Story.md'
s=p.read_text(encoding='utf8').replace('Eleven minutes earlier','A few minutes earlier').replace('By the time you get the duck out,','You push the duck back up, turn it sideways and ease its wing out. By then,').replace('Six planets roll across a table. One of them has','Six round jars roll across a table. Each holds a planet. One planet has').replace('He sets down six jars.','He lines up the six jars.').replace('one perfect turn of the storm’s outer arm','one curl of cloud brushing the coast').replace('Then your four-second recording ends for the first time since the pilot switched off the loop.','Back in the arcade, the pilot reaches over and switches off the picture.').replace('You press the biggest button. Somewhere over the Pacific, three enormous fingers open.','You press the biggest button. Three enormous metal fingers open above the Pacific.')
p.write_text(s,encoding='utf8')
g="""2|Claw shadow crosses ocean. Smash to chrome grip, then duck wing match. Show empty jar as deadline appears.
4|Overhead left marble and right remote. Thumb depresses. Match three moving jaws to three fingers on icon.
6|Freeze the smile. Hand eclipses frame. Catch with palm recoil. Cut on arcade click.
10|Warm profile. Bea passes tool. Show the flap under load, lift, wrist turn and wing release in one readable insert.
14|Follow rolling coin to window. Reveal dry hulls then gull gaze then track across eye. Hold blink.
17|Trace falling box through open skylight. Bounce prizes, close strap and leave scale question unanswered.
21|Claw feed climbs through geography. Match spiral to radio dial. Keep Dad offscreen.
25|Count six jars, one ring wobble. Seventh lid close-up. Animate one clock bar only.
29|Match the preview hand positions. Repeat release from behind the claw and return to strap.
32|Duck lifts. Stage three pointing fingers and rubbing hand separately. Pilot hides under duck.
35|Slide basket left into cool shadow. Hold still until giant eye passes.
39|Run accelerated seasons inside glass. Match island outline to sleeve embroidery. Drop music and hold.
42|Track marble rolling. Keep two palms carrying while two measure. Let heels tip before landing.
46|Track yellow square to twin. Show small output then dial click and heavy return. One marble throughout.
49|Bea absorbs weight. Mechanic catches her. Cut to pilot taking notes then white stripe.
54|Match photo booth print to brush icon. Duck texture wraps around sphere. Hold proud pilot.
58|Clock reads four minutes. Bea tracks claw between fingers. Motivate blackout by closing grip.
62|Radio voice leads Bea’s reaction. Stop claw when she releases sticks. Reveal rescue boat on returning water.
68|Cloud edge slips past thumb. Trace clockwise direction once. Count four fingers and hold head shake.
72|Record four real seconds from a fixed viewpoint. Project onto duck base. Let viewer catch the first reset.
76|Roll second world into foreground. Pause on boy’s delighted eyes before eighth jar enters.
78|Dry two-shot. Drop score after Bea’s question. Let the mechanic look away.
82|Map pad left and flap right. Rotate tray behind occluding hand. Keep camera axis locked.
86|Hold both planets over four seconds with matched coast shapes. Left jumps back, right progresses. Delay answer.
90|Bea reaches first. Claw takes right world to right chute. Show one tine trapping flap in cross-section.
93|Match bent wing to caught tine. Repeat upward relief using the claw lowering off the flap, yaw sideways, retract.
96|Match sky filling window to dawn. Dad catches duck, attempts flight, duck falls into his open palm.
100|Hold six sealed jars on the live feed. Patch matches ringed world. Three characters draw chairs together.
104|Cut outside to decoy in seventh jar. Let cloud repeat. Pilot taps projection off. Hold duck texture through squeak.""".splitlines()
g=[x.split('|') for x in g]
v=re.findall(r'^(\d+)\. (.+)$',s,re.M)
assert [int(i) for i,t in v]==list(range(1,105))
a=[];start=1
for j,(end,d) in enumerate(g,1):
 e=int(end);a.append(dict(sequence=j,first=start,last=e,direction=d,voice=[dict(id='E'+i,line=t) for i,t in v[start-1:e]]));start=e+1
assert start==105
(o/'Earth_Board.json').write_text(json.dumps(a,indent=2,ensure_ascii=False),encoding='utf8')
with zipfile.ZipFile(o/'Earth_Blender_Kit.zip','w',zipfile.ZIP_DEFLATED) as z:
 for f in ['Earth_Agent_Prompt.md','Earth_Story.md','Earth_Board.json']:z.write(o/f,f)
print(len(a),sum(len(t.split()) for i,t in v))
