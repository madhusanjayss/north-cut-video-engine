from production import *
import zipfile,os
root=P.cwd().parent
out=root.parent
include='board5.json performance.json plan5.json prepare5.py production.py deliver.py film5.mjs native.mjs scenes.mjs stage.mjs direct.mjs cast.mjs sockets.mjs quay.mjs gallery.mjs registry5.json index5.html examples.mjs sound5.py dialogue.wav North_Cut.srt chapters.txt captions.ass diagnostics.mjs measure.mjs contact_report.py contacts_summary.csv contacts.csv idle.json overlay5.py review5.html review5.csv audit5.py'.split()
def pack(dest,paths):
 with zipfile.ZipFile(dest,'w',8,compresslevel=2) as z:
  for x in paths:z.write(x,x.relative_to(root))
 with zipfile.ZipFile(dest) as z:assert z.testzip() is None
src=[x for x in root.rglob('*') if x.is_file() and (x.relative_to(root).parts[0] in ['assets','engine','presets','world','invasionscript','package.json','package-lock.json','R5.md'] or x.parent.name in ['plates','frames5'] or x.name in include)]
pack(out/'R5_Source.zip',src)
pack(out/'R5_Stems.zip',[P.cwd()/p for p in ['dialogue.wav','air.wav','contact.wav','captions.ass','North_Cut.srt','chapters.txt']])
dest=root.parent.parent/'work'/'cleanR5b'
with zipfile.ZipFile(out/'R5_Source.zip') as z:z.extractall(dest)
os.chdir(dest)
sp.run('npm.cmd ci --offline --no-audit --no-fund',shell=True,check=True)
os.chdir('tide')
sp.run(['python','-X','utf8','prepare5.py'],check=True)
assert P('board5.json').read_bytes()==(root/'tide/board5.json').read_bytes()
for f in (0,4078,8580,19746,28708,30029):
 def draw(cwd):return sp.check_output(['node','native.mjs',str(f),str(f+1)],cwd=cwd)
 x=draw(P.cwd());assert x==draw(root/'tide') and len(x)==8294400
 print(f,'identical',flush=True)

