from pathlib import Path as P
p=P('stage.mjs');s=p.read_text(encoding='utf8')
s=s.replace('e(952.4,2.4)','e(954.23,2.36)').replace('961.05:954.21','961.05:956.12').replace('lower=e(952.56,1.14)','lower=e(954.64,1.14)')
s=s.replace("head:12*sin(j*7),look:j%2?3:-3","head:12*sin(j*7)+(j%3===0?13:0)*e(965+(j%5)*.57,.74),look:t<965+(j%5)*.57?2:j%2?3:-3")
s=s.replace('return room+steel(247','return room+p("M0 0H208L727 540H467Z","#ffcb7121",0)+steel(247')
s=s.replace('let roll=6*sin(2.3*a),ang=5*roll','let roll=6*sin(2.3*a)*(.12+.88*e(914.26,.8)),ang=5*roll').replace("if(t<914.96)deck+=","deck+=")
s=s.replace("return sky+g(480,397,g(-480,-397,deck),1,roll)+sea(465)","let shot=sky+g(480,397,g(-480,-397,deck),1,roll)+sea(465);return t<910.64?shot:t<912?g(-434,-89,shot,1.86):t<914.92?g(-588,-210,shot,1.76):g(-492,-115,shot,1.94)")
s=s.replace("targets:[[473,142],[499,146]]","targets:[[397+76*e(909.79,.76),244-102*e(909.79,.76)],[413+86*e(910.2,.87),203-57*e(910.2,.87)]]").replace("targets:[[x,y],[x+21,y+6]]","targets:[[684+(x-684)*e(912,.49),y+34*(1-e(912,.49))],[695+(x-674)*e(912.12,.54),y+6]]")
s=s.replace('if(i===37||',"""if(i===43&&t>=287.4&&t<289.3){
let v=e(287.56,1.04),tail=461+57*(1-v),lift=305-39*e(288.72,.39)
return sky+g(486,486,minnow(t),1.45)+steel(30,377,890,156)+steel(538,284,31,94)+b(508,271,93,24,M,7)+p('M1010 69Q779 '+(463-297*v)+' 561 302Q560 325 515 301L'+tail+' 305','none',8,Y)+P('Mira',385,377,1.11,{view:'profile',targets:[[481,305],[tail,lift]],hand:'grip'})}
if(i===98){
 let stroke=57*ease((t-676.17)/1.46)*(1-e(677.64,.7))
 return shaft+steel(47,66,855,321)+g(stroke,0,b(104,152,34,155,R,7)+b(137,224,552,17,Y)+d(688,233,17,D))+m(3,j=>b(229+169*j,193,26,85,M,4)+b(224+169*j,221,38,23,'#1b2b4077',3))+g(791,215,H.tide_bell,1.45,stroke*.08)+P(S,119,411,.9,{view:'profile',targets:[[87,321],[121+stroke,234]],hand:'grip'})}
if(i===37||""")
P('stage.tmp').write_text(s,encoding='utf8');P('stage.tmp').replace(p)

