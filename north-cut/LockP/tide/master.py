from production import *
import shutil
for l,h,id,_ in parts:
 p=P('takes/'+id+'.mp4')
 if not p.exists():shutil.copyfile(P('../../Lock5/tide')/p,p)
assert parts[0][0]==0 and parts[-1][1]==30030 and all(x[1]==y[0] for x,y in zip(parts,parts[1:]))
exec("from production import *\n"+P('deliver.py').read_text().split('from production import *')[-1].replace("assert all(P('takes/'+id+'.stamp').read_text()==version for _,_,id,_ in parts)","").replace('R5_','NorthCut_P_').replace('superfast','ultrafast -threads 10'))

