from pathlib import Path as P
import zipfile,shutil
root=P.cwd().parent
out=root.parent
def pack(name,pairs):
 with zipfile.ZipFile(out/name,'w',8,compresslevel=2) as z:
  for f,target in pairs:z.write(f,target)
 with zipfile.ZipFile(out/name) as z:assert z.testzip() is None
print('package',flush=True)
files=['people.mjs','ledger.py','board.json','performance.json','shots.json','catalog.mjs','library.html','manifest.json','make.py','prepare.py','batch.py','master.py','finish.py','r4audio.py','evidence.py','chunks.mjs','draw4.mjs','film4.mjs','transfer.mjs','direct.mjs','rig.mjs','revised.mjs','direction.txt','dialogue.wav','captions.ass','North_Cut.srt','chapters.txt','changes.json','plan.svg','debug.py','check.mjs','audit.csv','audit.html','continuity.json']
source=[(f,f.relative_to(root)) for f in root.rglob('*') if f.is_file() and (f.relative_to(root).parts[0] in ('assets','engine','invasionscript','world','presets','package.json','package-lock.json','ivs.js','BUILD.md') or f.name in files or f.parent.name in ('library','evidence'))]
pack('R4_Project.zip',source)
pack('R4_Audio.zip',[(f,f) for f in ['dialogue.wav','contact.wav','air.wav','captions.ass','North_Cut.srt','chapters.txt']])
pack('R4_Tests.zip',[(f,f) for f in P('review').glob('*')]+[(f,'review/'+label+'-R4.mp4') for f,label in zip(sorted(P('.').glob('test?.mp4')),['A','B','C','D1','D2','E','F'])]+[('changes.json','changes.json')])

