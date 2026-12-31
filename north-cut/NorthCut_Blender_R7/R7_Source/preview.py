from PIL import Image
import gpu,world,time,sys
w,h=1920,1080
gpu.start(w,h)
times=list(map(float,sys.argv[1:]))
out=Image.new('RGB',(960,180*((len(times)+2)//3)))
for j,t in enumerate(times):
 st=time.time()
 for _ in range(3):pic=Image.frombytes("RGB",(w,h),gpu.draw(world.build(round(t*30)),w,h,t))
 print(t,round((time.time()-st)/3,4))
 out.paste(pic.resize((320,180)),(j%3*320,j//3*180))
out.save('test.jpg',quality=94)
