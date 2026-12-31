from pathlib import Path as P
p=P('stage.mjs');s=p.read_text(encoding='utf8')
s=s.replace("j=>drowned(j,124+(j*73%697),j?430+21*sin(j*3.1)+26*Math.floor(j/29):406,.69+.09*sin(j*7))","""j=>{
 let x=124+(j*73%697),height=j?268+12*sin(j*4)+j*.73:240
 if(!j||j>68)return drowned(j,x,height+139,.66,0)
 return g(x,height,p('M-25 68L-22 29Q0 6 23 30L28 79Z',['#354652','#675365','#566353','#615452'][j%4])+g(0,0,d(0,0,17,j%3?'#81908b':'#8293a4',2,19)+p('M-17 -4Q-16 -26 6 -19L17 -8L-4 -12Z','#303b44',1)+d(-5,0,3,D,0,5)+d(6,0,3,D,0,5)+L(-4,11,6,10,D,2),1,22*sin(j*78)),.86+.19*sin(j*13))}""")
P('stage.tmp').write_text(s,encoding='utf8');P('stage.tmp').replace(p)

