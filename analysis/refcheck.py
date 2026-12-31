from rfour import *
a=Image.new('RGB',(960,7*106))
for j in range(14):
 im=Image.open('work/flip%d-1.jpg'%j)
 for n,fn in enumerate([3,15,27]):
  x=fn%4*448;y=fn//4*252
  a.paste(im.crop((x,y,x+448,y+252)).resize((160,90)),(160*n+480*(j%2),106*(j//2)))
a.save('work/refcheck.jpg',quality=93)
