#!/usr/bin/env node
import { all, db, by, index, search } from './assets/index.js'
import { load, format } from './invasionscript/parser.js'
import { compile } from './invasionscript/compiler.js'
import { framing } from './engine/composition.js'
import { sample } from './engine/runtime.js'
let [cmd, file, ...args] = process.argv.slice(2)
let opt = (k) => (args.includes('--' + k) ? args[args.indexOf('--' + k) + 1] : undefined)
let print = (x) => console.log(JSON.stringify(x))
try {
  index()
  if (cmd === 'assets' && file !== 'missing') {
    let type = opt('type'),
      character = opt('character'),
      c = character && (db[character] || db['character.' + character])
    if (file === 'validate') print({ validated: all.length })
    else {
      if (!['compatible', 'list', 'search'].includes(file))
        throw Error('Expected list, search, compatible, validate or missing')
      if (file === 'compatible' && c?.type !== 'character') throw Error('Use --character pip')
      let q = file === 'search' ? args[0] || '' : ''
      let rows = search(q, type ? by(type) : all).filter(
        (x) =>
          (!opt('status') || x.status === opt('status')) &&
          (!opt('rig') || x.rig === opt('rig')) &&
          (file !== 'compatible' || (x.rig === c.rig && x.type !== 'character')),
      )
      print({
        query: q,
        total: rows.length,
        results: rows
          .slice(0, +(opt('limit') ?? (q ? 12 : rows.length)))
          .map((x) => ({ id: x.id, name: x.name, status: x.status })),
        note: 'Ranked suggestions only. Verify exact ID and inspect prototypes.',
      })
    }
  } else {
    if (cmd === 'assets') file = args[0]
    let ast = load(file),
      ir = compile(ast)
    switch (cmd) {
      case 'format':
        process.stdout.write(format(ast))
        break
      case 'compile':
        print(ir)
        break
      case 'inspect':
        print(ir.scenes.map((s) => ({ name: s.name, framing: framing(s.final), final: s.final })))
        break
      case 'timeline':
        print(ir.scenes.map((s) => ({ name: s.name, frames: s.frames, events: s.events })))
        break
      case 'check':
      case 'lint':
      case 'assets':
        if (cmd === 'lint')
          for (let s of ir.scenes)
            for (let [k, c] of Object.entries(s.initial.objects)) {
              let [x, y] = c.position
              if (x < 0 || x > 1920 || y > 1080 || y < 500 * c.scale)
                ir.warnings.push(s.name + ' check framing of ' + k)
            }
        print({
          ok: true,
          scenes: ir.scenes.length,
          frames: ir.scenes.reduce((a, s) => a + s.frames, 0),
          warnings: ir.warnings,
        })
        break
      case 'render':
        if (!args.includes('--confirm-export')) throw Error('Explicit export confirmation required')
        await (await import('./engine/export.js')).encode(ir, args[0])
        break
      default:
        throw Error('Choose check, lint, format, inspect, compile, timeline or assets')
    }
  }
} catch (e) {
  console.error(e.message)
  process.exitCode = 1
}
