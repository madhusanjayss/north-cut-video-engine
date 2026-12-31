import { compose } from './composition.js'
import { db, expressions, actions } from '../assets/index.js'
import { viseme } from '../assets/performance.js'
export const mix = (a, b, u) => (Array.isArray(a) ? a.map((x, i) => mix(x, b[i], u)) : a + (b - a) * u)
export function seed(s) {
  let n = 2166136261
  for (let c of String(s)) n = Math.imul(n ^ c.charCodeAt(0), 16777619)
  n = Math.imul(n ^ (n >>> 16), 0x7feb352d)
  n = Math.imul(n ^ (n >>> 15), 0x846ca68b)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}
export const smooth = (x) => x * x * (3 - 2 * x)
export function hand(c, side) {
  let p = db[c.id].profile,
    k = c.scale * 2
  return [
    c.position[0] + (side === 'left' ? -54 : 54) * k * (p.width || 1) * (c.facing === 'left' ? -1 : 1),
    c.position[1] - 106 * k * (p.height || 1),
  ]
}
export function sample(scene, f) {
  let s = structuredClone(scene.initial),
    actors = s.objects,
    cam = s.camera
  s.effects = []
  s.dialogue = []
  for (let e of [
    ...scene.events.filter((e) => e.target !== 'camera'),
    ...scene.events.filter((e) => e.target === 'camera'),
  ]) {
    if (e.at > f) continue
    let { target, cmd, d, value: v, at, track } = e,
      c = actors[target],
      u = d ? Math.min(1, (f - at) / d) : 1,
      live = u < 1,
      w = e.ease === 'linear' ? u : smooth(u)
    if (cmd === 'effect') {
      if (live) s.effects.push({ ...v, u })
      continue
    }
    if (target === 'camera') {
      let a = actors[v]
      if (cmd === 'shake') {
        if (live) cam.shake = e.intensity
        continue
      }
      if (['pan', 'tilt', 'position'].includes(cmd)) cam.position = mix(cam.position, v, w)
      else if (['zoom', 'dolly'].includes(cmd)) cam.zoom = mix(cam.zoom, v, w)
      else if (cmd === 'cut_to') {
        cam.shot = v
        cam.zoom = db['camera.' + v].zoom
        cam.position = [960, 540]
      } else if (a) {
        let pos = live ? a.position : e.endPos || a.position
        let zoom = db['camera.' + cmd]?.zoom ?? cam.zoom
        let subjects = [{ ...a, position: pos }]
        if (['group', 'two_shot'].includes(cmd))
          subjects.push(
            ...Object.values(actors)
              .filter((o) => o !== a && o.tracks && o.visible)
              .slice(0, cmd === 'group' ? 120 : 1),
          )
        let frame = compose(cmd, subjects, zoom)
        cam.zoom = mix(cam.zoom, frame.zoom, w)
        cam.position = mix(cam.position, frame.position, cmd === 'follow' ? 1 : w)
        cam.shot = cmd
      }
      continue
    }
    if (cmd === 'emotion') {
      c.channels = mix(c.channels, v, w)
      c.emotion = e.label
      continue
    }
    if (cmd === 'say') {
      if (live) {
        s.dialogue.push({ target, text: v })
        c.mouth = ['open', 'ee', 'closed', 'aa', 'rounded', 'pause'][
          Math.floor(((f - at) * 9) / scene.fps) % 6
        ]
      }
      continue
    }
    if (cmd === 'blink') {
      if (live) c.blink = true
      continue
    }
    if (cmd === 'viseme') {
      if (live) c.mouth = v
      continue
    }
    if (cmd === 'attach') {
      c.owner = v
      continue
    }
    if (cmd === 'release') {
      delete c.owner
      c.position = v
      continue
    }
    if (cmd === 'move' || Object.hasOwn(actions, cmd)) {
      if (e.from) c.position = e.from
      if (e.to) {
        c.position = mix(c.position, e.to, w)
        if (c.tracks && e.to[0] !== e.origin?.[0] && ['left', 'right'].includes(c.facing))
          c.facing = e.to[0] > e.origin[0] !== (cmd === 'walk_backward') ? 'right' : 'left'
      }
      if (Object.hasOwn(actions, cmd)) {
        if (live || !d) {
          c.tracks[track] = {
            name: cmd,
            u: d ? u : ((f - at) / scene.fps / actions[cmd].duration) % 1,
            elapsed: ((f - at) * (e.speed || 1)) / scene.fps,
            travel: e.to ? Math.hypot(e.to[0] - e.origin[0], e.to[1] - e.origin[1]) * w : 0,
          }
        } else delete c.tracks[track]
      }
      continue
    }
    c[cmd] = v
  }
  for (let c of Object.values(actors)) {
    if (c.tracks?.legs?.name === 'stop') delete c.tracks.legs
    if (c.owner) {
      let [id, , side] = c.owner.split('.')
      c.position = hand(actors[id], side)
    }
    if (c.look_at) c.look = Math.sign(actors[c.look_at].position[0] - c.position[0])
  }
  return s
}
export function importPhones(cues, fps) {
  let last = 0
  return cues.map(({ start, end, phone }) => {
    let shape = viseme(phone),
      at = Math.round(start * fps),
      to = Math.round(end * fps)
    if (!shape || !(at >= last && to > at)) throw Error('Invalid or overlapping phoneme ' + phone)
    last = to
    return { at, d: to - at, cmd: 'viseme', value: shape, track: 'mouth' }
  })
}
