import json,pathlib
P=pathlib.Path
a=json.load(open('timeline.json'))
special={35:"roof",43:"catch",47:"case",60:"note",61:"note",90:"section",91:"section",97:"section",98:"link",99:"link",114:"snag",115:"snag",134:"zero",135:"hug",136:"hug",137:"group",141:"end",0:'stairs',1:'stairs',2:'listen',3:'turn',4:'turn',5:'switch',21:'leap',22:'bumper',95:'drop',96:'drop',130:'mount',131:'lure'}
for i,r in enumerate(a):
 r.update(id=f'NC{i:03}',stage=special.get(i,r['key']+'-base'),frames=[round(r[k]*30) for k in ['begin','end']],camera='locked' if i in special else 'coverage',stamp={7:1,33:4,54:6,71:14,76:18,80:23,103:24,111:30,112:38,119:59,124:60}.get(i))
P('board.json').write_text(json.dumps(a,indent=1))
s=P('revised.mjs').read_text('utf-8-sig').replace('timeline.json','board.json')
s="import {draw,names,hand} from './people.mjs'\n"+s[:s.index('    let seed =')]+"return draw(name,x,y,z,act,e,flip,held,t,{head:4*sin(a),e,look:2})}\n"+s[s.index('  let glow ='):]
s=s[:s.index('  let zed =')]+"let zed=(x,y,z,j)=>draw(names[j%24],x,y,z*.46,'walk','',false,'',t+j,{dead:true,tilt:11+j%19})\n"+s[s.index('  let sea ='):]
s=s[:s.index('  let h = r.groups')]+P('direction.txt').read_text('utf-8-sig')+"""
if(r.stamp&&a<2.6)s+=b(47,38,148,44,Y,5)+T(121,69,'DAY '+r.stamp,27,D)
return svg(grade(s))}
let [lo,hi,step]=process.argv.slice(2).map(Number)
for(let [i,r] of rows.entries()){
let f=Math.max(r.frames[0],lo),end=Math.min(hi,r.frames[1])
f=Math.ceil(f/step)*step;while(f<end){
let n=step;let pic=new Resvg(frame(r,i,f/30),{fitTo:{mode:'width',value:1920},font:{loadSystemFonts:false,fontFiles:['C:/Windows/Fonts/trebucbd.ttf']}}).render()
let png=pic.pixels
for(let j=0;j<1;j++)if(!process.stdout.write(png))await once(process.stdout,'drain')
f+=n}}
"""
P('render.mjs').write_text(s.replace("if (k == 'day') s += tag(663, 159, 'DAY ' + day, 237)",''))




