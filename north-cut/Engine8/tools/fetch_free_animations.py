import hashlib,subprocess,json,concurrent.futures as cf
from pathlib import Path
base=Path(__file__).resolve().parents[1]/'assets/animations/external'
base.mkdir(exist_ok=True,parents=True)
cmu='una-dinosauria/cmu-mocap/09a07f54f3bbb58797325f009282d0b2048a2871/'
m2='Mesh2Motion/mesh2motion-app/342da14956893dab0d2a4687588c2ce09f423e01/static/assets/human/animations/'
clips='idle-subtle idle-listening sitting-idle walk walk-formal run-female walk-carry climb-ladder idle-talking sitting-talking zombie-walk zombie-walk-2 zombie-scratch push rope-pull crouch-walk walk-stealth'.split()
paths=[m2+x+'.glb' for x in clips]+[cmu+'data/'+x.split('_')[0].zfill(3)+'/'+x+'.bvh' for x in '02_01 02_03 13_01 13_33 81_05 01_12 13_27 120_08 77_05 91_09'.split()]+[cmu+'READMEFIRST.txt']
index=base/'sources.json';cached=json.loads(index.read_text()) if index.exists() else {}
def fetch(path):
 f=base/path.split('/')[-1];url='https://raw.githubusercontent.com/'+path
 if f.exists() and cached.get(f.name,{}).get('sha256')==hashlib.sha256(f.read_bytes()).hexdigest():return
 tmp=f.with_suffix(f.suffix+'.part')
 subprocess.run(['curl.exe','-fsSL','--retry','3','--max-time','120',url,'-o',str(tmp)],check=True)
 data=tmp.read_bytes()
 if f.suffix=='.glb':assert data[:4]==b'glTF'
 if f.suffix=='.bvh':assert b'HIERARCHY' in data[:250]
 if f.suffix=='.txt':assert b'commercial' in data
 tmp.replace(f)
 cached[f.name]=dict(url=url,sha256=hashlib.sha256(data).hexdigest(),terms='CMU use terms per READMEFIRST.txt' if path.startswith(cmu) else 'CC0 per https://mesh2motion.org/')
if __name__=='__main__':
 try:
  with cf.ThreadPoolExecutor(5) as jobs:list(jobs.map(fetch,paths))
 finally:index.write_text(json.dumps(cached,indent=2,sort_keys=True))
 print(len(cached))
