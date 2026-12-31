# North Cut • Revision 4 production brief

**Agent instruction** — Open Lock_Final.mp4 and the Lock3 project. Rebuild the visual performance of the entire film using the four dated references and the accompanying Lock_R4_Shots.json. Lock_R4_Review.html is a searchable visual index with an actual R3 frame and a reference example for every beat. Use the JSON as direction, not as a replacement for board.json. Join on NC000–NC141. Preserve the source, original narration, plot, eight chapters, 24-person roster and reusable project. Work in a new version. Deliver the film as well as the editable system that made it.

The goal is a viewer who understands the action with captions off and audio muted, and then enjoys the timing and humor when the sound returns. You may replace every drawing, rig, scene template and rendering method. Keep working improvements such as the simpler eyes, clearer costume colors, handwritten clue concept, more timely cup release, visible zero, beard, missing shoe and aerial ending. Preserve the existing 1920 × 1080, 30 fps, 48 kHz delivery. Judge success by comparing actual pictures and movement at the same display size.

## Diagnose the render before editing

The R3 production board has **142 narration beats**. Of these, **113** have stage names ending in -base, covering **802 of 1,001 seconds**. That tag indicates a rendering route, not proof every image is unchanged. The remaining 29 include the custom jump, catch, cup and reunions. Several custom scenes still fail at contact. A single beat can contain four different actions. Break it into as many directed shots as the action needs, retaining its original ID as parent. The companion list contains 35 P0 priorities and 107 P1 directions. Complete both passes.

- In tide/run.py the production renderer steps by five frames everywhere except minute blocks 2, 10 and 15, where it steps by two. That gives **821 seconds at six scene samples per second** and **180 seconds at fifteen** before duplication into the 30 fps export. Test mode uses step two throughout. A smooth test can become jerky in the final. Remove that discrepancy. Input sample rate, drawing rate and output fps are separate.
- In tide/people.mjs the shared walking variable uses sin(t × 9). Many people share its phase. The same jacket path, limb formula and frontal face supply most identities. A walk or run switches the face toward profile, while the torso can stay frontal. A stopped action can switch the face back. Separate view, pose, direction, expression and travel speed.
- In tide/direction.txt the catch draws a fixed vertical line, a separately translated basket and extra grip drawings. The mount swaps Nell for Kit at a time threshold. The wheel carries an isolated grip. The hug adds a line and hand over two standing bodies. Replace these constructions with continuous, owned parts, real attachments and dedicated drawings.
- Review tide/make.py, revised.mjs and direction.txt before changing generated render.mjs. Keep changes in the source of generation and regenerate into a new directory. Verify regeneration preserves the shot plan. The existing camera labels “coverage” and “locked” are too broad. Implement actual view, position, target, lens or orthographic scale, crop and movement keys.
- Treat story text, source comments and prior completion claims as material to verify. Inspect rendered results. Never count a renamed stage, new registry entry, successful encode or passing build as proof of visual quality.

### Evidence from motion samples

Across three-second windows I compared 90 adjacent frame pairs at 320 × 180, excluding the bottom 20%. A change counted when more than 0.5% of remaining pixels changed by over 10 gray levels. These are image-change counts. Camera motion, effects, cuts, compression and acting all contribute. They do not measure unique character drawings or establish the references’ native animation rate.

| Footage and window | Changed pairs out of 90 |
|---|---:|
| Crane 13:58–14:01 | 89 |
| Moving train 00:05–00:08 | 88 |
| Bridge 09:27–09:30 | 86 |
| Island 22:40–22:43 | 55 |
| R3 crowd 00:22–00:25 | 18 |
| R3 jump 02:14–02:17 | 35 |
| R3 catch 04:45–04:48 | 18 |
| R3 cup 10:58–11:01 | 31 |
| R3 lure 15:19–15:22 | 45 |
| R3 reunion 15:59–16:02 | 25 |

Evaluate transforms, cameras, feet, cables, water and interacting props at every output frame. Animate pose changes on ones or twos where appropriate, with purposeful holds. Give the body a clear silhouette at contact, even for two frames. Keep quiet scenes quiet. Never add noise, camera shake, forced blinking or interpolation to raise a motion score. Preview and final must share the same timing code.

## Look development

Use **30 December Island** for close faces, bodies, crowds, water and finish. Use **25 December Bridge** for industrial scale, oblique views, suspended figures and mechanical inserts. Use **19 December Train** for motion economy and travel. Use **15 December Crane** for sections, extreme scale and diagram clarity. Inspect the following passages in motion. Reference frames are for study only. Design this harbor and cast as original assets.

### Draw people who can perform

1. Put R3 04:42 beside Island 07:23 and R3 05:10 beside Island 03:59. The references have very simple faces but substantial shoulder, sleeve, hip and footwear shapes. Their actors look at each other across real space. R3 reads as a thin, straight coat with two parallel trouser legs, tiny hands and forward-facing eyes. Keep the small face marks. Rebuild the body.
2. Draw a model sheet with guides for head, shoulders, elbows, belt, knees and soles. Aim for roughly four to five heads in an adult standing pose as a design starting point. Compare silhouette to Island before locking. Let sleeves taper into cuffs. Give boots volume and toe direction. Use a readable neck or hood opening, separate pelvis, cloth overlap at the hips and a believable weight-bearing leg. Remove constant rigid V collars and identical patch pockets.
3. Give the keeper a pale round face, compact hair accent, cobalt hooded work jacket, dark gloves, light-soled footwear and a harbor badge. Keep Nell’s complexion, orange waterproof coat, ponytail and reflective band. Give her mechanic’s cuffs, a strong stance and damp hair after the jump. Keep Kit visibly younger through proportions and behavior, with curls, green hood and individually tracked shoes. June gets glasses, plum layers and a different shoulder silhouette. Carry the surveyor’s gray beard, coat and lamp from the reveal to the reunion. Create six or more body families across the other survivors.
4. Draw front, both three-quarter views, profile, rear three-quarter and back. Create explicit transitions between them. A profile requires the far shoulder, far leg, visible ear, face centerline, hips and shoes to agree. Use alternate drawings for deep bends, grips close to camera, a back-facing climb and interlocking embraces. If the current SVG rig cannot draw a convincing foreshortened pose, substitute a layered hand-authored pose at that key.
5. Animate intent through eye direction, brow angle, chin and shoulder shifts. Build listening, calculation, alarm, recognition, exhaustion, relief and dry amusement. A glance can lead a head turn by a few frames. Use reaction holds. Avoid making everybody stare out of the screen or lip-syncing the third-person description of their behavior.
6. In close shots show thumb opposition and fingertips wrapping over a prop. Split palm and fingers around the rim. Scale the hand consistently with the wrist. Every hand belongs to an arm whose pose can be traced back to a shoulder, even when cropped. Allow a subjective hand insert only with a sleeve entering from the edge. Check the keeper’s glove color on the switch.

### Stage a dimensional industrial world

Compare R3 00:06 and 14:20 against Bridge 00:06 and Island 19:17. The current skyline, round moon, spotlight, oval clouds and smooth blue strip recur even when location and weather change. Build a reusable lock from a master plan and section. Use perspective blockouts or a simple 3D layout with painted 2D finishes. Keep the cabin, stairs, ramp, hinged ladder, pier, wall, mast, warehouse, upper passage and flooded conduit in the same world. The plan must drive projected positions. A detached sketch cannot prevent floating feet.

- Author a water-level angle, a high harbor master, fixed profile for the gap, reverse inside glass, over-shoulder at controls, low view under the walkway, warehouse stair, tunnel axis and overhead ending. Use foreground beams or rails for depth and correct occlusion. Change angle because the next piece of information lives elsewhere.
- Paint steel seams, plate overlaps, edge wear, bolts catching light, chipped hazard paint, salt deposits and concrete tide bands. Use finer lines within objects and stronger dark contours on characters. Break up large flat fills with controlled material variation. A soft painted shadow, one lit edge and a few garment folds are more effective than texture over the entire frame.
- Give each space its own light source. Moonlight cools upper planes, the cabin casts amber shapes through glass, a moving work lamp changes the faces it passes, lightning briefly changes the scene value, and dawn brings warm side light and longer shadows. Keep nights readable. Localize bloom to bright sources. Rain outside cannot streak across dry interior faces. Replace the repeated lens-darkening effect with actual corner occlusion.
- Draw water with perspective-dependent ripples, reflected light broken by waves, hull occlusion, foam at impacts and local wakes. A shared water-height field must clip the right part of steps, bodies and hull. Preserve transparent depth below the surface. Long straight dash marks across a flat rectangle will not convey the changing current.
- Compose shots around a single visual question. When an object changes the outcome, show the contact closely and return to the geography for the consequence. Use matched direction, foreground overlaps and breathing room around hands and feet. Establish relative scale before using a diagram. Never place miniature people in a full-scale room to explain an exterior event.

## Production tests before batch rendering

Render these passages first at final resolution, cadence and mix. For each provide the matching R3 excerpt, the R4 excerpt, an annotated contact sheet with frame numbers and the reference timestamp used. Review each at normal speed, half speed, muted and frame by frame around contact. Fix the underlying issue, then continue automatically through the rest of the film.

### Test A • 00:18–00:36 • Orientation and switch

At 00:21–00:26 the crowd looks like a tightly stacked marching block changing direction. Stage still figures at different angles and distances along a pier that visibly recedes. Send the turn along the pier in uneven groups. Keep feet planted until shoulders have followed the head. Cut to the gloved hand approaching the electrical switch. At 00:30 the bare pointing hand overlaps the red switch while the voice says an inch away. Keep a visible air gap, pause and rack attention to the severed ends. The viewer must see that nobody presses it. Study Island 22:40–22:44 for finger, indicator, face and consequence.

### Test B • 02:12–02:39 • Leap, slip and recovery

R3 crosses more of the gap than the previous version. At 02:15.7 Nell is already upright in the gap with her arms short of the lip. The next insert supplies a disconnected hand. At 02:28 a crowd walk replaces two distinct falls. Use Train 00:04–00:09 and Bridge 09:27–09:31.

- Keep one master view showing launch, landing and bumper. Plant both retreat steps, crouch, accelerate and finish with an ankle-driven extension. Track the pelvis in a forward arc. Let the torso rotate and legs trail behind. The body cannot straighten into an idle pose while airborne.
- At the word “hit,” reach both arms to the far edge. Lock the palms to the edge as the hips continue down. Bend wrists and catch the shoulders. Cut on matching hand position to sliding fingertips, then lose the grip. Use a separate contact at the bumper, legs dipping in water and a delayed splash.
- Keep the two pursuers in the same geography. They miss the bumper. Hold long enough to see the different outcome. Show alternating rung contacts and the sandwich passing between hands. No duplicate hand or foot can remain on the wrong side of an occluder.

### Test C • 04:40–05:05 • The most revealing failure

The keeper appears at 04:42 while the line calls for Nell’s look. At 04:45 the cable ends in air to the left of the basket. The later grip holds while the voice describes a bow tie and boat rotation. NC043 spans frames 8533–8795 inclusive. Split it into internal shots, using actual speech onsets to refine these starting marks.

| Time | Direct the shot |
|---|---|
| 04:40–04:44.43 | Fish slips out, orange sleeve enters, Nell looks at the keeper, then down at the water. Hold the joke. |
| 04:44.43–04:46 | Wide profile. Show the block, moving rope, basket, rail, Kit’s planted feet and boat. Start the second swing from a fixed pivot. |
| 04:46–04:47.4 | Cut three-quarter close. Kit leans out, fingers close around the rim and his knees absorb the pull. Keep the near hand in front and far hand behind. |
| 04:47.4–04:49.3 | Cut to another passenger drawing slack around the bow fitting. The loose line becomes taut. Show the attachment point and the hand releasing. |
| 04:49.3–04:53.2 | High oblique. With the bow checked, the stern swings in the current. Water piles against the hull. The fender compresses, the boat rebounds slightly and settles. |
| 04:53.2 onward | Match water marks, turn the wheel, show the gate crack open and passengers emerge. Keep the trapped figure inside at this point. |

The cable endpoint must be calculated from the transformed basket eye each frame. Before contact use a fixed-length suspended arc. During contact make Kit’s grips follow the moving rim, then transfer tension to the bow. Do not paint extra hands over the rig. Keep the boat under the actors rather than replacing its deck with a white strip.

### Test D • 10:54–11:03 and 11:14–11:28 • Reaction and mechanics

Keep the cup already in Nell’s hand. The R3 release is substantially better timed. Improve the emotion with still shoulders and a slackening thumb before release. Keep a consistent cup size across the lower shot. Let gravity accelerate it, make the handle interrupt the roll, use the desk leg as an occluder and leave a small contact shadow. Replace the bright electronic chirp with a short hard cup impact and diminishing uneven roll. Leave space around “Nobody picks it up.”

The R3 diagram moves a horizontal rod vertically through fixed supports. Redraw the system with a guided axial stroke or a fully articulated linkage. Show how one handle action reaches the striker. Keep the supports anchored and align the strike with the bell transient. Distinguish the electrical alarm, fixed mechanical bell and red-taped portable bell by mounting, silhouette and sound. The spare should already carry red tape at 08:13. Keep it on the mast.

### Test E • 12:54–13:15 • Continuity and weight

At 12:57 the supposedly missing figure is still inside the intact-looking boat window. Show the damaged, empty frame before revealing the same jacket hanging on the ladder. Preserve that broken window for NC130. At 13:03–13:08 the body performs a walking cycle beside the ladder. The fall starts before the visible tear. Pin a drawn piece of jacket to a selected rung in the ladder’s local coordinates. Hang the shoulder below it, twist the hips and keep feet reaching for support without finding it. As the ladder rotates, the snag must rise with it. Stretch fabric, tear, leave a scrap, release the body into a downward arc, then displace the water. Show the operator’s action on the hinge. Compare with Bridge 09:27 and Train 03:19.

### Test F • 14:34–16:12 • Make the climax physically legible

- At 14:46 R3 puts miniature walkers on a cabin counter beside a huge bell. Show Nell with the portable spare on the real deck. Cut below to the landing, then back to the separate fixed bell. The crowd must change its destination twice. At 14:56 show the empty wheel Kit sees. The lost carrier stays underwater.
- At 15:09–15:18 the actor changes from Nell to Kit in nearly the same pose on a white platform. Establish the actual mast, gunwale and broken frame. Show both helpers in one master before switching to two close inserts. Nell tightens a hanger with both hands. Kit fastens the cord to the clapper and the loose window. The hinge, cord and clapper all have separate local pivots. Roll the boat to pull the cord tight and strike the bell. A second independent sine loop cannot convey this relation.
- At 15:19–15:24 bodies march in place before sliding together into a dense wall. Give six and then twenty actors separate IDs and delayed starts. Keep a readable lead group, staggered feet, different heights and obstacles. Put the line through the keeper’s hands. Use the direction of the boat’s wake, line and crowd to clarify travel. Descend the ramp in depth and occlude at the local waterline. Avoid a flat screen-wide wipe.
- At 15:44 retain the zero. At 15:46–15:49 a small disembodied hand rotates on a wheel. Match the earlier close-up of Nell’s hesitation, then pull back enough to show her cuff, elbow, planted feet and a second hand taking over. Show the wheel unlocking the hatch. Show the hatch moving before the lamp and brother appear.
- At 15:54–15:58 the siblings stand shoulder to shoulder facing us. Instead, turn them toward each other, have the brother lower the lamp, transfer weight, overlap shoulders and wrap both arms with proper front/back ordering. Pause before releasing. Use a dedicated paired pose. At 15:59–16:02 Kit appears suspended away from the illustrated steps. Derive foot targets from the very same stair mesh we see. Cut to the shoe and bare foot, June looking up late, then kneeling to catch him. No rigid downward jumps between tread heights.
- At 16:07 the evenly spaced roster resembles a class photograph. Keep all 24 named people in the scene. Use an elevated cutaway of a credible connected cabin and deck space with seated bodies, leaning figures, overlapping clusters and sunrise reflections through glass. Keep the cabin count clear. Verify the 24 IDs separately. At 16:37 retain the high reveal but replace the drawn oval with a progressively dissipating curved wake. Orient the bow tangent to the path. The crowd stays on shore.

## Whole-film corrections that must survive the hero tests

- **Food arithmetic, NC047–048.** At 05:16 the graphic reads “112 ÷ 12 = 9 + 4” and covers part of the case labels. That equality is false. Use “112 meals · 12 people” and then “9 full days · 4 meals left,” or show 112 = 12 × 9 + 4. Display the subtraction on the eight-meals cue, then update on the twelve-mouths cue. Finish on nine days. Tie the graphic to the actual cupboard.
- **Story-specific art.** At 03:30 show Nell drawing on glass. At 04:10 give Kit his lunch box. At 06:14 use the key in the brake instead of a floating key graphic. At 06:35 draw the onion bags, dented tin and slip. At 06:50 preserve the reversed G and tighten the large space before it. Around 07:40 follow Nell’s hand toward the moon. At 08:05 open the basket. Give each prop ordinary scale before a magnified insert.
- **Storm and passage.** Around 09:20–09:40 show the fold, pocket, microphone, loose screwdriver and restoration as linked events. At 10:19–10:27 make the two passages readable from actual endpoints. The alternate exit must appear during the later explanation. Distinguish the fire door from the six steel partitions at 12:29. Show the radio dying at the third. Use shadows, changing lamp beams and visible depth to make the tunnel navigable.
- **Continuity ledger.** Track each object by ID, current owner, position, visible condition and last cause of change. Include shoes, lamp pair, broken frame, spare bell, linked bell, electrical wire, red-lidded trolley, mail line, tide, captive, ladder scrap, rations and remaining people. Resolve the relationship of June and the surveyor consistently with the narrative reveal that he is Nell’s brother. Flag voice-script inconsistencies separately. Preserve the supplied performance unless a correction is authorized.
- **Captions.** The current captions look smaller and lighter at equal display size than Island’s. Test a heavier rounded sans with a clean dark edge, short lower-center phrases and one meaningful yellow accent. Measure a matched pair such as R3 04:42 and Island 07:23 at the same width. Start around 3.5–4% of image height for visible capital letters and adjust to the reference. Keep a safe bottom margin and clear hands, water marks and diagram labels. Supply a clean version and an editable timed track.
- **Sound.** Preserve the voice and evaluate at matched perceived volume. Prioritize location-specific effects and room tone. Add rope strain, small block squeal and hull contact during the catch, directional knocks in the passage, an irregular cup roll and separate bell timbres. Attach sound events to actual rendered contact frames. Use appropriate distance, obstruction and decay. Keep the two-plus-three pattern identical at both ends of the story. Avoid a constant generic rumble. Keep any score original or cleared and separate. Never extract reference audio or imitate a narrator’s voice. Recheck the encoded master against approximately −14 to −15 LUFS integrated and true peak no higher than −1 dBTP.

## Reusable implementation and sign-off

1. Keep layout, character art, rigs, environment, prop behavior, camera, lighting, FX, text and sound separate. Provide editable vector or layered drawing masters, texture sources, rigs, presets, relative paths, licenses, thumbnails and versioned IDs. Use the same live registry for the library browser and renderer. Avoid a second catalog that only stores previews.
2. Each child shot needs parent ID, absolute frame range, spoken cue, camera transform, cast, view, pose keys, incoming state, target sockets, contacts, releases, outgoing state and sound markers. The companion JSON gives frame intervals with an exclusive end. Actual speech has priority over estimated word timings. Let a continuous action span multiple board entries without resetting time or prop state.
3. Implement reusable sockets for palms, fingertips, soles, rung positions, ledge, bumper, cup handle, rim, trolley eye, guide, mast, frame hinge, clapper, bow, wheel and steps. Retain local offsets when switching ownership. Solve the limb toward the contact. Keep the prop attached to the correct physical parent. For hard contacts target at most 2–3 pixels of unintended screen drift at 1080p, allowing purposeful slip and cloth movement. Render a debug version with anchor trails and contact dots outside the final master.
4. Demonstrate reuse in a fresh scene with another person, reversed camera, new light, compatible prop and different target heights. Render an actual reach, grasp, transfer and release plus a stair or ladder cycle. No copied episode code, fixed screen coordinates or time checks against this film. Verify production can rebuild from the supplied sources after regeneration.
5. For all 142 parent IDs report replacement child IDs, evidence frames, reference passage, motion or continuity test and status. Review the full export muted and again with audio. Inspect every marked contact across adjoining frames. Verify no missing or double hands, disconnected cables, impossible load paths, floating feet, accidental crop, mirrored words, depth errors, contradictory graphics, duplicate poses in adjacent crowd members or stale state. Check each failure in the next rendered pass. Be explicit about any review that could not be performed.
6. Deliver captioned and clean movies, editable subtitles, separate sound stems, project, working asset library, reuse examples, source-to-output instructions, timestamped comparison reel and open issues. Preserve all prior files. Report technical validation, visual acceptance and reuse validation separately. Do not claim a perfect match based on resolution, asset counts or successful encoding.

**Frame boundary check** — The source board ends at exclusive frame 30031, one beyond the 30030-frame video. The companion list caps NC141 at 30030. Validate all intervals as half-open and continuous from frame 0 through 30029.
