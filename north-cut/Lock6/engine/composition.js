// Grounded subjects use a foot pivot. Aim at eyes for close shots.
import { db } from '../assets/index.js'
export function compose(shot, subjects, zoom = db['camera.' + shot]?.zoom ?? 1) {
  if (!subjects.length) throw Error('Missing camera subject')
  let bounds = subjects.map((c) => {
    let [x, y] = c.position,
      h = c.scale * (db[c.id].profile?.height ?? 1)
    return { x, y, top: y - 560 * h, left: x - 170 * h, right: x + 170 * h, eyes: y - 404 * h, h }
  })
  let l = Math.min(...bounds.map((b) => b.left)),
    r = Math.max(...bounds.map((b) => b.right)),
    top = Math.min(...bounds.map((b) => b.top)),
    bottom = Math.max(...bounds.map((b) => b.y))
  if (subjects.length > 1)
    return {
      position: [(l + r) / 2, (top + bottom) / 2],
      zoom: Math.min(zoom, 1680 / (r - l), 920 / (bottom - top)),
    }
  let a = bounds[0],
    dir = subjects[0].facing?.includes('left') ? -1 : subjects[0].facing?.includes('right') ? 1 : 0
  let look = dir * (shot === 'shoulder' ? 320 : shot === 'reaction' ? 205 : 110)
  let cy = zoom > 1.9 ? a.eyes + 72 / zoom : a.top + (bottom - top) * 0.49
  if (shot === 'high') cy -= 100
  if (shot === 'low') cy += 100
  return { position: [a.x + look / zoom, cy], zoom }
}
export function framing(s) {
  let {
    zoom: z,
    position: [x, y],
  } = s.camera
  return Object.entries(s.objects)
    .filter(([, o]) => o.visible && o.tracks)
    .map(([id, c]) => {
      let [u, v] = c.position,
        scale = c.scale * (db[c.id].profile.height || 1)
      let eyes = [960 + (u - x) * z, 540 + (v - 404 * scale - y) * z],
        headroom = 540 + (v - 552 * scale - y) * z
      return {
        id,
        eyes,
        headroom,
        visible: eyes[0] > 0 && eyes[0] < 1920 && eyes[1] > 0 && eyes[1] < 1080,
        thirdsError: Math.min(Math.abs(eyes[0] - 640), Math.abs(eyes[0] - 1280)),
      }
    })
}
// Two-link planar elbow solution. Stretch evenly only when beyond rest length.
export function elbow([x, y], [u, v], side) {
  let a = u - x,
    b = v - y,
    len = Math.max(1e-6, Math.hypot(a, b))
  let h = Math.sqrt(Math.max(0, 32 ** 2 - len ** 2 / 4))
  return [(x + u) / 2 + (side * b * h) / len, (y + v) / 2 - (side * a * h) / len]
}
