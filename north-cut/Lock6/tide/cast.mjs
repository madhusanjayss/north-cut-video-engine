import {g,box as b,dot as d,path as p,many as m} from '../engine/source/art.js'
import {names,soles,elbow,grip,mark} from './sockets.mjs'
export {names}
const ink='#121b2d',light='#fff1d4',sin=Math.sin
const palette=['#196bd3','#ee772d','#43835d','#52748f','#cb963b','#9e4641','#479393','#846d4d','#8695a3','#8e506a','#7173a1','#47786f','#894a7b','#567d84']
export const expressions={listening:[-3,2,1,0],focused:[-1,0,-8,-1],annoyed:[-4,-1,-20,-4],worried:[2,0,19,-4],shocked:[0,3,21,-5],relieved:[0,1,0,7],happy:[1,0,6,9],sad:[-1,2,24,-7],confused:[-2,0,15,-1],amused:[2,-1,0,4],recognition:[3,2,16,2],determined:[2,0,-17,-2],tired:[-1,-2,7,-2],closed:[0,-5,8,5]}
export function hand(mode='open',skin='#e4ac8c',side=1){
let grasp=['grip','rung','rope','wheel','handle','tool','pinch','pencil','ledge'].includes(mode)
if(grasp)return g(0,0,p('M-11 -7Q-5 -14 7 -9L12 1L8 10L-8 9Z',skin,1.8)+m(4,i=>b(-10+5*i,-1,5.6,12-i,skin,2.6,1))+p('M-10 5Q-16 -7 -6 -7L4 -3Q6 3 -1 3L-5 2',skin,1.5),side+' 1')
return g(0,0,b(-10,-10,20,18,skin,7,2)+m(4,i=>g(i*5-8,0,b(-2,0,5.6,mode==='point'&&i===3?23:grasp||mode==='point'?8:mode==='slip'?18-i:12-i,skin,2.7,1),1,grasp?5:10-i*6))+g(-9,-4,b(-3,-4,7,16,skin,4,1.5),1,grasp?-54:31),side+' 1')}
function segment(A,B,w,r,c){
let x=B[0]-A[0],y=B[1]-A[1],h=Math.hypot(x,y)
return g(...A,p('M-'+w+' 0Q0 '+(-1.6*w)+' '+w+' 0L'+r+' '+h+'Q0 '+(h+r)+' -'+r+' '+h+'Z',c,2.6)+p('M-'+w+' 0L-'+r+' '+h+'L0 '+h+'Z','#09183248',0),1,-Math.atan2(x,y)*180/Math.PI)}
export function draw(name,x,y,z,act='idle',e='focused',flip=false,held='',t=0,o={}){
let dead=o.dead,j=dead?Math.abs(o.id??names.indexOf(name)):Math.max(0,names.indexOf(name)),kid=!dead&&j===2,nell=!dead&&j===1,blue=!dead&&!j,june=!dead&&j===12,beard=!dead&&j===13,wet=o.wet
let gait=(act==='walk'||act==='run')&&o.stride!==0,view=o.view||(gait?'profile':'three'),side=view==='profile',rear=['back','away'].includes(view),narrow=side?.67:view==='away'?.79:1
z*=kid?.746:1
if(dead)narrow*=.82+.07*(j%6)
let clock=o.phase??(t*(act==='run'?12:dead?4:7)+j*1.73),q=o.stride??(gait?sin(clock):0),skin=dead?['#95a499','#8d9cac','#ada791'][j%3]:[light,'#cc8d6c','#f4bd89','#dfad87','#996952'][j%5],hair=beard?'#c4c7c2':['#212c40','#412835','#6b3e30','#302639'][j%4],coat=dead?['#53616c','#74565a','#48525a','#596456','#625274'][j%5]:wet&&nell?'#c25a26':palette[j%14],glove=blue?'#293a50':skin
let w=(kid?31:june?43:34+(j%5)*2)*narrow,feet=o.feet||soles({phase:clock,gait,seated:o.sit,width:nell?25:19}),tilt=o.tilt??(dead?14:act==='run'?13:0)
let sink=o.crouch??(gait?4*(1-Math.abs(sin(clock))):0)
let legs=m(2,i=>{let foot=feet[i],s=i?1:-1,hip=[s*13*narrow,-101+sink],knee=elbow(hip,foot,-1,49);if(!side&&!o.sit&&!o.feet&&!gait)knee=[foot[0]*.86,-56]
if(sink>11)knee=[foot[0]+35,-37];else if(o.sit)knee=[foot[0]+33,-81]
if(!o.feet&&!gait)mark('sole'+i,[x+foot[0]*z*(flip?-1:1),y+(foot[1]+10)*z],[x+(nell?25:19)*s*z*(flip?-1:1),y])
return segment(hip,knee,15,12,'#29374d')+segment(knee,foot,13,11,'#33425a')+g(...foot,o.bare&&i?b(-9,-4,28,14,'#dac1a7',5):p('M-13 -19H10L13 -7Q33 -5 29 9H-14Z',ink)+b(-14,4,44,6,blue?'#c0cfce':'#807664',3,1),(!side&&i===0?-1:1)+' 1')})
let [gx,lid,angle,bend]=expressions[o.e||e]||expressions[e]||expressions.focused
let face=g(side?12:rear?0:view==='front'?0:5,0,m(side?1:2,i=>g(side?7:i?12:-12,0,(dead?d(0,1,6,ink,0,8):lid<=-5?p('M-5 0q5 5 10 0','none',2):d(o.look??gx,1,3.1,ink,0,5+lid))+g(0,-10-lid+(e==='annoyed'&&i?4:0),p('M-8 0Q-1 -5 8 -1L-4 2Z',ink,0),1,(i?1:-1)*angle)+(june?d(0,0,10,'none',2):'')))+p('M-6 14q6 '+bend+' 13 0','none',2)+(dead&&j%3===1?d(4,15,6,ink,0,5):''))
let skull=d(0,0,32,skin,3,33)+p('M-30 8Q-4 44 30 7Q25 33 0 33Q-25 33 -30 8','#40283d38',0)+(rear?d(0,-4,32,hair):face)+(blue?p('M-23 -22Q-15 -38 6 -33L-9 -25L2 -25L-14 -20Z',hair,1):p('M-32 4Q-42 -37 0 -35Q27 -36 32 -9Q4 -12 -7 -23L-22 -7L-24 10Z',hair,2))+d(-26,4,6,skin,1.6,8)+(nell?g(rear?14:-31,-16,d(0,0,13,hair)+p('M-4 0Q-27 5 -13 55L3 13Z',hair)+b(-9,6,16,6,'#bc5432',2)):kid?m(6,i=>d(-27+10*i,-24+4*sin(i),10,hair,1)):j>2&&!june&&j%3==0?b(-34,-35,71,20,coat,9):'')+(beard&&!rear?p('M-30 2L-9 20L0 17L14 20L31 2L24 30L4 41L-23 32Z',hair,2):'')
if(!rear){
 skull+=p('M-28 -15Q-19 -32 -4 -30','none',2,'#fff8e25b')+d(side?4:-16,9,6,dead?'#36403644':'#d376613e',0,3)
 if(dead)skull+=j%4===0?b(-34,-28,63,13,'#544641',3):j%4===1?p('M-30 0L-28 -21L-12 -26L-16 -12Z','#a9a49b',1):p('M-8 7l5 3 -3 6','none',1.4)
}
let torso=g(0,0,p('M-40 -166Q-40 -187 -8 -191H16Q43 -184 38 -157L34 -129L42 -94Q5 -85 -40 -94L-33 -126Z',coat)+p('M-37 -172Q-35 -114 36 -109L42 -94Q5 -85 -40 -94Z','#08152c55',0)+p('M-34 -167l4 -10 17 -6','none',2,'#ffffff6b')+(rear?p('M-34 -160Q0 -145 33 -160M-26 -139l19 -8','none',2):side?p('M34 -169L29 -96M-22 -118L-8 -125','none',2):p('M8 -174V-94M-32 -126L-18 -113M19 -113L32 -126','none',2))+(blue&&!rear?b(15,-161,15,16,'#f1bf4b',3):'')+(nell?b(-36,-115,72,7,'#ead89f',2,1):'')+(kid||blue?p('M-35 -186Q-6 -174 29 -192L32 -177Q0 -144 -43 -164Z',coat,3):b(-30,-193,60,21,coat,5)),w/40+' 1')
torso+=g(0,0,p('M-32 -155L-30 -131L-34 -101M-37 -103L-15 -100M20 -100L35 -103','none',2,'#fff0ce6a')+p('M-38 -99Q0 -91 39 -99L40 -91Q2 -84 -39 -91Z','#0b1b3559',0)+p('M-31 -119l14 -6 -9 8M24 -108l9 -5 -6 8','#10192d54',0)+(dead?p('M-32 -96l7 -13 5 8 4 -5 -2 15M12 -150l14 8 -4 6Z','#26313f',1):blue&&!rear?p('M18 -156h9l-4 8Z','#254966',0):nell?b(-27,-146,19,5,'#eebf89',2,1):june?p('M-30 -178Q-5 -148 33 -173L20 -159Q-6 -143 -30 -166Z','#63325b',1):''),w/40+' 1')
let arm=i=>{
let s=i?1:-1,sh=[s*(side?13:w-6),-169+(gait?s*5*q:0)],target=o.targets?.[i],h=target?grip(target,x,y,z,flip):o.hands?.[i]??(dead?[68+s*13,-150+s*11]:act==='point'&&i?[89,-162]:[s*(w+12)-s*q*46,i&&held?-146:-94-Math.abs(q)*15])
let mid=elbow(sh,h,h[1]<-141?1:-s,47),dir=Math.atan2(mid[0]-h[0],h[1]-mid[1])*180/Math.PI
h=[h[0],h[1]-(target?sink:0)];mid=elbow(sh,h,h[1]<-141?1:-s,47);dir=Math.atan2(mid[0]-h[0],h[1]-mid[1])*180/Math.PI
if(target)mark('palm'+i,[x+h[0]*z*(flip?-1:1),y+(h[1]+sink)*z],target)
return segment(sh,mid,15,13,coat)+segment(mid,h,14,10,coat)+g(...mid,p("M-11 -3l14 4 -9 4","none",1.7,"#17233677"))+g(...h,b(-12,-23,24,7,nell?"#eac28a":coat,2,1)+b(-11,-14,22,10,nell?'#784635':ink,2,1)+hand(i&&held?'handle':act==='point'&&i?'point':o.hand,glove,s),.92,o.rotation??dir)+(i&&held?g(h[0]+12,h[1]-6,held,.53):'')}
let near=arm(1)
if(o.foreground){o.foreground.push(g(x,y,g(0,sink,near,(flip?-1:1)+' 1'),z));near=''}
let upper=arm(0)+torso+g(side?6:0,-214,skull,kid?1.1:1,(o.head||0)+(dead?j*11%29-14:0)+(gait?3*q:0))+near
return g(x,y,g(0,0,legs+g(0,-103+sink,g(0,103,upper),1,o.targets?0:tilt),(flip?-1:1)+' 1'),z)}


