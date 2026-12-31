from rfour import *
a=Image.new('RGB',(1080,1088))
for j,c in enumerate([c for k,c in enumerate(cs) if k%60>=50 or k>=290]):
 x=j%5*216;y=j//5*136
 a.paste(Image.open('work/'+c['id']+'.jpg').resize((216,121)),(x,y));ImageDraw.Draw(a).text((x,y+121),c['id']+' %02d:%04.1f'%(mid(c)//60,mid(c)%60))
a.save('work/ex.jpg',quality=92)
