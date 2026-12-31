from pathlib import Path
p=Path('scene.py')
s=p.read_text().replace('if i in (18,20,25,55,65,70):',"""if i in (18,20,25,55,65,70):""").replace('if i==58: b',"""if i==12:
  for a in range(5):
   X=a*1.45-3;Y=.74+sin(a*3+t)*.33
   for k in [-1,1]:rod(X,Y,X+k*.29,Y+.13*sin(t*5+a),.89,.037,W)
 if i in (36,37,38) and not (i==38 and u>.45):
  dot(-1.0,1.07,1,.17,L)
 if i in (3,4,28,87) and (i!=4 or u<.33):
  if i==4:
   O[0].clear();O[1].clear();room();remote(0,0,0,2.24);rod(2.3,-1.62,1.12-1.11*ease(u*4),-.64,.98,.24,F)
 if i==18:
  b(0,.59,.48,.99,.65,.1,D);earth(0,.59,.71,.48)
 if i in (31,32,38,39,41,42,51,54,67,68,98,103):
  if i==103:
   O[0].clear();O[1].clear();room();actor(-.76,-.05,1,2,1,.81);remote(.3,-.63,.68,.92)
  if i==38 and u>.45:dot(-.87,-.98,.82,.22,G);dot(-.87,-.98,.96,.155,'77c764')
 if i==66 or i==65:pass
 if i in (79,80):
  b(3.12,-.26,.1,.055,.34,.09,L)
  for a in [-1,1]:rod(3.12,-.61,3.12+a*.23,-.38,.1,.043,L)
 if i==82:hand(sin(u*pi)**4)
 if i==58: b""").replace('if i in (75,76,81) or i in (83,84,85,86):','if i in (75,76,81,83,84,85,86):').replace('s(X-.69+1.38*h,.44,1.05,.22,.082,.074,W)','s(X-.69+1.38*h,.44,1.06,.22,.082,.074,W)').replace('cam=(cam[0]+.23*w','cam=(cam[0]+.23*w')
p.write_text(s)
p=Path('movie.py')
s=p.read_text().replace("'-r','15'","'-r','30'").replace("range(a+(a%2),b,2)","range(a,b)").replace("out='Ball' if len(sys.argv)>2 else 'Marble'","out='Master'").replace("'-preset','ultrafast','-crf','18'","'-preset','veryfast','-crf','20'").replace("'-shortest'","'-movflags','+faststart','-shortest'").replace("'FontName=Arial,FontSize=14","'FontName=Arial,FontSize=16")
s=s.replace("if out=='Marble' else 'vflip'","if out=='Master' else 'vflip'")
Path('master.py').write_text(s)
p=Path('board.json');s=p.read_text(encoding='utf8').replace('Thirty seconds. The pilot','Less than two minutes. The pilot');p.write_text(s,encoding='utf8')
