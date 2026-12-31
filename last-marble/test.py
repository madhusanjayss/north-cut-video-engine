from gpu import *
import time
start(384,216)
a=Image.new('RGB',(1152,864))
for k,i in enumerate([1,3,6,14,31,46,74,83,88,93,96,104]):
 a.paste(Image.frombytes('RGB',(384,216),render(i,.54,3)).transpose(Image.Transpose.FLIP_TOP_BOTTOM),(k%3*384,k//3*216))
a.save('test.jpg')
z=time.time()
for i in range(200):render(i%104+1,.5,i/10)
print(time.time()-z)
