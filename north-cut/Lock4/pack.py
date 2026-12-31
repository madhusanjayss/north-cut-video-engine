import os;os.chdir(os.path.dirname(os.path.abspath(__file__)))
from pathlib import Path as P
import zipfile
dest='../Lock_Source.zip'
with zipfile.ZipFile(dest,'w',8,compresslevel=1) as z:
 for f in P('.').rglob('*'):
  if not f.is_file() or f.parts[0] in ['node_modules','review.py'] or f.name in ['mix.wav','auto.py','package.py','revised_package.py','reel.txt','README.md','playlist.txt']:continue
  if f.suffix=='.mp4' and not f.name.startswith(('reuse','proof')):continue
  if f.stem.isdigit() and f.suffix=='.wav':continue
  z.write(f)
with zipfile.ZipFile(dest) as z:
 assert z.testzip() is None
 print(len(z.namelist()))

