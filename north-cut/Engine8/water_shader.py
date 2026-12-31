def water(mat):
 n=mat.node_tree.nodes;link=mat.node_tree.links.new
 bs=n.get('Principled BSDF')
 bs.inputs['Roughness'].default_value=.23
 wave=n.new('ShaderNodeTexNoise');wave.inputs['Scale'].default_value=2.25
 wave.inputs['Detail'].default_value=2
 tex=n.new('ShaderNodeNewGeometry');link(tex.outputs['Position'],wave.inputs['Vector'])
 depth=n.new('ShaderNodeCameraData');r=n.new('ShaderNodeMapRange');r.clamp=True
 for i,v in enumerate([25,60,1,0],1):r.inputs[i].default_value=v
 link(depth.outputs['View Z Depth'],r.inputs[0])
 bump=n.new('ShaderNodeBump');bump.inputs['Distance'].default_value=.07
 link(r.outputs[0],bump.inputs['Strength']);link(wave.outputs['Fac'],bump.inputs['Height']);link(bump.outputs[0],bs.inputs['Normal'])
 return mat
def rain(world,t,seed=44):
 import random
 rng=random.Random(seed)
 for y,size,speed,count,alpha in [(-2,.45,9,46,.19),(1,.26,6,87,.32),(5,.12,4,172,.14)]:
  for i in range(count):
   x=rng.uniform(-8,8);z=(rng.random()*7-speed*t)%7
   world.rod((x,y,z),(x-size*.32,y,z-size),.006,'9cc4da')
   k,a,c,g=world.items[-1]
   world.items[-1]=(k,a,c,'Rain'+str(alpha))
