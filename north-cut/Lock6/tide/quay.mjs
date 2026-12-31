import {g,box as b,dot as d,path as p,many as m,txt as T} from '../engine/source/art.js'
const D='#101c30',M='#47586a',Y='#e1aa4c',sin=Math.sin
const line=(x,y,a,z,c,w=2)=>p('M'+x+' '+y+'L'+a+' '+z,'none',w,c)
export const grad=(id,a,z)=>'<defs><linearGradient id="'+id+'" x2="0%" y2="100%"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+z+'"/></linearGradient></defs>'
export function steel(x,y,w,h){
return g(x,y,grad('steel5','#506379','#1e3042')+b(0,0,w,h,'url(#steel5)')+m(Math.min(10,Math.ceil(w/71)),j=>g((j*157+4)%w,4,p('M0 0l5 2 2 29 4 -32 9 1 -2 50 -3 -20 -1 12Z','#afced31e',0)))+b(0,0,w,6,'#96a0a5',0,0)+m(Math.ceil(w/65),i=>g(14+65*i,14,d(0,0,4,D,0)+d(-1,-1,2,'#c1c8bf',0)+p('M-2 4l3 '+(18+i*39%70)+' 3 -47Z','#ba754537',0)+line(19,-6,19,h-17,'#12263166'))))}
export function surface(y,t,bright=false,moon=686){
return grad('tide5',bright?'#689599':'#34526b',bright?'#123550':'#06152c')+b(-140,y,1280,655,'url(#tide5)',0,0)+m(88,j=>{
let v=(j*71%89)/88,X=j%3?(j*391%1190)-132:moon+sin(j*11)*102*v
return g(X+sin(j+2*t)*12*v,y+7+320*v*v,p('M-41 0q18 -6 34 -1t42 -1l-17 5 -17 -1Z',j%3?j%2?'#0d273c80':'#a4cad83a':bright?'#ffe1a269':'#c1e4ff70',0),.17+.77*v)})}
export function skyline(t,bright,storm,dusk){
let mx=686,sy=bright?168:91
return grad('air5',bright?'#537897':storm?'#101b29':'#08142b',bright?'#ffd699':dusk?'#d08470':storm?'#526678':'#4f7792')+b(-140,-125,1280,490,'url(#air5)',0,0)+(!storm?d(mx,sy,32,bright?'#ffe5a4':'#d9e8eb',0):'')+m(4,j=>g(90+j*277,82+j%3*42,p('M-230 3Q-120 -2 -94 -23Q-63 -45 -19 -21Q6 -17 43 -29T198 -7L236 4Z',storm?'#172738cc':'#90aabd22',0)))+m(7,j=>g(49+149*j,121+15*sin(j*29),p('M-140 58L-54 21L-21 32L13 9L138 62V168H-140Z','#20395473',0)))+m(26,j=>g(j*47-131,161+(j*97)%84,b(0,0,56,153,'#25374a',1,1)+b(9,-12,22,20,'#25374a',1,0)+m(7,k=>b(7+k%3*15,14+18*Math.floor(k/3),7,9,(j+k)%5?'#3b5163':'#ffcb76',0,0))))+m(5,j=>g(j*222,273,p('M-72 -68Q22 -10 153 -77','none',2,'#101c30')+p('M-11 0V-103H-6V0Z','#192838',0)+p('M-8 -98L-78 41H75Z','#ffd89812',0)+d(-8,-98,3,'#ffe5a6',0)))+m(3,j=>g(81+j*361,302,p('M-21 0L-11 -166H11L21 0Z',M)+m(6,l=>p('M-12 '+(-27*l)+'l24 -26h-24l24 26','none',3))+p('M-54 -159H158V-145H-54Z','#98723f')+p('M-54 -159L0 -201L149 -159M114 -145V-54','none',2)+b(107,-57,15,13,Y)+d(0,-200,4,'#ff644b'),j===1?.62:.93))+p('M-150 285H1120V335H-150Z','#16283c')+m(17,j=>b(j*64,301,42,3,j%4?'#28435b':Y,0,0))+surface(315,t,bright,mx)}
export function berth(){
return p('M-5 221L391 180L1000 389V647H-5Z','#243549')+p('M-6 223L391 180L995 362L998 455Z','#586b79')+m(18,j=>line(18+j*57,220+j*13,391+j*36,183+j*11,'#233c55',2))+line(14,224,975,442,Y,4)+m(9,j=>g(71+104*j,239+j*23,b(-8,0,18,104,D)+b(-11,-6,24,21,Y)+d(0,0,8,M,1,4)))}
export function cabin5(x=120,y=74){
return g(x,y,m(3,j=>b(28+j*93,125,15,210,D))+steel(0,0,261,142)+m(4,j=>b(9+j*62,15,58,87,j===2?'#ffd991':'url(#glass)')+p('M'+(11+j*62)+' 17h31l-19 77h-13Z','#ffffff22',0))+b(-9,-11,279,17,D)+T(130,130,'NORTH CUT',18,'#fff1d6')+p('M5 147L219 306M246 147L39 306','none',7))}

