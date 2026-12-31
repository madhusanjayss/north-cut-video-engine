from pathlib import Path as P
def read(n):return P(n+'.mjs').read_text(encoding='utf-8-sig')
def save(n,s):P(n+'.mjs').write_text(s,encoding='utf8')
s=read('cast')
s=s.replace('let legs=',"""let sink=o.crouch??(gait?4*(1-Math.abs(sin(clock))):0)
let legs=""").replace('13*narrow,-101','13*narrow,-101+sink').replace('if(!side&&!o.sit)','if(!side&&!o.sit&&!o.feet&&!gait)').replace('if(o.sit)knee','if(sink>11)knee=[foot[0]+35,-37];else if(o.sit)knee')
s=s.replace('let torso=',"""if(!rear){
 skull+=p('M-28 -15Q-19 -32 -4 -30','none',2,'#fff8e25b')+d(side?4:-16,9,6,dead?'#36403644':'#d376613e',0,3)
 if(dead)skull+=j%4===0?b(-34,-28,63,13,'#544641',3):j%4===1?p('M-30 0L-28 -21L-12 -26L-16 -12Z','#a9a49b',1):p('M-8 7l5 3 -3 6','none',1.4)
}
let torso=""").replace('let arm=i=>{',"""torso+=g(0,0,p('M-32 -155L-30 -131L-34 -101M-37 -103L-15 -100M20 -100L35 -103','none',2,'#fff0ce6a')+p('M-38 -99Q0 -91 39 -99L40 -91Q2 -84 -39 -91Z','#0b1b3559',0)+p('M-31 -119l14 -6 -9 8M24 -108l9 -5 -6 8','#10192d54',0)+(dead?p('M-32 -96l7 -13 5 8 4 -5 -2 15M12 -150l14 8 -4 6Z','#26313f',1):blue&&!rear?p('M18 -156h9l-4 8Z','#254966',0):nell?b(-27,-146,19,5,'#eebf89',2,1):june?p('M-30 -178Q-5 -148 33 -173L20 -159Q-6 -143 -30 -166Z','#63325b',1):''),w/40+' 1')
let arm=i=>{""").replace('s*(w-6),-169','s*(side?13:w-6),-169+(gait?s*5*q:0)').replace('if(target)mark','h=[h[0],h[1]-(target?sink:0)];mid=elbow(sh,h,h[1]<-141?1:-s,47);dir=Math.atan2(mid[0]-h[0],h[1]-mid[1])*180/Math.PI\nif(target)mark').replace('y+h[1]*z','y+(h[1]+sink)*z').replace('g(...h,b(-11','g(...mid,p("M-11 -3l14 4 -9 4","none",1.7,"#17233677"))+g(...h,b(-12,-23,24,7,nell?"#eac28a":coat,2,1)+b(-11')
s=s.replace("let upper=arm(0)+torso+g(0,-214,skull,kid?1.1:1,(o.head||0)+(dead?j%23-11:0))+arm(1)","""let upper=arm(0)+torso+g(side?6:0,-214,skull,kid?1.1:1,(o.head||0)+(dead?j%23-11:0)+(gait?3*q:0))+arm(1)""").replace('legs+g(0,-103','legs+g(0,-103+sink')
s=s.replace('let clock=',"if(dead)narrow*=.82+.07*(j%6)\nlet clock=").replace('j%23-11','j*11%29-14')
s=s.replace("return g(0,0,b(-10","""if(grasp)return g(0,0,p('M-11 -7Q-5 -14 7 -9L12 1L8 10L-8 9Z',skin,1.8)+m(4,i=>b(-10+5*i,-1,5.6,12-i,skin,2.6,1))+p('M-10 5Q-16 -7 -6 -7L4 -3Q6 3 -1 3L-5 2',skin,1.5),side+' 1')
return g(0,0,b(-10""")
save('cast',s)
s=read('sockets')
s=s.replace("return [-1,1].map(s=>[s*width+(gait?s*stride*Math.sin(phase):0),-10-(seated?34:0)-(gait?26*Math.max(0,s*Math.cos(phase)):0)])","""return [-1,1].map(s=>{
 if(!gait)return [s*width,-10-(seated?34:0)]
 let v=((phase/(2*Math.PI)+(s>0?.5:0))%1+1)%1,r=(v-.5)*2
 return [v<.5?stride*(1-4*v):stride*(2*ease(r)-1),-10-(v<.5?0:26*Math.sin(Math.PI*r))]})""")
save('sockets',s)
s=read('quay').replace('let mx=686,sy=bright?168:91','let mx=686,sy=bright?168:91').replace("m(26,j=>g(j*47", """m(7,j=>g(49+149*j,121+15*sin(j*29),p('M-140 58L-54 21L-21 32L13 9L138 62V168H-140Z','#20395473',0)))+m(26,j=>g(j*47""").replace("m(3,j=>g(81", """m(5,j=>g(j*222,273,p('M-72 -68Q22 -10 153 -77','none',2,'#101c30')+p('M-11 0V-103H-6V0Z','#192838',0)+p('M-8 -98L-78 41H75Z','#ffd89812',0)+d(-8,-98,3,'#ffe5a6',0)))+m(3,j=>g(81""").replace("b(0,0,w,6", """m(Math.min(10,Math.ceil(w/71)),j=>g((j*157+4)%w,4,p('M0 0l5 2 2 29 4 -32 9 1 -2 50 -3 -20 -1 12Z','#afced31e',0)))+b(0,0,w,6""")
save('quay',s)

