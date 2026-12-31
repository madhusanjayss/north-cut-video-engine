import json,subprocess,concurrent.futures,io
from PIL import Image,ImageDraw
f=json.load(open('work/files.json',encoding='utf-8-sig'))
def frame(it):
 i,t,w=it
 return Image.open(io.BytesIO(subprocess.check_output(['ffmpeg','-loglevel','error','-threads','3','-ss',str(t),'-i',f[i],'-frames:v','1','-vf','scale=%d:-2'%w,'-f','image2pipe','-vcodec','png','-'])))
def sheet(i,ts,n,w,name):
 h=round(w*9/32)*2
 a=Image.new('RGB',(n*w,(h+16)*((len(ts)+n-1)//n)))
 d=ImageDraw.Draw(a)
 with concurrent.futures.ThreadPoolExecutor(4) as ex:
  for j,b in enumerate(ex.map(frame,[(i,t,w) for t in ts])):
   x=j%n*w;y=j//n*(h+16)
   a.paste(b,(x,y));t=ts[j];d.text((x+3,y+h),'%02d:%05.2f'%(t//60,t%60))
 a.save('work/'+str(name)+'.jpg',quality=91)
if __name__=='__main__':
 for i in [4,2,3,0,1]:
  dur=[1006,1322,1431,1640,1001][i]
  sheet(i,[1,6,14,23]+list(range(35,dur,25 if i==4 else dur//16))+[dur-4],4,320,i)
