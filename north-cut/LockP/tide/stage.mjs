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
let drowned=(j,x,y,z,turn=0,dist=0)=>draw('',x,y,z,dist?'walk':'idle','tired',false,'',t,{id:j,dead:true,view:'three',tilt:12-20*turn,head:12-24*turn,look:3-6*turn,phase:dist/(13*z),hands:[[26-94*turn,-112-j%4*8],[62-86*turn,-134]]})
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
if([3,4,127].includes(i))return sky+berth()+m(33,j=>{let x=140+22*j+sin(9*j)*48,y=204+5.5*j+16*sin(7*j),lag=.064*(32-j)+.2*sin(j);return drowned(j,x,y,.28+.016*j,e((i===127?882:22)+lag,.78)-(i===127?e(886.1+lag,.67):0))})+g(-48,63,cabin5(0,0),.71)
if(i===11)return cabin+b(105,257,152,205,'#643d32',42)+P(K,228,439,1.24,{sit:true,view:'profile',e:'tired'})+steel(316,321,687,272)+g(725,255,H.lock_radio,1.87)+g(853,250,L(0,-50,0,77,W,8)+b(-9,-66,19,67,R,4),1,19)+g(479,279,d(0,0,53,M,3,42)+p('M-48 6l-31 -33 41 11Z',M)+b(-13,-57,26,12,Y)+d(-28,43,5,'#80badf',1))
if(i===15||i===19){let h=i===19?e(118.7,1.66):0,x=i===15?76+271*u:306,px=x+48+415*h,py=194-139*sin(PI*h)
return gap+P(N,x,278,.79,{view:'profile',phase:x/13,hand:'handle',head:i===19?9*sin(a*6):0,targets:[[x-29,199],[x+48+28*h,163-17*h]]},i===15?'run':'idle')+g(px,py,caseBox(),.73,h*312)+sea(440)}
if(i===20)return cabin+steel(-14,342,1007,228)+g(365,271+17*e(122,.28),caseBox(e(122.26,.42)),1.54)+m(9,j=>g(399+e(122.32,.71+j*.11)*(32+j*40),341+j%3*25,H.square_key,.51,j*17))+g(579,316,lunch)
if([21,22,23,24].includes(i)){
let h=z(134.73,1.23),fall=e(137.26,1.14),x=t<133.68?316-44*e(132.15,.28)-53*e(132.88,.33):219+160*z(133.68,1.05)+185*h+11*fall,y=279-369*h*(1-h)+131*h*h+83*fall,grips=['ledgeL','ledgeR'].map((k,j)=>{let [X,Z]=sockets.bridge[k],slip=e(136.58+j*.17,.61),q=sockets.bridge[j?'bumperR':'bumperL'];return [X-24*slip+(q[0]-X+24)*fall,Z+(q[1]-Z)*fall]})
let hero=P(N,x,y,.81,{view:'profile',wet:fall>0,phase:x/14,tilt:17+19*sin(h*PI),hand:fall?'handle':'ledge',rotation:0,targets:h>.71?grips:null,feet:h>0?[[-34-66*sin(h*PI),-19-28*sin(h*PI)],[11-56*sin(h*PI),-11]]:undefined},h>.55?'idle':'run')
if(i===23)hero+=m(2,j=>{let h=z(144.15+j*2.34,1.42);return drowned(j+4,279+165*h,279+409*Math.max(0,(h-.64)/.36)**2,.78,0,165*h)})
if(i===24){let f=e(150.75,4)*6,root=478-f*30,points=[0,1].map(j=>{let n=Math.floor((f+j)/2)*2-j;return [505+j*57,332-30*(n+2*ease(f-n-1))]})
hero=P(N,535,root,.79,{view:'back',targets:points,feet:points.slice().reverse().map(([X,Y])=>[(X-535)/.79,(Y+120-root)/.79]),wet:true,hand:'rung'})
if(t>154.8)return deck+P(N,356,418,1.19,{wet:true,targets:[[315,298],[462,266]]})+P(K,583,418,1.19,{targets:[[636,272],[493+35*e(157,.5),267]]},'idle',true)+g(496-48*e(156.2,.89),252,lunch)}
let pic=gap+hero+sea(441)+splash(543,438,z(138.1,.75))
return t>136.22&&t<137.36?g(-1066,-425,pic,2.46):pic}
if(i===37||i===43&&t<287.4){
let q=i===37,h=e(285.9,.52),start=suspension(t<286?t-284.5:1.5,[520,-60],274,.95),[X,Z]=start,kitX=q?416:430,kitY=q?393:377+8*h
let body=sky+g(480,493,minnow(t),1.84)+steel(74,377,799,43)
if(q){let H=e(247,.9)-e(248.3,1.2)+e(250,1)-e(252,1);return body+P(Q,kitX,kitY,1.29,{sit:true,targets:[[460,254+85*H],[498,254+85*H]]})+g(480,278+85*H,b(-49,-21,98,47,'#f48442',5)+b(-51,-20,102,8,Y),1,-35*H)+sea(405)}
let targets=['rimL','rimR'].map(n=>socket('rescue.'+n,X,Z+56.4,1.2))
let basket=g(X,Z+56.4,H.mail_trolley,1.2)
let frame=body+L(520,-60,X,Z,Y,4)+basket+P(Q,kitX,kitY,1.27,{view:'profile',hand:'handle',rotation:0,targets:t>285.92?targets:[[433,237],[491,236]],feet:[[-31,-10-8*h],[24,-10-8*h]]})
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
if(i===115){let r=-62*e(788.4,2.98),[x,y]=socket('ladder.rung4',428,170,1,r),h=z(791.4,.72)
return sky+steel(-36,170,464,451)+g(428,170,b(-9,0,16,314,Y)+b(90,0,14,314,Y)+m(10,j=>b(0,j*30,96,9,Y))+p('M0 120L33 115L18 148Z','#75465b'),1,r)+P(K,363,168,.62,{targets:[[399,72],[413,71]],hand:'handle'})+L(413,71,428,170,M,7)+d(428,170,17,Y)+P('Cal',x+24,y+134+h*h*371,.77,{id:7,dead:true,stride:.31*sin(t*5)})+sea(433)+splash(x+14,437,z(791.82,.64))}
if(i===121)return shaft+steel(203,88,559,305)+L(201,236,446,211,R,21)+L(446,211,471,209,Y,7)+L(483,246,513,242,Y,8)+L(513,242,774,239,R,21)+m(11,j=>d(476+sin(j*7)*58*e(833,.45),218+cos(j)*45*e(833,.45),3,Y,0))
if(i===130){
let roll=6*sin(2.3*a),ang=5*roll,[x,y]=transform([103,0],546,242,1,ang),pull=Math.max(0,-roll/6)
let deck=b(445,81,16,311,Y)+L(448,90,511,90,Y,7)+L(494,90,494,147,D,6)+g(494,178,bell,1,-25*pull)+b(510,226,213,161,W)+b(541,239,146,127,D)+p('M544 242H682V282L651 257L599 289L573 261Z','#7eabb7')+g(546,242,b(0,0,103,99,'none',1,7),1,ang)+L(494+15*pull,213,x,y,Y,4)+p('M20 385H940L841 494H120Z',W)+b(76,407,800,12,R)
if(t<914.96)deck+=P(N,376,385,1.22,{view:'profile',targets:[[473,142],[499,146]],hand:'handle'})+P(Q,714,385,1.28,{view:'profile',targets:[[x,y],[x+21,y+6]],hand:'rope'},'idle',true)
return sky+g(480,397,g(-480,-397,deck),1,roll)+sea(465)}
if(i>=131&&i<=133){
let v=e(918,24),X=604+242*v,Y0=220+49*v,roll=5*sin(t*2.65),[bx,by]=socket('boat.bow',X,Y0,-.43,roll)
let art=sky+g(X,Y0,minnow(t,true,true,false,roll),.43,roll)+p('M-36 150L290 198L896 534H-50Z',M)+L(0,163,842,515,Y,5)
art+=m(26,j=>{let dt=t-(j<6?918.82+j*.101:921.48+(j-6)*.06),h=Math.min(1,Math.max(0,dt/(9+j*.394+sin(j)*1.1)))
let x=40+(j*113%265)+h*526,y=208+3.9*j+318*h+23*sin(j*41)
return h>.977?'':drowned(j,x,y,.42+.016*j,0,h*526)})
if(i===132)art+=P(K,112,351,.88,{targets:[[145,243],[176,246]],hand:'rope'})+p('M23 332Q71 282 145 243L176 246L'+bx+' '+by,'none',4,W)+tag(469,109,(30+30*Math.min(2,Math.floor(u*3)))+' YARDS',171)
return art+sea(404)}
if(i===44||i===93||i===134){
if(i===134&&t<944.76)return shaft+dial(1-e(942.78,.79),'PRESSURE',Math.round(14*(1-e(942.78,.79)))+' PSI')
if(i===44&&t<296)return sky+steel(445,101,111,297)+L(244,183,483,183,W,8)+L(516,341-e(293,2.56)*158,763,341-e(293,2.56)*158,W,8)
let h=i===93?0:e(i===44?296:945,2.85),ang=-36+81*h,x=545,y=255
let targets=[-39,39].map((v,j)=>socket('wheel.spoke',x,y,2.36,ang+v-(j?23*ease((h-.64)/.25):0)))
return shaft+steel(0,437,960,120)+g(x,y,H.tide_wheel,2.36,ang)+P(N,358,437,1.18,{view:'three',targets,hand:'wheel',e:i===93?'worried':'determined'})+g(748,253,b(-18,-45,43,95,M)+b(-79+55*h,-13,101,26,Y))}
if(i===135||i===136){
let child=i===136,h=child?e(959,2.52):e(952.4,2.4),[x,y]=child?stairsAt(h,[180,202],51,27,8,.93).root:[314+265*h,418],stage=child?sky+m(9,j=>steel(...socket('stairs.tread'+j,0,0),56,460))+steel(622,418,410,210):shaft+b(434,39,400,382,D)+steel(434,39,Math.max(2,400*(1-e(949.4,1.29))),382)
let paired=h>.91,arm=child?276:221
stage+=P(child?J:S,649,418,1.22,{view:'profile',sit:child&&h>.59,e:paired?'closed':'recognition',head:12,targets:paired?[[562,arm],[585,arm+29]]:[[588,241],[699,235+113*h]]},'idle',true)+(!child?g(699,275+113*h,H.work_lamp,.91)+d(699,275,141*(1-h),'url(#lamp)',0):'')
stage+=P(child?Q:N,x,y,1.25,{feet:child?stairsAt(h,[180,202],51,27,8,.93).feet:undefined,bare:child,view:'profile',e:paired?'closed':'relieved',targets:paired?[[647,arm-5],[663,arm+24]]:null,hand:'embrace'},paired?'idle':'walk')
return child?g(34,75,stage,.9):stage}
if(i===137){
let room=grad('morning','#f6b478','#976658')+b(0,0,960,540,'url(#morning)')+m(6,j=>g(15+j*157,16,b(0,0,145,211,'url(#glass)')+p('M4 4H130L4 136Z','#ffe6a9aa',0)))+p('M0 152L960 304V550H0Z','#6e5241')+p('M94 161L306 173L862 518H490Z','#fbc87644',0)
for(let j=0;j<24;j++){let row=Math.floor(j/6),x=71+j%6*151+32*sin(5*j),y=182+row*89+14*sin(j*3),z=.53+.093*row
if(j%3)room+=g(x,y,b(-42,-28,87,12,M)+b(-39,-16,8,23,D)+b(34,-16,9,22,D))
room+=P(names[j],x,y,z,{sit:j%3>0,e:j%2?'happy':'tired',view:j%4?'three':'profile',tilt:8*sin(j)},'idle',j%2===1,j%7===1?H.work_lamp:'')}
return room+steel(247,397,418,147)+g(534,360,H.lock_radio)}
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
let waterY=236+(i-116)*26+u*29
return sky+steel(54,81,861,433)+d(463,234,115,D)+g(463,234,H.tide_wheel,1.76)+m(9,j=>steel(87+j*61,120+35*j,70,434))+m(i===119?1:21,j=>drowned(j,149+j*34,422+sin(j)*32,.72))+sea(waterY)}
if(i===126)return deck+P(N,376+u*104,421,1.18,{targets:[[355,294],[487+u*104,230]],hand:'grip'})+g(487+u*104,230,g(0,40,bell),1,57*sin(PI*2*e(875,1.5)))
if(i===128&&u<.73){
let h=e(893,.85)
return sky+cabin5(46,100)+L(0,132,960,58,D,9)+g(665,81,d(0,0,62,M)+d(0,0,49,D)+m(6,j=>g(0,0,L(0,0,45,0,Y,6),1,j*60))+d(0,0,13,M)+L(0,12,0,83,M,9)+p('M0 81q0 34 24 7','none',7,Y),1.25)+P(Q,377,519,1.45,{view:'profile',head:-22*h+34*e(897,.35),look:4,e:'listening'})+steel(0,516,960,90)}
if(i===128)return sky+g(430,414,minnow(t,true),1.52)+sea(405)
if(i===138)return cabin+P(J,334,438,1.42,{e:'amused',targets:[[282,290],[387+148*e(r.start,2),308]]})+steel(116,331,867,195)+g(431+148*e(r.start,2),312,lunch)+g(775,290,H.lock_radio)
if(i===140)return roomWall+P(K,459,562,1.92,{look:u<.41?-3:3,head:8*e(r.start+1.4,.6),e:'confused'})+steel(0,430,960,133)
return null}




