import { db, by, rig, expressions, actions, mouths, distance } from '../assets/index.js'
import { fail, values } from './parser.js'
import { sample, mix, seed, hand } from '../engine/runtime.js'
const id = (x) => typeof x === 'string' && /^[A-Za-z]\w*$/.test(x) && !(x in Object.prototype)
const point = (x) => Array.isArray(x) && x.length === 2 && x.every(Number.isFinite)
function requireAt(t, ok, msg = 'Invalid argument') {
  if (!ok) fail(t, msg, 202)
}
function asset(t, type, k) {
  let x = db[k] || db[type + '.' + k]
  if (x?.type !== type) {
    let n = String(k)
      .slice(0, 80)
      .replace(type + '.', '')
    let best = by(type)
      .map((a) => [distance(n, a.id.slice(type.length + 1)), a.id])
      .sort((a, b) => a[0] - b[0])[0]
    fail(t, 'Unknown ' + type + ' "' + k + '". Did you mean ' + best?.[1] + '?', 204)
  }
  return x
}
function fields(t, keys, scope) {
  let r = {}
  requireAt(t, t.body, 'Expected block')
  for (let f of t.body) {
    let [k, sep, ...a] = f.args,
      v = values(f, a, scope)
    requireAt(
      f,
      !f.body && sep === ':' && keys.split(' ').includes(k) && !Object.hasOwn(r, k) && v.length === 1,
      'Invalid or duplicate field ' + k,
    )
    r[k] = v[0]
  }
  return r
}
function percent(t, x) {
  requireAt(t, /^\d+(\.\d+)?%$/.test(x) && parseFloat(x) <= 100, 'Expected 0–100%')
  return parseFloat(x) / 100
}
function bind(t, scope) {
  let [_, key, eq, ...a] = t.args,
    v = values(t, a, scope)
  requireAt(
    t,
    id(key) && eq === '=' && v.length === 1 && !Object.hasOwn(scope, key) && !t.body,
    'Invalid binding',
  )
  scope[key] = v[0]
}
function args(t, a, scope) {
  requireAt(t, a.shift() === '(' && a.pop() === ')', 'Expected call')
  let i = 0,
    b = [],
    out = []
  for (let v of [...a, ',']) {
    if (v === ',' && !i) {
      if (!a.length) return []
      let s = values(t, b, scope)
      requireAt(t, s.length === 1)
      out.push(s[0])
      b = []
    } else {
      b.push(v)
      i += v === '(' || v === '[' ? 1 : v === ')' || v === ']' ? -1 : 0
    }
  }
  requireAt(t, !i)
  return out
}
export function compile(ast) {
  const ir = { version: '0.1', scenes: [], warnings: [] },
    globals = {},
    functions = new Map()
  let project,
    steps = 0
  for (let node of ast) {
    let [op, name, ...rest] = node.args
    if (op === 'function') {
      let params = args(node, [...rest], {})
      requireAt(
        node,
        id(name) &&
          node.body &&
          params.every(id) &&
          !functions.has(name) &&
          new Set(params).size === params.length,
      )
      functions.set(name, { params, body: node.body })
      continue
    }
    if (['let', 'const'].includes(op)) {
      bind(node, globals)
      continue
    }
    if (op === 'project') {
      requireAt(node, !project && !rest.length && name?.startsWith('"'))
      project = ir.project = {
        name: JSON.parse(name),
        fps: 30,
        resolution: '1920x1080',
        seed: 42,
        ...fields(node, 'resolution fps seed', globals),
      }
      let [w, h] = String(project.resolution).split('x').map(Number)
      requireAt(
        node,
        Number.isInteger(project.fps) &&
          project.fps > 0 &&
          project.fps <= 120 &&
          Number.isSafeInteger(project.seed) &&
          /^\d+x\d+$/.test(project.resolution) &&
          w > 0 &&
          w <= 3840 &&
          w * 9 === h * 16 &&
          w % 2 === 0 &&
          h % 2 === 0,
        'Invalid project settings',
      )
      continue
    }
    requireAt(
      node,
      project && op === 'scene' && node.body && name?.startsWith('"'),
      'Expected project then scene',
    )
    let title = JSON.parse(name),
      parent = rest.length && ir.scenes.find((x) => JSON.stringify(x.name) === rest[1])
    requireAt(
      node,
      !ir.scenes.some((x) => x.name === title) &&
        (!rest.length || (rest.length === 2 && rest[0] === 'extends' && parent)),
      'Unknown parent or duplicate scene',
    )
    let initial = parent
      ? structuredClone(parent.final)
      : {
          objects: {},
          groups: {},
          camera: { shot: 'wide', position: [960, 540], zoom: 1 },
          environment: { time: 'morning', weather: 'clear', lighting: 'normal', fog: 0, wind: 0 },
        }
    delete initial.effects
    delete initial.dialogue
    delete initial.camera.shake
    let { objects, groups } = initial,
      scene = { name: title, initial, fps: project.fps, seed: project.seed, events: [], frames: 0 },
      hooks = []
    const time = (t, x) => {
      let m = /^(\d+)(?:\.(\d{1,6}))?(ms|s|f)$/.exec(x)
      requireAt(t, m, 'Expected duration in s, ms or f')
      let den = 10 ** (m[2]?.length || 0) * (m[3] === 'ms' ? 1000 : 1),
        num = Number(m[1] + (m[2] || '')) * (m[3] === 'f' ? 1 : project.fps)
      requireAt(
        t,
        Number.isSafeInteger(num) && num / den <= 2160000 && (m[3] !== 'f' || !m[2]),
        'Invalid duration',
      )
      return Math.floor((num + den / 2) / den)
    }
    function emit(t, at, d, target, cmd, track, value, extra = {}) {
      let e = { at, d, target, cmd, track, value, line: t.line, ...extra }
      requireAt(t, scene.events.length < 5000 && at + d <= 2160000, 'Timeline budget exceeded')
      for (let x of scene.events)
        if (
          x.target === target &&
          (x.track === track ||
            (x.to && track === 'position') ||
            (extra.to && x.track === 'position' && (x.d || x.at !== at || extra.parallel))) &&
          track !== 'fx' &&
          Math.max(at, x.at) < Math.min(at + Math.max(1, d), x.at + Math.max(1, x.d))
        )
          fail(t, 'Conflicting ' + track + ' on ' + target + ' with line ' + x.line, 310)
      scene.events.push(e)
      scene.events.sort((a, b) => a.at - b.at)
      scene.frames = Math.max(scene.frames, at + d)
      return at + d
    }
    function run(nodes, start, env, depth = 0, parallel = false) {
      let end = start,
        scope = { ...env }
      for (let t of nodes) {
        requireAt(t, ++steps <= 12000 && depth < 32, 'Expansion limit')
        let [k, ...raw] = t.args,
          at = parallel ? start : end
        if (!t.body && raw.filter((x) => x === ':').length > 1) fail(t, 'Missing semicolon')
        const next = (n) => (end = Math.max(end, n)),
          sub = (body, a = at, s = scope, p = false) => run(body, a, s, depth + 1, p)
        if (k === 'let' || k === 'const') {
          bind(t, scope)
          continue
        }
        if (functions.has(k)) {
          let fn = functions.get(k),
            v = args(t, raw, scope)
          requireAt(t, !t.body && v.length === fn.params.length)
          next(sub(fn.body, at, { ...globals, ...Object.fromEntries(fn.params.map((x, i) => [x, v[i]])) }))
          continue
        }
        if (k === 'if') {
          let m = /^\( (\w+)\.(moving|distance_to)(?: \( (\w+) \) < (\d+(?:\.\d+)?))? \)$/.exec(raw.join(' '))
          requireAt(t, m && t.body, 'Invalid condition')
          let [, a, op, b, n] = m,
            s = sample(scene, at).objects
          a = scope[a] ?? a
          b = scope[b] ?? b
          requireAt(t, objects[a] && (op === 'moving' ? !b : objects[b]))
          if (
            op === 'moving'
              ? !!s[a].tracks?.legs
              : Math.hypot(...s[a].position.map((x, i) => x - s[b].position[i])) < +n
          )
            next(sub(t.body))
          continue
        }
        if (k === 'on') {
          requireAt(
            t,
            depth === 0 &&
              t.body &&
              !t.body.some(function nested(n) {
                return n.v === 'on' || n.body?.some(nested)
              }),
            'Events only at scene level',
          )
          hooks.push([t, { ...scope }])
          continue
        }
        let a = values(t, [...raw], scope),
          [x, y, z] = a
        if (['parallel', 'timeline', 'at', 'repeat', 'for'].includes(k)) {
          requireAt(t, t.body)
          if (k === 'at') {
            requireAt(t, a.length === 1)
            next(sub(t.body, start + time(t, x)))
          } else if (k === 'repeat' || k === 'for') {
            requireAt(
              t,
              k === 'repeat'
                ? a.length === 1 && Number.isInteger(x) && x >= 0 && x <= 100
                : a.length === 3 && id(x) && y === 'in' && Array.isArray(z) && z.length <= 100,
            )
            for (let v of k === 'repeat' ? Array(x).fill(0) : z)
              next(sub(t.body, end, k === 'repeat' ? scope : { ...scope, [x]: v }))
          } else {
            requireAt(t, !a.length)
            next(sub(t.body, at, scope, k === 'parallel'))
          }
          continue
        }
        if (k === 'wait') {
          requireAt(t, a.length === 1 && !t.body)
          let d = time(t, x)
          requireAt(t, d > 0 && at + d <= 2160000, 'Invalid wait duration')
          next(at + d)
          continue
        }
        if (k === 'background') {
          requireAt(t, x === ':' && a.length === 2 && at === 0)
          initial.background = asset(t, 'environment', y).id
          let cfg = t.body ? fields(t, 'variant parallax', scope) : {}
          if (cfg.variant) {
            requireAt(t, ['sunrise', 'morning', 'afternoon', 'sunset', 'night'].includes(cfg.variant))
            initial.environment.time = cfg.variant
          }
          if (cfg.parallax !== undefined) requireAt(t, typeof cfg.parallax === 'boolean')
          initial.parallax = cfg.parallax ?? true
          continue
        }
        if ((k === 'camera' || k === 'environment') && t.body) {
          requireAt(t, !a.length && at === 0)
          let cfg = fields(t, k === 'camera' ? 'shot position zoom' : 'time weather lighting wind fog', scope)
          if (cfg.shot) {
            let shot = asset(t, 'camera', cfg.shot)
            cfg.zoom ??= shot.zoom
          }
          for (let key in cfg) {
            let allowed = {
              time: 'sunrise morning afternoon sunset night',
              weather: 'clear rain fog storm',
              lighting: 'normal emergency power_outage',
            }[key]
            if (allowed) requireAt(t, allowed.split(' ').includes(cfg[key]))
            else if (['wind', 'fog'].includes(key)) cfg[key] = percent(t, cfg[key])
            else if (key === 'position') requireAt(t, point(cfg[key]))
            else if (key === 'zoom')
              requireAt(t, Number.isFinite(cfg.zoom) && cfg.zoom >= 0.5 && cfg.zoom <= 8)
          }
          Object.assign(initial[k], cfg)
          continue
        }
        if (k === 'transition' && x !== ':') {
          requireAt(t, a.length === 3 && y === 'over')
          scene.transition = { name: asset(t, 'transition', x).name, d: time(t, z) }
          continue
        }
        if (['asset', 'character', 'group'].includes(k)) {
          requireAt(
            t,
            at === 0 && id(x) && !objects[x] && !groups[x] && x !== 'camera',
            'Invalid, duplicate or late declaration',
          )
          if (k === 'group') {
            let g = fields(t, 'preset count region variation seed', scope)
            requireAt(
              t,
              a.length === 1 &&
                g.preset === 'city.civilians' &&
                g.region === 'sidewalk' &&
                Number.isInteger(g.count) &&
                g.count > 0 &&
                g.count <= 120 &&
                Number.isSafeInteger(g.seed ?? 0),
            )
            let ids = by('character').slice(3),
              r = percent(t, g.variation ?? '100%'),
              list = (groups[x] = [])
            for (let i = 0; i < g.count; i++) {
              let key = x + '_' + i,
                h = seed((g.seed ?? scene.seed) + ':' + i)
              requireAt(t, !objects[key])
              list.push(key)
              objects[key] = {
                id: ids[(i + Math.floor(h * 119 * r)) % 120].id,
                position: [140 + (1640 * (i + 0.5)) / g.count, 770 + 140 * h],
                scale: 0.45 + 0.15 * h,
                facing: 'right',
                emotion: 'neutral',
                channels: expressions.neutral,
                visible: true,
                tracks: {},
              }
            }
            continue
          }
          requireAt(t, a.length === 3 && y === ':')
          let human = k === 'character',
            ref = asset(t, human ? k : 'prop', z),
            o = fields(
              t,
              human
                ? 'position facing emotion action scale visible clothing'
                : 'position state scale visible',
              scope,
            )
          let c = (objects[x] = { id: ref.id, scale: 1, visible: true, ...o })
          requireAt(
            t,
            point(c.position) &&
              Number.isFinite(c.scale) &&
              c.scale > 0 &&
              c.scale <= 5 &&
              typeof c.visible === 'boolean',
            'Invalid position, scale or visibility',
          )
          if (human) {
            c.facing ??= 'front'
            requireAt(t, rig.views.includes(c.facing))
            c.emotion ??= 'neutral'
            c.channels = asset(t, 'expression', c.emotion).channels
            c.tracks = {}
            let act = asset(t, 'action', c.action || 'idle')
            c.tracks[act.track] = { name: act.id.slice(7), u: 0 }
            delete c.action
            if (c.clothing) requireAt(t, /^#[\da-f]{6}$/i.test(c.clothing))
          } else {
            c.state ??= ref.states[0]
            requireAt(t, ref.states.includes(c.state), 'Unsupported prop state')
          }
          continue
        }
        if (k === 'effect' || k === 'spawn') {
          let v =
            k === 'spawn'
              ? { attach: z }
              : fields(
                  t,
                  'attach position duration color intensity size direction count opacity lifetime seed layer',
                  scope,
                )
          requireAt(t, k === 'spawn' ? a.length === 3 && y === 'at' : a.length === 1)
          x = asset(t, 'effect', x).id.slice(7)
          if (v.attach) {
            let [obj, ...anchor] = v.attach.split('.')
            requireAt(t, objects[obj] && (!anchor.length || rig.anchors[anchor.join('.')]))
          }
          for (let key of ['intensity', 'opacity']) v[key] = percent(t, v[key] ?? '100%')
          requireAt(
            t,
            (!v.position || point(v.position)) &&
              /^#[\da-f]{6}$/i.test(v.color ?? '#ffffff') &&
              Number.isInteger(v.count ?? 1) &&
              (v.count ?? 1) > 0 &&
              (v.count ?? 1) <= 400 &&
              ['front', 'back'].includes(v.layer ?? 'front') &&
              Number.isSafeInteger(v.seed ?? 0) &&
              Number.isFinite(v.direction ?? 0) &&
              Number.isFinite(v.size ?? 1) &&
              (v.size ?? 1) > 0,
          )
          let d = time(t, v.duration ?? '1s')
          requireAt(t, d > 0)
          v.lifetime = time(t, v.lifetime ?? d + 'f')
          requireAt(t, v.lifetime > 0)
          emit(t, at, d, 'fx', 'effect', 'fx', { ...v, name: x, seed: v.seed ?? scene.seed, d })
          continue
        }
        requireAt(t, !t.body && x === ':' && a.length >= 2, 'Unknown statement or missing ;')
        let target = scope[k] ?? k
        if (groups[target]) {
          next(
            sub(
              groups[target].map((key) => ({ ...t, args: [key, ...raw] })),
              at,
              scope,
              true,
            ),
          )
          continue
        }
        requireAt(t, id(target), 'Invalid target')
        let c = objects[target],
          camera = target === 'camera'
        requireAt(t, c || camera, 'Unknown actor ' + target)
        let cmd = y,
          b = a.slice(2),
          d = 0,
          ease = 'linear'
        if (b.at(-2) === 'ease') {
          ease = b.pop()
          b.pop()
          requireAt(t, ['linear', 'ease_in_out'].includes(ease))
        }
        if (b.at(-2) === 'over') {
          d = time(t, b.pop())
          b.pop()
          requireAt(t, d > 0, 'Duration rounds to zero')
        }
        const event = (track, val, extra = {}) =>
          next(emit(t, at, d, target, cmd, track, val, { ease, ...extra }))
        let h = c?.tracks
        if (camera) {
          if (cmd === 'shake') {
            requireAt(t, b.length === 2 && b[0] === 'intensity' && d)
            event('shake', null, { intensity: percent(t, b[1]) })
            continue
          }
          if (['pan', 'tilt', 'zoom', 'dolly'].includes(cmd)) {
            requireAt(
              t,
              b.length === 2 &&
                b[0] === 'to' &&
                (['pan', 'tilt'].includes(cmd)
                  ? point(b[1])
                  : Number.isFinite(b[1]) && b[1] >= 0.5 && b[1] <= 8),
            )
            event(['pan', 'tilt'].includes(cmd) ? 'camera' : 'zoom', b[1])
            continue
          }
          requireAt(t, b.length === 1)
          if (cmd === 'cut_to') {
            requireAt(t, !d)
            asset(t, 'camera', b[0])
          } else {
            requireAt(t, objects[b[0]])
            if (!['follow', 'focus', 'reframe'].includes(cmd)) asset(t, 'camera', cmd)
          }
          event('camera', b[0])
          continue
        }
        if (cmd === 'move' || (Object.hasOwn(actions, cmd) && !['pick_up', 'put_down'].includes(cmd))) {
          let act = actions[cmd]
          requireAt(t, act ? !!h : !h, 'Incompatible rig')
          let origin = sample(scene, at).objects[target].position,
            from,
            to
          if (b[0] === 'speed') {
            let speed = b[1]
            requireAt(t, act && Number.isFinite(speed) && speed >= 0.1 && speed <= 5 && b.length === 2 && !d)
            d = Math.max(1, Math.round((act.duration * project.fps) / speed))
            b = []
          }
          if (b[0] === 'from') {
            b.shift()
            from = b.shift()
            requireAt(t, point(from))
            origin = from
          }
          if (b[0] === 'to') {
            b.shift()
            to = b.shift()
            requireAt(t, point(to) && d > 0, 'Movement needs point and duration')
          }
          if (b[0] === 'direction') {
            let [_, dir, s, speed] = b
            requireAt(
              t,
              b.length === 4 &&
                ['left', 'right'].includes(dir) &&
                s === 'speed' &&
                Number.isFinite(speed) &&
                speed > 0,
            )
            d ||= scene.fps
            to = [origin[0] + (speed * (dir === 'left' ? -1 : 1) * d) / scene.fps, origin[1]]
            b = []
          }
          requireAt(t, !b.length && (act || to) && (!from || to), 'Unexpected movement arguments')
          if (to && act && act.track !== 'legs') fail(t, 'Movement needs a locomotion action')
          event(act?.track || 'position', null, {
            origin,
            from,
            to,
            parallel,
            speed: a[2] === 'speed' ? a[3] : 1,
          })
          continue
        }
        if (!h) {
          if (cmd === 'state') {
            requireAt(t, b.length === 1 && !d && db[c.id].states.includes(b[0]))
            event('state', b[0])
            continue
          }
          if (cmd === 'attach') {
            requireAt(
              t,
              b.length === 2 &&
                b[0] === 'to' &&
                !d &&
                /^\w+\.hand\.(left|right)$/.test(b[1]) &&
                objects[b[1].split('.')[0]]?.tracks,
            )
            event('owner', b[1])
            continue
          }
          if (cmd === 'release') {
            requireAt(t, !b.length && !d)
            event('owner', sample(scene, at).objects[target].position)
            continue
          }
        }
        if (['position', 'visible'].includes(cmd)) {
          requireAt(t, b.length === 1 && !d && (cmd === 'position' ? point(b[0]) : typeof b[0] === 'boolean'))
          event(cmd, b[0])
          continue
        }
        requireAt(t, h, 'Incompatible rig or unknown prop command')
        if (cmd === 'transition') {
          requireAt(
            t,
            b[0] === 'emotion' && b[2] === '->' && sample(scene, at).objects[target].emotion === b[1],
            'Emotion source mismatch',
          )
          cmd = 'emotion'
          b = b.slice(3)
        }
        if (cmd === 'emotion') {
          let label = b.shift(),
            v = asset(t, 'expression', label).channels
          if (b[0] === 'mix') {
            b.shift()
            v = mix(v, asset(t, 'expression', b.shift()).channels, percent(t, b.shift()))
          }
          if (b[0] === 'intensity') {
            b.shift()
            v = mix(expressions.neutral, v, percent(t, b.shift()))
          }
          requireAt(t, !b.length)
          event('face', v, { label })
          continue
        }
        if (cmd === 'blink') {
          requireAt(t, !b.length)
          d ||= Math.max(1, Math.round(0.12 * scene.fps))
          event('blink', true)
          continue
        }
        if (['pick_up', 'put_down'].includes(cmd)) {
          let [obj, withWord, side = 'right_hand'] = b
          requireAt(
            t,
            objects[obj]?.state &&
              d &&
              (b.length === 1 ||
                (b.length === 3 && withWord === 'with' && ['left_hand', 'right_hand'].includes(side))),
          )
          let anchor = target + '.hand.' + side.split('_')[0],
            pick = cmd === 'pick_up'
          let prev = sample(scene, at).objects[obj]
          requireAt(t, pick ? !prev.owner : prev.owner === anchor, 'Ownership mismatch')
          event('arms', obj)
          if (pick)
            emit(t, at, d, obj, 'move', 'position', null, {
              to: hand(sample(scene, at + d).objects[target], side.split('_')[0]),
            })
          emit(
            t,
            at + d,
            0,
            obj,
            pick ? 'attach' : 'release',
            'owner',
            pick ? anchor : sample(scene, at + d).objects[obj].position,
          )
          continue
        }
        let v = b[0]
        let valid = {
          say: typeof v === 'string' && d,
          viseme: Object.hasOwn(mouths, v) && d,
          look_at: !!objects[v],
          facing: rig.views.includes(v),
          clothing: /^#[\da-f]{6}$/i.test(v),
          mouth: Object.hasOwn(mouths, v),
          eye_left: Number.isFinite(v) && v >= 0 && v <= 1,
          eye_right: Number.isFinite(v) && v >= 0 && v <= 1,
          brow_left: Number.isFinite(v) && Math.abs(v) <= 12,
          brow_right: Number.isFinite(v) && Math.abs(v) <= 12,
          pupil: Number.isFinite(v) && v >= 0.3 && v <= 1.5,
        }
        requireAt(
          t,
          b.length === 1 &&
            Object.hasOwn(valid, cmd) &&
            valid[cmd] &&
            (!d || ['say', 'viseme'].includes(cmd)),
          'Unknown command or invalid arguments ' + cmd,
        )
        event(['say', 'viseme'].includes(cmd) ? 'mouth' : cmd, v)
      }
      return end
    }
    scene.frames = Math.max(run(node.body, 0, globals), scene.frames, 1)
    requireAt(node, initial.background, 'Missing background')
    let base = [...scene.events]
    for (let [t, env] of hooks) {
      let [, path, ...tail] = t.args,
        [who, what] = path.split('.'),
        times = []
      if (path === 'dialogue.end') times = base.filter((e) => e.cmd === 'say').map((e) => e.at + e.d)
      else if (what === 'reaches') {
        let [dest] = args(t, tail, env)
        requireAt(t, objects[who] && objects[dest])
        times = base
          .filter(
            (e) =>
              e.target === who &&
              e.to &&
              e.to.every((n, i) => n === sample(scene, e.at + e.d).objects[dest].position[i]),
          )
          .map((e) => e.at + e.d)
      } else {
        requireAt(t, objects[who]?.state && db[objects[who].id].states.includes(what))
        if (objects[who].state === what) times.push(0)
        times.push(
          ...base.filter((e) => e.target === who && e.cmd === 'state' && e.value === what).map((e) => e.at),
        )
      }
      for (let a of times) scene.frames = Math.max(scene.frames, run(t.body, a, env, 1))
    }
    for (let e of scene.events) {
      if (e.target === 'camera' && objects[e.value])
        e.endPos = sample(scene, e.at + e.d).objects[e.value].position
      if (e.cmd === 'attach' || e.cmd === 'release' || e.cmd === 'move') {
        let o = sample(scene, e.at).objects
        if (e.cmd === 'move' && o[e.target].owner) fail(node, 'Cannot move a held prop')
        let used = new Set()
        for (let c of Object.values(o))
          if (c.owner) {
            if (used.has(c.owner)) fail(node, 'Two props in one hand')
            used.add(c.owner)
          }
        let prev = scene.events
          .filter((x) => x.target === e.target && x.track === 'owner' && x.at < e.at)
          .at(-1)
        let old = prev ? prev.cmd === 'attach' : objects[e.target].owner
        if ((e.cmd === 'attach' && old) || (e.cmd === 'release' && !old))
          fail(node, 'Release before transfer or check owner')
      }
    }
    if (scene.transition)
      requireAt(node, scene.transition.d > 0 && scene.transition.d <= scene.frames, 'Transition exceeds shot')
    scene.final = sample(scene, scene.frames)
    for (let e of scene.events) {
      if (
        e.to &&
        e.from &&
        e.at > 0 &&
        e.from.some((v, i) => Math.abs(v - sample(scene, e.at - 1).objects[e.target].position[i]) > 50)
      )
        ir.warnings.push(title + ' check jump ' + e.target)
      if (
        e.cmd === 'attach' &&
        scene.events.some(
          (m) => m.target === e.target && m.cmd === 'move' && m.at + m.d > e.at && m.at < e.at,
        )
      )
        fail(node, 'Attachment during movement')
    }
    let last = ir.scenes.at(-1)?.final
    if (last) {
      if (last.environment.time !== initial.environment.time) ir.warnings.push(title + ' time changed')
      for (let [key, o] of Object.entries(last.objects)) {
        let n = objects[key]
        if (o.owner && o.owner !== n?.owner) ir.warnings.push(title + ' lost attachment ' + key)
        if (n)
          for (let p of ['id', 'clothing', 'state', 'facing'])
            if (n[p] !== o[p]) ir.warnings.push(title + ' ' + key + ' changed ' + p)
        if (n && last.background !== initial.background) ir.warnings.push(title + ' check location ' + key)
      }
    }
    ir.scenes.push(scene)
  }
  if (!ir.scenes.length) throw Error('No scene')
  return ir
}
