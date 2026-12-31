from pathlib import Path
from PIL import Image
import base64,re,io,json,zipfile
o=Path('outputs')
a=(o/'R4_Motion_Review.html').read_text(encoding='utf8')
imgs=re.findall('data:image/jpeg;base64,([A-Za-z0-9+/=]+)',a)
assert len(imgs)==321
for im in imgs:Image.open(io.BytesIO(base64.b64decode(im))).verify()
b=json.loads((o/'R5_Beat_Plan.json').read_text(encoding='utf8'))['beats']
assert len(b)==142 and all(r['asset_work'] and r['animation_work'] for r in b)
with zipfile.ZipFile(o/'North_Cut_R5_Kit.zip','w',zipfile.ZIP_DEFLATED) as z:
 for f in ['R5_Master_Prompt.md','R5_Beat_Plan.json','R4_Motion_Review.html']:z.write(o/f,f)
with zipfile.ZipFile(o/'North_Cut_R5_Kit.zip') as z: assert z.testzip() is None
print(len(imgs),len(b))
