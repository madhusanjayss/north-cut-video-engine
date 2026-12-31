import world as w,numpy as np,sys,json,struct,zlib
from pathlib import Path as F
from collections import Counter
F('animation').mkdir(exist_ok=True)
def save(name,L,H,scene):
 data={};frames=[];last={}
 for n in range(L,H):
  eye,look,lens,fog,light,items=scene(n)
  x={};count=Counter()
  for key,m,c,category in items:
   base=(category,key,c[:12].hex(),int(struct.unpack('<f',c[12:])[0]));j=count[base];count[base]+=1
   label=':'.join(map(str,base+(j,)))
   if label not in data:data[label]=len(data)
   x[data[label]]=m
  diff={k:v for k,v in x.items() if last.get(k)!=v}
  frames.append((list(eye),list(look),lens,list(fog),list(light),list(last.keys()-x.keys()),list(diff),len(x)))
  frames.append(b''.join(diff.values()))
  last=x
 arrays=[bytes()];nums=[0]
 for k in frames[1::2]:arrays.append(k);nums.append(nums[-1]+len(k))
 meta=json.dumps([list(data),nums,frames[::2]]).encode()
 F('animation/'+name+'.bin').write_bytes(zlib.compress(struct.pack('<I',len(meta))+meta+b''.join(arrays),2))
if __name__=='__main__':
 for r in w.board:save(r['id'],*r['frames'],w.build)

