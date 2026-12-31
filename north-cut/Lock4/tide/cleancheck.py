import zipfile,pathlib,subprocess as sp,os,json
P=pathlib.Path
here=P.cwd()
out=here/'../../../work/regeneration4'
with zipfile.ZipFile('../../R4_Project.zip') as z:z.extractall(out)
os.chdir(out)
sp.run('npm.cmd ci --offline --no-audit --no-fund',shell=True,check=True)
os.chdir('tide')
sp.run(['python','-X','utf8','prepare.py'],check=True)
for f in ['performance.json','draw4.mjs','film4.mjs','rig.mjs']:
 assert P(f).read_bytes()==(here/f).read_bytes(),f
sp.run(['node','catalog.mjs'],check=True)
for f in [0,4078,8580,19746,28708,30029]:
 pix=sp.check_output(['node','film4.mjs',str(f),str(f+1)])
 assert len(pix)==1920*1080*4
 print('Regenerated',f,flush=True)
