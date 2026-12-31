from pathlib import Path as P
import json,csv,zipfile,shutil
out=P('../../NorthCut_R6_QA')
out.mkdir(exist_ok=True)
rows=list(csv.reader(open('beats6.csv',encoding='utf-8-sig')))[1:]
assert len(rows)==142 and sum(v[3]=='yes' for v in rows)==133
quiet=[r[0] for r in rows if int(r[5])==0]
diff=[r[0] for r in rows if float(r[4])<1]
black=sum(int(v[7]) for v in rows)
doc=f"""# North Cut • R6 verification

## Delivery
The captioned and caption-free editions have 30,030 frames. Each presentation timestamp was checked for uniform spacing. Both videos were decoded through the end with FFmpeg error escalation. Each has 1,001 seconds of 1920 × 1080 video at 30 fps and a 48 kHz soundtrack. Eight chapters are preserved. See Film6.json and Textless6.json for encoded loudness and peak measurements.

## Scope
All 142 parent scenes were rasterized again, including the 133 carried over in the prior edit. No earlier movie supplied picture frames. Changes include shared pose, grip, gait, hand, lighting, set and camera edits plus independent revisions to selected shots. Some imagery retains the previous blocking. This does not establish 133 unique redraws.

The full-file review checked {sum(int(v[2])-int(v[1]) for v in rows):,} decoded frames against the previous edition at 224 × 126. Near-black frames with mean RGB below four numbered {black}. Beats with less than one percent average changed area using a difference of over 14 in any channel were {', '.join(diff) or 'none'}. The HTML review shows three samples from each edition of each beat. These image tests cannot establish whether hands touch a prop.

{len(quiet)} beats had no internal frame pairs over the separate RGB motion threshold of 0.5% of upper pixels changing by over 10 levels in any channel. These holds warrant review for pacing. They include {', '.join(quiet) or 'none'}.

## Four-film comparisons
All four supplied films were sampled directly. No reference artwork or sound was used in production. motion.csv uses three-second windows at 320 × 180, grayscale, excluding the lower 20%. Counts compare adjacent pairs where more than 0.5% of pixels changed by more than ten levels. There were 90 pairs per window. Camera, effects, cuts and compression contribute. Counts are not pose counts or a quality score.

| Reference | Picture evidence | North Cut application and remaining issue |
|---|---|---|
| Crane 03:41 and 13:58 | Gear detail and close quarters with overlapping figures | The axial striker is visible at 11:17. The sunrise group at 16:05 has less varied body posing and an extended hold. |
| Moving Train 00:05 and 03:19 | Forward body lean and a clear hand insert | Nell at 02:14 still straightens earlier in flight. The ladder and sandwich handoff at 02:33–02:37 compress the weight transfer. |
| Bridge 00:06, 09:27 and 16:54 | Depth through layered steelwork, hanging figure and finger detail | The rung drives the jacket at 13:09. The tear remains simplified. The boat rig at 15:12 still uses a schematic cord and window. |
| Island 03:59, 07:23, 19:17 and 22:40 | Eye direction, directional light and reaction after contact | The glove stops before the switch at 00:28. Kit reaches a moving rim at 04:46. The two hugs at 15:56 and 16:01 have overlapping arm layers. Close fingers and facial motion remain less detailed. |

Other visible limitations include repeated distant crowd silhouettes at 00:22 and 15:19, compressed roof access at 05:00, a stylized cup roll at 10:58, and an approximate water mask on the ramp at 15:33. The aerial wake at 16:36 is a drawn approximation. One reference seek emitted an H.264 decoder warning. All 11 reference measurements returned the requested pair counts.

## Contact review
contacts6.jpg contains 14 selected contact windows, with the central sample and two frames to either side. The nominal rig checks in contacts_summary.csv are round trips against input coordinates. They do not measure visible contact error independently, final image occlusion, slips during travel or local inserts. Mixed seated or bent poses compared to a standing sole were outside tolerance in 879 frames. This comparison is unsuitable for certifying contact. The idle pose sweep recorded no boot drift. The archive was extracted into a separate directory, npm dependencies were installed offline, and scene generation was sampled across the board. The PNG for frame 28699 was identical by SHA-256. No second complete render from that directory was performed.

The full films were not watched in real time both muted and with sound. Frame-adjacent checks are sampled. The reference footage was sampled, not reviewed in its entirety. The audio program is carried forward. No conclusion of benchmark equivalence is claimed.
"""
for file in ['Film6.json','Textless6.json','contacts_summary.csv','contacts6.jpg','motion.csv','beats6.csv','idle.json']:
 shutil.copy(file,out/file)
(out/'Results.md').write_text(doc,encoding='utf8')
shutil.make_archive(str(out),'zip',out)
print(len(quiet),diff,black)
