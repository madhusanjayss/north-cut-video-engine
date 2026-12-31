import {harborCast, harborArt} from './harbor.js'
import fs from 'node:fs'
import Ajv from 'ajv'
import schema from './schema.json' with { type: 'json' }
import rig from './rig.json' with { type: 'json' }
import { cast, citizen, roles } from '../engine/source/art.js'
import { art } from '../engine/source/objects.js'
import { locations } from '../engine/source/world.js'
import { extra, sets } from './urban.js'
import { expressions, mouths } from './performance.js'
import { actions } from './actions.js'
export { rig, expressions, actions, mouths }
export const all = [],
  db = Object.create(null),
  by = (t) => all.filter((x) => x.type === t)
const slug = (x) => x.toLowerCase().replaceAll("'", '').replaceAll(' ', '_')
function add(type, k, data = {}, tags = [], source = 'assets/index.js', status = 'prototype') {
  let id = type + '.' + k
  if (db[id]) throw Error('Duplicate ' + id)
  all.push(
    (db[id] = {
      id,
      name: k.replaceAll('_', ' '),
      type,
      tags,
      version: '1.0.0',
      status,
      source,
      origin: source.startsWith('engine/source')
        ? 'Invisible City RC2 • adapted'
        : 'Invasion City • proposed',
      license: 'project use only',
      ...data,
    }),
  )
}
const humanoid = {
  rig: rig.id,
  views: rig.views,
  attachments: Object.keys(rig.anchors),
  expressionSet: 'shared',
  actionSet: 'shared',
}
for (let o of Object.values(cast))
  add('character', slug(o.name), { ...humanoid, profile: o }, ['reference'], 'engine/source/art.js')
for (let i = 0; i < 120; i++) {
  let r = i % 20,
    o = citizen('invasion-v1', i, r)
  o.accessory = ['none', 'collar', 'scarf', 'pocket', 'strap', 'patch'][Math.floor(i / 20)]
  if (r !== 19 && !o.hat)
    o.haircut = ['classic', 'fringe', 'part', 'tuft', 'bob', 'crop'][(r + Math.floor(i / 20)) % 6]
  add(
    'character',
    'civilian.' + String(i + 1).padStart(3, '0'),
    { ...humanoid, profile: o, name: o.role + ' ' + (1 + Math.floor(i / 20)) },
    ['civilian', slug(roles[r]), 'running', 'walking'],
    'engine/source/art.js',
    'procedural',
  )
}
for (const [id,profile] of Object.entries(harborCast)) add('character',id,{...humanoid,profile},['harbor','survival'],'assets/harbor.js')
for (let [k, v] of Object.entries(expressions))
  add('expression', k, { channels: v, rig: rig.id }, ['facial', 'emotion'], 'assets/performance.js')
for (let [k, v] of Object.entries(actions))
  add('action', k, { ...v, rig: rig.id }, [v.track], 'assets/actions.js')
for (let [k, v] of Object.entries(mouths))
  add('viseme', k, { shape: v, rig: rig.id }, ['speech'], 'assets/performance.js')
Object.assign(extra,harborArt)
const states = {
  smartphone: 'off on ringing calling notification active',
  door: 'closed opening open closing locked',
  desktop: 'off booting active warning error',
  traffic_light: 'red yellow green',
  siren: 'off on',
}
for (let k of [...Object.keys(art), ...Object.keys(extra)]) {
  let modes = (states[k] || 'default').split(' ')
  add(
    'prop',
    k,
    { states: modes, anchor: [0, 0], dimensions: [120, 120] },
    [art[k]?.cat || 'urban', ...modes, ...(k === 'smartphone' ? ['phone'] : [])],
    art[k] ? 'engine/source/objects.js' : harborArt[k] ? 'assets/harbor.js' : 'assets/urban.js',
  )
}
for (let [i, n] of [...locations.map((x) => x.name), ...Object.keys(sets)].entries()) {
  let k = slug(n)
  add(
    'environment',
    k,
    {
      index: i,
      layout: sets[k]?.split(' '),
      points: { left: [400, 850], center: [960, 850], right: [1520, 850] },
      regions: { sidewalk: [130, 760, 1790, 930] },
    },
    ['night', 'morning', 'city'],
    i < 25 ? 'engine/source/world.js' : 'assets/urban.js',
  )
}
for (let k of 'smoke dust fog rain wind clouds sparks electricity flash beam glow flicker particles footstep_dust splash reflection moving_shadow ambient speed_lines trail shake impact reaction tears sweat question exclamation'.split(
  ' ',
))
  add('effect', k, { seeded: true }, ['fx'], 'engine/draw.js')
for (let [
  i,
  k,
] of 'extreme_wide wide full medium medium_close closeup extreme_close shoulder two_shot group pov establishing low high tracking reveal reaction'
  .split(' ')
  .entries())
  add('camera', k, {
    zoom: [0.8, 1, 1.65, 2, 2.7, 3.4, 5, 2.1, 1.4, 1.12, 1.9, 0.92, 1.5, 1.45, 1.3, 1.15, 3][i],
  })
for (let k of 'cut fade_in fade_out crossfade wipe slide iris match_cut flash'.split(' '))
  add('transition', k)
export function validate(rows = all) {
  let check = new Ajv().compile(schema),
    seen = new Set()
  for (let x of rows) {
    if (
      !check(x) ||
      seen.has(x.id) ||
      !fs.existsSync(new URL('../' + x.source, import.meta.url)) ||
      (x.rig && x.rig !== rig.id) ||
      (x.type === 'character' &&
        (!x.attachments?.includes('hand.right') || !db['prop.' + (x.profile.equipment || 'coin')])) ||
      (x.type === 'expression' && x.channels?.length !== 10) ||
      (x.type === 'prop' && (!x.dimensions?.every((v) => v > 0) || x.anchor?.length !== 2)) ||
      x.layout?.some((k) => !db['prop.' + k]) ||
      (x.type === 'action' && !(x.duration > 0 && x.pose >= 0 && x.pose < 30))
    )
      throw Error('Invalid asset ' + x.id + ' ' + JSON.stringify(check.errors))
    seen.add(x.id)
  }
  if (rig.layers.indexOf('eyes') <= rig.layers.indexOf('skull')) throw Error('Invalid layer order')
  return rows.length
}
export function index() {
  validate()
  for (let t of new Set(['asset-index', ...all.map((x) => x.type)])) {
    let file = new URL('./registry/' + (t === 'asset-index' ? t : t + 's') + '.json', import.meta.url)
    let s = JSON.stringify(
      t === 'asset-index'
        ? all.map(({ id, name, type, tags, status }) => ({ id, name, type, tags, status }))
        : by(t),
      null,
      2,
    )
    if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== s) fs.writeFileSync(file, s)
  }
}
export function distance(a, b) {
  let d = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 0; i < a.length; i++) {
    let r = [i + 1]
    for (let j = 0; j < b.length; j++)
      r.push(Math.min(r[j] + 1, d[j + 1] + 1, d[j] + (a[i] !== b[j] ? 1 : 0)))
    d = r
  }
  return d.at(-1)
}
export function search(q, rows = all) {
  let words = q
    .toLowerCase()
    .replace(/\bphone\b/g, 'smartphone')
    .replace(/\bfrightened\b/g, 'scared')
    .replace(/\bjoyful\b/g, 'happy')
    .split(/\W+/)
    .filter(Boolean)
  return rows
    .map((x) => {
      let s = [x.id, x.name, ...x.tags].join(' ').toLowerCase()
      return [
        x,
        words.reduce(
          (n, w) =>
            n +
            (x.id.endsWith('.' + w)
              ? 6
              : s.includes(w)
                ? 3
                : s.split(/[ _.]/).some((v) => distance(w, v) < 2)
                  ? 1
                  : 0),
          0,
        ),
      ]
    })
    .filter((x) => x[1] || !q)
    .sort((a, b) => b[1] - a[1])
    .map((x) => x[0])
}

