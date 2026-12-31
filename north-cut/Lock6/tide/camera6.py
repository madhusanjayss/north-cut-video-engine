from pathlib import Path as P
import json
f=P('cast.mjs')
s=f.read_text().replace('let upper=arm(0)',"""let near=arm(1)
if(o.foreground){o.foreground.push(g(x,y,g(0,sink,near,(flip?-1:1)+' 1'),z));near=''}
let upper=arm(0)""").replace('3*q:0))+arm(1)','3*q:0))+near')
f.write_text(s)
f=P('stage.mjs');s=f.read_text().replace("stage+=P(child?J:S,rx,418,1.22,{","let front=[],lower=e(952.56,1.14)\nstage+=P(child?J:S,rx,418,1.22,{foreground:front,").replace('mix(315,arm+35)','mix(child?315:260+82*lower,arm+35)').replace('g(690,346,H.work_lamp,.91)','g(690,291+82*lower,H.work_lamp,.91)').replace('return h>.83?','stage+=front.join("")\nreturn h>.83?')
f.write_text(s)
# Each line contains ten parent-specific focal points, ordered from NC000.
focus="""500,315 680,330 390,194 624,279 690,272 517,227 480,220 382,295 379,195 473,279
518,251 320,258 491,290 598,297 457,245 351,221 538,238 436,265 365,175 347,229
426,336 500,247 581,320 452,300 481,275 426,203 436,190 438,263 481,253 536,280
425,250 376,215 432,177 512,273 492,265 479,224 514,231 483,261 481,250 481,269
555,240 495,270 425,200 467,237 497,251 494,300 490,250 489,266 488,266 469,251
530,249 548,235 468,317 492,270 512,247 440,246 461,237 492,217 467,237 490,278
476,256 477,251 475,238 488,222 471,251 420,244 436,252 456,219 417,199 438,162
482,245 463,230 497,268 483,251 480,253 429,191 463,262 450,262 495,218 415,224
473,227 495,227 440,277 517,267 447,198 480,213 502,263 517,253 471,174 487,256
448,277 490,254 440,191 444,236 490,207 446,271 433,213 465,257 544,248 496,211
465,213 485,262 448,248 487,281 484,224 485,227 528,259 494,248 461,194 494,276
475,244 442,251 448,215 473,237 466,247 455,247 464,359 476,329 463,289 479,276
480,329 463,226 422,245 485,242 478,284 487,293 464,244 532,271 497,237 478,271
512,233 448,272 488,245 515,299 487,254 485,257 528,244 484,261 492,227 467,224
459,188 477,261"""
a=json.load(open('board5.json'));assert len(focus.split())==len(a)
for i,(r,xy) in enumerate(zip(a,focus.split())):
 x,y=map(int,xy.split(','))
 scale=1.14
 if i in [2,11,18,25,32,35,37,42,49,52,56,61,65,66,68,75,82,84,85,88,92,93,94,100,104,106,108,113,114,121,123,126,129,139,140]:scale=1.33
 if i in [0,1,5,6,7,21,23,24,33,43,45,47,48,58,60,64,74,95,99,128,131,132,133,135,136,137,141]:scale=1.015
 r['camera']={'x':x,'y':y,'scale':scale,'cut':.48 if i in [2,11,15,18,20,25,27,28,32,35,37,38,42,49,52,56,61,65,66,68,69,75,79,82,83,84,85,88,92,93,94,100,104,106,108,113,114,121,123,126,129,134,138,139,140] else 0}
P('board5.json').write_text(json.dumps(a))
f=P('scenes.mjs');s=f.read_text(encoding='utf8').replace('const view=r.camera,scale=view.scale','const view=r.camera,scale=view.cut&&u<view.cut?1:view.scale').replace('head:4*sin(a),e,look:2','head:5*ease((a-.41)/.51),e,look:a<.3?-2:2')
s=s.replace("=>draw(n,x,y,z,act,o.e||'focused',flip,hold,t,o)","""=>draw(n,x,y,z,act,o.e||'focused',flip,hold,t,{wet:n==='nell'&&i>=22&&i<33,...o})""")
s=s.replace("let sky=skyline(t,dawn,storm,dusk)","let sky=g(-[0,110,212,50][Math.floor(i/6)%4],-19,skyline(t,dawn,storm,dusk),1.24)")
s=s.replace("b(20, 68, 293, 245","""m(7,j=>g(28+j*147,0,line(0,0,0,540,'#132433',5)+m(4,k=>d(0,26+k*138,4,'#8296a5',1))))+p('M-18 0H960V24H0Z','#152435')+p('M180 0L346 0L625 540H224Z','#ffcb7620',0)+b(20, 68, 293, 245""")
f.write_text(s,encoding='utf8')

