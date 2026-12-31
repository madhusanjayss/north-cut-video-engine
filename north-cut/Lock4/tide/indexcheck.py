import base64,re,io,pathlib
from PIL import Image
s=pathlib.Path('../../../../analyse-all-the-five-videos-there/outputs/Lock_R4_Review.html').read_text('utf8')
r=re.findall('data:image/[^;]+;base64,([A-Za-z0-9+/=]+)',s)
out=Image.new('RGB',(960,540))
for j,k in enumerate([3,21,43,95,114,136,31,107]):
 for q in range(2):
  im=Image.open(io.BytesIO(base64.b64decode(r[k*2+q])));im.thumbnail((240,135));out.paste(im,(480*(j%2)+240*q,135*(j//2)))
out.save('../../../work/m55.jpg')
