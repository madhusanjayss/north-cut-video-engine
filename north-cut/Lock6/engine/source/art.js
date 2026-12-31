import {jacket} from '../field.js'
export const palette={ink:'#202c39',yellow:'#ffd34e',cream:'#fff8e9',blue:'#a6def6',leaf:'#76ca95',red:'#ff6759',purple:'#ac98ee',mint:'#43c695',white:'#fff',grey:'#c2cfdb',teal:'#14675d'}
export const {ink,yellow,cream,blue,leaf,red,purple,mint,white,grey,teal}=palette
export const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
export const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const svg=(s,w=960,h=540)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" stroke="'+ink+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg>'
export const g=(x,y,s,k=1,r=0,extra='')=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')" '+extra+'>'+s+'</g>'
export const box=(x,y,w,h,c,r=0,b=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke-width="'+b+'"/>'
export const dot=(x,y,a,c,b=3,d=a)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+d+'" fill="'+c+'" stroke-width="'+b+'"/>'
export const path=(d,c='none',b=3,l=ink)=>'<path d="'+d+'" fill="'+c+'" stroke="'+l+'" stroke-width="'+b+'"/>'
export const txt=(x,y,t,z=24,c=ink,w=840,anchor='middle')=>'<text x="'+x+'" y="'+y+'" font-family="Trebuchet MS" font-weight="bold" text-anchor="'+anchor+'" stroke="none" fill="'+c+'" font-size="'+Math.min(z,w/(.65*String(t).length))+'">'+esc(t)+'</text>'
export const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
export const loaf=()=>path('M-50 16 Q-60 -17 -30 -24 Q-8 -31 25 -25 Q56 -21 51 15 Q49 28 32 28 H-33 Q-48 28 -50 16','#df883c')+path('M-48 8 Q-54 -20 -20 -25 Q43 -33 49 -5 Q30 11 -48 8','#ffc56a',0)+many(3,i=>path('M'+(-25+i*22)+' -21 q-6 8 -6 16','none',6,cream))
export function market(){
 return box(-220,-90,1460,720,'#ffe5ac',0,0)+box(-200,410,1400,300,'#ecc69c',0,0)+many(14,i=>path('M'+(i*105-200)+' 410 l'+(i-6)*18+' 200','none',2,'#dcb58e'))+
 box(75,42,810,376,10&&teal,22,5)+box(101,120,758,287,'#b4e2d0',8)+many(2,i=>g(119+i*560,143,box(0,0,164,242,'#74bba5',6)+many(3,j=>g(0,j*74+24,many(4,k=>box(10+k*38,0,29,41,[cream,yellow,red,leaf][(j+k)%4],6,1.6)+box(14+k*38,11,21,12,white,1,0))+box(-4,40,172,10,cream,2,2)))))+
 box(311,150,337,264,'#e7faf2',4)+path('M480 150V415 M311 195H648')+
 many(14,i=>g(60+i*60,75,path('M0 0 H60 V48 Q30 85 0 48Z',i%2?cream:red,2)))+
 box(313,25,334,67,ink,16)+txt(480,70,'PIP’S  MARKET',33,cream)+
 box(446,351,410,107,teal,12,4)+many(13,i=>box(459+i*30,365,10,85,'#258678',5,0))+box(430,337,442,23,cream,9,4)
}
export function face(f,a,t,look=0){
 const [b=0,tilt=0,eye=1,mouth=0,open=0,slant=0,side=0]=f
 return many(2,i=>{let z=i?1:-1,x=z*25,h=Math.max(.9,(16+(eye-1)*a*16)*(t%3.1>2.96?.06:1))
 return dot(x,0,h<3?10:13,white,3,h)+(h<3?'':dot(x+look*5,1,6,ink,0,Math.min(9,h*.7))+dot(x+look*5+2,-2,2,white,0))+g(x,Math.max(-29,-24+a*(b+z*tilt)),path('M-10 0 Q0 -4 10 0','none',5),1,z*a*slant)+dot(z*46,17,9,'#f68c73',0,4)})+
 g(side*a,22,open*a>2?dot(0,2,Math.max(4,open*a),ink,3,open*a*.84)+dot(0,open*a*.52,open*a*.61,'#f68887',0,open*a*.31):path('M-12 0 Q0 '+(a*mouth)+' 12 0','none',4))
}
export const faces=[[0,0,1,0],[-1,0,1,14],[-4,0,.56,14,12],[-8,0,1.21,16,15],[-5,-6,1.06,5,0,9,4],[-2,9,.87,-6,0,16,-4],[-3,10,1,-8,6,22,6],[-7,0,1.23,0,7],[-9,0,1.33,0,15],[5,0,.78,-14,0,-30],[4,4,.59,0,9,-21],[1,0,.86,-18,0,25],[5,1,.51,-9,0,9],[3,6,.47,-3,0,-13],[-1,3,.65,8,0,20,5],[1,7,.74,0,0,-12,7],[-8,3,1.16,10,5,8], [8,0,.4,-5,5,3],[6,0,.1,2,3],[0,5,1.21,-10,11,24],[-4,2,.7,22,0,-16],[1,0,.47,17,0,-12],[4,-7,.57,9,0,6,5],[-2,-3,.89,-8,5,20],[1,0,1.25,0,0,0]]
export const joints=[[10,10,0,0],[24,24,10,10],[35,-30,15,22],[55,-40,55,65],[130,120,10,15],[85,8,5,0],[10,85,0,5],[10,160,0,10],[8,-25,25,180],[9,132,0,95],[35,35,-95,-95],[-34,-34,-90,-90],[10,59,0,29],[8,48,0,77],[20,64,10,10],[8,9,0,0],[6,8,0,0],[-18,-18,74,74],[-8,10,39,30],[0,0,0,0],[128,128,15,15],[-24,-24,176,176],[139,143,36,34],[87,95,-20,19],[40,40,79,79],[12,45,0,72],[10,122,0,35],[76,90,13,0],[31,47,23,20],[-19,-19,71,71]]
export const roles='Employee|Manager|Business owner|Shopkeeper|Cashier|Banker|Farmer|Factory worker|Delivery worker|Driver|Teacher|Student|Doctor|Scientist|Programmer|Engineer|Government employee|Investor|Customer|Robot worker'.split('|')
export const actionNames='Idle breathing|Blinking|Eye tracking|Looking around|Head nodding|Head shaking|Walking|Running|Jumping|Landing|Waving|Pointing|Picking up an object|Putting down an object|Sitting down|Standing up|Turning around|Thinking|Scratching head|Laughing|Crying|Celebrating|Nervous shaking|Falling|Checking a phone|Typing|Giving money|Receiving money|Carrying an object|Comedic freeze and reaction'.split('|')
export const cast={
 pip:{name:'Pip',shirt:yellow,skin:'#ffca94',hair:ink,shoes:red},
 analytical:{name:'Mira',shirt:teal,skin:'#b97453',hair:'#372842',style:1,glasses:true,shoes:mint,badge:'diamond'},
 impulsive:{name:'Dash',shirt:red,skin:'#f5ad70',hair:'#b9492d',style:2,freckles:true,shoes:purple,badge:'bolt'}
}
const kits='id_card briefcase contract price_tag receipt banknote seedling gear box car pencil backpack first_aid flask laptop wrench civil_seal gold_bar bag chip'.split(' ')
export function citizen(seed,index,roleIndex=index%20){
 let n=2166136261
 for(const c of seed+':'+index)n=Math.imul(n^c.charCodeAt(0),16777619)
 const rand=()=>((n=Math.imul(n,1664525)+1013904223)>>>0)/4294967296,pick=a=>a[Math.floor(rand()*a.length)]
 const r=roleIndex
 if(!roles[r])throw RangeError('Unknown occupation')
 return {role:roles[r],roleIndex:r,equipment:kits[r],skin:r===19?grey:pick(['#955337','#bf7752','#ffca94','#f4a879','#e7ac83']),hair:pick([ink,'#633449','#a9472f','#4f332d']),style:Math.floor(rand()*3),freckles:rand()<.3,
 hat:({6:'#e1af5a',7:yellow,8:red,9:ink,15:white})[r],robot:r===19,
 shirt:[blue,ink,teal,leaf,red,'#355574',mint,grey,yellow,blue,purple,red,white,cream,teal,red,blue,ink,purple,grey][r],
 width:.89+rand()*.2,height:.9+rand()*.13,glasses:[5,10,13,14].includes(r)||rand()<.14,shoes:pick([ink,red,teal])}
}
export function reaction(mode,u){
 switch(mode){
 case 'instant':return +(u>=0)
 case 'delayed':return smooth((u-.45)/.55)
 case 'anticipatory':return u<0?.28*smooth((u+.3)/.3):.28+.72*smooth(u)
 case 'snap':return smooth((u-.52)*14)
 case 'return':return 1-smooth(u)
 default:return smooth(u)
 }
}
// Normalised handling cue. The object changes parents only while the hand is stationary.
export function handling(u,putDown=false){
 const p=clamp(putDown?1-u:u)
 return {look:smooth((p-.04)/.13),nod:smooth((p-.13)/.21)-smooth((p-.62)/.33),reach:smooth((p-.24)/.31)-smooth((p-.63)/.34),grasp:p>=.59,hand:smooth((p-.19)/.35),settle:Math.sin(Math.PI*clamp((p-.72)/.28))}
}
export function action(o,t){
 let q={...o},u=clamp((t-(o.actionStart??0))/(o.actionDuration??1)),s=Math.sin(t*7),v=smooth(u),bounce=Math.sin(Math.PI*u)
 for(const a of [o.action,...(o.actions||[])])switch(a){
 case 0:q.breath=4;break
 case 1:q.blink=t%.9<.13;break
 case 2:q.look=Math.sin(t*4);break
 case 3:q.head=7*Math.sin((t-.1)*7);q.look=Math.tanh(3*s);break
 case 4:q.nod=s*8;break
 case 5:q.turn=s*12;break
 case 6:q.pose=2;break
 case 7:q.pose=3;break
 case 8:q.pose=4;q.jump=68*Math.sin(Math.PI*clamp((u-.18)/.68));q.sit=.28*Math.sin(Math.PI*clamp(u/.18))+.26*Math.sin(Math.PI*clamp((u-.86)/.14));break
 case 9:q.sit=.5*Math.sin(Math.PI*clamp((u-.46)/.54));q.jump=35*(1-smooth(u/.46));break
 case 10:q.pose=26;break
 case 11:q.pose=6;q.blend=v;break
 case 12:case 13:{
 const h=handling(u,a===13)
 q.reach=h.reach;q.sit=h.reach;q.nod=9*h.nod+2*h.settle;q.look=h.look;q.head=8*h.nod-2*h.settle
 q.handling=h;q.pose=14;break}
 case 14:case 15:q.sit=a===14?v:1-v;q.pose=1;q.seat=true;break
 case 16:q.view='front';q.yaw=v*2*Math.PI;q.head=4*Math.sin(q.yaw);break
 case 17:q.pose=8;q.expression=15;q.look=s;break
 case 18:q.pose=9;q.head=s*4;break
 case 19:q.expression=2;q.nod=5*Math.sin(t*18);break
 case 20:q.pose=21;q.expression=11;q.cry=true;break
 case 21:q.pose=20;q.expression=3;q.jump=24*Math.abs(s);break
 case 22:q.shake=4*Math.sin(t*39);q.expression=23;break
 case 23:q.pose=23;q.fall=v;break
 case 24:q.pose=13;q.nod=7+3*s;q.look=.8;break
 case 25:q.pose=18;break
 case 26:case 27:q.pose=12;q.give=a===26?v:1-v;q.look=.8;q.head=5*bounce;break
 case 28:q.pose=29;q.carry=true;break
 case 29:q.freeze=u<.62;q.expression=u<.62?24:8;q.jump=u<.62?0:18*Math.sin((u-.62)*Math.PI/.38);break
 }
 return q
}
export function foot(t,run,i){
 const period=run?.52:.86,stride=run?108:68,phase=((t/period+i*.5)%1+1)%1,duty=run?.39:.5
 const lift=clamp((phase-duty)/(1-duty))
 return {x:stride*(duty/2-phase+smooth(lift)),y:phase<=duty?0:-(run?28:16)*Math.sin(Math.PI*lift),stance:phase<=duty,speed:stride/period}
}
const money=box(-23,-12,46,24,leaf,3)+dot(0,0,8,cream)
const phone=box(-12,-22,24,44,ink,4)+box(-9,-19,18,31,blue,2,0)+dot(0,16,2,white,0)
const parcel=box(-32,-24,64,48,'#e0a060',3)+box(-7,-24,14,20,cream,1,2)
const book=path('M0 -12L-32 -20V14L0 22L32 14V-20Z',cream)+path('M0 -12V22')
const keyboard=box(-46,-10,92,20,grey,4)+many(9,i=>box(-41+9*i,-5,8,9,white,1,1))
export function actor(input,time,prop=''){
 const o=action(input,time),t=o.freeze?0:time,p=o.pose??0,f=o.expression??({8:15,9:5,19:18,20:3,21:11,22:19,23:8}[p]??0),a=clamp(o.intensity??1)*(o.transition?reaction(o.transition,o.progress??t):1)
 const skin=o.skin||'#ffca94',shirt=o.shirt||yellow,hair=o.hair||ink,side=['left','right'].includes(o.view),rear=o.view==='rear'
 const run=p===3,walk=run||p===2||o.carry,cy=Math.cos(t*2*Math.PI/(run?.52:.86)),sit=o.sit??+(p===1),fall=p===23?(o.fall??.86):0
 const personality=o.style===1?.89:o.style===2?1.17:1,breathRate=3*personality,blinkPhase=(o.roleIndex??o.style??0)*.731
 const jump=o.jump??(p===4?Math.abs(Math.sin(t*4))*56:0),dy=walk?Math.abs(cy)*(run?9:5):Math.sin(t*breathRate)*(o.breath??2)
 const hip=-76+dy+sit*22-jump-22*fall+(p===19?-26:0)+([11,12,17,18].includes(f)?4*a:0)
 const leg=many(2,i=>{
 const z=i?1:-1,F=walk?foot(t,run,i):{x:0,y:0}
 const [x,y]=o.feet?.[i]??[18*z+F.x+(o.reach?0:sit*24)+(p===4?z*17:0),-hip-10+F.y-jump-22*fall-(p===19?26:0)]
 const knee=[(18*z+x)/2+sit*14+(F.y<0?12:0),y/2-sit*12]
 return path('M'+18*z+' 0L'+knee.join(' ')+'L'+x+' '+y,'none',15)+g(x,y,box(-12,-8,31,16,'#29364a',7,4)+path('M-7 5H14','none',2,white))
 })
 const yaw=o.yaw??0,profile=Math.sin(yaw),fwd=Math.cos(yaw),back=smooth(clamp((.16-fwd)/.52)),turning=o.yaw!=null
 const crop=o.detail==='low',look=o.look??(side?.85:([5,13,15].includes(f)?-.85*a:0))
 const haircuts={
 fringe:'M-65 -20Q-80 -87 -5 -78Q69 -97 65 -12L42 -38L32 -22L12 -39L-3 -27L-17 -40L-35 -22L-43 -39Z',
 part:'M-68 -11Q-84 -85 -15 -83Q59 -92 69 -20Q42 -18 22 -55Q-15 -24 -55 -27Z',
 tuft:'M-68 -17L-66 -61L-47 -55L-51 -82L-22 -69L-12 -92L7 -71L37 -87L34 -67L61 -68L68 -18L42 -43L-32 -39Z',
 bob:'M-67 14Q-92 -85 -1 -85Q88 -83 68 13L51 -8L45 -39Q1 -28 -45 -40L-52 -6Z',
 crop:'M-63 -21Q-70 -73 -14 -73H17Q68 -74 63 -20L44 -45H-45Z'}
 const locks=o.haircut&&haircuts[o.haircut]?path(haircuts[o.haircut],hair,4):o.style===1?dot(-41,-79,30,hair,4)+path('M-66 -9Q-85 -92 3 -77Q80 -87 66 -8Q22 -22 14 -49Q-7 -23 -66 -9',hair,4):o.style===2?path('M-65 -16Q-94 -45 -64 -62Q-64 -89 -33 -82Q-9 -113 12 -85Q47 -102 53 -72Q92 -63 64 -15L44 -40Q20 -27 0 -45Q-28 -24 -45 -41Z',hair,4):path('M-65 -20 Q-88 -70 -31 -72 Q-42 -90 -34 -89 Q-15 -87 -5 -78 Q45 -104 65 -59 Q81 -24 61 -13 L43 -47 Q8 -35 -26 -41 Q-45 -37 -65 -20',hair,4)
 const head=dot(-67,1,13,skin,4)+dot(67,1,13,skin,4)+dot(0,-5,65,rear?hair:skin,4,64)+(turning?g(0,0,box(-67,-64,134,117,hair,51,5),1,0,'opacity="'+back+'"'):'')+
 (o.robot?box(-60,-40,120,78,grey,20)+path('M0 -65V-85')+dot(0,-88,7,red):locks)+
 (rear?'':g((turning?33*profile:side?22:0)+(o.turn||0),p===15?-6:p===16?7:0,
 crop?dot(-22,0,6,ink)+dot(22,0,6,ink):(o.customFace??face(faces[f],a,o.blink||p===19?3:(t*personality+blinkPhase)%3.1,look))+
 (o.glasses?dot(-25,0,21,'none')+dot(25,0,21,'none')+path('M-4 0H4'):'')+
 (o.freckles?many(6,i=>dot((i<3?-1:1)*(33+5*(i%3)),14+3*(i%2),1.8,ink,0)):'')+
 (o.cry?many(2,i=>dot(i?28:-28,15+23*((t*2+i/2)%1),4,blue,1,7)):''),turning?(.55+.45*Math.max(0,fwd))+' 1':side?'.74 1':1,0,turning?'opacity="'+(1-back)+'"':''))+
 (o.hat?box(-65,-89,130,34,o.hat,16)+box(-71,-62,151,13,o.hat,6):'')
 const rearDetail=turning&&fwd<0?g(48*profile,-112,dot(0,0,11,skin,4,14)+path('M-3 0Q0 -6 4 1','none',2),1):''
 const badge=o.badge==='bolt'?path('M5 -53L-12 -31H0L-5 -15L13 -38H2Z',yellow,2):o.badge==='diamond'?path('M0 -52L11 -34L0 -16L-11 -34Z',mint,2):o.role?g(0,-34,[1,5,17].includes(o.roleIndex)?path('M0 -24L9 9L0 19L-9 9Z',red,2):[3,4,6].includes(o.roleIndex)?box(-22,-17,44,36,cream,4)+path('M-12 -5H12V8H-12Z',shirt):o.roleIndex===12?path('M0 -14V14M-14 0H14','none',8,red):box(-12,-15,24,30,cream,3)+dot(0,-6,5,shirt)+path('M-5 6H5')):''
 const trim=({
 collar:path('M-27 -70L-10 -52L0 -65L10 -52L27 -70Z',cream,2),
 scarf:box(-32,-73,64,15,purple,5)+path('M17 -59L26 -21L34 -24L31 -62Z',purple),
 pocket:box(13,-44,19,19,cream,3,2)+path('M14 -40H30','none',2),
 strap:path('M-25 -69L24 -9','none',7,'#704637')+box(9,-38,26,22,'#c88e54',5),
 patch:dot(-22,-28,9,yellow,2)+path('M-26 -28H-18M-22 -32V-24','none',2)
 })[o.accessory]||''
 const body=box(-36,-76,72,81,shirt,18,5)+box(-36,-10,72,20,ink,8)+(rear?'':trim)+(rear?'':turning?g(20*profile,0,badge,Math.max(.02,fwd)+' 1',0,'opacity="'+Math.max(0,fwd)+'"'):badge)
 const limbs=joints[p].map((v,j)=>v*(o.blend??1)+joints[o.prev||0][j]*(1-(o.blend??1)))
 const h=o.handling,grip=h&&!h.grasp,load=prop||o.rightProp||g(0,0,parcel,.72/(o.propScale??.55))
 const arms=many(2,i=>{
 const z=i?1:-1,angle=(walk&&!o.carry?18+cy*(run?42:25):limbs[i])+(i&&p===26?Math.sin(t*10)*17:0)
 const rad=z*angle*Math.PI/180,r2=rad+z*limbs[i+2]*Math.PI/180
 const sx=z*34,sy=-52,ex=sx+29*Math.sin(rad),ey=sy+29*Math.cos(rad)
 const targets={4:[[-91,-85],[91,-85]],7:[[-45,3],[92,-127]],20:[[-93,-98],[93,-98]],22:[[-82,-121],[82,-121]],8:[[-47,3],[21,-66]],9:[[-45,2],[67,-89+6*Math.sin(t*15)]],10:[[ -29,-16],[29,-16]],11:[[26,-29],[-26,-25]],12:[[-46,3],[55+34*(o.give??0),-35]],13:[[-44,4],[45,-40]],14:[[-43,0],h?[44+15*h.hand,3-27*h.hand+(42-dy)*h.reach]:[59,-24]],17:[[-29,-33],[29,-33]],18:[[-22,-20+5*Math.sin(t*24)],[22,-20-5*Math.sin(t*24)]],21:[[-26,-90],[26,-90]],24:[[-79,-62],[79,-62]],27:[[68,-25],[83,-52]],28:[[49,-26],[76,-41]],29:[[-32,-29],[32,-29]]}
 const [x,y]=o.hands?.[i]??targets[p]?.[i]??[ex+30*Math.sin(r2),ey+30*Math.cos(r2)]
 const elbow=o.elbows?.[i]??(targets[p]?[[4,7,20,22].includes(p)?z*75:p===27||p===28?(sx+x)/2:sx+z*12,(sy+y)/2+([4,7,20,22].includes(p)?9:18)]:[ex,ey])
 const d='M'+sx+' '+sy+'L'+elbow.join(' ')+'L'+x+' '+y
 const held=i?(prop||o.rightProp):o.leftProp
 return path(d,'none',20)+path(d,'none',13,shirt)+g(sx,sy,box(-12,-7,24,22,shirt,7,4),1,-z*angle)+g(x,y,([5,6,7].includes(p)&&i===+(p!==5)?g(0,0,box(-4,-5,29,10,skin,5),1,p===7?-90:i?0:180):'')+dot(0,0,10,skin,4)+(i&&grip?'':held?g(0,0,held,o.propScale??.55):i&&p===12&&!o.emptyHand?money:i&&p===13?phone:i&&p===14&&!o.emptyHand?g(0,0,parcel,.72):''))
 })
 const extra=p===17?g(0,-33,book):p===18?g(0,-11,keyboard):p===29&&!prop?g(0,-29,parcel):p===27?g(108,-28,parcel):p===28?path('M50 -26L112 -45','none',5,'#985425')+g(128,-45,parcel,.55):''
 const rotation=(walk?1.85*Math.sin(2*Math.PI*t/(run?.52:.86)):.75*Math.sin((t-.09)*breathRate))+(o.head||0)+a*(faces[f][1]||0)+(p===15?-13:p===16?13:0)
 const skull=g(0,-126+(o.nod||0),head,.76,rotation)
 const model=(p===1?g(8,-hip-26,box(-39,-36,12,42,teal,4)+box(-37,0,74,9,teal,4)+path("M-28 9V24M28 9V24","none",6)):"")+leg+body+jacket(shirt)+(o.fore||[7,8,9,21,22].includes(p)?skull+arms:arms+skull)+rearDetail+extra
 return g(0,0,dot(fall*14,-1,Math.max(31,62-jump*.4+fall*58),'#27333b29',0,8)+(grip?g(59,-17,load,o.propScale??.55):'')+g((o.shake||0)+(p===19?57:-60*fall),hip,model,1,p===19?-90:fall*90),((o.view==='left'?-1:1)*(o.width??1)*(1-.18*profile*profile))+' '+(o.height??1))
}
export function crowd(list,t,zoom=1,w=960,h=540){
 return list.map(o=>{
 const k=(o.scale??1)*zoom,[x,y]=o.position.map(c=>c*zoom)
 if(x<-110*k||x>w+110*k||y<0||y>h+300*k)return ''
 return g(x,y,actor(k<.32?{...o,detail:'low'}:o,t),k)
 }).join('')
}

