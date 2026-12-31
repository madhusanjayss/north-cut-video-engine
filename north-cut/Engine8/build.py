import argparse,subprocess as sp,sys,os
from pathlib import Path as F
os.chdir(F(__file__).resolve().parent)
p=argparse.ArgumentParser()
p.add_argument('stage',choices=['test','still','frames','assemble','blender','review','full'])
p.add_argument('--quality',choices=['draft','main'],default='main')
p.add_argument('--first',type=int,default=0);p.add_argument('--end',type=int,default=142)
p.add_argument('--blender',default='C:/Program Files/Blender Foundation/Blender 5.3/blender.exe')
p.add_argument('--legacy',action='store_true')
p.add_argument('--frame',type=int,default=28707)
a=p.parse_args()
if not a.legacy and a.stage!='review':
 import native
 native.run(a)
 sys.exit()
def py(file,*args):sp.run([sys.executable,'-X','utf8',file+'.py',*map(str,args)],check=True)
def bl(file,*args):sp.run([a.blender,'-b','Library.blend','--python-exit-code','1','-P',file+'.py','--',*args],check=True)
if a.stage=='test':py('preview',1,6,10,136,286,956)
if a.stage in ('blender','full'):
 sp.run([a.blender,'-b','--factory-startup','--python-exit-code','1','-P','library.py'],check=True)
 py('cache');py('reuse');bl('makeblend');bl('makeblend','reuse')
if a.stage in ('frames','full'):py('render',a.quality,a.first,a.end)
if a.stage in ('assemble','full'):py('assembly',a.quality)
if a.stage=='review':py('review');py('models');py('poster')

