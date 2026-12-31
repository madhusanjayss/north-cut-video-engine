from rfour import *
pairs=[(21.6,3,4.5),(133.9,1,4.8),(151.3,2,567.6),(285,2,566.6),(295.9,1,443.5),(459,3,442),(569.5,3,1359.6),(657,0,838),(789,2,566.7),(912,3,1359.5),(926,3,1156),(945,1,443.5),(953,0,837.8),(958.7,2,567.4)]
def strip(k):
 j,side=k;t,i,r=pairs[j];v=f[i if side else 6]
 subprocess.run(['ffmpeg','-loglevel','error','-threads','3','-y','-ss',str(r if side else t),'-i',v,'-vf','fps=8,scale=448:252,tile=4x8','-frames:v','1','-q:v','3','work/flip%d-%d.jpg'%(j,side)],check=True)
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(3) as e:list(e.map(strip,[(j,s) for j in range(len(pairs)) for s in (0,1)]))
 for i in range(2):
  a=Image.new('RGB',(1150,7*145))
  for j in range(7):
   im=Image.open('work/flip%d-0.jpg'%(i*7+j))
   for n,fn in enumerate([0,7,14,21,29]):
    x=fn%4*448;y=fn//4*252
    a.paste(im.crop((x,y,x+448,y+252)).resize((230,129)),(230*n,145*j))
  a.save('work/details%d.jpg'%i,quality=94)
