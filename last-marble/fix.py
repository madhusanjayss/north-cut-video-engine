from pathlib import Path
p=Path('scene.py')
s=p.read_text().replace('if i in (21,62):actor(0,.05,1.02,4,-1,.52)','''if i in (21,62):
   actor(0,.01,.93,4,-1,.52)
   b(0,-1.47,1.07,1.5,.54,.31,R);b(0,-.94,1.07,1.62,.075,.37,W)
   b(0,-1.36,1.41,1.24,.04,.1,D)''').replace('if i==38 and u>.45:actor(0,-.71,1.72,2)','''if i==38 and u>.45:
   O[0].clear();O[1].clear();room();actor(0,-.71,1.72,2)''').replace('remote(.15,2.8-3.42*q if i==15','remote(1.41 if i==15 else .15,2.8-3.42*q if i==15').replace('if i==58: b', '''if i in (31,32,34,35,39,41,42,51,54,67,68,98):
  x=-.82 if i in (31,32,41,51,98) else 0
  dot(x-.33,.04,.5,.102,G);dot(x-.33,.04,.56,.075,'61d58e')
 if i==50:
  b(1.62,.37,0,.9,1.99,.7,'ec5c63')
  b(1.62,.48,.72,.72,1.48,.06,D)
  b(1.62,1.55,.81,.58,.21,.05,W)
  dot(1.62,1.55,.85,.16,D);dot(1.62,1.55,.96,.09,C)
 if i==76:
  jar(-1.54,2.6-2.6*q,1.28)
 if i==73:
  b(1.54,-1.22,0,1.18,.098,1,L)
 if i in (84,85,86):
  cam=(0,0,10.4,2.8)
 if i==58: b''').replace('if i in (7,9,10,11,91):','if i in (7,9,10,11,91):').replace('duck(-.24,.0+.22*j,.3,1.4)','duck(-.24+.6*q*(i==11),-.34+.14*j,.3,1.17)').replace('b(0,.54,1.1,1.76,.13,.2','b(0,.91,1.1,1.76,.13,.2')
p.write_text(s)
p=Path('5.txt');p.write_text(p.read_text(encoding="utf8").replace("Thirty seconds.","Less than two minutes."),encoding="utf8")
