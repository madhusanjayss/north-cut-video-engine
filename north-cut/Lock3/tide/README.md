# North Cut • 60 Days at a Flooded Lock

A standalone Invasion City episode. The keeper hears an underwater alarm after cutting the power. The answer depends on an old canteen, a divided family and one very badly behaved boat.

## Render on Windows

Install Node 24 or newer, Python 3.12, FFmpeg and FFprobe. The renderer uses Windows Arial Bold and Trebuchet MS Bold. From the unpacked project root run these commands.

    npm ci
    node ivs.js assets validate
    cd tide
    python rebuild.py

The output goes one directory above the unpacked project root. Run in a writable folder. Chapter MP4s are regenerated each time. For a still per beat create the folder ../../../work relative to tide and run node revised.mjs proof.

## Edit

- revised.mjs draws shots using the existing engine, puppets, palettes and harbor assets. It reads timeline.json, which holds the 142 beats, chapter and word timing. The renderer rasterizes the vectors directly at 1280 × 720, drawing 12 poses per second and holding each for two frames at 24 fps. The original cut is still available through build.py and film.mjs.
- The numbered text files contain shot types and narration. Their WAV files are original recorded chapter takes. cue0.json through cue7.json contain timing data. Changing a spoken line requires replacing its recording and updating its cue data. Running python edit.py rebuilds dialogue, effects, subtitles and timeline from the takes and cue files, overwriting any manual timeline edits.
- dialogue.wav and effects.wav are the synchronized stems. rebuild.py adds low filtered noise and normalizes the mix. Captions are visible directly in the film. The SRT is an extra for editors.
- keeper.ivs is a small reusable blocking example for the project scripting language. The whole episode is directed by revised.mjs.

## Reference study

The four supplied videos cover a tower crane, a moving train, a bridge shared by two trains, and an island railway. Review used sampled frames and sound excerpts, including a short sequence around 06:37 in each. Lengths range from about 16:47 to 27:20. The storytelling choices here include a confined location with mechanical rules, a countdown, second-person narration, and small decisions that create later complications. The edit uses short groups of white captions with amber emphasis, dark backgrounds with isolated practical lights, wide shots for geography, and closer inserts for numbers and machinery. The harbor story, art additions, recorded narration and effects are original. No reference footage or soundtrack is included.

