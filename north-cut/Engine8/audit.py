import capture as c,json,math
w=c.w
cuts=[];prev=None
for f in range(30030):
 c.agents=[]
 eye,look,l,*_=w.build(f)
 people={str(a['dead'])+'-'+str(a['j']):[r[-1] for r in a['matrix'][:3]] for a in c.agents}
 if prev:
  e,p,b,a=prev
  if math.dist(e,eye)<.6 and math.dist(p,look)<.5 and abs(b-l)<2.01:
   different=[k for k in (people.keys()|a.keys()) if k not in people or k not in a or math.dist(people[k],a[k])>.75]
   if different:cuts.append([f,different])
 prev=eye,look,l,people
print(len(cuts),[t[0] for t in cuts]);json.dump(cuts,open('cuts.json','w'));assert not cuts,cuts

