// Future opt-in silent image pipe. Never invoked by the validator or studio.
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { Resvg } from '@resvg/resvg-js'
import { still } from './draw.js'
export async function encode(ir, out) {
  if (!out?.endsWith('.mp4') || out.startsWith('-')) throw Error('Choose an unused .mp4 path')
  let { resolution, fps } = ir.project
  let ff = spawn(
    'ffmpeg',
    [
      '-n',
      '-f',
      'image2pipe',
      '-framerate',
      String(fps),
      '-c:v',
      'png',
      '-i',
      'pipe:0',
      '-an',
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      out,
    ],
    { stdio: ['pipe', 'ignore', 'inherit'] },
  )
  let done = once(ff, 'close')
  for (let [i, s] of ir.scenes.entries())
    for (let f = 0; f < s.frames; f++) {
      let png = new Resvg(still(ir, i, f), { fitTo: { mode: 'width', value: parseInt(resolution) } })
        .render()
        .asPng()
      if (!ff.stdin.write(png)) await once(ff.stdin, 'drain')
    }
  ff.stdin.end()
  if ((await done)[0]) throw Error('Encoder failed')
}
