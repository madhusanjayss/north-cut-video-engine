import subprocess as sp,concurrent.futures as cf
from PIL import Image
times=[135.5,136.1,138.6,152,286.3,658,790,922,948,955.4,959.9,962]
def test(t):
 n=round(t*30)
 sp.run(['node','native.mjs',str(n),str(n+1),'png'],check=True)
 return Image.open(f'check{n}.png').resize((288,162))
pic=Image.new('RGB',(864,648))
with cf.ThreadPoolExecutor(3) as pool:
 for j,im in enumerate(pool.map(test,times)):pic.paste(im,(288*(j%3),162*(j//3)))
pic.save('hero.jpg',quality=92)
