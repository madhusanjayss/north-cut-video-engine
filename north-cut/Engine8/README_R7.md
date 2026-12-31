# North Cut | Blender R7

## Open and play

Unzip the entire project. NorthCut_R7.blend opens on the siblings. The animation is an external procedural transform cache. Opening the blend alone shows a still. Launch Start_R7.cmd on Windows with Blender 5.3 in its default location or, after reviewing player.py, use Blender's Scripting workspace to open and run player.py from the unzipped folder. Do this once each time you open the project. Scrub frames 1 through 30030. Source frame n in R7_Board.json is Blender frame n+1. Markers identify all 142 beats. The 269-frame Reuse.blend uses the same player. Audio is muxed outside Blender.

Mesh sources are in Library.blend and library.py. Collections in the animated file contain linked mesh instances for each identity. For durable motion edits change world.py or reuse.py then regenerate the cache. Manual transforms on driven pieces are overwritten by playback. The player uses the local animation directory. No global script registration or automatic execution is required. There are no conventional armature actions, skin weights or shape-key controls. The character parts are rigid with procedural elbows, knees, hand targets and expressions. These are useful for editing in code. They are not a full character animation control rig.

## Build

The working machine used Blender 5.3.1, Intel UHD Graphics and Python 3.12. FFmpeg and ffprobe must be on PATH. From the unzipped directory run

    python -m pip install -r requirements.txt
    python build.py test
    python build.py frames --quality draft --first 43 --end 44
    python build.py full --quality draft
    python build.py full --quality main

Frame ranges in the build arguments refer to zero-based beat indices, end exclusive. Use build.py blender to regenerate the mesh and animation data only. Use build.py assemble --quality main to join completed beats. Use build.py review after the draft. The renderer resumes whole completed takes with matching input hashes. If a take has been damaged, remove that take's JSON stamp and rerender. Build into a separate copy to preserve work. Use python compare.py followed by the path of the R6 textless movie for the comparison reel. The Blender executable can be selected with --blender. Windows Arial and Arial Bold are used for previews and captions.

The GPU watch copies use meshes exported by Blender, instanced GLSL drawing and per-beat H.264 intermediates. They are not native EEVEE finals or lossless EXR sequences. Lighting, reflections, shadows and outlines differ. Native Blender proofs are in proofs. For a native test run Blender in background with -b NorthCut_R7.blend -P player.py -o //test#### -f 28700. EEVEE and Cycles wall times for the first 720p ball frame including shader setup were 9.44 and 4.07 seconds. The 100-frame EEVEE sequence took 39.39 seconds. Recreate the mechanical test with bench.py in factory background mode, render Ball.blend to ball/####, then run ball.py.

R7_Board.json is the source timing and voice map. shots.json lists sampled camera changes at five-frame granularity. It may group small viewpoint changes. edit.json, pickup.wav and dialogue.wav retain prior voice assets. new.wav is the approved dry performance. contact.wav and air.wav are separate effects and air. ME.wav combines them. sound.m4a is the approved program copied once into the movies. No music was added. ASS and SRT are editable. The caption-free version retains signs and story clues. Localize.csv is an English starter table. No translated audio was made.

## Review notes

00:00–00:16. The opening shows stairs and a dimension. The cross section simplifies refraction and depth. The three-dimensional landing does not implement the full 16-foot distance at a uniform real-world scale.

01:30–02:38. The load is shown. Release, finger curls, the ladder transition and the lunch handoff need polish. Feet on moving steps and the jacket snag have no independent pin validation.

04:40–05:05. Rope, basket and the boat use simplified transforms. Some grips and the rope transfer are approximate. The ten arrivals use a compressed deck view.

06:00–11:30. The cable run, notes, reversed G, radio, cup and mechanical linkage use procedural geometric inserts. Interior layouts recur. The cup can separate slightly from the hand. The filmed note is shortened. The tunnel and maps simplify the master geography.

13:00–16:41. The ramp and the shoreline have representative reduced crowds. Several forms repeat. The boat's cord, window and clapper are illustrative. The sibling and child poses overlap, and soft-body collision, seated weight and gait require another pass. Some close shots are cropped or held for narration.

This version is a full-length stylized 3D production pass. It does not meet every visual acceptance criterion in the kit. Inspection sampled images and motion, including the draft and selected native frames. No complete real-time muted and audio-on viewing, exhaustive contact verification, clinical audience retention claim or full second rebuild from the delivered ZIP is asserted. All models are original procedural meshes. R6 narration and sound come from the user's existing project. No tutorial or reference audio, mesh download or stock asset was used. The Earth pilot remains separate.
