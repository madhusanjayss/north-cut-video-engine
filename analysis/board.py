from pathlib import Path
import json,base64,html
b=json.load(open('../new-chat-4/outputs/Lock3/tide/board.json',encoding='utf8'))
b[-1]['frames'][1]=30030
notes=Path('work/notes.txt').read_text(encoding='utf-8-sig').splitlines()
ref=['15 Dec · 00:14 · Visual explanation','15 Dec · 13:58.8 · Shared space','19 Dec · 00:05.6 · Profile stride','19 Dec · 03:19 · Load-bearing grip','25 Dec · 00:06 · Harbor depth','25 Dec · 09:27.4 · Suspended weight','25 Dec · 16:54 · Hand contact','30 Dec · 00:01 · Ensemble','30 Dec · 03:59 · Body language','30 Dec · 07:23 · Facial acting','30 Dec · 19:17 · Water perspective','30 Dec · 22:40.8 · Cause and effect']
groups=[[1,9,10,17,18,27,28,29,30,31,39,47,48,54,67,76,77,89,90,91,97,98,99,104,117,118,124,125],[11,24,45,68,75,84,86,105,109,135,136],[14,15,21,23,51,58,106,131,133],[22,44,56,87,107,114,115,132,134],[0,3,7,8,12,13,16,26,33,34,50,55,57,62,70,79,80,81,103,112,119,139],[40,41,43,126],[5,19,20,35,37,52,59,60,63,65,73,74,82,96,111,121,130,138],[4,36,71,108,120,137],[25,32,46,49,69,78,85,92,100,110,128],[2,38,42,53,61,64,66,88,93,94,95,101,123,140],[102,113,116,129,141]]
priority={5,21,22,23,24,31,37,42,43,44,47,48,56,69,72,73,84,93,96,99,109,113,114,115,126,127,128,130,131,132,133,134,135,136,137}
def tm(t):return '%02d:%05.2f'%(t//60,t%60)
out=[]
for i,(x,n) in enumerate(zip(b,notes)):
 j=next((z for z,g in enumerate(groups) if i in g),11)
 out.append(dict(id=x['id'],frames_30fps_exclusive_end=x['frames'],time=tm(x['frames'][0]/30),sample=tm((x['start']+x['end'])/2),old_stage=x['stage'],priority='P0' if i in priority else 'P1',voice=x['text'],direction=n,benchmark=ref[j]))
assert len(out)==142 and all(r['id']=='NC%03d'%i for i,r in enumerate(out))
Path('outputs/Lock_R4_Shots.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf8')
def pic(i):return 'data:image/jpeg;base64,'+base64.b64encode(Path('work/p%d.jpg'%i).read_bytes()).decode()
a="""<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>North Cut • Revision 4 review</title><style>body{margin:auto;padding:3vw;background:#101925;color:#edf1fa;font:16px/1.5 system-ui;max-width:1180px}h1{font-size:clamp(30px,4vw,58px);line-height:1;margin:.4em 0;letter-spacing:-.04em}header{position:sticky;top:0;background:#101925f7;padding:12px 0;z-index:2}input,select,button{background:#23354a;color:white;padding:10px;border:1px solid #536577;font:inherit;max-width:92%;border-radius:5px}b,small{color:#ffcb65}article{padding:20px 0;border-top:1px solid #415062;break-inside:avoid}div{display:grid;grid-template-columns:1fr 1fr;gap:16px}img{display:block;width:100%;margin:6px 0}p{max-width:930px}aside{color:#b7c7d9;margin:8px 0}figure{margin:0}h3{margin:0 0 6px} @media(max-width:680px){div{grid-template-columns:1fr}header{position:static}}@media print{header{display:none}body,aside,b,small{background:white;color:black}}</style><b>NORTH CUT &nbsp; / &nbsp; DIRECTOR’S REVIEW</b><h1>One frame per story beat</h1><p>Review the Revision 3 export alongside a technique from the four films. The left image samples the narrated beat. The right image illustrates the suggested staging or drawing technique. A still cannot establish motion. Scrub the source for timing.</p><header><input id=q placeholder="Find Kit, NC043, 04:44 …" aria-label="Search beats"> <select id=sel aria-label="Priority"><option value="">All beats</option><option>P0</option><option>P1</option></select> <button id=reset>Reset</button> &nbsp; <b id=count></b></header><aside>P0 · Fix first &nbsp; / &nbsp; P1 · Complete before delivery &nbsp; / &nbsp; Times are minutes and seconds</aside>"""
for i,r in enumerate(out):
 j=ref.index(r['benchmark'])
 a+=f"""<article data-p="{r['priority']}"><h3><b>{r['id']} &nbsp; {r['time']}</b> – {tm(b[i]['frames'][1]/30)} &nbsp; {r['priority']} · {r['old_stage']}</h3><div><figure><small>Lock_Final · {r['sample']}</small><img loading=lazy alt="Current beat {i}" src="{pic(i)}"></figure><figure><small>{ref[j]}</small><img loading=lazy alt="Reference {j}" src="{pic(142+j)}"></figure></div><aside>{html.escape(r['voice'])}</aside><p><b>R4 &nbsp;</b>{html.escape(r['direction'])}</p></article>"""
a+='''<script>const $=s=>document.querySelector(s),q=$('#q'),s=$('#sel'),rows=[...document.querySelectorAll('article')];function apply(){let n=0;for(let r of rows){r.hidden=!!((s.value&&r.dataset.p!==s.value)||!r.textContent.toLowerCase().includes(q.value.toLowerCase().trim()));if(!r.hidden)n++}$('#count').textContent=n+' / '+rows.length}q.oninput=s.onchange=apply;$('#reset').onclick=()=>{s.value=q.value='';apply()};apply()</script></html>'''
Path('outputs/Lock_R4_Review.html').write_text(a,encoding='utf8')
print(len(priority),len(a),a.count('<article'))

