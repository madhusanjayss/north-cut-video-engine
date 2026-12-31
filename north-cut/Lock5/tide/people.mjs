import {g,box as b,dot as d,path as p,many as m} from '../engine/source/art.js'
export const names='lock_keeper nell kit Mira Sol Leo Rae Cal Bev Tom Gwen Ash june surveyor Jean Gil Ned Pat Lex Lou Em Hal Vic Joy'.split(' ')
const ink='#112038',sin=Math.sin
export function hand(mode='open',skin='#efbd96'){
let h=mode=='grip'?8:mode=='slip'?21:14
return b(-8,-8,16,15,skin,6,2)+m(4,i=>b(-8+i*4,0,4.7,mode=='point'&&i==3?26:h-i,skin,2,1))+g(-9,0,b(-3,-6,6,14,skin,3,1),1,35)}
export function draw(name,x,y,z,act,e,flip,held,t,opt={}){
let j=names.indexOf(name),kid=j==2,nell=j==1,dead=opt.dead,side=act=='run'||act=='walk'||opt.view=='profile',rear=opt.view=='back',c=dead?['#687677','#604753','#415666','#656246'][j%4]:['#2469c9','#ed742e','#4d986e','#41708b','#bd9549','#964a46','#62817d','#817953','#748798','#835469','#7b81a2','#477b69','#844d78','#537477'][j%14],skin=dead?['#889798','#a5ad92','#8696ad'][j%3]:['#fff3db','#cb8d68','#f3bc86','#dbad83','#976752'][j%5],hair=j===13?'#c6c7bd':['#263048','#47293a','#643d32','#261f29'][j%4],q=side?sin(t*9):0,tilt=opt.tilt??(dead?14:act=='run'?11:0),shock=['scared','terrified','shocked','surprised'].includes(e),relief=['happy','relieved','amused'].includes(e)
let limb=(points,col,w)=>p('M'+points.join('L'),'none',w+5,ink)+p('M'+points.join('L'),'none',w,col)
let legs=m(2,i=>{let s=i*2-1,v=s*q,fx=s*17+v*37,fy=-11-27*Math.max(0,s*Math.cos(t*9))*+side+(opt.hang?13*v:0);return limb([[s*14,-105],[s*16+v*19+Math.abs(q)*15,-61],[fx,fy]],'#303b51',21)+g(fx,fy,opt.bare&&i?b(-9,-5,25,13,skin,5):b(-13,-12,37,21,ink,8)+b(-13,5,38,5,'#a8b8b8',2,1),1,v*22)})
let arms=i=>{let s=i*2-1,[hx,hy]=opt.hands?.[i]||[s*39-45*q*s+(i&&held?20:0),i&&held?-150:dead?-165:i&&act=='point'?-164:-100-28*Math.abs(q)]
if(dead||i&&act=='point')[hx,hy]=[77+s*12,-162+s*13]
let ex=(hx+s*31)/2+s*6,ey=(hy-171)/2+(hy<-115?17:0)
return limb([[s*27,-174],[ex,ey],[hx,hy]],c,20)+g(hx,hy,(i&&held?g(17,-6,held,.52):'')+hand(i&&held?'grip':i&&act=='point'?'point':opt.hand,j==0?'#344964':skin),.84)}
let face=d(0,0,32,skin,3,33)+p('M-30 8Q-4 44 30 7Q25 33 0 33Q-25 33 -30 8','#40283d42',0)+(rear?d(0,0,32,hair):g(side?13:4,2,m(side?1:2,i=>g((side?6:i?11:-11),0,d(opt.look||0,1,dead?6:shock?4:3,ink,0,dead?7:shock?7:5)+p('M-7 0Q0 -3 8 0L-6 2Z',ink,0).replace('<path ','<path transform="translate(0 -11) rotate('+((i?1:-1)*(shock?25:relief?0:12))+')" ')+(j==12?d(0,1,10,'none',2):'')))+(dead&&j%2?d(2,15,7,ink,1,4):p('M-5 14q6 '+(relief?7:shock?-6:-1)+' 11 0','none',2))))+(j===0?p('M-22 -22Q-15 -38 6 -33L-9 -25L2 -25L-14 -20Z',hair,1):p('M-32 4Q-42 -37 0 -35Q27 -36 32 -9Q4 -12 -7 -23L-22 -7L-24 10Z',hair,2))+(nell?d(-32,-17,15,hair)+p('M-36 -18Q-60 -18 -43 30L-32 9Z',hair):kid?m(6,i=>d(-27+10*i,-24+4*sin(i),10,hair,1)):'')+(j===13?p('M-30 2L-9 20L0 18L14 20L31 2L24 30L4 41L-23 32Z',hair,2):'')
let jacket=p('M-31 -176Q-5 -197 29 -177L35 -92L-36 -92Z',c)+p('M-31 -175L-15 -115L34 -110L35 -92H-36Z','#09172d44',0)+p('M-23 -186L3 -165L22 -184M3 -165V-96','none',3)+b(-28,-134,20,18,c,3,2)+(j==0?b(11,-159,13,16,'#f5c759',3,1):'')+(nell?b(-35,-114,68,6,'#e5cb87',1,0):'')
return g(x,y,g(0,0,legs+g(0,-102,g(0,102,arms(0)+jacket+g(0,-213,face,1,opt.head||0)+arms(1)),1,tilt),(flip?-1:1)+' 1'),z*(kid?.746:1))}

