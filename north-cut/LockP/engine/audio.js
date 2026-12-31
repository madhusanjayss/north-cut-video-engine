import { importPhones, sample } from './runtime.js'
// Sidecar only. Audio bytes and credentials never enter the compiler.
export function bindSpeech(ir, sceneIndex, actor, { source, offset = 0, phonemes }) {
  const out = structuredClone(ir),
    s = out.scenes[sceneIndex]
  if (
    !s?.initial.objects[actor]?.tracks ||
    typeof source !== 'string' ||
    !source ||
    !Number.isFinite(offset) ||
    offset < 0 ||
    !Array.isArray(phonemes) ||
    !phonemes.length
  )
    throw Error('Invalid speech binding')
  let cues = importPhones(phonemes, s.fps).map((e) => ({
    ...e,
    target: actor,
    at: e.at + Math.round(offset * s.fps),
  }))
  for (let cue of cues) {
    if (
      cue.at + cue.d > s.frames ||
      s.events.some(
        (e) =>
          e.target === actor &&
          e.track === 'mouth' &&
          e.cmd !== 'say' &&
          cue.at < e.at + Math.max(1, e.d) &&
          cue.at + cue.d > e.at,
      )
    )
      throw Error('Speech outside scene or mouth conflict')
  }
  ;(s.audio ??= []).push({ actor, source, offset })
  s.events.push(...cues)
  s.events.sort((a, b) => a.at - b.at)
  s.final = sample(s, s.frames)
  return out
}
export function speechRequests(ir) {
  return ir.scenes.flatMap((s) =>
    s.events
      .filter((e) => e.cmd === 'say')
      .map((e) => ({
        scene: s.name,
        actor: e.target,
        text: e.value,
        start: e.at / s.fps,
        seconds: e.d / s.fps,
      })),
  )
}
