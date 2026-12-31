import { g, dot, path, box, many, actor, ink, white, blue } from './source/art.js'
import { db, mouths, actions, expressions } from '../assets/index.js'
import { elbow } from './composition.js'
import { mix } from './runtime.js'
export function face(c, t) {
  let [b, asym, eye, smile, jaw, angle, offset, tear, sweat, pupil] = c.channels || expressions.neutral
  smile*=.68
  jaw*=.72
  let closed = c.blink || t % 3.2 > 3.09
  let eyes = many(2, (i) => {
    let z = i ? 1 : -1,
      x = 25 * z,
      key = i ? 'right' : 'left',
      h = Math.max(1, closed ? 1 : (c['eye_' + key] ?? eye) * 15)
    let u = x + 5 * (c.look ?? 0),
      r = 4.6 * (c.pupil ?? pupil)
    return (
      (h < 3
        ? path('M' + (x - 10) + ' 0q10 5 20 0', 'none', 4)
        : dot(x, 0, 9, white, 1.8, h*.78) +
          dot(u, 0, r, ink, 0, Math.min(h * 0.74, r * 1.4)) +
          dot(u + 2, -2, 1.8, white, 0)) +
      g(
        x,
        Math.min(-h - 5, -24 + b + z * asym + (c['brow_' + key] || 0)),
        path('M-10 0Q0 -4 10 0', 'none', 4),
        1,
        z * angle,
      ) +
      dot(z * 45, 17, 3, '#ef9983', 0, 4) +
      (tear ? dot(x, 17 + 16 * ((t * 2 + i * 0.5) % 1), 4 * tear, blue, 1, 7 * tear) : '')
    )
  })
  let [w, h] = mouths[c.mouth] || [12, jaw]
  if (c.mouth === 'smiling' || c.mouth === 'laugh') smile = 14
  if (['angry', 'sad'].includes(c.mouth)) smile = -12
  if (['closed', 'pause'].includes(c.mouth)) smile *= 0.25
  w ||= 11
  let lip =
    'M-' + w + ' 0Q0 ' + (smile * 0.6 - h) + ' ' + w + ' 0Q0 ' + (smile * 0.6 + h * 1.45) + ' -' + w + ' 0Z'
  return (
    eyes +
    g(
      offset,
      23,
      h > 1
        ? path(lip, ink, 2) + (h > 4 ? dot(0, smile * 0.3 + h * 0.44, w * 0.5, '#ff9097', 0, h * 0.19) : '')
        : path('M-' + w + ' 0Q0 ' + smile + ' ' + w + ' 0', 'none', 4),
    ) +
    (sweat ? g(49, -14, path('M0 -10Q-12 9 0 9Q12 9 0 -10', blue, 2), sweat) : '')
  )
}
export function puppet(c, t, held = {}) {
  let o = {
    ...db[c.id].profile,
    view: c.facing === 'back' ? 'rear' : c.facing,
    expression: 0,
    customFace: face(c, t),
    emptyHand: true,
    hands: [],
    leftProp: held.left,
    rightProp: held.right,
  }
  if (c.clothing) o.shirt = c.clothing
  let yaw = { front_left: -0.74, front_right: 0.74, back_left: -2.45, back_right: 2.45 }[c.facing]
  if (yaw) o.yaw = yaw
  let clock = t
  for (let key of ['body', 'legs', 'head', 'arms']) {
    let e = c.tracks[key]
    if (!e) continue
    let a = actions[e.name],
      u = e.elapsed === undefined ? (t / a.duration) % 1 : a.loop ? (e.elapsed / a.duration) % 1 : e.u
    let j = u * (a.keys.length - 1),
      i = Math.floor(j),
      k = mix(a.keys[i], a.keys[i + 1] ?? a.keys[i], j - i)
    let v = a.amplitude * (a.loop ? k : Math.sin(Math.PI * u))
    if (key === 'legs' || key === 'body' || (!c.tracks.legs && a.pose)) o.pose = a.pose
    if ([2, 3].includes(a.pose))
      clock = e.travel
        ? (e.travel / (2 * c.scale * (o.width || 1) * (a.pose === 3 ? 108 : 68))) *
          (a.pose === 3 ? 0.52 : 0.86)
        : t
    if (e.name === 'walk_backward') clock = -clock
    switch (a.curve) {
      case 'lean':
        o.head = a.amplitude * (0.7 + 0.3 * k)
        break
      case 'dip':
        o.sit = Math.abs(v) / 22
        break
      case 'crouch':
        o.sit = a.amplitude
        break
      case 'jump':
        o.jump = Math.max(0, v)
        break
      case 'nod':
        o.nod = v
        break
      case 'sway':
        o.shake = v
        break
      case 'turn':
        o.yaw = a.amplitude * u
        break
      case 'fall':
        o.fall = k
        break
      case 'sit':
        o.sit = k
        break
      case 'rise':
        o.sit = 1 - k
        break
      case 'scan':
        o.turn = 10 * v
        break
      case 'breathe':
        o.breath = a.amplitude
        break
      case 'scoop': {
        let reach = a.amplitude > 0 ? 1 - u : u
        o.sit = reach * 0.95
        o.hands[1] = [54 + 8 * reach, -30 + reach * 48]
        break
      }
      case 'raise':
        o.hands[1] = [68, -65 - v]
        break
      case 'clap':
        o.hands = [
          [-11 - Math.abs(v), -34],
          [11 + Math.abs(v), -34],
        ]
        break
      case 'climb':
        o.hands = [
          [-44, -80 - v],
          [44, -80 + v],
        ]
        break
      case 'wave':
        o.hands[1] = [76 + v, -88 + Math.abs(v) * 0.32]
        break
      case 'reach':
        o.hands[1] = [74 + v, -41 + v * 0.34]
        break
      case 'face':
        o.hands[1] = [a.amplitude, -102 + v * 0.15]
        o.fore = true
        break
      case 'stretch':
        o.hands = [
          [-82, -99 - v],
          [82, -99 - v],
        ]
        break
    }
  }
  for (let [i, k] of ['left', 'right'].entries()) if (held[k]) o.hands[i] = [i ? 54 : -54, -30]
  if (c.tracks.body?.name === 'sleep') o.customFace = face({ ...c, channels: expressions.sleeping }, t)
  o.elbows = o.hands.map((pt, i) => (pt ? elbow([i ? 34 : -34, -52], pt, i ? 1 : -1) : null))
  return actor(o, clock)
}
