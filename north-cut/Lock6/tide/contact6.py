from inspect6 import *
import csv
times=[135.95,136.85,138.37,153,156.85,286.03,288.65,658.54,677.63,791.41,912.51,948,956.62,961.62]
ids=[]
for j,t in enumerate(times):
 f=round(t*30);r=next(x for x in a if x["frames"][0]<=f<x["frames"][1])
 if Path('takes/'+r['id']+'.stamp').exists():
  for dt in [-2,0,2]:
   ids.append(('takes/'+r['id']+'.mp4',(f+dt-r['frames'][0])/30,str(f+dt)))
sheet(ids,3,'contacts6',208)

