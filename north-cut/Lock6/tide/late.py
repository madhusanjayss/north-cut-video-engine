from pathlib import Path as P
p=P('stage.mjs');s=p.read_text(encoding='utf8')
extra="""if(i===82&&u>.68)return cabin+P(Q,445,455,1.7,{targets:[[437,336],[479,334]],head:14,e:'worried'})+b(394,316,109,46,'#335e45',7)+b(414,307,48,11,W,1)+b(394,314,109,13,'#548963',3)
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
"""
s=s.replace('let splash=',extra+'\nlet splash=')
P('stage.tmp').write_text(s,encoding='utf8');P('stage.tmp').replace(p)

