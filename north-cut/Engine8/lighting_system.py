import bpy as b,math
from mathutils import Vector
def rgb(h):return tuple((v/255)**2.2 for v in bytes.fromhex(h))+(1,)
def surface(mat,weather='DRY',alpha=1):
 n=mat.node_tree.nodes;link=mat.node_tree.links.new
 bs=n.get('Principled BSDF');bs.inputs['Roughness'].default_value=.25 if weather=='STORM' else .8
 bs.inputs['Alpha'].default_value=alpha
 if alpha<1 and hasattr(mat,'surface_render_method'):mat.surface_render_method='DITHERED'
 ao=n.new('ShaderNodeAmbientOcclusion');ao.inputs['Distance'].default_value=.85
 mix=n.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[0].default_value=.41;mix.inputs[1].default_value=mat.diffuse_color
 link(ao.outputs[0],mix.inputs[2]);link(mix.outputs[0],bs.inputs['Base Color'])
 return mat
def setup(scene,dawn=False):
 world=scene.world or b.data.worlds.new('Atmosphere');scene.world=world;world.use_nodes=True
 n=world.node_tree.nodes;n.clear();link=world.node_tree.links.new
 bg=n.new('ShaderNodeBackground');bg.inputs[1].default_value=.2;bg.inputs[0].default_value=rgb('0B1526')
 if dawn:
  xyz=n.new('ShaderNodeSeparateXYZ');link(n.new('ShaderNodeTexCoord').outputs['Normal'],xyz.inputs[0])
  ramp=n.new('ShaderNodeValToRGB');ramp.color_ramp.elements[0].color=rgb('ffb591');ramp.color_ramp.elements[1].color=rgb('6090d9')
  link(xyz.outputs[2],ramp.inputs[0]);link(ramp.outputs[0],bg.inputs[0])
 link(bg.outputs[0],n.new('ShaderNodeOutputWorld').inputs[0])
 for name,pos,power,tint in [('Key',(-4,5,1.5) if dawn else (-4,-3,6),4.6,'FF9E5E' if dawn else 'ffecd0'),('Fill',(3,-5,3),1.15,'aecfff'),('Rim',(1,4,2),1.7,'82bfff')]:
  lamp=b.data.lights.new(name,'SUN');lamp.color=rgb(tint)[:3];lamp.energy=power;lamp.angle=math.radians(2 if name=='Key' else 9);lamp.use_shadow=name=='Key'
  o=b.data.objects.new(name,lamp);scene.collection.objects.link(o);o.location=pos;o.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()
 if dawn:
  b.ops.mesh.primitive_cube_add(location=(0,0,2));o=b.context.object;o.name='Sun haze';o.scale=(5,3,2)
  m=b.data.materials.new('Haze');m.use_nodes=True;n=m.node_tree.nodes;n.clear()
  v=n.new('ShaderNodeVolumeScatter');v.inputs['Density'].default_value=.008;v.inputs['Anisotropy'].default_value=.6
  m.node_tree.links.new(v.outputs[0],n.new('ShaderNodeOutputMaterial').inputs['Volume']);o.data.materials.append(m)
 if scene.render.engine=='CYCLES':
  scene.cycles.use_denoising=True;scene.cycles.sample_clamp_indirect=3
 elif hasattr(scene.eevee,'use_raytracing'):
  e=scene.eevee;e.use_raytracing=True;e.fast_gi_resolution='2';e.ray_tracing_options.resolution_scale='2'
 scene.view_layers[0].use_pass_mist=True;world.mist_settings.start=35;world.mist_settings.depth=120
 if b.app.version>=(5,0,0):
  tree=b.data.node_groups.new('Depth grade','CompositorNodeTree');scene.compositing_node_group=tree
  tree.interface.new_socket(name='Image',in_out='OUTPUT',socket_type='NodeSocketColor');out=tree.nodes.new('NodeGroupOutput')
 else:
  scene.use_nodes=True;tree=scene.node_tree;tree.nodes.clear();out=tree.nodes.new('CompositorNodeComposite')
 n=tree.nodes;link=tree.links.new
 r=n.new('CompositorNodeRLayers');g=n.new('CompositorNodeGlare')
 if g.inputs.get('Type'):g.inputs['Type'].default_value='Fog Glow'
 else:g.glare_type='FOG_GLOW'
 if g.inputs.get('Strength'):g.inputs['Strength'].default_value=.14
 if b.app.version>=(5,0,0):
  mix=n.new('ShaderNodeMix');mix.data_type='RGBA';f,x,y,res=mix.inputs[0],mix.inputs[6],mix.inputs[7],mix.outputs[2]
 else:
  mix=n.new('CompositorNodeMixRGB');f,x,y=mix.inputs[:3];res=mix.outputs[0]
 y.default_value=rgb('efc9b1' if dawn else '14243D')
 link(r.outputs['Mist'],f);link(r.outputs[0],g.inputs[0]);link(g.outputs[0],x);link(res,out.inputs[0])

