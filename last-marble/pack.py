from pathlib import Path
import zipfile,json,shutil
o=Path('../../outputs')
for n in ('Last_Marble_Blocking.blend','Marble.srt','review.jpg'):shutil.copy(n,o/n)
lines=[z['line'] for row in json.loads(Path('board.json').read_text(encoding='utf8')) for z in row['voice']]
for i,(a,b) in enumerate(zip([0,17,30,42,54,68,84],[17,30,42,54,68,84,104])):
 Path(f'{i}.txt').write_text('\n'.join(f'{k+1}|{lines[k]}' for k in range(a,b)),encoding='utf8')
Path('README.md').write_text("""# The Last Marble • 3D animatic

The screening draft runs 9:55.33. Two Sadaltager narration takes cover the opening through cue 30, around 2:30. The Google AI Studio voice quota blocked cues 31–104. Those cues have estimated caption timing, with effects and no spoken track. The latest board changes the countdown at cue 79 to less than two minutes. The previous 30 seconds would have expired before the rescue.

## Files

The main source is scene.py. It builds model primitives and camera transforms in a shared space. gpu.py renders the movie with ModernGL and a procedural planet surface. The workbench Blender file is a separate editable blocking pass with four pose samples per cue. It reuses mesh slots and interpolates between poses. It will show different lighting, missing shader details and some transitional distortion. The Blender version is not a finished rig or an exact render of the MP4. Bounce.blend is a native Blender setup test. The six Proof files and review sheet come from the GPU scene. The figures and interactions are stylized placeholders. Several actions still use an illustrative reaction or prop rather than complete character choreography. Contacts, continuity, lip movements and close acting need further production.

## Build

Run in this folder with Python 3.12, numpy, moderngl, glcontext, Pillow, FFmpeg including libass and an OpenGL 3.3 context. The Windows reference uses Blender 5.3.1. Use a copy to preserve exports.

1. For voice completion use the existing channel workflow. Submit the spoken text after the pipe on each line of 2.txt through 6.txt in five groups with Sadaltager narration. Save 24 kHz WAV files named 2.wav through 6.wav. Do not reuse older audio response files. Check each ending before alignment. No browser profiles or credentials are bundled.
2. Run python align.py in the channel PocketSphinx environment to create cue files for new recordings. Delete only stale cue files in your build copy when replacing approved takes. Verify recognition timing manually.
3. Run python timing.py. Check the final countdown and ensure there is a full four-second reveal across cues 84 and 85. Run python proof.py for the contact sheet. Run python master.py 1920 for a captioned render and python clean.py 1280 for a clean proxy. Both read the same scene definitions. Retime cue-specific sound and actions after voice replacement.
4. Run blender -b --python-exit-code 1 -P blender.py for the editable key poses. Use bounce.py for the separate device test. The animatic has no score.
""",encoding='utf8')
with zipfile.ZipFile(o/'Last_Marble_Project.zip','w',zipfile.ZIP_DEFLATED) as z:
 for n in 'README.md scene.py gpu.py blender.py bounce.py proof.py timing.py clean.py master.py align.py timeline.json Marble.srt board.json Last_Marble_Blocking.blend Bounce.blend dialogue.wav fx.wav mix.wav 0.wav 1.wav cue0.json cue1.json review.jpg'.split()+[f'{i}.txt' for i in range(7)]+[f'Proof{i}.jpg' for i in (1,14,38,73,85,93)]:z.write(n)
with zipfile.ZipFile(o/'Last_Marble_Project.zip') as z:print(z.testzip(),len(z.namelist()))

