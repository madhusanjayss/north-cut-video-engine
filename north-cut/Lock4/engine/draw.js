import {
  g,
  box as b,
  path as p,
  dot as d,
  txt,
  ink,
  cream,
  blue,
  white,
  yellow,
  svg,
  many,
} from './source/art.js'
import { item } from './source/objects.js'
import { environment } from './source/world.js'
import { extra } from '../assets/urban.js'
import { db, rig } from '../assets/index.js'
import {grade, caption} from './field.js'
import { puppet } from './player.js'
import { sample, seed } from './runtime.js'
const alpha = (s, x) => '<g opacity="' + x + '">' + s + '</g>'
export function prop(id, state, t = 0) {
  let k = id.slice(5),
    s = extra[k] || item(k)
  if (k === 'door' && ['opening', 'closing', 'open'].includes(state))
    return (
      b(-35, -46, 70, 92, ink) +
      g(-30, 0, s, (state === 'open' ? 0.15 : 0.5) + ' 1') +
      p('M-20 34L22 0', 'none', 4, cream)
    )
  if (k === 'traffic_light' && state)
    return (
      s +
      d(
        0,
        (['red', 'yellow', 'green'].indexOf(state) - 1) * 20,
        9,
        { red: '#ff5242', green: '#5ce988', yellow }[state],
        2,
      )
    )
  if (state && state !== 'default' && state !== 'closed')
    s += g(
      23,
      -30,
      d(
        0,
        0,
        14,
        ['error', 'locked', 'warning'].includes(state) ? '#ff7868' : state === 'off' ? ink : yellow,
      ) +
        txt(
          0,
          5,
          {
            ringing: '!',
            notification: '1',
            calling: '...',
            active: '✓',
            locked: '×',
            booting: '...',
            warning: '!',
            error: '×',
            on: 'I',
            off: 'O',
          }[state],
          16,
          state === 'off' ? white : ink,
        ),
    )
  return state === 'ringing' ? g(0, 0, s, 1, 5 * Math.sin(28 * t)) : s
}
export function backdrop(ref, t, env) {
  let n = db[ref],
    state = env.lighting === 'power_outage' ? 'power outage' : env.time
  if (!n.layout)
    return (
      b(-300, -200, 1560, 1000, cream, 0, 0) +
      environment(n.index, t, { state, population: 0 }) +
      b(-200, 475, 1360, 190, '#9b9089', 0, 0)
    )
  let outside = ['rooftop', 'station', 'courtyard', 'construction_site', 'bus_shelter'].includes(
    n.id.split('.')[1],
  )
  let far = outside
    ? many(
        12,
        (i) =>
          b(i * 96 - 70, 110 + seed(i) * 97, 91, 286, '#a1bccc', 4, 0) +
          many(8, (j) => b(i * 96 - 62 + (j % 4) * 19, 230 + Math.floor(j / 4) * 32, 12, 20, cream, 1, 0)),
      )
    : many(5, (i) => g(i * 205 + 48, 190, extra.window, 1.7))
  return (
    b(-300, -200, 1560, 1000, outside ? blue : '#eed8bd', 0, 0) +
    far +
    b(-300, 352, 1560, 360, outside ? '#b6c7c7' : '#d9ae80', 0) +
    b(295, 42, 370, 58, ink, 14) +
    txt(480, 81, n.name.toUpperCase(), 26, cream) +
    n.layout
      .map((k, i) => g([126, 305, 682, 836][i], i === 1 ? 280 : 311, prop('prop.' + k), i === 0 ? 1.8 : 1.3))
      .join('') +
    (state === 'night' || state === 'power outage' ? alpha(b(-300, -200, 1560, 1000, '#172350'), 0.46) : '')
  )
}
export function effect(v, s) {
  let { name: n, u, seed: r, size = 1, color: c = white, count = 12, direction = 0 } = v
  let [key, ...a] = (v.attach || '').split('.'),
    actor = s.objects[key],
    offset = rig.anchors[a.join('.')] || [0, 0]
  let [x, y] = actor
    ? actor.position.map((p, i) => p + offset[i] * actor.scale * 2)
    : v.position || [960, 540]
  let shape = many(count, (i) => {
    let rand = (j) => seed([r, i, j]),
      h = (rand(1) + (u * v.d) / v.lifetime) % 1,
      z = rand(2) - 0.5
    if (n === 'rain') return g(z * 2460, h * 1320 - 660, p('M0 0l-9 34', 'none', 4, c))
    if (['fog', 'clouds', 'smoke', 'dust', 'footstep_dust', 'particles'].includes(n)) {
      let rad = { fog: 210, clouds: 105, smoke: 42, dust: 9, footstep_dust: 6, particles: 4 }[n]
      return alpha(
        d(
          z * (rad > 50 ? 2200 : n === 'footstep_dust' ? 85 : 170) + h * 35,
          (rand(3) - 0.5) * (rad > 50 ? 900 : 22) - h * (n === 'footstep_dust' ? 42 : 115),
          rad * (1 + h),
          c,
          0,
          rad,
        ),
        0.42 * (1 - h),
      ).replace('opacity', 'fill-opacity')
    }
    if (n === 'wind' || n === 'speed_lines' || n === 'trail')
      return g(
        360 * z - h * 300,
        (rand(3) - 0.5) * 270,
        p(
          n === 'wind' ? 'M0 0q88 -40 142 0' : 'M0 0H' + (n === 'trail' ? 160 : 65),
          'none',
          n === 'trail' ? 10 : 4,
          c,
        ),
      )
    if (n === 'splash') return d(z * h * 320, -Math.sin(h * Math.PI) * 120, 6, c, 0, 10)
    return g(
      0,
      0,
      p('M0 ' + (20 + h * 65) + 'v' + (n === 'impact' ? 45 : n === 'sparks' ? 8 : 16), 'none', 5, c),
      1,
      (360 * i) / count,
    )
  })
  if (['question', 'exclamation', 'reaction'].includes(n))
    shape = txt(0, 0, n === 'question' ? '?' : n === 'reaction' ? '?!' : '!', 100, c)
  if (n === 'tears' || n === 'sweat') shape = d(n === 'tears' ? -44 : 86, 50 * u, 7, blue, 2, 14)
  if (n === 'electricity') shape = p('M-14 -85L-54 10H-4L-23 86L58 -16H9L40 -85Z', c)
  if (n === 'reaction') shape = g(0, 0, shape, 1, -14) + p('M-60 -85L-78 -110M44 -86L63 -115', 'none', 6, c)
  if (n === 'glow') shape = many(6, (i) => alpha(d(0, 0, 20 + i * 20, c, 0), 0.16))
  if (n === 'beam') shape = p('M0 0L-180 600H180Z', c, 0)
  if (['ambient', 'flash', 'flicker'].includes(n))
    shape = alpha(
      b(-1600, -1000, 3200, 2000, c, 0, 0),
      n === 'ambient' ? 0.21 : n === 'flash' ? 1 - u : seed([r, Math.floor(18 * u)]),
    )
  if (n === 'reflection' || n === 'moving_shadow')
    shape = alpha(d(75 * u, 0, 112, n === 'reflection' ? white : ink, 0, 18), 0.35)
  if (n === 'shake') return ''
  return alpha(g(x, y, shape, size, direction), v.intensity * v.opacity)
}
export function frame(scene, f) {
  let s = sample(scene, f),
    cam = s.camera,
    env = s.environment,
    t = f / scene.fps,
    z = cam.zoom
  let obj = Object.entries(s.objects),
    held = {}
  for (let [, o] of obj)
    if (o.owner && o.visible) {
      let [id, , side] = o.owner.split('.')
      ;(held[id] ??= {})[side] = g(0, 0, prop(o.id, o.state, t), o.scale)
    }
  let layer = obj
    .filter(([, o]) => o.visible && !o.owner)
    .sort((a, b) => a[1].position[1] - b[1].position[1])
    .map(([k, o]) => g(...o.position, o.tracks ? puppet(o, t, held[k]) : prop(o.id, o.state, t), 2 * o.scale))
    .join('')
  let shake = cam.shake || s.effects.find((x) => x.name === 'shake')?.intensity || 0
  let dx = 960 - cam.position[0] * z + shake * 55 * (seed([scene.seed, f]) - 0.5),
    dy = 540 - cam.position[1] * z
  let bg = g(
    Math.min(0, Math.max(1920 * (1 - z), dx * (s.parallax ? 0.8 : 1))),
    Math.min(0, Math.max(1080 * (1 - z), dy)),
    backdrop(s.background, t, env),
    2 * z,
  )
  let fx = (back) =>
    s.effects
      .filter((v) => (v.layer === 'back') === back)
      .map((v) => effect(v, s))
      .join('')
  let weather = ['rain', 'storm'].includes(env.weather)
    ? effect(
        {
          name: 'rain',
          u: t,
          d: 1,
          lifetime: 1,
          count: 140,
          intensity: 0.55,
          opacity: 1,
          seed: scene.seed,
          direction: env.wind * 24,
        },
        s,
      )
    : ''
  let tint =
    env.lighting === 'emergency'
      ? '#f32628'
      : env.time === 'sunset'
        ? '#fc8631'
        : env.time === 'sunrise'
          ? '#f6ca65'
          : null
  return (
    bg +
    g(dx, dy, fx(true) + layer + fx(false), z) +
    weather +
    (tint ? alpha(b(0, 0, 1920, 1080, tint, 0, 0), 0.18) : '') +
    alpha(b(0, 0, 1920, 1080, white, 0, 0), env.fog || (env.weather === 'fog' ? 0.36 : 0))
  )
}
export function still(ir, i, f) {
  let scene = ir.scenes[i],
    s = frame(scene, f),
    tr = scene.transition
  if (tr && (tr.name === 'fade_out' ? f >= scene.frames - tr.d : f < tr.d)) {
    let u = (tr.name === 'fade_out' ? f - scene.frames + tr.d : f) / Math.max(1, tr.d - 1),
      n = tr.name,
      prev = ir.scenes[i - 1],
      a = prev ? frame(prev, prev.frames - 1) : b(0, 0, 1920, 1080, ink)
    if (n === 'crossfade') s = a + alpha(s, u)
    if (n === 'slide') s = g(-1920 * u, 0, a) + g(1920 * (1 - u), 0, s)
    if (n === 'wipe' || n === 'iris')
      s =
        a +
        '<clipPath id="reveal">' +
        (n === 'wipe' ? b(0, 0, 1920 * u, 1080, white) : d(960, 540, 1110 * u, white)) +
        '</clipPath><g clip-path="url(#reveal)">' +
        s +
        '</g>'
    if (n === 'fade_in' || n === 'fade_out' || n === 'flash')
      s += alpha(b(0, 0, 1920, 1080, n === 'flash' ? white : ink), n === 'fade_out' ? u : 1 - u)
  }
  let dialogue = sample(scene,f).dialogue.at(-1)
  let overlay=''
  if(dialogue){
    const event=scene.events.find(e=>e.cmd==='say'&&e.target===dialogue.target&&e.at<=f&&f<e.at+e.d)
    const words=dialogue.text.split(/\s+/)
    const k=Math.floor((f-event.at)*words.length/event.d)
    const start=k-k%5
    overlay=caption(words.slice(start,start+5).join(' '),k-start,1920,1080)
  }
  return svg(grade(s,1920,1080)+overlay,1920,1080)
}
