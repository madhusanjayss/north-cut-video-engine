from pathlib import Path as P
p=P('stage.mjs');s=p.read_text(encoding='utf8')
s=s.replace('g(347,22,cabin5(0,0),.54)','g(347,53,cabin5(0,0),.49)').replace('P(K,420,98,.19','P(K,420,122,.19').replace('P(K,438,565,2.12','P(K,438,552,1.87').replace("drowned(6,-5+9*sin(a*6),-66,.28)","drowned(6,-5+9*sin(a*6),-80,.238)").replace('x=477+193*sin(theta)','x=550+193*sin(theta)').replace('L(477,-6,x,y-47','L(550,-6,x,y-47')
s=s.replace('let waterY=236+(i-116)*26+u*29','let waterY=i===119?195+57*u:i===120?252+83*u:i>=124?353+21*(i-124+u):193+12*(i-116+u)').replace("m(i===119?1:21,j=>drowned(j,149+j*34,422+sin(j)*32,.72))","m(i<119?0:i===119?1:83,j=>drowned(j,124+(j*73%697),j?423+32*sin(j*3.1)+31*Math.floor(j/29):420,.69+.09*sin(j*7)))")
s=s.replace('j?423+32*sin(j*3.1)+31*Math.floor(j/29):420','j?430+21*sin(j*3.1)+26*Math.floor(j/29):406')
P('temp').write_text(s,encoding='utf8');P('temp').replace(p)

