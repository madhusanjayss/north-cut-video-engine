# North Cut • Lock 3

Use Windows, Node 26, Python 3.12 and FFmpeg with libass and libx264. Install Arial and Trebuchet MS locally. Fonts are system dependencies and are excluded. The source is derived from the supplied North Cut revision, with original vector and audio additions. The voice is the supplied narration. No benchmark artwork, recordings or music were imported. Retain the original project's usage terms. No independent license clearance was performed.

From the extracted package root run

    npm ci
    python -m pip install numpy==2.6.0
    cd tide
    node catalog.mjs
    python run.py test
    python run.py
    python finish.py

Use an empty parent directory for exports. The MP4s are written one level above the package. The short tests use dialogue alone. The clean master omits subtitles but retains story lettering. No music stem is needed. dialogue.wav, contact.wav and air.wav are the stems. Generated timings are in board.json. The original timeline remains intact. For changes to the default board generation or template, edit make.py, direction.txt or revised.mjs and run python -X utf8 make.py before rendering. This replaces board.json and render.mjs, so save manual edits first. Editing render.mjs directly is also supported. The stage field chooses custom coverage. Many supporting shots still use the original beat index inside the renderer. The package contains the original project's registry plus a separate manifest.json for the new previews. Use library.html to browse the vectors. The first twelve names in people.mjs are the cabin roster and the second twelve are the warehouse roster.

One shot from tide in a Windows Command Prompt

    node render.mjs 19740 19830 2 | ffmpeg -f rawvideo -pix_fmt rgba -s 1920x1080 -r 15 -i pipe:0 -r 30 -pix_fmt yuv420p cup.mp4

The independent reuse example is generated with

    node reuse.mjs | ffmpeg -f image2pipe -r 30 -i pipe:0 -pix_fmt yuv420p sample.mp4

## Changes and limits

New articulated cast drawings, revised hand shapes, direct opening, single day tags, custom staging for the leap, reversed letter, mug release, pressure gauge, reunions and final wake. Captions and mix are built separately. Six drawings per second are held for five output frames in most segments. Minutes beginning at 02:00, 10:00 and 15:00 use fifteen drawings per second. This is limited animation throughout.

- 00:00–01:59 • Layered schematic harbor. The scale, stair perspective, industrial surface detail and sound-following wave are simplified.
- 02:11–02:39 • The slip is an insert. Hands and feet are not fully locked to the ledge and ladder. Pursuers and sandwich transfer lack dedicated contact poses.
- 03:56–05:54 • The roof uses the existing passenger layout. The rope and rim do not use mechanical constraints.
- 05:54–08:08 • Several route shots repeat. Fingers, trolley brake and lamp exchanges are illustrative.
- 08:08–10:15 • Storm and radio beats retain some previous blocking. Rain and light masks are approximate.
- 10:15–12:10 • Cup and rod use keyed paths. The alternate route is diagrammatic. The clink was scheduled against the intended contact.
- 12:10–14:12 • Simplified jacket snag, rotating ladder and water mask. The crowd represents the scale rather than depicting exact totals.
- 14:12–16:41 • Lure groups are offset in time but overlap. The reunion uses a brief embrace pose. Boat rigging, clapper motion and circular wake are schematic.

The library covers the cast, hands and harbor props. It does not implement all requested pose angles, action sockets, inventory continuity, or complete per-shot contact records. The reuse example demonstrates a separate reach using the new rig. The site sketch is descriptive and does not drive scene geometry. The output is a working revision with further animation and review work outstanding.
