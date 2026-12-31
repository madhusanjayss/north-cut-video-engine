import {g,box as b,dot as d,path as p,many as m,txt as T} from '../engine/source/art.js'
import {names,draw,hand} from './cast.mjs'
import {harborArt as H} from '../assets/harbor.js'
const B='#99dfff',D='#101f31',M='#415469',Y='#f7bc50',R='#c94532',W='#f9eed4',K='lock_keeper',N='nell',Q='kit',J='june',S='surveyor',{sin,cos,PI}=Math
const line=(x,y,X,Z,c=D,w=4)=>p('M'+x+' '+y+'L'+X+' '+Z,'none',w,c)
const plate=(x,y,w,h)=>g(x,y,b(0,0,w,h,M)+b(0,0,w,7,'#84969e',0,0)+m(Math.floor(w/56),j=>d(14+j*56,16,3,'#b6c2c4',1)+line(12+j*56,24,11+j*56,32+j%4*11,'#34495a',2)))
export function direct({s,t,r,i,a,u,sky,water,stairs,gap,P,ghost,boat,rail,roomWall,warehouse,cabin,shaft,engine,dial,tag,ring,cup,tower,ease}){
let ramp=(at,dur)=>ease((t-at)/dur),lim=x=>Math.max(0,Math.min(1,x)),grip=(x,y,X,Z,z,flip=false)=>[(X-x)/z*(flip?-1:1),(Z-y)/z]
let dock=sky+plate(-20,279,418,290)+plate(611,279,410,290)+d(615,360,49,D)+d(615,360,26,M)
let sea=y=>water(y)+m(35,j=>g(495+207*sin(8*j+.25*t),y+j*4.7,p('M-31 0l13 -2 19 3 23 -3','none',1+j*.044,'#d4eaff55'),.36+j*.031))
let taped=H.tide_bell+b(-14,-38,28,10,R,2)
let boatDeck=sky+p('M19 381L931 381L824 493H102Z',W)+plate(133,385,663,31)+b(155,409,630,14,R)
let mob=(move=false,ret=false)=>m(26,j=>{
let delay=j<6?918.82+j*.095:921.48+(j-6)*.071,dt=Math.max(0,t-delay),h=move?Math.min(1,dt/(3.6+j%4*.36)):0
let y=235+j*6+16*sin(j*8),x=83+j*16+62*sin(j*5),turn=ramp((ret?884:22)+j*.103+.19*sin(j),.65)-(ret?ramp(887+j*.045,.5):0)
if(!move){x=125+25*j+55*sin(7*j);y=200+8*j+9*sin(j*5)}
return P(names[(j*7)%24],x+h*625,y+h*194,.33+j*.019,{dead:true,view:j%3?'profile':'front',look:turn*4-2,head:10-21*turn,tilt:7+j%14,phase:h*43+j, stride:h?undefined:0},h?'walk':'idle',!move&&turn<.58)})
let stair=(j)=>[180+j*51,202+j*27]
let steps=m(9,j=>plate(...stair(j),58,315))
if(i===3||i===4)s=sky+p('M-40 150L420 172L1032 403V545H-40Z','#435569')+line(0,158,963,493,Y,6)+mob()
if(i===5){let x=229+187*ramp(27,1.08);s=shaft+plate(545,75,212,328)+b(601,144,98,182,D,14)+b(614,154,73,125,R,12)+d(651,364,9,Y)+g(x,209,line(-550,101,-66,4,'#2262ab',96)+b(-78,-43,61,96,D,12)+g(0,0,hand('point','#35425a'),4.6,-90))}
if(i===21||i===22){
let h=lim((t-134.73)/1.23),fall=ramp(137.31,1.14),x=t<133.68?316-44*ramp(132.15,.28)-53*ramp(132.88,.33):219+160*lim((t-133.68)/1.05)+172*h+9*fall,y=279-102*4*h*(1-h)+124*h*h+84*fall
let slip=30*ramp(136.68,.62),target=619-slip,ty=279+fall*40,hold=h>.78
let o={view:'profile',head:-10,tilt:hold?0:8+22*sin(h*PI),hand:'grip',hands:hold?[grip(x,y,target,ty,.78),grip(x,y,target+13,ty,.78)]:undefined,feet:h>0?[[-47*sin(PI*h)-19,-13],[-81*sin(PI*h)+18,-11]]:undefined,phase:x/15}
s=dock+P(N,x,y,.78,o,hold?'idle':'run')+sea(441)+(fall>.65?ring(541,445):'')
if(t>136.11&&t<137.38)s=g(-1315,-573,s,3.02)
}
if(i===23)s=dock+m(2,j=>{let h=lim((a-.7-j*2.22)/1.55);return ghost(j+2,268+195*h,279+330*Math.pow(Math.max(0,(h-.59)*2.43),2),.77)})+sea(441)
if(i===24){let h=ramp(151,3.55),y=495-h*206
s=dock+b(503,192,11,271,Y)+b(580,192,11,271,Y)+m(9,j=>b(507,204+30*j,78,8,Y))+P(N,548,y,.8,{view:'back',hands:[[-43,-180-19*sin(21*h)],[43,-180+19*sin(21*h)]],feet:[[-28,-23+17*sin(21*h)],[28,-23-17*sin(21*h)]]})+sea(442)
if(t>155)s=sky+rail+P(N,387,419,1.21,{hands:[[-42,-119],[68,-137]]})+P(K,552,419,1.21,{hands:[[-42,-119],[68,-137]]},'idle',true)+g(470-23*ramp(156,.6),242,b(-38,0,76,17,Y,6)+b(-38,5,76,5,'#669052'))}
if(i===42)s=sky+rail+P(N,534,469,1.64,{look:t<282?-3:3,head:12*ramp(282,.46),e:'annoyed'},'idle',true)+g(291,164+450*u*u,d(0,0,38,'#94c5cd',2,17)+p('M-37 0L-65 -20V20Z',M),1,220*u)
if(i===43){
let theta=.92*(1-ramp(284.48,1.73)),X=514+272*sin(theta),Z=272*cos(theta)-56
let basket=g(X,Z+57,H.mail_trolley,1.2),z=.746*1.25,kit=P(Q,433,380,1.25,{view:'profile',hands:[grip(433,380,459,Z+33,z),grip(433,380,484,Z+34,z)],hand:'grip',feet:[[-21,-11],[23,-11]]})
s=boatDeck+line(514,-56,X,Z,Y,5)+basket+kit
if(t<286.03)s=boatDeck+line(514,-56,X,Z,Y,5)+basket+P(Q,433,380,1.25,{view:'profile',hands:[[33,-139],[60,-145]]})
else if(t<287.4)s=g(-340,-215,s,1.77)
else if(t<289.3)s=boatDeck+b(539,281,29,105,D)+b(514,273,80,23,M)+p('M980 60Q783 '+(420-221*ramp(287.6,1.18))+' 559 301L471 303','none',8,Y)+P('Mira',396,379,1.12,{hands:[[31,-92],[67,-68]],hand:'grip'})
else {let h=ramp(289.3,3.46);s=sea(0)+plate(0,0,213,550)+line(194,94,247,189,Y,7)+g(248,188,p('M0 0L86 -79H542V79H86Z',W)+b(184,-58,219,116,M,13)+d(28,0,12,D)+m(14,j=>d(90+j*29,86+sin(t*6+j)*6,7,W,0,3)),1,9+66*h)}}
if(i==47||i==48)s=stackSafe()
function stackSafe(){return warehouse+m(6,j=>g(201+j%3*189,72+119*Math.floor(j/3),b(0,0,173,110,'#c49562')+b(69,0,30,110,'#e6c797')+tag(86,68,'20',65)))+tag(480,389,i==48?'9 FULL DAYS  ·  4 MEALS LEFT':u<.57?'120 − 8 = 112':'112 MEALS  ·  12 PEOPLE',493)}
if(i==98||i==99){let h=36*Math.pow(Math.max(0,1-Math.abs(t-682.36)/.45),2);s=shaft+plate(47,66,855,319)+g(h,0,b(102,155,27,151,R)+b(129,224,563,17,Y)+d(693,233,18,D))+m(3,j=>b(210+171*j,193,26,85,M,4))+g(791,217,H.tide_bell,1.45,h*.37)}
let broken=b(509,232,212,137,D)+p('M511 234H714L711 274L681 252L651 273L606 245L549 297L551 259Z','#75a2ae')+p('M513 363L533 332L550 349L593 324L588 363Z','#75a2ae')
if(i===113)s=boatDeck+b(215,170,568,215,W)+broken
if(i==114||i==115){
let rot=-65*ramp(788.4,2.98),ang=rot*PI/180,h=lim((t-791.4)/.83),x=428-114*sin(ang),y=107+114*cos(ang)
s=sky+plate(-80,108,510,454)+g(428,107,b(-11,0,14,331,Y)+b(101,0,14,331,Y)+m(9,j=>b(0,36*j,104,9,Y))+p('M3 109L51 102L32 147Z','#73505e'),1,rot)+d(428,107,18,M)+P('Cal',x+51,y+181+319*h*h,.86,{dead:true,hang:true,tilt:-15,stride:.49*sin(t*4)},'walk')+(h?'':p('M'+x+' '+y+'l29 8 44 52 -55 -2Z','#73505e'))+sea(427)+(h>.62?ring(x+52,431):'')
if(i==115&&t<789.11)s+=P(K,318,281,1.01,{hands:[[45,-138],[103,-169]],hand:'grip'})}
let wheel=(deg)=>{let w=deg*PI/180,x=543,y=235
return shaft+g(x,y,H.tide_wheel,2.13,deg)+P(N,376,428,1.26,{view:'profile',hands:[-1,1].map(j=>grip(376,428,x-86*cos(w+j*.48),y+86*sin(w+j*.48),1.26)),hand:'grip'})}
if(i==44||i==93||i==134&&t>=944.76)s=i==44&&u<.52?sky+plate(423,91,123,340)+line(158,210,477,210,W,8)+line(493,325-ramp(293.2,2.64)*115,771,325-ramp(293.2,2.64)*115,W,8):i===93&&u>.5?shaft+dial(1-ramp(641,1.4),'PRESSURE','0 PSI'):wheel(i===134?105*ramp(945,2.8)-43:i===44?105*ramp(296,2.6)-43:-43)
if(i===126)s=sky+rail+P(N,446,421,1.24,{hands:[[-30,-136],[81,-150]],hand:'grip'})+g(546,235,g(0,35,taped,.91),1,43*sin(a*4))
if(i===127)s=t>887.5?shaft+g(465,254,H.tide_bell,2.15,15*sin(t*4)):sky+plate(38,201,941,327)+mob(false,true)
if(i===128)s=sky+rail+P(Q,337,421,1.54,{head:-13+22*u,look:3})+line(608,0,608,144,D,8)+g(608,144,H.tide_wheel,1.4)
if(i==130){
let roll=6*sin(a*2.6),pull=lim((t-914)*1.2)*Math.max(0,roll/6),swing=-31*pull,wx=541+105*cos(swing*PI/180),wy=253+105*sin(swing*PI/180),bellX=471+13*pull
let assembly=b(411,41,16,345,Y)+line(417,92,501,92,Y,10)+line(471,92,471,137,D,6)+b(483,221,254,165,W)+broken+g(541,253,b(0,0,113,91,'none',0)+p('M0 0H105V90H0Z','none',7,M),1,swing)+line(bellX,211,wx,wy,Y,4)+g(471,172,taped,1.02,-17*pull)+P(N,344,382,1.23,{view:'profile',hands:[[84,-185],[93,-201]],hand:'grip'})+P(Q,712,382,1.32,{hands:[[62,-122],[81,-124]],hand:'grip'},'idle',true)
s=sky+g(480,370,g(-480,-370,assembly+p('M50 373H878L817 464H122Z',W)+b(99,391,756,12,R)),1,roll)+sea(454)
if(t>911.9&&t<914.85)s=g(-528,-178,s,1.84)
}
if(i>=131&&i<=133){
let h=ramp(918.3,23)
s=sky+g(508+h*292,157,boat,.39)+p('M0 195L238 236L905 481H0Z',M)+line(0,202,863,485,Y,7)+mob(true)+sea(395)
if(i===132)s+=line(0,212,694+h*255,260,W,3)+P(K,97,342,.78,{hands:[[65,-155],[76,-166]],hand:'grip'})}
if(i==135||i==136){
let kid=i===136,h=kid?ramp(959,2.55):ramp(952.3,2.25),x=kid?182+h*398:275+290*h,y=kid?202+216*h:418
s=kid?sky+steps+plate(588,418,423,145):shaft+b(473,24,358,397,D)+b(473,24,Math.max(8,355*(1-ramp(949.3,1.65))),391,M)+g(723,255+h*111,H.work_lamp,1.02)+d(723,255+h*111,191*(1-h),'url(#lamp)',0)
s+=P(kid?J:S,641,418,1.24,{e:'relieved',tilt:kid?19*h:6,head:8,hands:[[57,-131],[80,-155]]},'idle',true)
let feet=kid&&h<.92?[0,1].map(j=>{let f=h*8,k=Math.min(8,Math.max(0,Math.floor((f+j)/2)*2-j)),b=lim(f-k-1);return [(182+51*(k+2*b)-x)/.93,(202+27*(k+2*b)-y-12-17*sin(b*PI))/.93]}):undefined
s+=P(kid?Q:N,x,y,1.25,{feet,view:'profile',bare:kid,e:'relieved',hands:h>.82?[[48,-159],[61,-148]]:undefined,tilt:8},h>.92?'idle':'walk')
if(h>.91)s+=p('M645 221Q635 264 557 '+(kid?267:222),'none',29,kid?'#834d78':'#537477')+g(557,kid?267:222,hand('grip'))
}
if(i===137)s=sky+b(34,44,892,392,'#915d4033')+m(6,j=>b(41+j*173,0,11,407,M))+plate(0,411,975,153)+m(24,j=>{let x=86+(j%8)*111+35*sin(j*12),y=240+Math.floor(j/8)*89+21*sin(7*j);return P(names[j],x,y,.68+.06*Math.floor(j/8),{view:j%3?'profile':'front',tilt:8*sin(j),e:'happy'},'idle',j%3==2)})+b(0,404,960,10,Y)
if(i===141)s=sea(0)+p('M0 0H960V62Q343 36 173 540H0Z',M)+m(28,j=>ghost(j,88+j*25,382-292*Math.sqrt(j/28),.26))+m(57,j=>g(610+219*cos(a-j*.093),275+142*sin(a-j*.093),d(0,0,7-j*.11,'#b9e2e78a',0,2)))+g(610+219*cos(a),275+142*sin(a),p('M-26 41V-25L0 -62L26 -25V41Z',W)+b(-20,-25,40,54,M,8),1,Math.atan2(142*cos(a),-219*sin(a))*180/PI+90)
if(i==31)s=cabin+P(N,345,428,1.27,{view:'profile',hands:[[24,-91],[94,-167+39*u]],hand:'point'})+line(469,194,469,194+51*u,W,4)+line(468,196,697,196,W,3)+line(468,249,696,249,W,3)
if(i==37)s=boatDeck+P(Q,411,382,1.58,{hands:[[33,-106],[71,-121]],view:'profile'})+g(485,243,b(-38,-10,85,44,'#e87041',8)+b(-43,-13,96,10,Y),1,25*sin(t*3))+m(22,j=>d(493+sin(j)*27-101*((t+j*.07)%1),224-56*sin(((t+j*.07)%1)*PI),3,B,0))
if(i==56)s=shaft+plate(335,92,354,313)+g(506,244,H.tide_wheel,2.8,110*ramp(373,2))+g(482,241,H.square_key,1.24,85*ramp(373,2))+P(Q,303,452,1.88,{hands:[[37,-131],[96,-148]],hand:'grip'})
if(i==59)s=warehouse+plate(-15,351,996,205)+m(3,j=>g(231+j*133,276,b(-59,-65,119,142,'#b59a78',31)+m(8,n=>d(n%3*30-33,Math.floor(n/3)*37-26,17,'#d8984c'))+b(-37,-74,73,14,D)))+b(596,241,86,110,'#9bb6b4',13)+b(590,241,98,10,M)+g(711,322,b(-58,-35,116,78,W)+m(4,j=>line(-45,-25+j*14,40,-25+j*14,M,2)),1,21)
if(i==69)s=sky+rail+P(N,427,420,1.34,{view:'profile',head:-21,hands:[[14,-93],[98,-226]],hand:'point'})+d(691,61,34,W,0)
if(i===72||i===73)s=cabin+g(480,275,g(0,0,H.mail_trolley,3.1)+g(0,-51,taped,1.55)+g(-151,-73,b(0,0,305,21,R,5),1,-72*ramp(483,1.4)))
if(i==82)s=cabin+P(Q,447,468,1.87,{hands:[[24,-123],[58,-132]]})+g(511,284+28*u,b(-27,-27,54,53,W),1-.63*u)
if(i==109||i==110)s=b(0,0,960,540,D)+m(6,j=>g(480,252,b(-503,-255,1006,510,M,16)+b(-464,-233,928,466,D)+b(-447,-214,888*ramp(747+j*1.66,.54),428,'#304857',4)+d(0,-219,6,t>750?R:Y),Math.pow(.72,j)))+P(S,324,440,1.22,{view:'profile'},'walk',false,H.work_lamp)+g(676,365,H.lock_radio,1.76)+(t>750?b(595,319,112,36,D):'')
if(i===83||i===84||i===85&&u<.42){
let k=i===84?ramp(570,.44):0,h=i===84?ramp(570.36,.56)-ramp(576.14,.61):0
s=roomWall+plate(-51,382,1090,184)+P(Q,319,434,1.81,{hands:[[28,-114],[66,-121-25*k]],e:h>.4?'shocked':'focused'})+g(601,301,H.lock_radio,2.24)+g(751+63*h,308+45*h,line(0,-10,0,70,W,9)+b(-13,-64,26,73,R,6),1,14+72*h)+d(673,264,8,h>.4?D:'#b1f99a')+p('M567 362Q380 449 412 251','none',6)+g(414,256-40*k,b(-17,-32,34,64,D,9)+m(4,j=>line(-10,-21+j*6,10,-21+j*6,M,3)))
}
return s}



