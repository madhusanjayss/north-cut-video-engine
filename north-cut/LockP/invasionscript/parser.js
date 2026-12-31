import fs from 'node:fs'
import path from 'node:path'
export function fail(t, msg, code = 101) {
  throw SyntaxError('E' + code + ' ' + t.file + ':' + t.line + ':' + t.col + ' ' + msg)
}
export function lex(src, file = 'input') {
  if (src.length > 300000) throw Error('Source too large')
  let a = [],
    line = 1,
    col = 1
  for (const [v] of src.matchAll(
    /\/\/[^\n]*|\s+|"(?:[^"\\\n]|\\.)*"|\d+x\d+|-?\d+(?:\.\d+)?(?:ms|s|f|%)?|[A-Za-z_][\w.]*|->|./gu,
  )) {
    let t = { v, file, line, col }
    if (!/^(?:\s|\/\/)/.test(v)) {
      if (!/^[\w"{}:;=(),<\[\]-]/.test(v)) fail(t, 'Unexpected ' + v)
      a.push(t)
    }
    let parts = v.split('\n')
    line += parts.length - 1
    col = parts.length > 1 ? parts.at(-1).length + 1 : col + v.length
  }
  return a
}
export function parse(src, file) {
  let ts = lex(src, file),
    i = 0
  function block(depth = 0) {
    if (depth > 40) throw Error('Too deeply nested')
    let out = []
    while (i < ts.length) {
      let t = ts[i],
        args = []
      if (t.v === '}') {
        if (!depth) fail(t, 'Unexpected }')
        i++
        return out
      }
      while (i < ts.length && ![';', '{', '}'].includes(ts[i].v)) args.push(ts[i++].v)
      if (!args.length || !ts[i] || ts[i].v === '}') fail(t, 'Expected statement ending in ;')
      const body = ts[i++].v === '{' ? block(depth + 1) : null
      out.push({ ...t, args, body })
    }
    if (depth) fail(ts.at(-1), 'Expected }')
    return out
  }
  return block()
}
export function format(nodes, n = 0) {
  return nodes
    .map(
      (x) =>
        '  '.repeat(n) +
        x.args
          .map(
            (v, i, a) =>
              (!i || [',', ':', ')', ']'].includes(v) || ['(', '['].includes(a[i - 1]) ? '' : ' ') + v,
          )
          .join('') +
        (x.body ? ' {\n' + format(x.body, n + 1) + '  '.repeat(n) + '}\n' : ';\n'),
    )
    .join('')
}
export function load(file, root = path.dirname(fs.realpathSync(file)), seen = new Set()) {
  file = fs.realpathSync(file)
  if (!file.startsWith(root + path.sep) || !file.endsWith('.ivs') || seen.has(file) || seen.size >= 32)
    throw Error('Invalid, repeated or cyclic import ' + file)
  seen.add(file)
  return parse(fs.readFileSync(file, 'utf8'), file).flatMap((t) => {
    if (t.v !== 'import') return [t]
    if (t.args.length !== 2 || !t.args[1].startsWith('"') || t.body) fail(t, 'Expected import "file.ivs";')
    return load(path.resolve(path.dirname(file), JSON.parse(t.args[1])), root, seen)
  })
}
export function values(t, a, scope) {
  let out = []
  while (a.length) {
    let v = a.shift()
    if (v === '(' || v === '[') {
      let i = a.indexOf(v === '(' ? ')' : ']')
      if (i < 1) fail(t, 'Unclosed list or point')
      let b = a.splice(0, i)
      a.shift()
      if (b.length % 2 !== 1 || b.some((x, j) => j % 2 && x !== ',')) fail(t, 'Expected comma')
      let vs = values(
        t,
        b.filter((x) => x !== ','),
        scope,
      )
      if (v === '(' && (vs.length !== 2 || !vs.every(Number.isFinite))) fail(t, 'Expected numeric (x,y)')
      out.push(vs)
    } else
      out.push(
        Object.hasOwn(scope, v)
          ? scope[v]
          : v.startsWith('"')
            ? JSON.parse(v)
            : /^-?\d+(\.\d+)?$/.test(v)
              ? Number(v)
              : v === 'true'
                ? true
                : v === 'false'
                  ? false
                  : v,
      )
  }
  return out
}
