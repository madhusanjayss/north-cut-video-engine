from pathlib import Path as P
f=P('stage.mjs');s=f.read_text(encoding='utf-8-sig')
s=s.replace("phase:dist/(13*z)","phase:dist*Math.PI/(74*z)+j*2.37").replace("view:'three',tilt:12-20*turn,head:12-24*turn,look:3-6*turn","view:turn>.72?'profile':'three',tilt:9+6*sin(j*33)-17*ease(turn*1.3-.28),head:8+6*sin(j)-24*ease(turn*1.65),look:3-6*ease(turn*3)").replace("lag=.064*(32-j)+.2*sin(j)","lag=.088*(32-j)+.34*sin(j*8)+(j%8===2?.68:0)")
s=s.replace("phase:x/14","phase:x*PI/(74*.81)").replace("targets:h>.71?grips:null","targets:h>.45?grips.map(([X,Y],j)=>{let v=e(135.29,.64);return [x+42+(X-x-42)*v,y-116+(Y-y+116)*v]}):null").replace("[-34-66*sin(h*PI),-19-28*sin(h*PI)],[11-56*sin(h*PI),-11]","[-34-73*sin(h*PI)+14*fall,-19-40*sin(h*PI)],[11-98*sin(h*PI),-11-22*sin(h*PI)]")
s=s.replace('(Y+120-root)/.79','(Y+120-root)/.79-10').replace("if(t>154.8)return deck+","if(t>154.8){let cx=496-48*e(156.2,.89);return deck+").replace('[462,266]','[cx-21,265]').replace('[493+35*e(157,.5),267]','[cx+21+72*e(157,.5),265]').replace('g(496-48*e(156.2,.89),252,lunch)}','g(cx,252,lunch)}}')
s=s.replace('kitY=q?393:377+8*h','kitY=q?393:377').replace('targets:t>285.92?targets:[[433,237],[491,236]],feet:[[-31,-10-8*h],[24,-10-8*h]]',"""crouch:13*h,targets:targets.map(([X,Y],j)=>{let v=e(285.49+j*.05,.43),ax=409+49*j;return [ax+(X-ax)*v,281+(Y-281)*v]}),feet:[[-31,-10],[24,-10]]""")
s=s.replace("if(i===115){","if(i===114||i===115){").replace("P('Cal',x+24,y+134+h*h*371,.77,{id:7,dead:true,stride:.31*sin(t*5)})","""P('Cal',x+24+19*h,y+141+h*h*371,.77,{id:7,dead:true,view:'profile',tilt:-8+5*sin(t*4),feet:[[-32+25*sin(t*6),-24+21*cos(t*6)],[22-19*sin(t*6),-22-16*cos(t*6)]]})+(h===0?p('M'+x+' '+y+'l27 5 15 28 -41 -11Z','#48525a',2):'')""")
s=s.replace("return h>.977?'':drowned(j,x,y,.42+.016*j,0,h*526)","""let size=.39+.008*j+.06*sin(j*54),dy=Math.max(0,h-.73)*size*1024
return h>.997?'':drowned(j,x+12*sin(j*9)*h,y+dy,size,0,h*526)""")
s=s.replace('let paired=h>.91,arm=child?276:221',"""let wrap=e(child?961.05:954.21,.69),paired=wrap>.52,arm=child?269:207,down=child?e(960.42,.75):0
let mix=(x,y)=>x+(y-x)*wrap,rx=649-19*wrap
stage+=d(rx,420,58,'#09172866',0,9)""")
a=s.index('stage+=P(child?J:S');c=s.index('if(i===137)',a)
s=s[:a]+"""stage+=P(child?J:S,rx,418,1.22,{view:'profile',crouch:58*down,e:paired?'closed':child&&h<.55?'focused':'recognition',head:child?24*down:7,targets:[[mix(596,559),mix(247,arm+18)],[mix(690,552),mix(315,arm+35)]],hand:'embrace'},'idle',true)
if(!child)stage+=g(690,346,H.work_lamp,.91)+d(690,278,135*(1-h),'url(#lamp)',0)
let scale=child?1.25:1.22
stage+=P(child?Q:N,x,y,scale,{feet:child?stairsAt(h,[180,202],51,27,8,scale*.746).feet:undefined,phase:x*PI/(74*scale),bare:child,view:'profile',head:child?-14:5,e:paired?'closed':'relieved',targets:[[mix(x-25,651),mix(y-115,arm+27)],[mix(x+43,667),mix(y-127,arm+9)]],hand:'embrace'},h===1||h===0?'idle':'walk')
if(wrap>.75)stage+=g(562,arm+35,hand('embrace','#dfad87'),1.05,51)
return h>.83?g(-430,-157,stage,1.55):child&&h>.21&&h<.51?g(480-1.73*x,326-1.73*y,stage,1.73):stage}
""" +s[c:]
s=s.replace("if(wrap>.75)stage+=g(562,arm+35,hand('embrace','#dfad87'),1.05,51)","")
s=s.replace("x=71+j%6*151+32*sin(5*j),y=182+row*89+14*sin(j*3)","x=87+j%6*150+34*sin(5*j)+16*cos(row*7),y=174+row*92+21*sin(j*3.7)").replace("sit:j%3>0,e:j%2","sit:j%3>0,crouch:j%3>0?24:0,head:12*sin(j*7),look:j%2?3:-3,e:j%2")
f.write_text(s,encoding='utf8')

