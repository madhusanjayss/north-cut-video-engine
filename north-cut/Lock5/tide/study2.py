from PIL import Image
import io,re,base64
s=open('../../../work/R5/R4_Motion_Review.html',encoding='utf8').read()
out=Image.new('RGB',(920,7*92))
for j,x in enumerate(re.findall(r'data:image/[^;]+;base64,([A-Za-z0-9+/=]+)',s)[-28:]):
 im=Image.open(io.BytesIO(base64.b64decode(x)));im.thumbnail((230,92));out.paste(im,(j%4*230,j//4*92))
out.save('../../../work/guide5.jpg')

