from pathlib import Path as P
import zipfile,shutil,json,subprocess as sp
(P('../READ_FIRST.md')).write_text("""# North Cut • R6

The entire film is rasterized at 1920 by 1080, 30 fps, in 960 by 540 drawing units. Each beat owns its start frame and stops before its end. NorthCut_Edit supplies the original AAC program, captions and eight chapters. The supplied sound.m4a is sufficient for offline assembly. No reference assets or reference audio are used. The editable materials come from the existing North Cut project and new procedural drawings. Preserve any underlying project rights. Windows Arial and Trebuchet MS Bold are system dependencies and are not bundled.

## Build on Windows

Use Node 26, Python 3.12, FFmpeg and FFprobe on PATH, libass and x264. Unpack in a writable parent directory. In PowerShell from the unpacked folder run

    npm.cmd ci --no-audit --no-fund
    python -m pip install numpy==2.6.0 Pillow==13.0.0
    Set-Location tide
    node native.mjs 0 30030 test
    node native.mjs 28699 28700 png
    python -X utf8 production.py
    python -X utf8 deliver6.py

The test samples scene generation only. The PNG command draws one frame. Production renders each frame. The two MP4 files are written above the source directory. Run in a fresh directory to preserve previous renders. For less memory lower the thread pool count in production.py.

## Edit

Start in tide/board5.json for camera and picture timing. Keep the historical filename for compatibility. The narration and captions are in edit.json, captions.ass and Edit.srt. Camera cut values use the fraction of elapsed time within a beat. stage.mjs provides the acting and custom sets. scenes.mjs and direct.mjs handle shared stage directions. Use cast.mjs, sockets.mjs, quay.mjs and assets/harbor.js for drawing and motion. All live modules are supplied in their final state. Regenerate index5.html and registry5.json with node gallery.mjs. The plates folder holds SVG drawings and PNG thumbnails. examples.mjs emits raw RGBA at 960 by 540 and 30 fps. Pipe it to FFmpeg using a binary-safe pipe.

The sound stems are new.wav (voice), contact.wav (effects) and air.wav (room tone). mix.wav is the pre-encode mix. conform.py rebuilds these from dialogue.wav, pickup.wav, aligned.json and R5_Edit_Overlay.json. After changing the mix replace sound.m4a using ffmpeg -y -i mix.wav -c:a aac -b:a 192k sound.m4a before running deliver6.py.

Run node measure.mjs and python contact_report.py for the nominal target test. diagnostics.mjs is the production scene file with a logging coordinate corrected. Regenerate it after scene edits. Alternate foot arrays, pose occlusion, moving contacts and camera inserts require separate visual inspection. Seated and crouching poses are unsuitable for the standing baseline.

The optional review6.py and compare6.py tools use the prior NorthCut_Edit_Clean.mp4 in the output folder. motion6.py needs the four external dated films in the original folder. These are only review dependencies. No external files are needed by the production renderer after installing its dependencies.
""",encoding='utf8')
for f in ['gallery.mjs','index5.html']:
 p=P(f);p.write_text(p.read_text(encoding='utf8').replace('Drawing library 05','Drawing library 06'),encoding='utf8')
allow=set("""aligned.json board5.json captions.ass cast.mjs chapters.txt compare6.py conform.py contact_report.py contact.wav contact6.py contacts_summary.csv deliver6.py diagnostics.mjs dialogue.wav direct.mjs edit.json Edit.srt examples.mjs film5.mjs gallery.mjs idle.json index5.html inspect6.py measure.mjs mix.wav motion6.py native.mjs new.wav performance.json pickup.txt pickup.wav plan5.json production.py quay.mjs R5_Edit_Overlay.json registry5.json review6.py scenes.mjs sockets.mjs sound.m4a sound5.py stage.mjs air.wav""".split())
dst=P('../../NorthCut_R6_Source.zip')
with zipfile.ZipFile(dst,'w',zipfile.ZIP_DEFLATED,compresslevel=1) as z:
 for f in P('..').rglob('*'):
  if not f.is_file() or 'node_modules' in f.parts or f.name=='R5.md':continue
  if 'tide' in f.parts and f.name not in allow and 'plates' not in f.parts:continue
  z.write(f,f.relative_to('..'))
with zipfile.ZipFile(dst) as z:
 assert z.testzip()==None
 z.extractall('../../../work/rebuild6')
shutil.copyfile('Edit.srt','../../NorthCut_R6.srt')

