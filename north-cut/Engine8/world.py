import glm as G,struct,json,functools
from math import *
V=G.vec3
board=json.load(open('R7_Board.json',encoding='utf8'))['beats']
D='152238';M='506784';W='f6ebce';Y='ffb941';R='d94436';A='17816e';B='1769d0';O='f47726';P='893b74';N='28394e'
colors=[B,O,A,'b59552','9f5366','389599','9a5038','95a1af','388471','c78d48','607395','665375',P,'446683']
@functools.lru_cache(None)
def rgb(c):return tuple(k/255 for k in bytes.fromhex(c))
@functools.lru_cache(None)
def paint(c,mode):return struct.pack('4f',*rgb(c),mode)
def E(x):x=max(0,min(x,1));return x*x*(3-2*x)
def rot(a):return G.mat4_cast(G.quat(V(a)))
def push(pos,angle=(0,0,0),s=1):
 stack.append(stack[-1]*G.translate(V(pos))*rot(angle)*G.scale(V(s)))
def pop():stack.pop()
def obj(k,p,size,c,r=None,m=0):
 mat=G.translate(stack[-1],V(p))
 if r is not None:mat*=rot(r)
 items.append((k,G.scale(mat,V(size)).to_bytes(),paint(c,m),group))
def box(x,y,z,a,b,h,c,k='panel',r=None,m=0):obj(k,(x,y,z),(a*.5,b*.5,h*.5),c,r,m)
def orb(p,s,c,k='oval',m=0):obj(k,p,s,c,None,m)
def rod(a,b,r,c,k='rod'):
 a=V(a);b=V(b);v=b-a;h=G.length(v)
 if h<.00001:return
 mat=G.translate(stack[-1],(a+b)*.5)*G.mat4_cast(G.quat(V(0,0,1),v/h))
 items.append((k,G.scale(mat,V(r,r,h/2)).to_bytes(),paint(c,0),group))
def text(msg,x,y,z,size,c=W,reverse=False):
 for j,ch in enumerate(msg):
  if ch!=' ':obj('g'+str(ord(ch)),(x+size*.7*(j-(len(msg)-1)*.5),y,z),(-size if reverse and ch=='G' else size,size,size),c,(pi/2,0,0),1)
def facewheel(x,y,z,r,a=0,mount=False):
 if mount:rod((x,y+.12,0),(x,y+.12,z),.061,M);rod((x,y+.12,z),(x,y,z),.062,D)
 push((x,y,z),(0,a,0),r);obj('rim',(0,0,0),1,Y,(pi/2,0,0))
 for j in range(6):rod((0,0,0),(sin(j*pi/3),0,cos(j*pi/3)),.038,M)
 orb((0,-.03,0),.14,Y);pop()
def bell(x,y,z,r=.25,s=0,spare=False):
 push((x,y,z),(0,s,0),r)
 obj('shade',(0,0,-1),(.82,.82,.86),'df952a');obj('rim',(0,0,-1.78),.87,Y);orb((0,0,-1.94),.22,D)
 obj('rim',(0,0,0),.37,Y,(pi/2,0,0))
 if spare:box(0,0,.15,.83,.68,.31,R)
 pop()
def limb(a,b,l,bend):
 a=V(a);b=V(b);d=b-a;v=G.normalize(d);p=V(bend)
 return (a+b)*.5+G.normalize(p-v*G.dot(p,v))*sqrt(max(.0001,l*l-G.dot(d,d)*.25))
def actor(j,x,y,z,ang=0,sz=1,walk=None,mood='alert',hands=None,feet=None,bend=0,head=0,dead=False,bare=False,lean=0,lite=False,hug=None,dialogue=None):
 global group
 old=group;group=('Pier' if dead else 'Cast')+str(j)
 kid=j==2 and not dead;sz*=.765 if kid else 1
 push((x,y,z),(0,0,ang),sz)
 coat=colors[j%14] if not dead else ['48546a','804754','587268','786a59','4d676c'][j%5]
 skin=['ffe8cc','c98562','edaa7a','a8694d','f3c29c'][j%5] if not dead else ['859994','92a193','8b9da9'][j%3]
 hair='bcbac0' if j==13 and not dead else ['292234','4a2927','382532','272d37'][j%4]
 glove=D if j==0 and not dead else skin
 q=0 if walk==None else sin(walk)
 h=.92-bend-.036*abs(q)
 if not lite:orb((0,0,.009),(.36,.23,.015),'111e2d','small')
 for k,l in enumerate((-1,1)):
  phase=0 if walk==None else (walk/(2*pi)+.5*k)%1
  dy=0 if walk==None else .28*(4*phase-1 if phase<.5 else 1-2*E(phase*2-1))
  foot=V(feet[k] if feet else (l*.14,dy,.086+.142*max(0,-sin(2*pi*phase))))
  hip=(l*.119,0,h)
  knee=limb(hip,foot,.44,(.12*l,-1,0))
  rod(hip,knee,.113,N);rod(knee,foot,.098,D)
  boot=skin if k and bare else '1d2837'
  obj('soft',foot+V(0,-.044,0),(.111,.177,.079),boot)
  if not lite and not(k and bare):obj('panel',foot+V(0,-.044,-.061),(.114,.18,.024),W if not j else '8e7861')
 push((0,0,h),(lean,0,0))
 obj('coat',(0,0,.246),(.286 if j!=12 else .32,.191,.337),coat)
 if not lite:
  box(0,-.173,.258,.017,.021,.53,D)
  box(0,0,.045,.54,.39,.045,W if j==1 else D,'soft')
  orb((0,0,.55),(.276,.213,.098),coat)
  if j==0:box(.13,-.166,.39,.09,.038,.09,Y,'soft')
 push((0,-.035,.781),(head,0,0))
 orb((0,0,0),(.253,.231,.276),skin,'small' if lite else 'oval')
 orb((0,.02,.164),(.263,.242,.151),hair)
 if j==1 and not dead:orb((0,.257,.102),(.12,.182,.206),hair)
 if kid:
  for k in range(7):orb((.185*cos(k),.171*sin(k),.208),.108,hair,'small')
 if j==13 and not dead:orb((0,-.113,-.158),(.211,.147,.157),hair)
 for l in (-1,1):
  if not lite:orb((l*.247,-.021,0),(.041,.044,.06),skin)
  ex=l*.098
  if mood=='sleep':rod((ex-.037,-.22,-.028),(ex+.037,-.22,-.024),.009,D)
  else:orb((ex,-.211,-.008),(.031 if not dead else .049,.026,.048 if mood!='shock' else .064),'101b29','small')
  if not lite:
   tilt=.028 if mood in ['sad','shock'] else -.024
   rod((ex-l*.046,-.226,.08+tilt),(ex+l*.046,-.194,.08-tilt),.014,hair)
   if j==12 and not dead:obj('rim',(ex,-.237,0),.089,D,(pi/2,0,0))
 if not lite:
  for l in (-1,1):rod((0,-.222,-.123),(.049*l,-.211,-.102 if mood=='smile' else -.135),.01,D)
 pop();pop()
 for k,l in enumerate((-1,1)):
  sh=V(.222*l,-.49*sin(lean),h+.48*cos(lean))
  palm=V(hands[k] if hands else ((l*.24,-.61+.12*sin(j*3+k),1.15+.15*sin(j*17+k)) if dead else (l*.32,.33*q*l,h-.041+abs(q)*.27)))
  el=limb(sh,palm,.329,(l*.37,.44,-1))
  rod(sh,el,.106,coat);orb(el,.104,coat,'small');rod(el,palm,.101,coat,'coat')
  orb(palm,.089,glove,'small')
  if hands and not lite:
   for u in range(4):orb(palm+V((u-1.5)*.035,-.057,-.027),(.021,.044,.054),glove,'small')
   orb(palm+V(-l*.065,-.034,.036),.039,glove,'small')
 pop();group=old

def cut_axis(frac=.31):
 eye,target,f=camera
 d=V(eye)-V(target)
 cam(tuple(V(target)+V(d.x*cos(frac)-d.y*sin(frac),d.x*sin(frac)+d.y*cos(frac),d.z)),target,f*.91)
def cam(p,target,f=40):
 global camera
 camera=(p,target,f)
def water(z=0):box(0,0,z-.075,150,150,.15,'16526d','box',m=2)
def skyline():
 for j in range(25):
  x=j*2.1-24;h=1+j*37%11
  box(x,22,h/2,2,3,h,'223953','box')
  for m in range(4):box(x-.5+m%2,20.48,h-.52-m//2,.31,.05,.29,Y if (m+j)%4==1 else M,'box',m=1)
 orb((-8,18,10),1.39,W,m=1)
def rail(x,y,z,n):
 rod((x,y,z+.85),(x+n,y,z+.85),.052,Y)
 for j in range(int(n)+1):rod((x+j,y,z),(x+j,y,z+.85),.043,M)
def deck():
 skyline();water(-.78)
 box(0,.4,-.4,15,4,.8,M);rail(-7,2.18,0,14)
 for j in range(16):box(j-.5*15,-1.55,-.12,.73,.09,.16,Y)
def room():
 box(0,0,-.13,11,8,.26,'514c48');box(0,2.9,.46,11,.15,1,N);box(0,2.9,3.68,11,.15,.63,N)
 for j in range(7):
  x=-4.5+1.5*j
  box(x-.71,2.74,2.01,.1,.1,2.75,'2d5874');box(x,2.64,2.85,1.36,.06,.055,M)
  box(x,2.52,.57,1.36,.21,.84,'364556')
  box(x,2.62,3.48,1.03,.17,.069,'ffd58a',m=1)
 for j in range(14):box(-4+j*.64,1.77,.01,.02,9,.01,N,'box')
def desk(x=0,y=0,z=.89):
 box(x,y,z-.05,2.22,.93,.1,'a67547')
 for l in [-1,1]:
  for k in [-1,1]:box(x+l,y+k*.34,z*.5,.083,.083,z,D)
def radio(x,y,z):
 box(x,y,z+.19,.65,.29,.38,D,'soft');box(x,y-.149,z+.25,.55,.02,.114,'f6c25b',m=1)
 for k in range(3):orb((x+.17*k-.21,y-.17,z+.11),.048,M)
 rod((x+.23,y,z+.38),(x+.34,y,z+.9),.011,W)
def stairs():
 for side in [-.72,.72]:rod((-2.48,side,2.34),(3.89,side,-2.45),.112,N)
 for j in range(18):
  box(-2.4+j*.36,0,2.48-j*.27,.39,2,.16,M)
  box(-2.24+j*.36,-.01,2.54-j*.27,.045,2,.06,Y)
  if j%3==0:rod((-2.4+j*.36,.87,2.5-j*.27),(-2.4+j*.36,.87,3.39-j*.27),.05,M)
 rod((-2.48,.87,3.45),(4,.87,-1.41),.065,Y)
 box(4.22,0,-2.14,1.45,2,.21,N)
def cabin(x,y,z):
 push((x,y,z));box(0,0,0,4.1,3,.32,M)
 for l in [-1,1]:
  for k in [-1,1]:box(l*1.72,k*1.25,-2.9,.18,.18,8,D)
 box(0,0,1.52,3.79,2.72,2.84,'21518a')
 for j in range(4):box(-1.37+.91*j,-1.4,1.82,.8,.08,1.44,'ffcb78',m=1)
 box(0,0,3.06,4.2,3.2,.22,N);pop()
def pier(t,turn=22):
 box(.1,6,-.49,4.4,19,.98,M)
 for j in range(32):
  y=(j//4)*1.33+.22*sin(j*5);v=E((t-turn-.194*y-.26*sin(j*17))/.82)
  actor(j,(j%4-1.5)*.92+.23*cos(j*13),y,0,-1.56+1.81*v,.84+.092*sin(j),dead=True,lite=y>3,lean=.07+.13*v)
def boat(roll=0,damage=False,mast=False):
 box(0,0,.24,5,2.36,.91,W,'soft');box(0,0,.04,5.02,2.37,.19,R,'soft')
 box(0,0,1.25,3.18,2,1.22,W)
 for j in [-1,0,1]:box(j,-1.04,1.38,.91,.08,.74,D if not j and damage else '36637c')
 if damage:
  push((-.45,-1.13,1.74),(roll*3.4,0,0));box(.45,0,-.7,.9,.04,.05,Y)
  for l in (0,.9):box(l,0,-.34,.05,.05,.72,M)
  pop()
 box(0,0,1.91,3.78,2.23,.14,D)
 rod((1,0,1.95),(1,0,4.26),.052,M)
 if mast:
  rod((1,0,4.16),(.2,0,4.16),.053,M);bell(.2,0,4.1,.27,roll*3,True);rod((.2,0,3.56),(.4,-1.13,1.11),.026,Y)
def basket(x,y,z,green=True):
 box(x,y,z,.91,.64,.51,A if green else 'bb854c','soft')
 box(x,y,z+.23,.96,.71,.071,R if green else W)
 for l in [-1,1]:rod((x+l*.43,y,z+.25),(x,y,z+.64),.018,D)
 for j in range(6):box(x-.37+j*.15,y-.325,z,.032,.035,.39,D)
def tin(x,y,z):
 obj('rod',(x,y,z),(.131,.13,.18),R)
 for h in [-.173,.173]:obj('rod',(x,y,z+h),(.136,.136,.014),'b8cbcf')
 obj('rod',(x,y,z),(.133,.132,.071),W)
 obj('rim',(x,y,z+.19),.046,M)
def locker():
 room()
 for j in range(6):
  x=(j%3-1)*1.06;z=1.4-j//3*.71
  box(x,.19,z,1,.78,.65,'955e34')
  box(x,-.215,z,.53,.02,.31,W);text('20',x,-.24,z,.22,D)
def page(msg,other='',reverse=False):
 desk(0,0);box(0,-.03,1.63,2.76,.08,1.48,'fff2cb')
 text(msg,0,-.09,1.81,.198,'203f73');text(other,0,-.09,1.45,.194,'203f73',reverse)
 cam((.28,-3.41,1.83),(0,0,1.57),34)
def build(frame):
 global items,group,stack,camera
 items=[];group='Set';stack=[G.mat4(1)]
 t=frame/30;i=next(j for j,r in enumerate(board) if frame<r['frames'][1]);lo,hi=board[i]['frames'];u=(frame-lo)/(hi-lo);a=t-lo/30
 fog='172d50' if i<137 else 'ffa766';light=(-1,-1,3)
 cam((1,-6,2.47),(0,0,1),37)
 if t<7.68 or i==6:
  stairs();cabin(-4.5,0,2.54);skyline()
  if t<4.04 or i==6:
   fog='0a4053';light=(2,0,.01);k=E((t-1.8)/2.3) if t<5 else .2
   x=3.38-k*2.1+.047*exp(-t*2)*sin(60*t)
   cam((x+1.21,-2.54,-.94+k*1.66),(x,.85,-.84+k*1.6),46)
   for j in range(60):orb((j*37%91*.069-.8,.2+sin(j),-2+(j*.719+t*.04)%2.6),.009+.008*sin(j),'77aabe','small',1)
  else:
   box(.7,1.37,.02,14,.09,.05,'76ecfc',m=1);water(-2.38)
   cam((2,-14,1.33),(.6,0,1.38),36)
   if t>5.38:
    rod((5,-1,0),(5,-1,-2.03),.018,W)
    for z in [0,-2.03]:rod((4.7,-1,z),(5.28,-1,z),.02,W)
    text('16 FT',4.22,-1,-.49,.35,Y)
 elif t<18.63:
  room();desk(1.56,0);radio(1.27,0,.89)
  for j in [-1,1]:box(j*.3,0,.38,.078,.69,.74,N);box(j*.3,-.04,.76,.12,.66,.07,'ac7146')
  box(0,.03,.414,.64,.73,.12,'9a5a3d');box(0,.32,.87,.64,.11,.96,'a45c33')
  h=E((t-11.35)/.71)
  actor(0,0,0,0,bend=.41-.32*h,feet=[(-.18,-.48,.1),(.16,-.56,.1)],hands=[(-.3,-.23,.83),(.3,-.23,.83)],mood='sleep' if t<11.31 else 'shock',head= .46*(1-h))
  cam((-2.15,-3.26,1.69),(.35,0,.96),38) if t<12 else cam((.93,-1.85,1.87),(0,0,1.49),31)
 elif t<26.97:
  skyline();water(-.7);pier(t)
  cam((-2,-6.33,2.91),(.14,2,1.34),35) if t<23 else cam((3.57,-2.47,2.39),(0,3,1.2),41)
 elif t<32.9 or i==121:
  room();box(0,0,1.5,3.5,.39,2,M);box(.44,-.29,1.5,.61,.22,.87,D)
  if t<28.54:
   box(.44,-.46,1.5,.36,.19,.52,R);x=-.48+.49*E((t-27)/.85)
   rod((-1.4,-.49,.9),(x-.25,-.6,1.4),.16,B);orb((x-.17,-.58,1.43),.162,D);rod((x-.21,-.64,1.53),(x,-.64,1.53),.058,D)
  else:
   for l in [-1,1]:
    rod((l*1,-.59,1.46),(l*.21,-.59,1.49-l*.09),.078,R)
    for k in range(5):rod((l*.23,-.59,1.49-l*.09),(l*.061,-.59+k*.012,1.43-l*.09+k*.031),.011,'eea05b')
  cam((-.33,-2.37,1.78),(0,-.53,1.46),32)
 elif i in [7,8,9,10,26,30,33,50,54,55,76]:
  skyline();water(-.6);cabin(-2,0,1.46)
  for k in [-1,1]:
   box(k*4,0,-.24,2.54,23,1.8,M);rail(k*2.81,-3,.66,1)
   box(0,k*6,-.19,5.81,.55,1.1,N)
  box(5,9,2.2,5,3.2,3.8,A);text('CANTEEN',5,7.31,2.5,.6)
  rod((-2,0,4.9),(4,7,3.8),.047,Y)
  cam((7-3*u,-13,6+i%3),(0,0,1.7),41)
  if i in [9,10,30]:cam((-.8,-9,14),(0,0,.3),58)
  if i in [50,54,55]:cam((-1,-4+2*u,6),(3,6,2.9),40)
  if i==76:
   box(0,-1,1.05,1.22,.24,1.91,D);facewheel(0,-1.18,1.12,.36)
   cam((2,-4,2.51),(0,-1,1),42)
  if i==30:
   box(0,-3,.1,5.3,5,.24,'277e9e')
   box(0,3,-.47+.57*u,5.3,5,.24,'277e9e')
   box(0,0,.3-1.31*E((u-.72)*4),5.7,.42,1.4,Y)
 elif i==11:
  room();desk();radio(.1,0,.98);rod((-.47,-.08,.92),(.4,-.08,.995),.044,Y);orb((-.42,-.08,.92),.083,R);cam((-.88,-1.92,1.43),(0,0,1.12),33)
 elif i in [12,13,14]:
  skyline();water();box(4,0,-.31,4,14,1.92,M)
  v=E((t-69)/7.1)
  push((-3.8+3.64*v,0,.13),(0,0,-1.08+.8*v));boat()
  for j in range(3):actor(j+3,-.67+.53*j,-.68,1.98,1,.61)
  pop()
  for j in range(6):box(2.36,j*2-4,.79,.29,.31,2.24,'79533c')
  if i==14:
   for j in range(14):
    h=max(0,u-.047*j);actor(j+2,2.88+.45*sin(j),4-8*h,.67,0,.8,h*42,dead=j>5,lite=True)
  cam((2.8,-8,4.66),(.3,0,1.22),44) if i!=14 else cam((6,-5,3),(3,.71,1.4),44)
 elif 15<=i<=24:
  skyline();water(-1.76)
  for l in (-1,1):box(4.07*l,0,-.22,6.3,2.43,.44,M)
  push((-.93,0,0),(0,-1.52*(1-.98*sin(pi*u)**2 if i==17 else 1),0));box(.91,1.04,0,1.8,.24,.14,Y);pop()
  obj('rim',(.96,-1.27,-.67),.34,D,(pi/2,0,0))
  for x in [.55,1.08]:rod((x,-1.31,-1.93),(x,-1.31,.31),.035,Y)
  for j in range(8):rod((.55,-1.31,.16-.27*j),(1.08,-1.31,.16-.27*j),.029,Y)
  cam((0,-9,1.65),(0,0,.39),35)
  if i in [16,17,18]:
   text(['6 FT','4 + 12 SEC','8 SEC'][i-16],0,-.8,1.97,.29,Y)
   
  if i<=20:
   x=-3.74+2.28*(u if i==15 else 1);h=E((t-118.74)/1.56)
   actor(1,x,0,0,pi/2,1,u*15 if i==15 else None,hands=[(-.16,-.46,1.1),(.16,-.46,1.1)])
   for j in range(4):
    advance=E((t-board[15]['frames'][0]/30)/24)
    actor(14+j,-5+1.6*advance-.54*j,.36*cos(j),0,1.57,.91,advance*12,dead=True)
   box(x+.48+3.24*h,0,1.01+3*h*(1-h)-.81*h,.68,.47,.39,R,'soft',(0,2*pi*h,0))
   if i==18:cam((-2.45,-4,1.83),(-2.4,0,1.2),43)
   if i==20:
    box(2.24,0,.48,.64,.43,.071,R,r=(1.18,0,0))
    cam((3,-3,1.8),(2.43,0,.4),31)
    for j in range(6):rod((2+.22*j,-u*.71,.051),(2.13+.22*j,-u*.71-.11,.052),.036,Y)
  elif i==24 and t>154.68:
   deck();v=E((t-156)/1.1);xx=.3-.61*v
   for j,l in enumerate([-1,1]):actor(1-j,l*.73,0,0,-l*pi/2,hands=[(-.12,-.41,.8),(.04,-abs(l*.73-xx),1.19)])
   for j in range(3):box(xx,0,1.2+.043*j,.42,.27,.044,[W,A,Y][j])
   cam((0,-3.3,1.6),(0,0,1.32),32)
  else:
   v=E((t-134.68)/1.24);fall=E((t-136.21)/1.02);slip=E((t-137.24)/.96)
   x=-1.48-.34*E((t-132.13)/.34)-.44*E((t-132.84)/.44)+1.24*E((t-133.43)/1.22)+1.54*v
   z=2.5*v*(1-v)-1.13*v*v-.38*fall-.44*slip
   reach=E((t-135.13)/.73)
   palms=[(l*.16,-.32-.19*reach,1.06+reach*(.38*fall+.105+.08*slip)) for l in [-1,1]]
   if i==24:
    q=E((t-151)/3.63)*5
    def rung(j):
     n=floor((q+j)/2)*2-j;return n+2*E(q-n-1)
    actor(1,.81,-1.57,-1.64+.27*q,pi,.77,hands=[(l*.24,-.33,(1.53+.27*(rung(j)-q))/.77) for j,l in enumerate([-1,1])],feet=[(l*.19,-.32,.16+.35*(rung(1-j)-q)) for j,l in enumerate([-1,1])])
   else:actor(1,x,-1.23*slip,z,pi/2,1,x*5.62 if v==0 else None,hands=palms,lean=.42*sin(pi*v))
   if i==23:
    for j in range(2):
     q=max(0,min(1,(t-144-2*j)/1.72));actor(j,-2.12+1.97*q,.31,-4.6*max(0,(q-.57)/.43)**2,pi/2,.9,10*q,dead=True)
   if 135.95<t<137.19:cam((-.3,-3,1),(.92,0,.01),29)
   if 137.2<t<154.68:cam((-2.6,-6,.7),(.53,-.6,-.61),36)
   if 138<t<139:
    for j in range(13):orb((.48+.39*cos(j),-.5+.37*sin(j),-1.76+sin(pi*(t-138))*(.21+j*.037)),.048,'89ddfc')
 elif i in [27,47,48,71]:
  locker()
  text(('60 DAYS' if i==27 else '120 - 8 = 112' if i==47 and u<.61 else '9 DAYS + 4 MEALS' if i in [47,48] else 'DAY 60 +'),0,-.26,2.14,.27,Y)
  cam((.94-1.83*u,-4.93,2),(0,0,1.23),35)
 elif i in [28,29]:
  room()
  for j in range(3):
   x=(j-1)*1.1;box(x,0,1.08,1,.82,1.91,M)
   for k in range(6):box(x,-.44,.42+.26*k,.78,.08,.17,A if i==28 or k<6*(1-u) else D)
  text('600 L' if i==28 else 'POWER',0,-.45,2.3,.3,Y)
 elif i in [34,35,36,37,38,39,40,41,42,43,45,113,129,130]:
  skyline();water();v=E((t-289.34)/3.5);roll=.06*sin(t*2)
  if i in [42,45]:deck()
  if i==45:push((0,2.82,0))
  push((-.72+.6*u if i==34 else 0,0,.21),(0,roll,v*.65 if i==43 else 0))
  boat(roll,i>=113,i==130)
  if i in [34,35]:
   box(.36,-.22,3.38,1.28,.044,.93,W);text('11' if i==34 or u<.32 else '10',.36,-.27,3.39,.71,D)
   if i==35:cam((.7,-3,3.77),(.37,0,3.39),34)
  if i==36:
   for j in range(10):actor(j+2,-1.47+j%5*.64,.38-.76*(j//5),1.98,0,.57,lite=True)
   if u>.56:
    actor(4,0,-1.24,.97,0,.33,dead=True);cam((.24,-3.61,1.48),(0,-1,1.51),27)
  if i in [37,40,41,43]:
   catch=E((t-285.17)/1.02);xx=1.34-1.09*catch if i==43 else .36+1.08*cos(t*1.8)
   actor(2,-.49,-.52,1.98,1.57,1,hands=[(l*.15,-.4-.24*catch,1.27-.17*catch) for l in [-1,1]],bend=.12*catch)
   if i==37:
    box(-.19,-.47,2.72+.11*sin(a*3),.43,.36,.23,Y)
   elif i!=43 or t<287.46:
    basket(xx,-.5,2.61,False);rod((.19,-.5,5.62),(xx,-.5,3.25),.029,Y)
   else:
    rod((1.43,-.76,2.07),(3.91,-1.16,3.1),.04,Y)
    actor(3,.99,-.71,1.98,1.57,.82,bend=.28,hands=[(-.12,-.55,.24),(.14,-.55,.22)])
   cam((.8,-4.7,3.39),(0,0,2.76),34)
   if i==43 and t>289.35:cam((3.74,-7,8.65),(0,0,1.17),38)
  if i==130:
   actor(1,.87,0,1.98,-1.45,hands=[(-.09,-.54,2.06),(.07,-.54,2.08)])
   actor(2,-.29,-.69,1.98,1.56,hands=[(-.22,-.62,.59),(.24,-.62,.64)])
   cam((2.32,-5.8,3.9),(.38,0,2.73),36)
  pop()
  if i==45:pop()
  if i in [34,39,38,45,113,129] or i==36 and u<=.56:cam((4,-9,5),(0,0,2.11),37)
  if i in [38,39]:text('6 MIN' if i==38 else '4 MIN',0,-1.25,2.95,.42,Y)
  if i==42:
   actor(1,-1,-1.3,0,mood='sad',head=.2);orb((0,-1.4,1.16-1.61*u*u),(.31,.11,.14),'74acb8');cam((.67,-5,1.77),(-.5,-1,1.09),31)
  if i==45:
   for j in range(10):actor(j+2,-3+j*.61,-.99,0,.71,walk=7*u,sz=.74)
 elif i in [31,44,56,67,93,104,134]:
  room();v=0 if i==93 else E(u*1.5-.35);ang=v*1.68
  box(.44,0,1.26,2.34,.32,2.52,M)
  if i in [31,44] and u<.59:
   for j in range(2):box(.05+j*.61,-.22,1.38-j*.59*(1-v),.55,.04,.04,W)
  elif i==134 and t<944.76 or i==104:
   orb((.42,-.27,1.44),(.67,.07,.67),D);text(('0 PSI' if t>943.57 else '1 PSI') if i==134 else 'LOCKED',.42,-.39,1.14,.19,Y)
   rod((.42,-.39,1.56),(.42-.44*E((t-942.78)/.78),-.39,2-.43*E((t-942.78)/.78)),.025,W)
   cam((.6,-3,1.6),(.42,0,1.36),34)
  elif i==56:
   x=-.67+.93*v
   box(x,-.42,1.29,.61,.1,.09,Y);box(x-.2,-.42,1.29,.33,.11,.32,Y);box(x-.2,-.49,1.29,.15,.05,.15,D)
   facewheel(.41,-.25,1.29,.47);cam((-.48,-3,1.51),(0,-.24,1.27),29)
  else:
   facewheel(.22,-.39,1.22,.54,ang)
   actor(1,-.65,-.41,0,pi/2,hands=[(0,-.87+.54*cos(ang+k),1.22+.54*sin(ang+k)) for k in [0,pi/3]])
   cam((-.43,-4.58,1.66),(-.1,0,1.18),34)


 elif i in [25,32,46,49,52,53,78,79]:
  room();desk(0,.22,.76)
  j=1 if i in [25,32,78,79] else 2
  if i==78:cam((-1.9,-4.3,2.2),(0,0,1.12),37)
  actor(0 if i!=78 else 2,-.86,.1,0,.86,head=.09*u)
  actor(j,.67,-.16,0,-.68,mood='smile' if i in [25,32,53] else 'sad',hands=[(-.14,-.39,1.2),(.24,-.43,1.27+.13*u)])
  if i in [52,53]:
   for l in range(5):box(-.4+.17*l,-.13,.8,.12,.05,.044,Y)
   box(.53,-.62,1.01,.23,.056,.16,Y);box(.56,-.66,1.01,.079,.03,.08,D)
  if i in [25,32,49,53,79] and u>.32:cam((-.53,-2.34,1.62),(.56,0,1.53 if j==1 else 1.18),32)
 elif i in [51,58,127]:
  skyline();water(-.33);pier(t,board[i]['words'][0][1]+.47)
  if i==58:
   x=-3.9+7.3*E(u*1.36);rod((-6,1,3.52),(6,1,3.52),.03,Y);basket(x,1,2.88)
  cam((2.34,-5.86,2.78),(0,2,1.59),38)
 elif i in [57,62,63,70,72,73,74,81,102]:
  skyline();water(-.84);cabin(-4,0,-.33);box(5,.3,.11,3.1,4.41,4.4,A)
  v=1-u if i in (62,81) else u
  if i==70:v=(u*5)%1
  x=2.29-4.76*v if i in (57,62,63,70) else -.3
  zz=2.57 if i!=81 else 2.57-5.2*E(u*1.78)
  if i==102:zz=-.76
  if i!=102:rod((-4,0,3.23),(5,0,3.23 if i!=81 else 3.23-5*E(u*1.74)),.038,Y)
  basket(x,0,zz);facewheel(x,-.07,zz+.67,.16,-x*4)
  if i==70:text(str(1+int(u*79))+' TRIPS',0,-.71,1.57,.33,Y)
  if i in [72,73,74]:
   bell(x,-.32,zz+.59+E(u)*.32,.24,0,True);rod((x,-.44,zz+.21),(x+.38,-.51,zz+.42),.013,Y)
   box(x+.49,-.51,zz+.45,.33,.035,.22,W)
   cam((.67,-2.54,3.66),(0,0,3),32)
   if i==74:page('UNDERWATER','OPEN THE DOOR')
  else:cam((1,-7,3.7),(0,0,2.48 if i!=102 else -.52),42)
 elif i in [59,60,61,64,65,66,71,75,82,101]:
  room()
  if i==59:
   desk()
   for j in (-1,0,1):
    orb((j*.44,0,1.16),(.24,.24,.32),'b57339')
    for k in range(3):orb((j*.44+.13*cos(k*2),-.16,1.23+.13*sin(k*2)),.088,'f8bd65')
   tin(.91,0,1.07)
   cam((.54,-2.81,1.89),(0,0,1.15),32)
  elif i in [60,61] and (i==60 or u<.32):page('SEND BACK EMPTY','STILL PACKING',True)
  elif i==64:page('12 OF US','CANNOT LEAVE')
  elif i==65:page('12','WHAT DO YOU NEED?')
  elif i==66 and u<.35:page('LIGHT')
  else:
   j=2 if i in [61,71,82] else 12 if i==101 else 1
   v=E(u*1.48) if i==82 else .17
   z=(.99 if j==2 else 1.34)-.21*v
   actor(j,0,0,0,hands=[(l*(.19-.09*v),-.36,z/(.765 if j==2 else 1)) for l in (-1,1)],head=.25,mood='smile' if i in [61,71] else 'sad')
   box(0,-.32,z,.37-.18*v,.03,.3-.15*v,W)
   cam((.4,-2.63,1.4),(0,0,z+.12),33)
 elif i in [68,69,80,111,112,128]:
  deck()
  if i in [68,69]:
   actor(1,-.5,0,0,.38,hands=[(-.38,-.21,.81),(.61,-.23,1.96 if i==69 else .81)],head=-.24)
   if i==68:
    for l in [-1,1]:lamp(-.5+.41*l,-.44,.63)
   else:orb((2.27,4,3.21),.45,W,m=1)
   cam((-.24,-4,1.5),(.12,0,1.38),37)
  if i==80:
   push((.22,0,0),(0,1.79*E((t-546)/1.43),0));rod((0,0,0),(0,0,3),.07,M);rod((-.61,0,2.93),(.61,0,2.93),.053,W);orb((.41,0,2.91),.16,R);pop()
   for j in range(104):
    x=j*53%12-6;z=(j*.38-t*6)%5
    rod((x,.7*cos(j),z),(x-.08,.7*cos(j),z-.21),.006,'96baca')
   cam((1,-7,2),(0,0,1.51))
  if i==111:
   actor(2,-.55,0,0,.69,bare=True,head=.33)
   for j in range(2):box(.15+j*.31,-.22,.083,.22,.36,.16,D,'soft')
   cam((.44,-3.02,1.34),(0,0,.59),32)
  if i==112:
   for j in range(12):box(-3+j*.52,-1.78,-.61+.16*sin(t+j),.83,.56,.41,'8a5a39',r=(0,.4*sin(j),j))
  if i==128:
   actor(2,-.61,0,0,.91,head=-.23+.61*E(u*2-1))
   facewheel(.51,0,1.97,.36,mount=True);cam((0,-3,1.39),(0,0,1.34),41)
   if u>.64:boat(.14*sin(3*t),True);cam((.25,-3.18,1.53),(0,-1.14,1.45),31)
 elif i in [83,84,85,88,92,94,95,96,99,100,108,110,138,139,140]:
  room();desk(.4,0);radio(.81,0,.89)
  j=2 if i in (83,84) else 12 if i in (85,88,94,108,138) else 1 if i in (92,95,96,99) else 0
  z=1.32 if j!=2 else 1.02;v=E(u*2)
  actor(j,-.48,-.08,0,.12,head=.18 if i in (83,84) else -.09*E(u*2),mood='shock' if i in (95,96) else 'smile' if i==138 else 'alert',hands=[(-.29,-.27,.89),(.45,-.29,z/(.765 if j==2 else 1))])
  if i in (95,96):
   h=min(1,max(0,(t-657.98)/.56))**2;roll=E((t-658.54)/1.91)
   x=.035+.32*h+.87*roll;z=1.31-1.19*h+.068*abs(sin(roll*15))*(1-roll)
   push((x,-.49,z),(0,1.57*h+roll*12.5,0))
   group='mug' if h else 'heldcup';obj('rod',(0,0,0),(.096,.096,.12),W);obj('rim',(-.11,0,0),.061,W,(pi/2,0,0));pop()
   cam((.5,-2.43,1.69),(-.17,-.3,1.38),33) if t<658.31 else cam((1,-2.61,.29),(.87,-.42,.38),30)
  elif i==138:
   for k in range(3):box(.26*v,-.12,.924+.043*k,.44,.28,.04,[Y,A,W][k])
  else:
   if i not in (83,110,139,99,100,92):group='handset';box(-.018,-.42,z,.16,.13,.27,D,'soft');group='Set'
   if i in (83,84):
    h=E((t-571.8)/.56);rod((.77,-.31,.94),(.95+.49*h,-.31,.94-.81*h),.034,Y)
   if i==110:box(.81,-.179,1.14,.57,.041,.13,D)
   cam((.4,-2.51,1.58),(-.24,-.08,1.41 if j!=2 else 1.19),32) if u>.43 and i!=110 else cam((.79,-3.69,1.51),(.16,0,1.25),33)
 elif i in [77,89,90,91,97]:
  box(0,0,1,7.1,.6,3.1,N)
  for j in range(1 if i==77 else 2):
   z=.41+j*1.19;box(0,-.39,z,6,.22,.98,'17617e' if j==0 else D)
   for k in range(9):box(k*.7-2.8,-.53,z,.042,.04,.98,M)
   text('FLOODED' if not j else 'SERVICE',-1.88,-.65,z,.27,W)
  if i in (91,97):
   for k in range(4):actor(k+13,-.52+.5*k+u,-.65,1.11,1.57,.44,u*11)
  if i==97:box(2.56,-.55,2,.58,.12,1.25,D);text('EXIT',2.56,-.64,2.51,.21,Y)
  cam((.6,-6.48,2.24),(0,0,1.08),37)
 elif i in [86,87,103,105,106,107,109,123]:
  room()
  for j in range(6):
   box(0,1+j*1.38,2,5,.23,.2,M)
   for l in [-1,1]:box(l*1.72,1+j*1.38,1,.2,.2,2,M)
  if i in (86,87,106,107):
   cam((.39,-2.14,1.65),(0,.54,1.4),32)
   actor(17,.22,.71,0,dead=True,lean=.18*sin(t*5))
   box(0,.02,.54,3.26,.12,1.1,M);box(0,.01,2.22,3.26,.12,1.13,M)
   for k in range(7):box(k*.42-1.26,.04,1.32,.041,.11,.67,Y)
   if i==87:box(-1.13+.82*v if False else -.81,-.32,.61,1.18,.27,.21,'7c4a31')
  else:
   for j in range(12 if i in (109,103) else 2):actor(12+j,(j%4-1.5)*.77,.72*(j//4),0,pi if i==109 else 0,.89,t*4 if i==109 else None,lite=j>2)
   lamp(-.68,-.4,.92)
   if i==109:
    h=E((u*6)%1);box(-3.34+3.34*h,-.81,1.31,3.35,.19,2.65,M)
    text(str(1+int(u*6)),0,-1,2.01,.49,Y)
 elif i in [98,122]:
  room();v=E((t-676.71)/.91)-E((t-677.71)/.43) if i==98 else sum(sin((t-t0)*11) if t0<t<t0+.28 else 0 for t0 in [841.7,842.18,844.35,844.82,845.35])
  rod((-1.71+.38*v,0,1.33),(1.33+.38*v,0,1.33),.057,Y)
  rod((-1.71+.38*v,0,.87),(-1.71+.38*v,0,1.86),.086,R)
  for x in [-1,0,1]:box(x,0,1.32,.14,.26,.49,M)
  bell(2,0,1.91,.4,-.09*v)
  if i==122:cam((2.4,-2.87,1.87),(1.77,0,1.48),33)
 elif i in [114,115]:
  skyline();water(-1.81)
  box(-1.55,0,0,3,2,.3,M);actor(0,-.52,0,.15,1.43,.8)
  ang=-1.05*E((t-788.45)/2.78)
  push((0,-.2,.17),(0,ang,0))
  for k in [0,.67]:rod((k,0,0),(k,0,-2.3),.041,Y)
  for k in range(8):rod((0,0,-.29*k),(.67,0,-.29*k),.031,Y)
  box(.42,0,-.32,.31,.19,.15,'7a4c44');pop()
  h=min(1,max(0,(t-791.39)/.77))
  actor(6,.41*cos(ang)-.3*sin(ang),-.23,.17-.41*sin(ang)-.3*cos(ang)-1.19-3*h*h,0,.8,feet=[(-.22,-.23,.18+.21*sin(t*5)),(.21,-.24,.18-.18*sin(t*5))],dead=True)
  cam((1,-5.34,1),(0,0,0),41)
 elif i in [116,117,118,119,120,124,125]:
  skyline();box(0,1.42,.9,9,.49,5,M);box(0,1.02,1.37,2.31,.27,2.79,D);facewheel(0,.8,1.6,.55)
  for j in range(9):box(-3.32+j*.34,.16,2.49-.33*j,.36,1.53,.19,N)
  for j in range(1 if i==119 else 36):actor(j,-2.71+(j%9)*.68,-.44-(j//9)*.62,0,.31*sin(j),.68+.12*cos(j),dead=True,lite=True)
  water(1.76- .46*u if i<120 else 1.28-.96*u if i==120 else .34)
  cam((3,-9,4.66),(0,0,1.22),38) if i!=119 else cam((-1,-4,2.19),(-2.67,0,1.35),32)
 elif i==126:
  deck();h=E((t-875)/1.49);x=-1.82+2.11*E(u*1.3)
  actor(1,x,0,0,.66,walk=(x*5.61 if u<.75 else None),hands=[(-.2,-.29,1.06),(.41,-.49,1.49)])
  bell(x+.62,-.13,1.47,.28,.83*sin(2*pi*h),True)
  cam((x+.82,-3.91,1.85),(x,0,1.14),37)
 elif i in [131,132,133,141]:
  skyline();water()
  if i==141:
   fog='dd925d';theta=a*.69
   push((4*cos(theta),3*sin(theta),.22),(0,0,theta+1.57));boat(0,True,True);pop()
   for j in range(48):
    k=theta-.61-j*.109;orb((4*cos(k),3*sin(k),.02),(.131,.14,.04),'9adbe0','small')
   box(-8,0,0,4,21,1,M)
   for j in range(21):actor(j,-6.66-.51*sin(j),j*.47-4,.54,1.38,.58,dead=True,lite=True)
   cam((2,-6,13),(1,0,0),28) if t<996.36 else cam((1,-7,17),(-1,0,0),54)
  else:
   box(-1.28,0,.36,13,4,.46,M,r=(0,.17,0))
   v=E((t-918)/24);push((1+8*v,4,.11),(0,.12*sin(t*3),0),.74);boat(.12*sin(t*3),True,True);pop()
   for j in range(26):
    dt=max(0,t-(918.82+j*.09 if j<6 else 921.48+(j-6)*.13))
    x=-3.13-j*.16+dt*(.69+.07*sin(j))
    actor(j,x,-1.6+.68*(j%5),.59-.17*(x+1.28)-max(0,x-4),pi/2,.79,x*7.1 if dt else None,dead=True,lite=True)
   if i in [131,132,133]:actor(0,-4,-1.79,1.04,1.54);rod((-3.7,-1.65,2.13),(1+8*v,4,.8),.026,Y)
   cam((4,-10,6.72),(0,1,.66),46)
 elif i in [135,136]:
  child=i==136;v=E((t-(959 if child else 954.22))/(2.35 if child else 2.29));wrap=E((t-(960.91 if child else 956.01))/.72)
  room();x=-2.31+2.06*v
  if child:
   box(-2.97,0,.98,1.12,1.23,.16,M);rail(-3.48,.57,1.06,1)
   for side in [-.46,.46]:rod((-2.31,side,.87),(-.24,side,-.19),.09,N)
   for j in range(7):box(-2.31+j*.345,0,.177*(6-j)-.08,.361,1.23,.16,M)
  else:
   box(.57,1.17,1.3,2.04,.22,2.68,D);box(.57+2.16*E((t-949.67)/1.49),.79,1.36,2.16,.16,2.72,M)
   lamp(.84,-.33,1.11-.85*v)
  z=1.07*(1-v) if child else 0
  actor(2 if child else 1,x,0,z,1.31,walk=v*14 if .01<v<.99 else None,hands=[(-.23,-.25-.42*wrap,1.04+.35*wrap),(.22,-.19-.49*wrap,1.13+.29*wrap)],bare=child,hug=wrap,mood='smile')
  actor(12 if child else 13,.34,0,0,-1.37,bend=.37*v if child else 0,hands=[(-.24,-.34-.29*wrap,1.17-.19*wrap),(.22,-.21-.44*wrap,1.14-.09*wrap)],mood='smile',hug=wrap,head=.13)
  cam((.69,-6.22,2.33),(-.61,0,1.24),38) if v<.82 else cam((.32,-2.97,1.88),(0,0,1.31 if not child else 1.08),35)
 elif i==137:
  room();light=(2,-1,2.71)
  for j in range(24):
   x=-2.63+.99*(j%6)+.09*sin(j*34);y=2.01-j//6*1.34
   actor(j,x,y,0,.41*sin(j*2),.85,bend=.2 if j%3 else 0,mood='smile',head=.12*E((u-.03*j)*4))
   if j%3:box(x,y+.31,.29,.52,.53,.52,'674531')
  cam((1.4,-8.99,5.96),(0,0,1.16),36)
 else:raise ValueError(i)


 # Alternate the view on a new subject or an ownership transfer.
 if i in (23,91,101) or i==43 and 287.46<=t<=289.35 or i==94:cut_axis()
 return (*camera,rgb(fog),light,items)






def lamp(x,y,z):
 box(x,y,z,.24,.19,.37,Y,m=1);box(x,y,z+.2,.29,.21,.06,D)



