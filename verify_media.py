"""Verify the original downloaded media before generating new renders."""
import hashlib,json,sys
from pathlib import Path
root=Path(__file__).resolve().parent
media=json.loads((root/'media-sha256.json').read_text())
bad=[]
for name,digest in media.items():
    file=root/name
    if file.suffix=='.csv':continue
    if not file.is_file():
        bad.append(name)
        continue
    with file.open('rb') as stream:
        if hashlib.file_digest(stream,'sha256').hexdigest()!=digest:bad.append(name)
if bad:
    print(*bad,sep='\n')
    sys.exit(f'{len(bad)} missing or modified files. Run git lfs pull in a fresh clone.')
print('Verified',sum(not n.endswith('.csv') for n in media),'LFS files.')
