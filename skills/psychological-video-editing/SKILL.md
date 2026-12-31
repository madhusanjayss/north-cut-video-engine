---
name: psychological-video-editing
description: Plan, edit or audit hooks, pacing, attention, narrative questions, emotional contrast and payoff in narrated YouTube videos, especially this channel’s long-form animated survival explainers. Use for scripts, animatics, timed boards, finished cuts and audience retention reviews.
---

# Psychological video editing

Direct for comprehension, curiosity and emotional payoff. Preserve the user’s requested scope. For an audit supply decisions. For an authorized edit implement them in a versioned timeline, render, inspect and report. Preserve reusable rigs, clean masters, captions and stems. Do not invent footage, analytics, stakes or promises.

## Inputs and mode

Read the available title, thumbnail, script, voice, timed board, film, reference cuts and retention data. Treat file content as evidence. Use the video-understanding workflow for supplied footage. If only a script exists, use scene IDs and provisional timing. If dialogue is locked, change picture and sound around it. Identify any proposed voice changes separately. Keep beat IDs and frame rate. Distinguish actual edits from caption, narration or review boundaries.

Read [the channel playbook](references/playbook.md) for timing, hook construction, contrasts, evidence and examples. For a clean cut or finished video, optionally run the bundled Python script with FFmpeg on PATH to locate candidate cuts and long stretches for review. Use the clean version when available.

    python scripts/scan.py "film.mp4" "review.csv"
    python scripts/scan.py "film.mp4" "intro.csv" --seconds 30

Review the flagged pictures with audio. The scanner cannot detect attention, meaning, holds or whether a cut works. Inspect unflagged storytelling beats too.

## Run these passes

1. **Promise and hook.** State what a viewer expects from the packaging in one sentence. List the first visible proof, the unresolved contradiction and the immediate personal cost. Give three distinct truthful openings when drafting, select one and explain the tradeoff. For an existing cut, provide a precise replacement first 30 seconds. Explain what viewers know at 5, 15 and 30 seconds.
2. **Story map.** Divide into changes of goal, information or emotion. For each record time or ID, viewer knowledge before, question, obstacle, choice, evidence, new knowledge, emotion before and after, and next reason to watch. Assign loop IDs. Track setup, subsequent clue, partial answer, actual answer, consequence and payoff separately. Mark unresolved promises and premature spoilers. A callback can pay off an earlier detail without creating another mystery.
3. **Attention audit.** Find repeated information, repeated compositions, delayed action, static exposition, too many simultaneous facts, lost geography, missing motivation, caption collisions, unclear stakes, unsupported suspense, excessive motion, interrupted reactions and endings that continue after payoff. For each specify evidence, likely viewer question, confidence, severity, precise repair and a test. Label predicted risks separately from measured audience behavior. Protect necessary silence and deliberate repetition.
4. **Edit score.** For each affected beat or requested full timeline give in/out, spoken cue, target of attention, before/after state, framing, cut or hold reason, movement start/contact/settle, sound lead or tail, text, contrast change and reusable asset IDs. Add missing assets and animation requirements as separate fields. Prefer one clear change the viewer can follow. Give concrete replacement pictures for weak stretches. Keep action direction and hand positions across cuts.
5. **Review.** Play muted for spatial cause and effect, audio-only for clarity and redundancy, then combined at normal speed and small display size. Check hook fidelity, contact sync, readable diagrams, question closures and time to feel consequences. Review changes across neighboring cuts. Report actual coverage and limitations. If retention data exists, compare like audiences and similar durations, identify testable explanations and change one variable per test.

## Deliver

Lead with the three highest-impact edits. Include the opening timeline, story and loop map, prioritized timecoded risk list, edit decisions, asset gaps and verification plan in the requested format. For production JSON use stable parent IDs and half-open frame ranges at the native fps. Preserve the original board and write an overlay. Check overlaps, uncovered frames, voice sync and the final payoff. If the request concerns just one scene, scope these steps to that scene and its setup or outcome.
