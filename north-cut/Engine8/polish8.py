exec(open('update.py',encoding='utf-8-sig').read().split("edit('master_rig'")[0])
edit('scene_builder',("    center.y-=offset","""    # Bridge the clearance gap with a spindle fixed to the supporting plate.
    rig.shape('Valve shaft','rod',(center.x,center.y-offset/2,center.z),(.046,.046,offset/2+.055),'768899',angle=(math.pi/2,0,0))
    center.y-=offset"""),("for o in ground:structure.foundation(o,rig.shape)","ground=list(dict.fromkeys(ground))\n for o in ground:structure.foundation(o,rig.shape)"),("    M.translation=Vector((mid.x,center.y-.49,M.translation.z))","""    mark=anchors['wheel']['Wheel_Stand_Anchor']
    mark.matrix_world=Matrix.Translation((mid.x,center.y-.49,M.translation.z))
    M.translation=mark.matrix_world.translation"""),("  anchor=sockets.anchor", """  if held[0].name.startswith('heldcup'):
   wrist+=r.matrix_world.to_3x3().normalized()@Vector((-.115,0,0))
  anchor=sockets.anchor"""))
edit('tools/qa_verify_scene',("  if o.hide_render:","""  if o.animation_data and o.animation_data.action:
   for layer in o.animation_data.action.layers:
    for strip in layer.strips:
     for bag in strip.channelbags:
      for curve in bag.fcurves:
       if curve.data_path in ('hide_render','hide_viewport') and any(d['span'][0]+1<key.co.x<=d['span'][1] for key in curve.keyframe_points):errors.append('visibility '+o.name)
  if o.hide_render:"""),(" s.render.filepath=str(stem", " if os.getenv('CHECK_ONLY'):continue\n s.render.filepath=str(stem"))
edit('native',("qa=a.stage=='test'","qa=a.stage=='test'\n if qa:python('audit.py')"))
edit('audit',("json.dump(cuts,open('cuts.json','w'))","json.dump(cuts,open('cuts.json','w'));assert not cuts,cuts"))

