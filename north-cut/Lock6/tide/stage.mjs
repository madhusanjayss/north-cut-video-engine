import {g,box as b,dot as d,path as p,many as m,txt as T} from '../engine/source/art.js'
import {draw,hand,names} from './cast.mjs'
import {socket,sockets,stairsAt,suspension,ease,transform} from './sockets.mjs'
import {steel,berth,surface,cabin5,grad} from './quay.mjs'
import {harborArt as H} from '../assets/harbor.js'
const {sin,cos,PI}=Math,D='#0e1d30',W='#ffefd6',Y='#efbc52',M='#506476',R='#c85439',K=names[0],N='nell',J='june',Q='kit',S='surveyor'
const L=(x,y,X,Z,c=D,w=4)=>p('M'+x+' '+y+'L'+X+' '+Z,'none',w,c)
let bell=H.tide_bell+b(-13,-39,26,12,R,3)
let lunch=p('M-32 1L22 -24L35 0Z',W)+b(-31,0,67,7,'#8bba59')+b(-31,8,67,9,Y)
const caseBox=(open=0)=>b(-25,-43,50,24,'none',6,6)+b(-59,-29,118,65,R,7)+g(-60,-31,b(0,0,120,23,'#f45736',5),1,-65*open)+m(2,j=>g(-33+j*66,-12,b(-6,0,12,21,Y,2),1,165*open))
export function minnow(t,broken=false,rigged=false,crew=false,roll=0){
let a=roll*6,hinge=socket('boat.hinge',0,0),eye=transform([84,0],...hinge,1,a),pull=Math.max(0,-a/36)
return p('M-222 -64H122L245 -96L184 0H-164Z',W)+p('M-183 -15H196L184 1H-164Z',R)+b(-139,-155,269,93,'#c6d0cd')+m(3,j=>b(-130+86*j,-139,75,59,'url(#glass)'))+b(-153,-164,284,13,D)+L(41,-165,41,-268,M,8)+T(-57,-29,'MINNOW',20,D)+d(126,-44,22,R)+d(126,-44,12,W)+(broken?b(-66,-137,83,62,D)+p('M-66 -137H15V-110L-9 -127L-32 -111L-49 -131L-66 -102Z','#90b1bf')+g(...hinge,b(0,0,84,62,'none',0,5),1,a):'')+(rigged?L(41,-251,-36,-251,Y,6)+g(-32,-213,bell,.84,-24*pull)+L(-32+12*pull,-184,...eye,Y,2):'')+(crew?m(10,j=>draw(names[j+2],-131+j*27,-165,.29,'idle','worried',j>4,'',t)):'')}
export function stage(ctx){
let {i,t,r,a,u,sky,cabin,roomWall,rail,warehouse,shaft,dial,tag,P,s}=ctx
let e=(at,dur)=>ease((t-at)/dur),z=(at,dur)=>Math.min(1,Math.max(0,(t-at)/dur)),sea=y=>surface(y,t,i>=137),deck=sky+rail, gap=sky+steel(-28,279,426,334)+steel(609,279,404,334)+L(0,278,398,278,Y,6)+L(610,278,970,278,Y,6)+d(612,361,49,D)+d(612,361,27,M)+m(2,j=>b(492+77*j,209,10,249,Y))+m(9,j=>b(490,212+j*30,86,8,Y))
let drowned=(j,x,y,z,turn=0,dist=0)=>draw('',x,y,z,dist?'walk':'idle','tired',false,'',t,{id:j,dead:true,view:turn>.72?'profile':'three',tilt:9+6*sin(j*33)-17*ease(turn*1.3-.28),head:8+6*sin(j)-24*ease(turn*1.65),look:3-6*ease(turn*3),phase:dist*Math.PI/(74*z)+j*2.37,hands:[[26-94*turn,-112-j%4*8],[62-86*turn,-134]]})
if(i===9||i===10||i===30||i===39){
 let v=i===30?ease(u*1.3):0,level=311-75*v,river=236,drift=i===39?ease(u):0
 let plane=sky+steel(-50,142,225,443)+steel(771,142,230,444)+b(0,210,960,332,'#0e2236')+b(-25,river,293,320,'#32749c')+b(277,level,403,329,'#265578')+b(690,283,312,320,'#346687')
 plane+=m(3,j=>m(13,k=>g(j*330+8+k*91%257,11+[river,level,283][j]+k*9,p('M0 0q12 -3 29 0t29 0','none',2,'#c7f4ff63'))))
 plane+=steel(218,415,530,94)+m(2,j=>g(261+426*j,175+(j?0:178*ease((v-.91)*12)),steel(-14,0,31,240)+m(6,k=>b(-15,k*39,32,6,Y,1))))+g(347,53,cabin5(0,0),.49)+L(203,203,294,203,Y,3)
 if(i===9)plane+=tag(131,101,'CITY',129)+tag(823,103,'SEA',114)+P(K,420,122,.19,{view:'profile'})
 if(i===10)plane+=L(290,361,657,361,W,2)+T(470,348,'CHAMBER',23,W)
 if(i===30)plane+=m(2,j=>g(267+j*57,j?level:river,p('M-14 -6H14L0 7Z',Y)))+L(158,river,375,river,W,2)
 if(i===39)plane+=g(742+141*drift,289,minnow(t,false,false,true),.35)+m(2,j=>g(344,283+56*j,b(0,0,270,38,D,6)+b(5,5,Math.max(2,(j?171:257)*drift),28,j?Y:'#7aaaba',4)+T(132,26,j?'DRIFT   4 MIN':'GATE   6 MIN',20,W)))
 return plane}
if(i===17){
 let angle=-84+84*e(r.begin,4)
 return sky+steel(-28,279,426,334)+steel(609,279,404,334)+P(N,337,278,.77,{view:'profile',e:'worried'})+g(397,278,steel(0,-6,211,17)+L(0,-8,210,-8,Y,4),1,angle)+d(397,278,15,Y)+sea(439)+tag(640,100,u<.54?'DOWN   4 SEC':'UP   12 SEC',203)}
if(i===18&&u>.46)return cabin+P(K,438,552,1.87,{head:-4,look:u>.72?4:-3,e:'worried'})+steel(0,413,975,195)+g(651,324,H.lock_radio,1.65)
if(i===27&&u>.56)return cabin+P(K,317,425,1.18,{view:'profile',targets:[[303,322],[429,309]]})+P(N,650,425,1.18,{wet:true,view:'profile',targets:[[660,318],[548,309]]},'idle',true)+steel(0,331,981,228)+g(427,308,lunch)+g(553,308,lunch)+tag(494,103,'60 DAYS',159)
if(i===29&&u>.31){
 let h=ease((u-.52)*2.9)
 return shaft+steel(177,83,602,343)+m(3,j=>g(250+162*j,172,b(0,0,133,153,D,9)+b(42,-16,49,15,M)+m(5,k=>b(11,119-26*k,111,21,k+5*h<5?'#68ba98':'#263447',2))))+L(314,152,314,116,Y,6)+L(314,116,638,116,Y,6)+L(638,116,638,151,Y,6)+tag(484,376,'WALKWAY LIFT',226)}
if(i===36||i===38&&u<.48){
 let drift=23*sin(t*.82),focus=i===36&&u>.56,boat=g(484+drift,430,minnow(t,false,false,true)+drowned(6,-5+9*sin(a*6),-80,.238)+b(-41,-139,75,59,'#aaddff44',1),1.42)
 return i===38?sky+boat+steel(693,52,174,497)+m(10,j=>b(694,108+j*31,j%2?28:56,4,W))+sea(386-22*u):focus?g(-624-2.32*drift,-385,sky+boat,2.32):sky+boat+sea(418)}
if(i===40||i===41){
 let theta=i===40?.94-.93*ease(u):-.94*ease(u),x=550+193*sin(theta),y=234+193*(cos(theta)-1),roll=5*sin(t*2),v=i===40?ease((u-.49)*2):1-ease(u*3)
 let actor=g(498,450,minnow(t)+P(Q,-38,-165,.57,{view:'profile',targets:[[-20+29*v,-226-23*v],[3+40*v,-221-22*v]],e:'focused'}),1,roll)
 return sky+actor+L(550,-6,x,y-47,Y,4)+g(x,y,H.mail_trolley)+(i===41&&u>.6?g(x,y-26,d(0,0,20,'#81b2b4',2,9)+d(11,-2,3,D)+p('M-17 0L-33 -12V10Z',Y)): '')+sea(434)}
if(i===59){
 let bag=m(3,j=>g(198+139*j,286,p('M-18 -82L-31 -113L22 -108L13 -80Q96 20 35 56H-42Q-88 10 -18 -82Z','#906845')+m(8,k=>g(-30+31*(k%3),-25+29*Math.floor(k/3),d(0,0,18,'#ca9048')+p('M-9 -9Q-16 5 0 16M5 -13Q14 -1 5 12','none',1,'#f0cc85')))+b(-28,-78,52,8,Y)))
 return cabin+steel(0,338,970,246)+bag+g(641,288,p('M-46 -56H45L39 -16L46 44H-43L-34 7Z','#aaac9e')+b(-41,-25,83,48,'#b9573c')+d(0,-2,19,'#ffa850'))+g(770,294,b(-64,-84,123,154,W)+m(7,j=>L(-50,-54+16*j,39,-54+16*j,M,2)),1,14)}
if(i===63&&u>.48||i===71&&u>.67)return cabin+P(Q,447,485,1.74,{head:16,targets:[[491,313],[603,308]],e:'happy'})+g(544,286,b(-61,-65,122,95,W)+m(4,j=>L(-45,-43+14*j,44,-43+14*j,'#2a5b94')),1,-7)+steel(0,387,960,200)
if(i===70){let k=Math.floor(u*5),v=(u*5)%1
return sky+cabin5(53,109)+L(216,96,924,37,D,7)+g(910-678*v,38+58*v,d(0,0,21,M)+g(0,0,L(-16,0,16,0,Y,5),1,-v*1300)+L(0,15,0,76,D,6)+g(0,119,H.mail_trolley))+m(k+1,j=>b(71+j*85,375,77,55,'#af7944')+b(98+j*85,375,13,55,Y))+tag(731,324,(k*16+Math.ceil(16*v))+' TRIPS',172)}
if(i===90||i===97||i===91){
 let section=shaft+steel(66,92,808,333)+m(2,j=>g(112,152+j*125,b(0,0,740,97,j?'#20577b':D)+m(10,k=>b(19+72*k,0,7,94,'#475f74'))+(j?m(23,k=>L(5+31*k,29+14*sin(k+t),29+31*k,29+14*sin(k+t),W,1)):'')))
 if(i===91)section+=m(4,j=>P(names[13+j],205+279*u+59*j,243,.31,{view:'profile',phase:u*38+j},'walk'))+steel(107,151,23,99)
 if(i===97)section+=b(768,54,79,187,D)+g(769,54,b(0,-8,80,13,Y),1,-47*ease(u*3))+tag(638,81,'CANTEEN',166)
 return section+tag(178,191,'UPPER',114)+tag(178,327,'LOWER',114)}
if(i===110&&u>.25)return roomWall+steel(0,387,970,230)+g(498,294,H.lock_radio,2.73)+d(572,251,u<.31?Y:D,0+9)+P(K,245,449,1.36,{view:'profile',look:4,e:'worried',targets:[[193,323],[382,255]]})
if(i===125&&u>.37)return u<.68?sky+berth()+m(42,j=>drowned(j,181+16*j+44*sin(j*9),238+4*j+23*sin(j*5),.25+.013*j)):shaft+b(111,73,734,356,D)+m(12,j=>P(names[12+j],171+j%6*112+21*sin(j),304+115*Math.floor(j/6),.77+.19*Math.floor(j/6),{e:'worried',view:j%3?'three':'profile'}))


if(i===82&&u>.68)return cabin+P(Q,445,455,1.7,{targets:[[437,336],[479,334]],head:14,e:'worried'})+b(394,316,109,46,'#335e45',7)+b(414,307,48,11,W,1)+b(394,314,109,13,'#548963',3)
if(i===87&&u<.58){
 let pos=319+166*ease(u*2)
 return warehouse+steel(511,37,266,406)+P(J,pos-114,431,1.05,{view:'profile',e:'determined',targets:[[pos,282],[pos,236]],phase:pos*.04},'walk')+g(pos,431,steel(-8,-212,15,207)+steel(-9,-92,101,20)+steel(76,-76,16,76))}
if(i===92&&u>.58)return shaft+dial(.12+.06*ease((u-.58)*2.4),'PRESSURE','2 PSI')+P(N,250,494,1.42,{view:'profile',head:8,e:'worried',targets:[[175,312],[361,318]]})
if(i===104&&u<.52)return shaft+steel(489,34,107,453)+g(558,261,H.tide_wheel,1.78)+b(-30,82,506,461,'#23516e')+m(5,j=>g(210+105*ease(u*3),138+j*66,L(-111,0,38,0,W,6)+p('M29 -14L61 0L29 14Z',W)))
if(i===105)return shaft+steel(91,44,778,415)+b(141,95,676,310,D)+P(J,327,400,1.06,{view:'profile',targets:[[287,249],[384,245]]})+g(347,266,caseBox())+P(S,603,400,1.09,{view:'three',targets:[[532,269],[684,257]],hand:'handle'})+m(2,j=>g(532+j*152,308-12*j,H.work_lamp,.9)+d(532+j*152,308-12*j,106,'url(#lamp)',0))
if(i===112&&u>.21)return sky+steel(701,120,225,357)+m(11,j=>g(37+548*ease(u*1.6-j*.064)+j*11,368+8*sin(t*2+j)-j*3,b(-48,-17,84,33,j%3?M:'#8f6545',4)+L(-35,0,32,0,D),1,26*sin(j+t)))+sea(384)
if(i===122){
 let hit=[841.7,842.18,844.35,844.82,845.35].reduce((v,n)=>v+(t>n&&t<n+.46?sin((t-n)*13.66)*18:0),0)
 return sky+cabin5(241,35)+m(11,j=>steel(484+j*40,178+j*22,48,224))+L(488,124,916,360,M,7)+L(652,243,652,289,M,9)+g(652,334,H.tide_bell,1.11,hit)+sea(367)}
if(i===126){
 let v=e(r.begin+.13,3.42),x=264+245*v,hx=x+78+31*v,hy=298-68*v
 return sky+steel(0,421,960,126)+P(N,x,421,1.18,{view:'profile',targets:[[x-28,300],[hx,hy]],phase:x*PI/(74*1.18),hand:'grip'},v>0&&v<1?'walk':'idle')+L(562,251,562,421,M,12)+L(562,251,924,251,M,12)+g(hx,hy,g(0,40,bell),1,57*sin(PI*2*e(875,1.5)))}
if(i===138){
 let v=e(r.begin,1.8),h=e(r.begin+2.8,.9),x=391+106*v
 return cabin+P(J,334,438,1.42,{e:u<.44?'relieved':'happy',head:-11*e(r.begin+3,.35)+14*e(r.begin+4,.48),targets:[[282,290],[x-27-93*h,312-24*h]]})+steel(116,331,867,195)+g(x,312,lunch)+g(775,291,H.lock_radio,1.36)+d(824,268,7,u>.78?Y:D)}

let splash=(x,y,h)=>m(14,j=>d(x+sin(9*j)*112*h,y-(19+j*5)*sin(h*PI),5*(1-h),'#abdbec',0,11*(1-h)))
if(i===12||i===13||i===14){
let h=e(74,3.7),j=e(77,1.2),x=258+219*e(69,8)
let ship=steel(-278,-216,526,136)+m(7,l=>b(-258+70*l,-198,54,69,'url(#glass)'))+p('M-310 -90H236L335 -122L251 0H-269Z',W)+p('M-282 -22H266L251 0H-269Z',R)+T(-39,-41,'NORTH   •   FERRY',22,D)+b(-91,-161,149,138,D)+b(-91,-161,146*(1-j),137,R)
return sky+g(x,367,ship,1,-11+17*h)+m(3,l=>g(701+76*l,346,steel(-16,-88,32,293),1,h*(31-8*l)))+sea(365)+splash(716,353,z(76,.82))+(i===14?steel(0,342,966,243)+m(9,k=>drowned(k,107+48*k+u*217,338,.57,0,u*217))+m(3,k=>P(names[k+3],356+157*k+351*u,362,.77,{phase:28*u+k},'run')):'')}
if(i===52||i===53&&u<.43)return cabin+steel(0,331,960,244)+m(7,j=>g(375+j*65,366+sin(j*4)*28,H.square_key,.65,j*71))+P(Q,305,432,1.52,{view:'profile',head:10,targets:[[331,277],[418,319-77*u]],hand:'pinch'})+g(442,319-77*u,H.square_key,.91,-15)
if(i===56&&u<.31)return shaft+steel(236,112,466,292)+g(536,243,H.tide_wheel,2.6)+g(367+134*e(r.start,1.91),241,H.square_key,1.28)+P(Q,252,444,1.58,{targets:[[274,301],[346+125*e(r.start,1.91),240]],hand:'tool'})
if(i===65||i===67||i===71){
let pack=warehouse+steel(-60,343,1150,201)
return i===65?pack+P(Q,370,427,1.5,{targets:[[373,304],[449+65*u,295]],hand:'pencil'})+g(467,319,b(-86,-21,172,43,W)+T(0,7,'12',22,D))+L(451+65*u,303,462+65*u,254,Y,6):i===67?shaft+m(4,j=>g(202+j*156,232,H.tide_wheel,1.6,j*30))+surface(341-75*u,t):pack+m(14,j=>g(68+j%7*122,273-108*Math.floor(j/7),b(0,0,117,85,'#9b744e')+b(38,0,30,85,'#d2b889')))}
if(i===72||i===73||i===74)return cabin+steel(0,350,981,236)+g(397,257,H.mail_trolley,2.6)+g(373,207-69*u,bell,1.27)+L(378,248-69*u,486,207,Y,3)+g(605,211,b(-128,-73,256,154,'#ffedc3',4)+T(0,-19,i===74?'IF YOU HEAR THIS':'',21,D)+T(0,6,i===74?'UNDERWATER':'',21,D)+T(0,37,i===74?'OPEN THE DOOR':'',23,'#c14835'),i===74?1.52:.67)
if(i===94||i===108||i===88||i===85&&u>.38)return warehouse+P(J,463,473,1.55,{e:i===88?'tired':'worried',targets:[[373,277],[531+131*(i===94?u:0),206]]})+g(531+131*(i===94?u:0),206,b(-14,-32,29,66,D,6)+m(4,j=>L(-12,-21+j*7,11,-21+j*7,M,3)))+steel(0,371,960,170)+g(694,324,H.lock_radio,1.31)
if(i===100||i===101)return roomWall+P(i===100?K:J,346,423,1.2,{view:'three',e:'confused'})+steel(0,355,960,214)+g(582,293,H.mail_trolley,1.76)+(i===100?g(417,274,bell,1.27):m(3,j=>g(632+j*46,194+102*u,b(-48,-61,96,123,W)+m(6,k=>L(-37,k*14-45,35,k*14-45,M,2)),.81,-15+j*21)))
if(i===122)return sky+cabin5(223,42)+m(11,j=>steel(484+j*40,178+j*22,48,224))+L(488,124,916,360,M,7)+g(652,334,H.tide_bell,1.11,21*sin(6*a))+sea(367)
if(i===123)return shaft+P(S,335,423,1.36,{targets:[[422,201],[426,229]],view:'profile'})+L(425,211,863,211,Y,9)+b(409,156,23,112,R,4)


if(i===1&&t>8.9)return roomWall+P(K,391,530,1.68,{head:-9,look:3,e:"listening"})+steel(545,346,480,210)+g(779,304,H.lock_radio,1.24)
if(i===6||i===0||i===1||i===8||i===26){
let img=sky+cabin5(241,35)+m(11,j=>steel(484+j*40,178+j*22,48,224))+L(488,124,916,360,M,7)+sea(i===26?388:308)
if(i===6||i===0&&t<3.95)img=g(-763,-363,img,2.2)+m(4,j=>d(555,356,55+(t*83+j*44)%174,'none',2,15+(t*23+j*8)%43))
return img+(i===1?L(790,309,790,437,Y)+tag(792,385,'16 FT',113):'')}
if([3,4,127].includes(i))return sky+berth()+m(33,j=>{let x=140+22*j+sin(9*j)*48,y=204+5.5*j+16*sin(7*j),lag=.088*(32-j)+.34*sin(j*8)+(j%8===2?.68:0);return drowned(j,x,y,.28+.016*j,e((i===127?882:22)+lag,.78)-(i===127?e(886.1+lag,.67):0))})+g(-48,63,cabin5(0,0),.71)
if(i===11)return cabin+b(105,257,152,205,'#643d32',42)+P(K,228,439,1.24,{sit:true,view:'profile',e:'tired'})+steel(316,321,687,272)+g(725,255,H.lock_radio,1.87)+g(853,250,L(0,-50,0,77,W,8)+b(-9,-66,19,67,R,4),1,19)+g(479,279,d(0,0,53,M,3,42)+p('M-48 6l-31 -33 41 11Z',M)+b(-13,-57,26,12,Y)+d(-28,43,5,'#80badf',1))
if(i===15||i===19){let h=i===19?e(118.7,1.66):0,x=i===15?76+271*u:306,px=x+48+415*h,py=194-139*sin(PI*h)
return gap+P(N,x,278,.79,{view:'profile',phase:x/13,hand:'handle',head:i===19?9*sin(a*6):0,targets:[[x-29,199],[x+48+28*h,163-17*h]]},i===15?'run':'idle')+g(px,py,caseBox(),.73,h*312)+sea(440)}
if(i===20)return cabin+steel(-14,342,1007,228)+g(365,271+17*e(122,.28),caseBox(e(122.26,.42)),1.54)+m(9,j=>g(399+e(122.32,.71+j*.11)*(32+j*40),341+j%3*25,H.square_key,.51,j*17))+g(579,316,lunch)
if([21,22,23,24].includes(i)){
let h=z(134.73,1.23),fall=e(137.26,1.14),x=t<133.68?316-44*e(132.15,.28)-53*e(132.88,.33):219+160*z(133.68,1.05)+185*h+11*fall,y=279-369*h*(1-h)+131*h*h+83*fall,grips=['ledgeL','ledgeR'].map((k,j)=>{let [X,Z]=sockets.bridge[k],slip=e(136.58+j*.17,.61),q=sockets.bridge[j?'bumperR':'bumperL'];return [X-24*slip+(q[0]-X+24)*fall,Z+(q[1]-Z)*fall]})
let hero=P(N,x,y,.81,{view:'profile',wet:fall>0,phase:x*PI/(74*.81),tilt:17+19*sin(h*PI),hand:fall?'handle':'ledge',rotation:0,targets:h>.45?grips.map(([X,Y],j)=>{let v=e(135.29,.64);return [x+42+(X-x-42)*v,y-116+(Y-y+116)*v]}):null,feet:h>0?[[-34-73*sin(h*PI)+14*fall,-19-40*sin(h*PI)],[11-98*sin(h*PI),-11-22*sin(h*PI)]]:undefined},h>.55?'idle':'run')
if(i===23)hero+=m(2,j=>{let h=z(144.15+j*2.34,1.42);return drowned(j+4,279+165*h,279+409*Math.max(0,(h-.64)/.36)**2,.78,0,165*h)})
if(i===24){let f=e(150.75,4)*6,root=478-f*30,points=[0,1].map(j=>{let n=Math.floor((f+j)/2)*2-j;return [505+j*57,332-30*(n+2*ease(f-n-1))]})
hero=P(N,535,root,.79,{view:'back',targets:points,feet:points.slice().reverse().map(([X,Y])=>[(X-535)/.79,(Y+120-root)/.79-10]),wet:true,hand:'rung'})
if(t>154.8){let cx=496-48*e(156.2,.89);return deck+P(N,356,418,1.19,{wet:true,targets:[[315,298],[cx-21,265]]})+P(K,583,418,1.19,{targets:[[636,272],[cx+21+72*e(157,.5),265]]},'idle',true)+g(cx,252,lunch)}}
let pic=gap+hero+sea(441)+splash(543,438,z(138.1,.75))
return t>136.22&&t<137.36?g(-1066,-425,pic,2.46):pic}
if(i===43&&t>=287.4&&t<289.3){
let v=e(287.56,1.04),tail=461+57*(1-v),lift=305-39*e(288.72,.39)
return sky+g(486,486,minnow(t),1.45)+steel(30,377,890,156)+steel(538,284,31,94)+b(508,271,93,24,M,7)+p('M1010 69Q779 '+(463-297*v)+' 561 302Q560 325 515 301L'+tail+' 305','none',8,Y)+P('Mira',385,377,1.11,{view:'profile',targets:[[481,305],[tail,lift]],hand:'grip'})}
if(i===98){
 let stroke=57*ease((t-676.17)/1.46)*(1-e(677.64,.7))
 return shaft+steel(47,66,855,321)+g(stroke,0,b(104,152,34,155,R,7)+b(137,224,552,17,Y)+d(688,233,17,D))+m(3,j=>b(229+169*j,193,26,85,M,4)+b(224+169*j,221,38,23,'#1b2b4077',3))+g(791,215,H.tide_bell,1.45,stroke*.08)+P(S,119,411,.9,{view:'profile',targets:[[87,321],[121+stroke,234]],hand:'grip'})}
if(i===37||i===43&&t<287.4){
let q=i===37,h=e(285.9,.52),start=suspension(t<286?t-284.5:1.5,[520,-60],274,.95),[X,Z]=start,kitX=q?416:430,kitY=q?393:377
let body=sky+g(480,493,minnow(t),1.84)+steel(74,377,799,43)
if(q){let H=e(247,.9)-e(248.3,1.2)+e(250,1)-e(252,1);return body+P(Q,kitX,kitY,1.29,{sit:true,targets:[[460,254+85*H],[498,254+85*H]]})+g(480,278+85*H,b(-49,-21,98,47,'#f48442',5)+b(-51,-20,102,8,Y),1,-35*H)+sea(405)}
let targets=['rimL','rimR'].map(n=>socket('rescue.'+n,X,Z+56.4,1.2))
let basket=g(X,Z+56.4,H.mail_trolley,1.2)
let frame=body+L(520,-60,X,Z,Y,4)+basket+P(Q,kitX,kitY,1.27,{view:'profile',hand:'handle',rotation:0,crouch:13*h,targets:targets.map(([X,Y],j)=>{let v=e(285.49+j*.05,.43),ax=409+49*j;return [ax+(X-ax)*v,281+(Y-281)*v]}),feet:[[-31,-10],[24,-10]]})
return t>286?g(-357,-177,frame,1.76):frame}
if(i===42)return deck+P(N,497,456,1.67,{e:'annoyed',look:t<282?3:-3,head:11*e(282.4,.4)},'idle',true)+g(207,178+480*u*u,d(0,0,42,'#95cacc',2,18)+p('M-39 0L-69 -21V21Z',M),1,172*u)
if(i===45)return sky+steel(550,122,128,371)+g(278,408,minnow(t),1.14)+d(254,275,19,'#899c92')+steel(0,354,989,214)+m(10,j=>P(names[j+2],98+j*55+242*e(a-j*.29,2),351,.46,{phase:j+e(a-j*.29,2)*29,view:'profile'},'walk'))+sea(414)
if(i===69)return deck+P(N,528,420,1.32,{head:-25,view:'profile',targets:[[474,279],[624,155]],hand:'point',rotation:-135})
if(i===77||i===90||i===97)return shaft+steel(62,94,829,313)+m(i===77?1:2,j=>b(111,271-j*112,717,97,j?D:'#286b8a')+m(8,k=>b(137+85*k,273-j*112,9,90,M,3)))+(i===97?b(740,39,76,128,D)+L(746,35,824,20,Y,8)+T(624,73,'CANTEEN',24,W):'')
if(i===79)return deck+P(N,395,418,1.28,{e:'sad',targets:[[413,249],[476,254]]})+g(447,246,b(-63,-42,126,82,'#f9e3ae')+L(-41,-18,35,16,M),1,11)
if(i===80||i===81){let h=e(546,2),k=e(551,1.54);return sky+cabin5()+g(723,316,L(0,0,0,-198,M,11)+L(-55,-182,55,-182,W,6)+d(44,-193,16,M),1,h*126)+L(266,78,823-476*k,111+193*k,Y,4)+g(650-200*k,166+369*k,H.mail_trolley,1.07,151*k)+surface(321-58*sin(a*2),t)+m(67,j=>g((j*137+968-t*93%968)%968,(j*67+t*479)%530,L(0,0,-9,22,'#c4deea66',2)))}
if(i===109||i===110){let k=Math.min(5,Math.max(0,Math.floor((t-746)/1.75))),h=e(746+k*1.75+.82,.86)
return shaft+b(217,49,527,394,D)+m(4,j=>P(names[13+j],332+91*j,415-93*h,.96-.32*h,{view:'back'},'walk'))+g(217,49,b(0,0,525*h,395,M)+m(7,j=>L(0,37+j*50,525*h,37+j*50,D))+b(525*h,0,13,395,Y))+tag(481,75,'PARTITION  0'+(k+1))+(k===2?g(697,377,H.lock_radio,1.6)+d(745,350,h<.92?Y:D,8):'')}
if(i===111)return deck+P(Q,368,417,1.08,{e:'worried'})+m(2,j=>g(486+j*44,409,b(-14,-17,28,19,'#975f41',6)+b(-15,-3,37,6,W,2)))
if(i===113||i===129)return sky+g(510,417,minnow(t,true),1.81,4*sin(t))+sea(406)
if(i===114||i===115){let r=-62*e(788.4,2.98),[x,y]=socket('ladder.rung4',428,170,1,r),h=z(791.4,.72)
return sky+steel(-36,170,464,451)+g(428,170,b(-9,0,16,314,Y)+b(90,0,14,314,Y)+m(10,j=>b(0,j*30,96,9,Y))+p('M0 120L33 115L18 148Z','#75465b'),1,r)+P(K,363,168,.51,{targets:[[399,72],[413,71]],hand:'handle'})+L(413,71,428,170,M,7)+d(428,170,17,Y)+P('Cal',x+24+19*h,y+141+h*h*371,.77,{id:7,dead:true,view:'profile',tilt:-8+5*sin(t*4),feet:[[-32+25*sin(t*6),-24+21*cos(t*6)],[22-19*sin(t*6),-22-16*cos(t*6)]]})+(h===0?p('M'+x+' '+y+'l27 5 15 28 -41 -11Z','#48525a',2):'')+sea(433)+splash(x+14,437,z(791.82,.64))}
if(i===121)return shaft+steel(203,88,559,305)+L(201,236,446,211,R,21)+L(446,211,471,209,Y,7)+L(483,246,513,242,Y,8)+L(513,242,774,239,R,21)+m(11,j=>d(476+sin(j*7)*58*e(833,.45),218+cos(j)*45*e(833,.45),3,Y,0))
if(i===130){
let roll=6*sin(2.3*a)*(.12+.88*e(914.26,.8)),ang=5*roll,[x,y]=transform([103,0],546,242,1,ang),pull=Math.max(0,-roll/6)
let deck=b(445,81,16,311,Y)+L(448,90,511,90,Y,7)+L(494,90,494,147,D,6)+g(494,178,bell,1,-25*pull)+b(510,226,213,161,W)+b(541,239,146,127,D)+p('M544 242H682V282L651 257L599 289L573 261Z','#7eabb7')+g(546,242,b(0,0,103,99,'none',1,7),1,ang)+L(494+15*pull,213,x,y,Y,4)+p('M20 385H940L841 494H120Z',W)+b(76,407,800,12,R)
deck+=P(N,376,385,1.22,{view:'profile',targets:[[397+76*e(909.79,.76),244-102*e(909.79,.76)],[413+86*e(910.2,.87),203-57*e(910.2,.87)]],hand:'handle'})+P(Q,714,385,1.28,{view:'profile',targets:[[684+(x-684)*e(912,.49),y+34*(1-e(912,.49))],[695+(x-674)*e(912.12,.54),y+6]],hand:'rope'},'idle',true)
let shot=sky+g(480,397,g(-480,-397,deck),1,roll)+sea(465);return t<910.64?shot:t<912?g(-434,-89,shot,1.86):t<914.92?g(-588,-210,shot,1.76):g(-492,-115,shot,1.94)}
if(i>=131&&i<=133){
let v=e(918,24),X=604+242*v,Y0=220+49*v,roll=5*sin(t*2.65),[bx,by]=socket('boat.bow',X,Y0,-.43,roll)
let art=sky+g(X,Y0,minnow(t,true,true,false,roll),.43,roll)+p('M-36 150L290 198L896 534H-50Z',M)+L(0,163,842,515,Y,5)
art+=m(26,j=>{let dt=t-(j<6?918.82+j*.101:921.48+(j-6)*.06),h=Math.min(1,Math.max(0,dt/(9+j*.394+sin(j)*1.1)))
let x=40+(j*113%265)+h*526,y=208+3.9*j+318*h+23*sin(j*41)
let size=.39+.008*j+.06*sin(j*54),dy=Math.max(0,h-.73)*size*1024
return h>.997?'':drowned(j,x+12*sin(j*9)*h,y+dy,size,0,h*526)})
if(i===132)art+=P(K,112,351,.88,{targets:[[145,243],[176,246]],hand:'rope'})+p('M23 332Q71 282 145 243L176 246L'+bx+' '+by,'none',4,W)+tag(469,109,(30+30*Math.min(2,Math.floor(u*3)))+' YARDS',171)
return art+sea(404)}
if(i===44||i===93||i===134){
if(i===134&&t<944.76)return shaft+dial(1-e(942.78,.79),'PRESSURE',Math.round(14*(1-e(942.78,.79)))+' PSI')
if(i===44&&t<296)return sky+steel(445,101,111,297)+L(244,183,483,183,W,8)+L(516,341-e(293,2.56)*158,763,341-e(293,2.56)*158,W,8)
let h=i===93?0:e(i===44?296:945,2.85),ang=-36+81*h,x=545,y=255
let targets=[-39,39].map((v,j)=>socket('wheel.spoke',x,y,2.36,ang+v-(j?23*ease((h-.64)/.25):0)))
return shaft+steel(0,437,960,120)+g(x,y,H.tide_wheel,2.36,ang)+P(N,358,437,1.18,{view:'three',targets,hand:'wheel',e:i===93?'worried':'determined'})+g(748,253,b(-18,-45,43,95,M)+b(-79+55*h,-13,101,26,Y))}
if(i===135||i===136){
let child=i===136,h=child?e(959,2.52):e(954.23,2.36),[x,y]=child?stairsAt(h,[180,202],51,27,8,.93).root:[314+265*h,418],stage=child?sky+m(9,j=>steel(...socket('stairs.tread'+j,0,0),56,460))+steel(622,418,410,210):shaft+b(434,39,400,382,D)+steel(434,39,Math.max(2,400*(1-e(949.4,1.29))),382)
let wrap=e(child?961.05:956.12,.69),paired=wrap>.52,arm=child?269:207,down=child?e(960.42,.75):0
let mix=(x,y)=>x+(y-x)*wrap,rx=649-19*wrap
stage+=d(rx,420,58,'#09172866',0,9)
let front=[],lower=e(954.64,1.14)
stage+=P(child?J:S,rx,418,1.22,{foreground:front,view:'profile',crouch:58*down,e:paired?'closed':child&&h<.55?'focused':'recognition',head:child?24*down:7,targets:[[mix(596,559),mix(247,arm+18)],[mix(690,552),mix(child?315:260+82*lower,arm+35)]],hand:'embrace'},'idle',true)
if(!child)stage+=g(690,291+82*lower,H.work_lamp,.91)+d(690,278,135*(1-h),'url(#lamp)',0)
let scale=child?1.25:1.22
stage+=P(child?Q:N,x,y,scale,{feet:child?stairsAt(h,[180,202],51,27,8,scale*.746).feet:undefined,phase:x*PI/(74*scale),bare:child,view:'profile',head:child?-14:5,e:paired?'closed':'relieved',targets:[[mix(x-25,651),mix(y-115,arm+27)],[mix(x+43,667),mix(y-127,arm+9)]],hand:'embrace'},h===1||h===0?'idle':'walk')

stage+=front.join("")
return h>.83?g(-430,-157,stage,1.55):child&&h>.21&&h<.51?g(480-1.73*x,326-1.73*y,stage,1.73):stage}
if(i===137){
let room=grad('morning','#f6b478','#976658')+b(0,0,960,540,'url(#morning)')+m(6,j=>g(15+j*157,16,b(0,0,145,211,'url(#glass)')+p('M4 4H130L4 136Z','#ffe6a9aa',0)))+p('M0 152L960 304V550H0Z','#6e5241')+p('M94 161L306 173L862 518H490Z','#fbc87644',0)
for(let j=0;j<24;j++){let row=Math.floor(j/6),x=87+j%6*150+34*sin(5*j)+16*cos(row*7),y=174+row*92+21*sin(j*3.7),z=.53+.093*row
if(j%3)room+=g(x,y,b(-42,-28,87,12,M)+b(-39,-16,8,23,D)+b(34,-16,9,22,D))
room+=P(names[j],x,y,z,{sit:j%3>0,crouch:j%3>0?24:0,head:12*sin(j*7)+(j%3===0?13:0)*e(965+(j%5)*.57,.74),look:t<965+(j%5)*.57?2:j%2?3:-3,e:j%2?'happy':'tired',view:j%4?'three':'profile',tilt:8*sin(j)},'idle',j%2===1,j%7===1?H.work_lamp:'')}
return room+p("M0 0H208L727 540H467Z","#ffcb7121",0)+steel(247,397,418,147)+g(534,360,H.lock_radio)}
if(i===138)return cabin+P(J,346,449,1.39,{e:'amused',targets:[[284,304],[411+136*e(a,2.36),309]]})+steel(162,327,912,290)+g(449+136*e(a,2.36),309,lunch)+g(783,292,H.lock_radio)
if(i===99){
let pulse=[683.06,683.47,684.8,685.21,685.62].reduce((v,t0)=>v+Math.max(0,1-Math.abs(t-t0)*4),0)
return roomWall+P(N,327,524,1.51,{view:'profile',e:'listening',head:-9*pulse,look:3})+steel(492,360,511,210)+g(706,302,H.lock_radio,1.66)+d(645,257,5+5*pulse,Y)}
if(i===58){
let h=e(r.begin,4.48),x=105+677*h,y=67+41*h
return sky+berth()+L(0,52,960,113,D,7)+g(x,y,d(0,0,16,Y)+L(0,7,0,45,M,6)+b(-44,38,88,54,'#4c9776',8)+b(-46,36,92,9,R))+m(21,j=>drowned(j,146+j*32+sin(j)*21,281+5*j+17*cos(5*j),.46+.018*j,e(r.begin+.17*j,.71)))}
if(i===141&&a<2.3)return roomWall+P(K,459,562,1.92,{look:3,head:8,e:'listening'})+steel(0,430,960,133)
if(i===141){
let theta=a*.74,point=h=>[606+222*cos(h),282+127*sin(h)]
let top=surface(0,t,true)+p('M0 0H960V62Q343 36 173 540H0Z',M)+m(28,j=>drowned(j,86+j*25+9*cos(j),381-293*Math.sqrt(j/28)+14*sin(j*7),.253,0,a*19))+m(56,j=>g(...point(theta-.28-j*.086),p('M-9 2l7 -5 14 6','none',2,'#c9e5ec99'),1.6-j*.024,31*j))+g(...point(theta),p('M-26 41V-25L0 -62L26 -25V41Z',W)+b(-21,-28,42,57,M,7)+b(-13,-22,29,16,D)+g(13,-13,bell,.29),1,Math.atan2(127*cos(theta),-222*sin(theta))*180/PI+90)
let [bx,by]=point(theta)
return t<996.36?g(480-2.7*bx,270-2.7*by,top,2.7):top}
if(i===2){
let h=e(12.5,.64)
return roomWall+b(283,188,208,287,'#654637',34)+P(K,393,502-37*h,1.61,{sit:true,head:24-29*h,e:h<.33?'closed':'listening',targets:[[315,337],[454,319-140*h]]})+steel(545,346,480,210)+g(779,304,H.lock_radio,1.24)}
if(i===5&&t>=28.48)return shaft+steel(270,64,456,362)+b(337,118,326,241,D,12)+L(340,245,459,202,R,26)+L(512,249,661,234,R,26)+(i===7?L(459,202,512,249,R,26):m(5,j=>L(460,194+j*4,480+j*4,198+j*5,Y,2)+L(511,241+j*4,497-j*3,235+j*6,Y,2)))
if(i===9||i===10||i===26||i===30){
return surface(0,t)+p('M0 0H263L460 540H0Z','#495662')+p('M548 0H733L960 478V540H790Z','#4d6070')+m(2,j=>g(287+j*106,95+j*246,g(0,0,steel(0,-16,343,46),1,i===30?19*e(phase5(),3):0)+m(12,k=>d(k*28,6,4,Y))))+g(193,81,cabin5(0,0),.6)+L(215,71,834,219,D,5)+tag(162,327,'CITY',115)+tag(827,102,'SEA',115)}
function phase5(){return a}
if(i===16||i===17||i===18)return gap+P(N,342,278,.76,{view:'profile',e:'worried'})+drowned(4,36+118*u,278,.8,0,118*u)+g(397,278,steel(0,-6,209,17),1,-85+(i===17?77*e(r.start,4):0))+sea(439)
if(i===27)return warehouse+steel(142,66,673,332)+m(6,j=>g(200+j%3*188,111+110*Math.floor(j/3),b(0,0,163,100,'#b58b60',5)+tag(80,59,'20',76)))+steel(134,54,Math.max(1,686*(1-e(r.start,1.4))),353)
if(i===31){let k=lim5(u*2),h=lim5(u*2-1),x=437+193*(u<.5?k:h),y=u<.5?189:264
return cabin+P(N,343+119*(u<.5?k:h),435,1.39,{view:'profile',targets:[[347,303],[x-19,y]],hand:'pencil'})+L(437,189,437+193*k,189,W,6)+L(437,264,437+193*h,264,W,6)+L(x-24,y,x,y,Y,9)}
function lim5(x){return Math.min(1,Math.max(0,x))}
if(i===32||i===75||i===92){return roomWall+P(N,517,542,1.85,{e:i===32?'amused':i===75?'confused':'sad',look:u<.55?-3:3,head:7*e(r.start+.4,1)})+steel(0,408,960,180)}
if([33,34,35,36,38].includes(i)){
let h=i<34?.61:i===36?1.56:1.19,z=1.8*sin(t*2.47),show=i===34||i===35
return sky+g(420+58*u,392,minnow(t,false,false,true)+d(-29,-107,22,'#99ada7')+d(-24,-109,4,D)+(show?g(-145,-153,p('M0 0H141V103Q74 '+(96+11*sin(t*4))+' 0 106Z',W)+T(62,69,'11',48,D)+(i===35&&u>.33?L(28,65,87,38,R,5)+T(109,73,'10',32,D):''),1,3*sin(t*3)):''),h,z)+sea(384+5*sin(t*2.5))+(i===38?steel(758,43,107,451)+m(15,j=>L(766,66+24*j,790+j%3*13,66+24*j,W,3))+tag(696,165,'6 MIN',121):'')}
if(i===40||i===41){
let x=413+171*sin(t*1.5),y=219+112*Math.abs(sin(a))
return sky+g(551,403,minnow(t),1.17,3*sin(t))+L(473,0,x,y-47,Y,5)+g(x,y,H.mail_trolley)+(i===41&&u>.6?g(x,y-23,d(0,0,20,'#81b2b4',2,9)+p('M-17 0L-33 -12V10Z',Y)): '')+sea(389)}
if(i===46||i===49||i===53||i===78){
return cabin+m(4,j=>P(names[4+j],90+174*j,401,.76,{view:'profile'}))+P(Q,356,434,1.45,{head:18-27*e(r.start,1.2),e:'confused'})+P(i===49?J:N,574,435,1.16,{view:'three',e:'listening'},'idle',true)}
if([50,51,54,55,57,58,62,63,70].includes(i)){
let v=i===62?u:1-u,xx=181+595*v
return sky+g(-49,55,cabin5(0,0),.83)+g(715,133,steel(0,0,360,255)+b(24,36,143,163,D)+T(125,28,'CANTEEN',20,W))+L(119,152,856,152,D,7)+g(xx,145,g(0,0,H.tide_wheel,.38,xx*3)+g(0,75,H.mail_trolley,1.42,8*sin(t*4)))+([51,58].includes(i)?m(16,j=>drowned(j,42+j*59,422+24*sin(j),.77,e(r.start+j*.08,.45)))+m(25,j=>L(j*43,303,j*43-35,489,M,3)):'')+(i===50?tag(503,356,'300 YARDS',200):'')}
if(i===56){let h=e(371.6,1.4)
return shaft+steel(299,59,405,339)+g(478,227,H.tide_wheel,2.92,112*h)+g(442,229,H.square_key,1.18,97*h)+L(543,233,645,214-66*h,Y,19)+L(724,34,724,112+221*h,W,5)+steel(679,105+221*h,91,89)+P(Q,267,451,1.92,{targets:[[303,306],[405,232]],hand:'tool'})}
if(i===68||i===66)return cabin+P(N,369,406,1.21,{targets:[[314,227],[444,230]]})+m(2,j=>g(314+130*j,269,H.work_lamp)+d(314+130*j,250,121*(1-u),'url(#lamp)',0))
if(i===74||i===64||i===60||i===61)return null
if(i===82){let h=e(r.start,2),k=e(r.start+2,1.15)
return cabin+P(Q,445,455,1.7,{targets:[[437,299],[505,274+44*k]],e:'worried'})+g(483,285+53*k,b(-57,-34,113-59*h,68-45*k,W,5))+b(384,327,116,41,'#335e45',4)}
if(i===86||i===87||i===107)return warehouse+steel(327,56,347,375)+b(383,143,236,130,D)+m(i===107?1:3,j=>drowned(j,447+j*51,309,.68,0,6*sin(a*6)))+m(7,j=>L(398+j*34,139,398+j*34,271,M,7))+L(302,367,721,286+9*sin(8*t),Y,27)
if(i===95||i===96){
let h=lim5((t-657.98)/.56)**2,w=e(658.54,2.05),x=473+66*h+261*w,y=226+165*h-22*Math.abs(sin(11*w))*(1-w)
let pic=roomWall+steel(0,411,960,170)+P(N,363,417,1.46,{e:t<655?'listening':'shocked',targets:[[296,287],[455,226]],hand:h?'open':'handle'})+d(x,411,26,'#030b1677',0,5)+g(x,y,d(-18,0,9,'none',5)+b(-13,-14,32,32,W,5)+b(-13,-10,32,4,'#7199b5'),1.14,45*h+765*w)+steel(571,211,413,39)+b(740,247,25,166,D)+g(663,172,H.lock_radio)
return t<658.55?pic:g(-428,-265,pic,1.59)}
if(i===97||i===103||i===105||i===106)return (i===97?warehouse:shaft)+b(641,50,286,359,D)+m(i===106?1:5,j=>i===106?drowned(4,459+u*214,413,1.24,0,214*u):P([S,J,'Jean','Gil','Ned'][j],102+j*134+u*80,414,.9+.09*(j%2),{view:'profile'},'walk',false,j===0?H.work_lamp:''))
if(i===102)return surface(0,t)+g(470,253,H.mail_trolley,3,15)+m(3,j=>g(382+89*j,247,b(-41,-55,82,110,W,3),1,j*21-13))+b(0,0,960,540,'#134f7f77',0,0)
if(i>=116&&i<=120||i===124||i===125){
let waterY=i===119?195+57*u:i===120?252+83*u:i>=124?353+21*(i-124+u):193+12*(i-116+u)
return sky+steel(54,81,861,433)+d(463,234,115,D)+g(463,234,H.tide_wheel,1.76)+m(9,j=>steel(87+j*61,120+35*j,70,434))+m(i<119?0:i===119?1:83,j=>{
 let x=124+(j*73%697),height=j?268+12*sin(j*4)+j*.73:240
 if(!j||j>68)return drowned(j,x,height+139,.66,0)
 return g(x,height,p('M-25 68L-22 29Q0 6 23 30L28 79Z',['#354652','#675365','#566353','#615452'][j%4])+g(0,0,d(0,0,17,j%3?'#81908b':'#8293a4',2,19)+p('M-17 -4Q-16 -26 6 -19L17 -8L-4 -12Z','#303b44',1)+d(-5,0,3,D,0,5)+d(6,0,3,D,0,5)+L(-4,11,6,10,D,2),1,22*sin(j*78)),.86+.19*sin(j*13))})+sea(waterY)}
if(i===126)return deck+P(N,376+u*104,421,1.18,{targets:[[355,294],[487+u*104,230]],hand:'grip'})+g(487+u*104,230,g(0,40,bell),1,57*sin(PI*2*e(875,1.5)))
if(i===128&&u<.73){
let h=e(893,.85)
return sky+cabin5(46,100)+L(0,132,960,58,D,9)+g(665,81,d(0,0,62,M)+d(0,0,49,D)+m(6,j=>g(0,0,L(0,0,45,0,Y,6),1,j*60))+d(0,0,13,M)+L(0,12,0,83,M,9)+p('M0 81q0 34 24 7','none',7,Y),1.25)+P(Q,377,519,1.45,{view:'profile',head:-22*h+34*e(897,.35),look:4,e:'listening'})+steel(0,516,960,90)}
if(i===128)return sky+g(430,414,minnow(t,true),1.52)+sea(405)
if(i===138)return cabin+P(J,334,438,1.42,{e:'amused',targets:[[282,290],[387+148*e(r.start,2),308]]})+steel(116,331,867,195)+g(431+148*e(r.start,2),312,lunch)+g(775,290,H.lock_radio)
if(i===140)return roomWall+P(K,459,562,1.92,{look:u<.41?-3:3,head:8*e(r.start+1.4,.6),e:'confused'})+steel(0,430,960,133)
return null}





