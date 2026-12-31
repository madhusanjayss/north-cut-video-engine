from pathlib import Path as P
import json
src=lambda f:P(f).read_text('utf-8-sig')
s=src('people.mjs')
s=s.replace("side=act=='run'||act=='walk'||opt.view=='profile'","side=opt.view?opt.view=='profile':act=='run'||act=='walk'").replace("q=side?sin(t*9):0","clock=opt.phase??(t*(dead?4+j%4:act=='run'?13:7)+j*1.73),q=opt.stride??(act=='walk'||act=='run'?sin(clock):0)").replace('Math.cos(t*9)','Math.cos(clock)').replace('fx=s*17','fx=s*(side?6:nell?26:21)').replace("return limb([[s*14,-105]","if(opt.feet)[fx,fy]=opt.feet[i];return limb([[s*(side?6:14),-105]").replace('s*16+v*19','s*(side?5:18)+v*19+(side?10:0)').replace("b(-13,-12,37,21,ink,8)","p('M-13 -19H8L12 -8Q28 -8 27 8H-13Z',ink)").replace("if(dead||i&&act=='point')","if(!opt.hands&&(dead||i&&act=='point'))").replace('s*39-45','s*51-45').replace('s*27,-174','s*(side?16:32),-174').replace("c,20)+g(hx","c,24)+g(hx,hy-6,b(-12,-6,24,11,nell?'#63493c':ink,3,1))+g(hx").replace("let face=d","let face=d(-28,1,8,skin,2)+d").replace('opt.look||0','opt.look??(side?3:1)')
s=s[:s.index('let jacket=')]+"""let jacket=g(0,0,b(-31,-115,64,30,'#263347',11)+p('M-40 -168Q-40 -189 -9 -191H17Q42 -187 40 -160L34 -122L40 -94Q9 -85 -39 -93L-32 -123Z',c)+p('M-38 -172Q-36 -111 38 -108L40 -94Q8 -86 -39 -94Z','#10182e55',0)+p('M-32 -178Q-6 -157 26 -183L30 -199Q-1 -181 -26 -198Z',j===0||kid?c:ink,2)+p('M4 -172V-95M-30 -132L-15 -121M13 -122L30 -133','none',2)+(j===0?b(11,-157,17,18,'#e6c262',3)+p('M16 -146h8M20 -151v8','none',2):'')+(nell?b(-36,-115,72,7,'#f0d297',2,1):''),(side?.69:.93+(j%6)*.043)+' 1')
"""+s[s.index('return g(x,y,g(0,0,legs'):]
P('rig.mjs').write_text(s)
refs={x['id']:x for x in json.loads(src('shots.json'))}
board=json.loads(src('board.json'))
contacts=[22,26,30,33,134.75,135.96,136.7,137.35,138.5,140,146,149,154,156,282,286,287.4,289.3,293.2,296,657.98,658.54,660.63,682.36,788,791.4,876,884,887,911.2,912,915,918.82,921.48,943.62,944.76,950,954,959,961,963]
last=0
for i,r in enumerate(board):
 ref=refs[r['id']];lo,hi=ref['frames_30fps_exclusive_end'];assert lo==last and hi>lo;last=hi
 r.update(frames=[lo,hi],brief=ref,children=[])
 keys=[lo]+[round(t*30) for t in contacts if lo<round(t*30)<hi]+[hi]
 if len(keys)==2 and hi-lo>144:keys.insert(1, min([round(w[1]*30) for w in r['words']],key=lambda x:abs(x-(lo+hi)/2)))
 for j,(x,y) in enumerate(zip(keys,keys[1:])):
  if y<=x:continue
  r['children'].append(dict(id=r['id']+'-'+str(j+1),parent=r['id'],frames=[x,y],cue=' '.join(w[0] for w in r['words'] if x<=round(w[1]*30)<y),camera=[480,270,1 if i in [3,4,5,21,22,23,24,42,43,44,113,114,115,130,131,132,133,134,135,136,137] else [1,1.048,1.065][j%3]],direction=ref['direction'],status='review required'))
assert last==30030
P('performance.json').write_text(json.dumps(board,indent=1))
s=src('make.py').split("s=P('revised")[1]
s="import pathlib\nP=pathlib.Path\ns=P('revised"+s
s=s.replace('board.json','performance.json').replace('people.mjs','rig.mjs').replace("return svg(grade(s))", """s=direct({s,t,r,i,a,u,sky,water,stairs,gap,P,ghost,boat,rail,roomWall,warehouse,cabin,shaft,engine,dial,tag,ring,cup,tower,ease})
let child=r.children.find(q=>q.frames[0]<=Math.round(t*30)&&Math.round(t*30)<q.frames[1])
let [cx,cy,z]=child.camera
return svg(grade(g(cx*(1-z),cy*(1-z),s,z)).replace('url(#lens)','none'))""").replace('import {draw,names,hand}',"import {direct} from './direct.mjs';import {draw,names,hand}").replace("P('render.mjs')","P('film4.mjs')").replace('let [lo,hi,step]=process.argv.slice(2).map(Number)','let [lo,hi]=process.argv.slice(2).map(Number),step=1').replace("let png=pic.pixels","let png=pic.pixels;if(f%40===0)global.gc?.()")
exec(s)
P('draw4.mjs').write_text(P('film4.mjs').read_text('utf8'),encoding='utf8')
P('film4.mjs').write_text(src('chunks.mjs'),encoding='utf8')
