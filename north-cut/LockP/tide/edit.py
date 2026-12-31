from pathlib import Path as P
import json
s=P('stage.mjs').read_text(encoding='utf8')
s=s.replace('if(i===6||i===7&&u<.48)','if(i===5&&t>=28.48)').replace('if(i===0||','if(i===6||i===0||').replace('if(i===0&&t<2.8)','if(i===6||i===0&&t<3.95)').replace('if(i===128&&u>.57)',"""if(i===128&&u<.73){
let h=e(893,.85)
return sky+cabin5(46,100)+L(0,132,960,58,D,9)+g(665,81,d(0,0,62,M)+d(0,0,49,D)+m(6,j=>g(0,0,L(0,0,45,0,Y,6),1,j*60))+d(0,0,13,M)+L(0,12,0,83,M,9)+p('M0 81q0 34 24 7','none',7,Y),1.25)+P(names[2],377,519,1.45,{view:'profile',head:-22*h+34*e(897,.35),look:4,e:'listening'})+steel(0,516,960,90)}
if(i===128)""").replace('if(i===141){',"""if(i===141&&a<2.3)return roomWall+P(K,459,562,1.92,{look:3,head:8,e:'listening'})+steel(0,430,960,133)
if(i===141){""").replace('m(28,j=>drowned(j,86','m(t<996.7?0:28,j=>drowned(j,86')
s=s.replace('if(i===0||','if(i===0||').replace('if(i===6||i===0||','if(i===1&&t>8.9)return roomWall+P(K,391,530,1.68,{head:-9,look:3,e:"listening"})+steel(545,346,480,210)+g(779,304,H.lock_radio,1.24)\nif(i===6||i===0||')
P('stage.mjs').write_text(s,encoding='utf8')
P('direct.mjs').write_text(P('direct.mjs').read_text(encoding='utf8').replace('229+204*ramp(27,3)','229+187*ramp(27,1.08)'),encoding='utf8')

