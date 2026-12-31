from s import *
import base64,html
pairs=[
('Open on the problem',4,1,0,1,'Replace the title hold with a view down the submerged stairs. Borrow the crane shot’s clear relationship between a tiny operator and a huge threat.'),
('Give the lock real depth',4,60,2,6,'Use a near quay, a readable midground lock and receding lights. Keep the geography consistent when moving into profile.'),
('Build adult silhouettes',4,110,3,239,'Separate shoulders, waist, elbows, knees and boots. Turn the body toward the other person. Preserve the operator’s own identity.'),
('Break up the crowd',4,85,1,5.6,'Vary skulls, profiles, clothes, heights, spacing and gait. Overlap bodies in depth and leave a clear leading edge.'),
('Run across the gap',4,135,1,6,'Give Nell a profile sprint, a planted launch and a forward arc. Frame both ledges and keep room above her head.'),
('Show what bears the weight',4,286.8,2,567.4,'The basket obscures the passengers. Cut closer so we see Kit grip the rim, absorb the pull and redirect the line. Study the hanging figure’s grip and bent legs.'),
('Draw the clue',4,410,0,159,'Horizontal rules cannot establish a backwards G. Put the actual writing on the slip. Use one concise drawn annotation only if needed.'),
('Put the object in the hand',4,659.6,3,1360.8,'Nell’s palm is empty. Establish the cup before the voice, then show fingers release and the cup hit the floor. The reference lets us see the switch change state.'),
('Make the mechanism legible',4,685,1,117,'Separate the mechanical rod from the severed electric alarm. Use a section view with moving parts and a shared axis.'),
('Show the snag',4,785,2,570.4,'A standing pose next to a ladder reads as climbing. Show cloth pinched over a rung, then dangling feet. Use an insert like the fingers at the door.'),
('Stage the reunion',4,960,0,838.8,'Kit and June occupy the same horizontal strip. Put them on different steps, turn their bodies and resolve into a contact pose.'),
('Finish on the consequence',4,997,3,1157,'Pull back high enough to see the looping wake and the following crowd. Keep the boat legible against the water.')]
def pic(it):
 i,t,w=it
 buf=io.BytesIO();frame(it).save(buf,'JPEG',quality=89)
 return '<figure><img src="data:image/jpeg;base64,'+base64.b64encode(buf.getvalue()).decode()+'"><figcaption>'+['15 DEC / Crane','19 DEC / Train','25 DEC / Bridge','30 DEC / Island','North Cut'][i]+' &nbsp; %02d:%05.2f'%(t//60,t%60)+'</figcaption></figure>'
a="""<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>North Cut | Frame review</title><style>body{background:#0e1826;color:#f3f5fb;font:17px/1.5 system-ui;margin:5% auto;padding:0 4%;max-width:1200px}section{border-top:1px solid #455568;padding:16px 0 32px;break-inside:avoid}h1{font-size:clamp(34px,5vw,66px);margin:0;letter-spacing:-.04em}b,figcaption{color:#ffc854;font-weight:700;font-size:14px}div{display:grid;grid-template-columns:1fr 1fr;gap:12px}img{width:100%}figure{margin:0}p{max-width:850px;color:#cfdae9}h2{margin:6px 0 16px}@media(max-width:650px){div{display:block}}@media print{body,p{color:black;background:white}}</style><b>ANIMATION REVIEW &nbsp; / &nbsp; 12 SHOT PAIRS</b><h1>North Cut</h1><p>Current cut on the left, reference on the right. Compare the staging technique across different story situations. Times refer to the supplied files. These frames are for review only.</p>"""
with concurrent.futures.ThreadPoolExecutor(4) as ex:
 pics=list(ex.map(pic,[(i,t,640) for _,i1,t1,i2,t2,_ in pairs for i,t in [(i1,t1),(i2,t2)]]))
for j,(title,*_,note) in enumerate(pairs):
 a+=f'<section><h2><b>{j+1:02} &nbsp;</b>{title}</h2><div>'+''.join(pics[2*j:2*j+2])+'</div><p>'+note+'</p></section>'
open('outputs/Frame_Review.html','w',encoding='utf8').write(a+'</html>')
