from mathutils import Vector
import logging
def bounds(obj):
 points=[obj.matrix_world@Vector(corner) for corner in obj.bound_box]
 return tuple(Vector([op(v[j] for v in points) for j in range(3)]) for op in [min,max])
def clear(pos,radius,height,boxes,margin=.15,allow=(),shot='',name='actor'):
 pos=Vector(pos);origin=pos.copy()
 for it in range(36):
  hits=[]
  for other,(lo,hi) in boxes.items():
   if other in allow or pos.z>=hi.z or pos.z+height<=lo.z:continue
   d=[(lo[j]-radius-margin-pos[j],hi[j]+radius+margin-pos[j]) for j in (0,1)]
   if all(a<-.00001 and h>.00001 for a,h in d):
    size,axis,value=min((abs(v),j,v) for j,pair in enumerate(d) for v in pair)
    hits.append((size,axis,value,other))
  if not hits:return pos
  _,axis,value,other=max(hits);pos[axis]+=value
  logging.warning('%s %s cleared %s by %.3f m',shot,name,other,value)
 # A narrow aisle can cause alternating contact normals. Search boundary intersections.
 candidates=[{origin[i]} for i in (0,1)]
 for key,(a,z) in boxes.items():
  if key in allow or origin.z>=z.z or origin.z+height<=a.z:continue
  for i in (0,1):candidates[i].update([a[i]-radius-margin-.0001,z[i]+radius+margin+.0001])
 for x,y in sorted(((x,y) for x in candidates[0] for y in candidates[1]),key=lambda v:(v[0]-origin.x)**2+(v[1]-origin.y)**2):
  q=Vector((x,y,origin.z))
  if not any(overlap(q,radius,height,box) for k,box in boxes.items() if k not in allow):return q
 raise ValueError('No clearance for '+name+' at '+shot)
def overlap(pos,r,h,box):
 lo,hi=box
 return pos.z<hi.z and pos.z+h>lo.z and all(lo[j]-.14999-r<pos[j]<hi[j]+.14999+r for j in [0,1])
