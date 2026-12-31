from s import *
import re
def measure(path):
 out=subprocess.run(['ffmpeg','-hide_banner','-i',path,'-vn','-af','ebur128=peak=true:framelog=verbose','-f','null','-'],capture_output=True).stderr.decode(errors='ignore')
 return out.split('Summary:')[-1][:170]
with concurrent.futures.ThreadPoolExecutor(3) as ex:
 for r in ex.map(measure,f): print(r)
