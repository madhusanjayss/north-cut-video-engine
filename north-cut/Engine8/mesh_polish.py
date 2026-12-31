import bpy as b,math
from pathlib import Path
def polish(obj):
 group=b.data.node_groups.get('Smooth by Angle')
 if not group:
  path=Path(b.utils.resource_path('LOCAL'))/'datafiles/assets/nodes/geometry_nodes_essentials.blend'
  with b.data.libraries.load(str(path),link=False) as (src,dst):
   dst.node_groups=['Smooth by Angle']
  group=dst.node_groups[0]
 bevel=obj.modifiers.new('Edge catch','BEVEL');bevel.width=.01;bevel.segments=2

 for x in group.interface.items_tree:
  if x.name=='Angle':x.default_value=math.radians(40)
 mod=obj.modifiers.new('Normals','NODES');mod.node_group=group
 return obj

