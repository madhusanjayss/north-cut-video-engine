from pathlib import Path as P
f=P('stage.mjs')
s=f.read_text(encoding='utf-8-sig').replace('m(t<996.7?0:28','m(28').replace('return surface(0,t,true)+p(\'M0 0H960V62','let top=surface(0,t,true)+p(\'M0 0H960V62').replace('*180/PI+90)}','''*180/PI+90)
let [bx,by]=point(theta)
return t<996.36?g(480-2.7*bx,270-2.7*by,top,2.7):top}''')
s=s.replace('if(i===141&&',"""if(i===99){
let pulse=[683.06,683.47,684.8,685.21,685.62].reduce((v,t0)=>v+Math.max(0,1-Math.abs(t-t0)*4),0)
return roomWall+P(N,327,524,1.51,{view:'profile',e:'listening',head:-9*pulse,look:3})+steel(492,360,511,210)+g(706,302,H.lock_radio,1.66)+d(645,257,5+5*pulse,Y)}
if(i===58){
let h=e(r.begin,4.48),x=105+677*h,y=67+41*h
return sky+berth()+L(0,52,960,113,D,7)+g(x,y,d(0,0,16,Y)+L(0,7,0,45,M,6)+b(-44,38,88,54,'#4c9776',8)+b(-46,36,92,9,R))+m(21,j=>drowned(j,146+j*32+sin(j)*21,281+5*j+17*cos(5*j),.46+.018*j,e(r.begin+.17*j,.71)))}
if(i===141&&""")
f.write_text(s,encoding='utf8')

