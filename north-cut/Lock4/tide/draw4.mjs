import {direct} from './direct.mjs';import {draw,names,hand} from './rig.mjs'
import {
  g,
  box as b,
  dot as d,
  path as p,
  txt as T,
  many as m,
  svg,
} from '../engine/source/art.js'
import { grade, caption, amber as Y } from '../engine/field.js'
import { actor } from '../engine/source/art.js'
import { db } from '../assets/index.js'
import { face } from '../engine/player.js'
import { expressions as E, actions as A } from '../assets/index.js'
import { harborArt as H } from '../assets/harbor.js'
import { Resvg } from '@resvg/resvg-js'
import { once } from 'node:events'
import fs from 'node:fs'
let rows = JSON.parse(fs.readFileSync('performance.json', 'utf8')),
  sin = Math.sin,
  W = '#fff4da',
  D = '#122131',
  M = '#485e6a',
  R = '#ec6849',
  B = '#72c4cc',
  K = 'lock_keeper',
  N = 'nell',
  J = 'june',
  Q = 'kit'
const line = (x, y, X, Z, c = D, w = 4) =>
  p('M' + x + ' ' + y + 'L' + X + ' ' + Z, 'none', w, c)
function frame(r, i, t) {
  let a = t - r.begin,
    u = a / (r.end - r.begin),
    k = r.key,
    first = !i || rows[i - 1].chapter != r.chapter,
    cut = u > 0.54 && r.end - r.begin > 4.4,
    day =
      i < 7
        ? 60
        : i < 33
          ? 1
          : i < 54
            ? 4
            : i < 71
              ? 6
              : i < 76
                ? 14
                : i < 80
                  ? 18
                  : i < 103
                    ? 23
                    : i < 111
                      ? 24
                      : i < 112
                        ? 30
                        : i < 118
                          ? 38
                          : i < 119
                            ? 38
                            : i < 124
                              ? 59
                              : 60
  let who =
    /^Kit|boy/i.test(r.text) && i > 35
      ? Q
      : /^Nell|orange coat|woman/i.test(r.text)
        ? N
        : /^June|mother|she says/i.test(r.text)
          ? J
          : K
  const ease = (x) => {
    x = Math.max(0, Math.min(1, x))
    return x * x * (3 - 2 * x)
  }
  let span = r.end - r.begin,
    phase = t - r.start,
    pivot = r.start + (r.end - r.start) * [0.47, 0.62, 0.38, 0.56, 0.51][i % 5]
  let cue =
    r.words
      .filter(
        (w, j) =>
          j &&
          /[.?!,]$/.test(r.words[j - 1][0]) &&
          w[1] > r.start + 1.3 &&
          w[1] < r.end - 1.1,
      )
      .sort(
        (x, y) => Math.abs(x[1] - pivot) - Math.abs(y[1] - pivot),
      )[0]?.[1] ?? pivot
  cut = t >= cue && span > 3.55
  let v = ease((t - cue) / (r.end - cue)),
    beat = ease((t - cue + 0.15) / 0.37),
    active = r.words.find((w) => w[1] <= t && w[2] > t),
    shout = [
      2, 14, 15, 19, 21, 22, 23, 41, 80, 81, 84, 86, 107, 114, 119, 122, 125,
    ].includes(i)
  who =
    {
      21: N,
      24: N,
      25: N,
      32: N,
      42: N,
      46: Q,
      49: Q,
      53: Q,
      61: Q,
      65: Q,
      75: N,
      78: Q,
      82: Q,
      84: Q,
      85: J,
      87: J,
      88: J,
      92: N,
      94: J,
      95: 'surveyor',
      96: N,
      101: J,
      108: J,
      111: Q,
      128: Q,
      135: N,
      136: Q,
      138: J,
      140: K,
    }[i] || who
  let person = (
    name,
    x,
    y,
    z,
    act = 'idle',
    e = 'worried',
    flip = false,
    held = '',
  ) => {
return draw(name,x,y,z,act,e,flip,held,t,{head:4*sin(a),e,look:2})}
  let glow = (x, y, z) => d(x, y, z, 'url(#lamp)', 0),
    tag = (x, y, text, w = 250) =>
      b(x - w / 2, y - 28, w, 44, D, 6, 1) + T(x, y + 3, text, 25, Y, w - 16)
let zed=(x,y,z,j)=>draw(names[j%24],x,y,z*.46,'walk','',false,'',t+j,{dead:true,tilt:11+j%19})
  let sea = (y) =>
    b(-150, y, 1300, 640, '#205266', 0, 0) +
    m(46, (j) =>
      b(
        ((j * 271 + t * 17) % 1200) - 140,
        y + 6 + ((j * 37) % 242),
        25 + (j % 5) * 10,
        3,
        j % 4 ? '#417989' : '#89acb4',
        1,
        0,
      ),
    )
  let storm = i >= 80 && i < 111,
    dawn = i >= 137 || (i >= 25 && i <= 32) || (i >= 54 && i <= 68),
    dusk = (i >= 33 && i < 54) || (i >= 111 && i < 121),
    wind = a * (storm ? 15 : 4)
  let wash = (id, c1, c2) =>
    '<defs><linearGradient id="' +
    id +
    '" x2="0%" y2="100%"><stop stop-color="' +
    c1 +
    '"/><stop offset="1" stop-color="' +
    c2 +
    '"/></linearGradient></defs>'
  let back =
    wash(
      'air',
      storm ? '#091327' : dawn ? '#416782' : dusk ? '#382f52' : '#050e22',
      storm ? '#607c83' : dawn ? '#ffcf8f' : dusk ? '#e48164' : '#405f78',
    ) + b(-150, -50, 1280, 420, 'url(#air)', 0, 0)
  let sun = 180 + ((i * 261) % 620),
    sy = dawn || dusk ? 201 : 104
  back +=
    glow(sun, sy, 153) + d(sun, sy, 33, dawn || dusk ? '#ffdfab' : '#d8e8e9', 0)
  back += m(14, (j) =>
    d(
      ((j * 391 + wind) % 1380) - 220,
      54 + ((j * 57) % 148),
      74 + ((j * 29) % 117),
      storm ? '#152238ab' : '#d2e5eb22',
      0,
      9 + (j % 4) * 4,
    ),
  )
  let banks = m(27, (j) =>
    g(
      j * 49 - 158 + wind * 0.18,
      171 + ((j * 131 + day * 11) % 112),
      b(0, 0, 52, 180, '#1e303f', 1, 1) +
        b(12, -14, 19, 15, '#1e303f', 0, 0) +
        m(8, (l) =>
          b(
            7 + (l % 4) * 11,
            12 + Math.floor(l / 4) * 15,
            5,
            8,
            (l + j + i) % 7 ? '#334853' : '#e8b774',
            0,
            0,
          ),
        ),
    ),
  )
  let crane = g(
    0,
    0,
    p('M-16 0L-10 -155H10L16 0Z', M) +
      m(5, (j) => p('M-10 ' + -32 * j + 'l20 -30h-20l20 30', 'none', 3, D)) +
      p('M-63 -150H147V-136H-63Z', '#a57739') +
      p('M-62 -150L0 -186L128 -150M0 -186V-150M115 -136V-64', 'none', 3) +
      b(107, -65, 16, 12, Y) +
      d(0, -186, 4, R),
  )
  let cliff =
    p(
      'M-150 232L60 189L132 208L279 173L340 223L652 241L793 198L950 225L1160 126V355H-150Z',
      '#283d49',
      0,
    ) +
    m(60, (j) =>
      g(
        j * 21 - 130,
        227 + ((j * 37) % 63),
        p('M-13 20L0 -41L13 20Z', '#1d3338', 0),
      ),
    )
  let beacon = g(
    795,
    292,
    p('M-27 0L-13 -134H13L27 0Z', W) +
      b(-18, -129, 36, 24, R) +
      b(-19, -153, 38, 24, Y) +
      p('M-27 -153L0 -176L27 -153Z', D) +
      glow(0, -141, 70) +
      g(0, -141, p('M0 0L-910 -45V45Z', '#ffefac22', 0), 1, 7 * sin(t * 0.94)),
  )
  let sky =
    back +
    ([0, 2].includes(i % 4)
      ? banks + g(157, 316, crane, 0.95) + g(877, 316, crane, 0.69)
      : i % 4 == 1
        ? cliff + beacon
        : p('M-150 284Q315 162 568 268T1200 219V345H-150Z', '#2a404b', 0) +
          beacon) +
    sea(315) +
    m(18, (j) =>
      b(
        sun - 46 + 33 * sin(t + j),
        321 + j * 10,
        26 + 32 * sin(j) ** 2,
        3,
        '#ffdb9644',
        1,
        0,
      ),
    )
  let warehouse =
    b(-120, -120, 1270, 800, '#324050') +
    m(8, (j) =>
      g(
        j * 153 - 88,
        0,
        b(0, 0, 142, 433, '#283646') +
          m(3, (l) =>
            g(
              0,
              112 + l * 120,
              b(6, 0, 135, 10, M) +
                m(
                  3,
                  (k) =>
                    b(
                      10 + k * 42,
                      -60 + k * 7,
                      39,
                      59 - k * 7,
                      ['#755640', '#826b51', '#435e5c'][k],
                    ) + b(18 + k * 42, -50 + k * 7, 21, 11, '#d4c7ab', 0, 0),
                ),
            ),
          ),
      ),
    ) +
    b(-100, 421, 1200, 240, '#24313a') +
    m(3, (j) =>
      g(
        129 + j * 337,
        82,
        line(0, -110, 0, 0) +
          d(0, 2, 24, Y, 2, 8) +
          p('M-39 0L-17 -23H17L39 0Z', M) +
          glow(0, 22, 178),
      ),
    )
  let shaft =
    b(-120, -130, 1280, 800, '#0c1924') +
    m(6, (j) =>
      g(
        0,
        j * 92,
        b(-111, 0, 1300, 57, j % 2 ? '#263948' : '#384e59', 21) +
          b(-110, 11, 1300, 7, '#64808e', 3, 0) +
          m(4, (l) => b(l * 307 + 61, 0, 27, 57, M, 3)),
      ),
    ) +
    b(-120, 433, 1320, 199, '#192738') +
    glow(360, 169, 230)
  let radar = g(
    0,
    0,
    b(-122, -119, 244, 238, D, 17) +
      m(4, (j) => d(0, 0, 24 + j * 24, 'none', 2)) +
      line(-100, 0, 100, 0, M) +
      line(0, -100, 0, 100, M) +
      g(
        0,
        0,
        p('M0 0L-24 -89L0 -96Z', '#60deac77', 0) +
          line(0, 0, 0, -96, '#6de2b1'),
        1,
        t * 55,
      ) +
      d(53, -29, 4, '#68e7bc', 0),
  )
  let roomWall =
    b(-150, -70, 1290, 680, '#23313f') +
    m(12, (j) => b(j * 102 - 96, 0, 99, 520, '#304452', 0, 2)) +
    b(20, 68, 293, 245, '#a69471', 4) +
    m(6, (j) =>
      g(
        66 + (j % 3) * 96,
        135 + Math.floor(j / 3) * 106,
        b(-35, -43, 70, 86, '#e5d6b2') +
          d(0, -36, 4, R) +
          m(5, (h) => line(-23, -17 + h * 10, 21, -17 + h * 10, M, 1)),
        1,
        13 * sin(j),
      ),
    ) +
    g(754, 190, radar) +
    glow(227, 121, 222)
  let rail =
    m(16, (j) => b(j * 82 - 120, 300, 7, 126, M)) +
    b(-145, 300, 1270, 10, M) +
    b(-145, 419, 1270, 240, M) +
    m(38, (j) =>
      g(j * 34 - 144, 424, p('M0 0h16l-12 18h-16Z', j % 2 ? Y : D, 0)),
    )
  let tower = g(
    150,
    0,
    b(28, 210, 230, 230, M) +
      b(0, 124, 284, 131, '#71858c') +
      m(4, (j) => b(12 + j * 66, 136, 59, 86, j == 1 ? Y : 'url(#glass)')) +
      b(-12, 107, 308, 18, D) +
      line(61, 107, 61, 37) +
      d(61, 36, 7, R) +
      glow(61, 36, 42) +
      T(143, 246, 'NORTH CUT', 20, W) +
      b(73, 273, 105, 160, D) +
      g(125, 355, H.tide_wheel),
  )
  let boat = g(
    i === 141 ? 480 + 212 * sin(t) : i >= 129 ? 180 + 600 * u : 420 + 100 * u,
    367 + 9 * sin(t * 3),
    line(36, -100, 36, -278, D, 8) +
      p('M37 -276l73 25h-73Z', R) +
      b(-137, -148, 260, 112, W, 6) +
      m(4, (j) => b(-125 + j * 59, -137, 52, 68, 'url(#glass)')) +
      ((i < 46 && i >= 34) || i === 113 ? zed(-42, -70, 0.55, 1) : '') +
      b(-152, -163, 291, 16, R) +
      p('M-231 -57H137L235 -88L185 0H-189Z', W) +
      p('M-201 -16H193L185 0H-189Z', R) +
      d(108, -43, 22, R) +
      d(108, -43, 12, W) +
      T(-62, -22, i == 12 || i == 13 ? 'FERRY  04' : 'MINNOW', 22, D) +
      (i >= 34 && i <= 45
        ? m(10, (j) =>
            person(
              j == 9 ? Q : [K, N, 'surveyor', J][j % 4],
              j * 29 - 130,
              -163,
              0.27,
              j == 9 ? 'wave' : 'idle',
            ),
          )
        : '') +
      (i >= 130 ? g(85, -208, H.tide_bell, 0.63, 23 * sin(t * 4)) : '') +
      (i == 12 || i == 13
        ? b(-206, -246, 383, 85, W) +
          m(8, (j) => b(-198 + 46 * j, -235, 40, 52, D))
        : ''),
    i == 12 || i == 13 ? 1.42 : 1,
    5 * sin(t * 3),
  )
  let s = sky,
    focus = 480,
    fy = 260
  let cabin =
    sky +
    m(5, (j) => b(j * 309 - 145, -100, 22, 437, M)) +
    b(-140, 328, 1280, 390, '#29394b') +
    b(-140, 306, 1280, 26, '#82624d') +
    b(-140, 435, 1280, 270, '#57453b') +
    glow(250, 123, 270)
  if ([59, 66, 85, 87, 88, 94, 101, 108].includes(i)) cabin = warehouse
  else if ([5, 29, 56, 67, 73, 83, 93, 98, 115, 121].includes(i)) cabin = shaft
  else if (i % 3 === 0 || i === 82) cabin = roomWall
  let note = {
    35: ['11', cut ? '10' : ''],
    48: ['FOOD LEFT', cut ? '9 DAYS' : '60 DAYS'],
    60: ['Send back empty.', 'Still packing.'],
    64: ['12 of us. Can’t leave.', 'How many on your side?'],
    74: ['If you hear this underwater,', 'open the door.'],
  }[i]
  let unused = who === Q ? 340 : 390
  let prop = (key, x = 640, y = 253, z = 2.55, rot = 0) =>
    g(x, y, H[key], z, rot)
  switch (k) {
    case 'day':
    case 'wide':
      s +=
        tower +
        rail +
        person(i == 69 ? N : K, 563, 419, 0.79, 'point') +
        (i == 137
          ? m(7, (j) =>
              person(
                [N, Q, J, 'surveyor'][j % 4],
                640 + j * 43,
                421,
                0.55,
                'wave',
                'happy',
              ),
            )
          : '')
      focus = 328
      
      break
    case 'runner':
    case 'ladder':
      s +=
        rail +
        g(
          755,
          90,
          b(-40, 0, 9, 330, Y) +
            b(36, 0, 9, 330, Y) +
            m(10, (j) => b(-40, j * 33, 85, 7, Y)),
        ) +
        (i == 136 ? person(J, 755, 418, 1.15, 'wave', 'relieved', true) : '') +
        (i == 114
          ? zed(725, 343, 1.65, 3)
          : person(
              i == 136 ? Q : N,
              k == 'runner' ? 175 + 488 * u : 750,
              k == 'runner' ? 418 : 536 - 190 * u,
              1.16,
              k == 'runner' ? 'run' : 'walk',
              'scared',
            ))
      focus = k == 'runner' ? 175 + 488 * u : 750
      break
    case 'boat':
    case 'scope':
      s +=
        (i == 141 ? m(15, (j) => zed(j * 75, 391, 0.87, j)) : '') +
        boat +
        (i == 41 ? prop('mail_trolley', 275, 188 + 65 * sin(t * 2), 1.1) : '')
      if (k == 'scope') s += d(480, 244, 530, 'none', 600)
      break
    case 'crowd':
      s += i == 133 ? boat : tower
      s += m(35, (j) =>
        zed(
          ((j * 113 + a * 36) % 1200) - 120,
          344 + Math.floor(j / 12) * 80 + (i == 133 ? u * 141 : 0),
          0.88 + Math.floor(j / 12) * 0.61,
          j,
        ),
      )
      if (i == 133) s += sea(417)
      break
    case 'gate':
      s +=
        m(2, (j) =>
          g(
            -80 + 560 * j + (j ? 1 : -1) * u * (i == 45 ? 189 : 50),
            169,
            b(0, 0, 560, 320, M) +
              m(7, (l) => b(9 + l * 79, 11, 65, 212, '#293c49')) +
              b(0, 106, 560, 37, '#806048') +
              g(j ? 74 : 486, 125, H.tide_wheel, 1.45, u * 110),
          ),
        ) + sea(387)
      break
    case 'map':
      s =
        b(-145, -110, 1290, 820, '#e4d3ac') +
        m(
          24,
          (j) =>
            line(j * 55 - 140, -90, j * 55 - 140, 656, '#d2c09a', 1) +
            line(-150, j * 55 - 90, 1130, j * 55 - 90, '#d2c09a', 1),
        ) +
        p(
          'M-135 450L325 143L614 181L1050 -70V162L678 388L375 338L-135 660Z',
          '#55919e',
        ) +
        g(360, 209, b(0, 0, 234, 111, M, 8) + T(117, 69, 'LOCK', 32, W)) +
        T(203, 128, i < 50 ? 'CITY' : 'CANTEEN', 32) +
        T(748, 406, 'SEA GATE', 27) +
        m(Math.round(u * 24), (j) =>
          d(227 + j * 10, 156 + j * (i >= 76 ? 7 : 4), 5, R, 1),
        ) +
        d(227 + u * 240, 156 + u * (i >= 76 ? 168 : 96), 11, Y)
      if (i >= 76)
        s += line(222, 171, 453, 368, D, 6) + tag(281, 380, 'SERVICE TUNNEL')
      break
    case 'wire':
    case 'rope':
      s += tower + line(-120, 106, 1120, 173, D, 6)
      if (i == 6 || i == 121)
        s +=
          b(390, 104, 170, 77, M) +
          line(400, 130, 458, 140, R, 10) +
          line(493, 153, 549, 138, R, 10)
      else if (i == 130) s += boat
      else
        s += prop(
          'mail_trolley',
          790 - 620 * u,
          244 - 33 * u,
          2.03,
          8 * sin(t * 3),
        )
      focus = 790 - 620 * u
      break

    case 'sign':
      s =
        cabin +
        g(
          480,
          251,
          b(-307, -146, 614, 292, '#f9ebc5', 4) +
            b(-61, -163, 122, 37, '#d6ba87', 2, 0) +
            T(0, -21, note[0], i == 35 ? 88 : 43, '#214978', 553) +
            T(0, 79, note[1], i == 35 ? 85 : 48, '#214978', 553) +
            (i == 35 && cut ? line(-80, -74, 70, -31, R, 9) : ''),
          1,
          -4,
        )
      break
    case 'door':
    case 'tunnel':
    case 'gauge':
    case 'depth':
      s =
        b(-145, -100, 1300, 815, '#182d39') +
        m(6, (j) =>
          b(
            -120 + j * 82,
            -54 + j * 51,
            1180 - j * 164,
            676 - j * 102,
            j == 5 ? D : '#364c58',
            24,
            7,
          ),
        ) +
        g(
          480,
          249,
          d(0, 0, 179, M, 9) +
            m(12, (j) => g(0, 0, d(0, 154, 8, D), 1, 30 * j)) +
            d(0, 0, 125, D) +
            (i === 135
              ? person('surveyor', 0, 121, 0.89, 'wave', 'relieved') +
                glow(17, -21, 230)
              : g(0, 0, H.tide_wheel, 1.86, u * 125)),
        ) +
        prop('flood_meter', 752, 243, 3)
      if (k == 'depth' || k == 'gauge')
        s += sea(186 + (i >= 118 ? u : 1 - u) * 231)
      else
        s += person(
          i == 135 ? N : J,
          249 + 113 * u,
          467,
          1.24,
          'walk',
          i === 135 ? 'relieved' : 'worried',
        )
      focus = 609
      break
    case 'face':
    case 'room':
    case 'pair':
      s =
        cabin +
        person(
          who,
          k == 'face' ? 472 : 320,
          k == 'face' ? 681 : 444,
          k == 'face' ? 2.13 : 1.37,
          cut ? 'talk' : 'look_around',
          i >= 135 ? 'amused' : cut ? 'surprised' : 'worried',
        )
      if (k != 'face' && i != 11)
        s += person(
          who == K ? (i < 15 ? K : i == 82 ? Q : N) : K,
          641,
          445,
          1.3,
          'explain',
          i >= 135 ? 'happy' : 'focused',
          true,
        )
      s +=
        b(-140, 404, 1280, 260, '#87614b') + prop('lock_radio', 771, 372, 1.27)
      focus = k == 'face' ? 475 : 634
      break
    default:
      s =
        cabin +
        person(
          i == 56 ? Q : who,
          287,
          455,
          1.31,
          'point',
          cut ? 'shocked' : 'focused',
        ) +
        b(-140, 385, 1270, 288, '#94705a')
      focus = 547
      if (k == 'bell' || i == 73) {
        s +=
          line(640, -49, 640, 145, M, 11) +
          prop('tide_bell', 640, 237, 3.05, 27 * sin(t * 5)) +
          m(3, (j) =>
            d(
              640,
              305,
              108 + ((t * 125 + j * 41) % 124),
              'none',
              2,
              32 + ((t * 41 + j * 14) % 41),
            ),
          )
      } else if (k == 'box' || k == 'tank') {
        s +=
          b(452, 163, 353, 223, '#946742', 8) +
          m(3, (j) => b(465, 174 + j * 72, 326, 55, '#ba925e')) +
          tag(
            630,
            279,
            {
              20: 'TOOLS',
              28: 'WATER',
              47: '112 MEALS',
              59: 'ONIONS',
              71: 'DAY  60  +',
            }[i] || 'SUPPLIES',
          )
      } else if (k == 'lever')
        s +=
          b(516, 324, 254, 72, M) +
          g(
            635,
            333,
            line(0, 0, 0, -188, M, 22) + d(0, -192, 31, R),
            1,
            30 - 60 * u,
          )
      else if (k == 'battery')
        s +=
          b(477, 181, 322, 143, M, 12) +
          b(799, 222, 21, 61, M) +
          b(489, 193, 34 + 246 * (1 - u), 119, u > 0.68 ? R : B, 5)
      else
        s += prop(
          k == 'radio' ? 'lock_radio' : 'square_key',
          632,
          261,
          2.87,
          k == 'key' ? u * 90 : 0,
        )
  }
  if (i >= 80 && i < 82)
    s += m(78, (j) =>
      g(
        ((j * 137 - t * 82) % 1180) + (t * 82 > j * 137 ? 1050 : 0),
        ((j * 151 + t * 402) % 610) - 44,
        line(0, 0, -9, 29, '#a8bfd4', 1),
      ),
    )
  let lunch = g(
    0,
    0,
    p('M-43 3L24 -22L43 3Z', W) +
      b(-43, 4, 86, 6, '#80ae54') +
      b(-43, 11, 86, 9, Y),
  )
  let tools = g(
    0,
    0,
    b(-21, -46, 42, 30, 'none', 6, 6) +
      b(-60, -30, 120, 65, '#c43c34', 8) +
      b(-61, -29, 122, 23, R, 6) +
      b(-9, -14, 18, 18, Y),
  )
  if (i == 3) s += m(19, (j) => zed(j * 54, 419, 0.91, j))
  if (i == 15 || i == 19)
    s += g(
      218 + 488 * u + (i == 19 ? 210 * u * u : 0),
      280 - (i == 19 ? 141 * sin(u * 3) : 0),
      tools,
      0.77,
      i == 19 ? 240 * u : 0,
    )
  if (i == 20)
    s =
      cabin +
      b(0, 355, 960, 350, M) +
      g(390, 301, tools, 2.1) +
      g(655, 323, lunch, 1.5) +
      m(13, (j) =>
        prop('square_key', 180 + j * 46, 380 + 24 * sin(j * 8), 0.49, j * 51),
      )
  if ([24, 138, 42].includes(i)) s += g(438, 382, lunch, 1.2)
  if (i == 41 || i == 42)
    s += g(
      i == 41 ? 276 : 590,
      i == 41 ? 174 + 65 * sin(t * 2) : 320,
      d(0, 0, 37, B, 3, 19) +
        p('M-34 0L-58 -23V20Z', B) +
        d(18, -6, 10, W) +
        d(21, -6, 4, D),
      1.12,
      18 * sin(t * 7),
    )
  if (i == 1 || i == 22 || i == 117)
    s +=
      m(11, (j) => b(10 + j * 36, 119 + j * 30, 76, 24, M)) +
      (i == 22 ? person(N, 285, 460, 0.87, 'raise_hand', 'scared') : '')
  if (i == 44 || i == 31)
    s +=
      line(260, 209, 464, 209, W, 8) +
      line(
        492,
        209 + 119 * (1 - Math.min(1, u * 1.4)),
        698,
        209 + 119 * (1 - Math.min(1, u * 1.4)),
        W,
        8,
      )
  if (i == 81 || i == 102)
    s += prop('mail_trolley', 498, 190 + 405 * u, 1.32, u * 150)
  if (i == 135 || i == 105 || i == 110)
    s += prop('work_lamp', 390, 301, 1.12) + glow(390, 301, 166)
  if (i == 34)
    s += g(480 + 100 * u, 131, b(-65, -63, 130, 80, W) + T(0, -2, '11', 57))
  if (i == 40 || i == 43) s += g(183, 173, boat, 0.62)
  if (i == 127 || i == 131)
    s += m(10, (j) => zed(j * 98 + u * 65, 438, 0.83, j))
  if (i == 126) s += prop('tide_bell', 451, 260, 0.95, 45 * sin(t * 4))
  if (i == 97 || i == 99)
    s += line(39, 249, 852, 249, W, 5) + prop('tide_bell', 761, 266, 1.5)
  let info = {
    1: '16 FT BELOW',
    9: '4 MILLION',
    16: '6 FT GAP',
    17: '4 SEC DOWN   /   12 UP',
    18: '8 SECONDS',
    27: '6 × 20 = 120 MEALS',
    28: '600 L   /   5 L A DAY',
    31: '9 MINUTES',
    38: 'GATE  •  6 MIN',
    39: 'DRIFT  •  4 MIN',
    47: '112 ÷ 12',
    70: '80 TRIPS',
    104: '36 DAYS TO LOW TIDE',
    125: '83 ON THE LANDING',
    132: Math.ceil(3 * u) * 30 + ' YARDS',
    134: '0 FT',
    137: '24 SURVIVORS',
  }[i]
  if (info && cut) s += tag(478, 376, info, 320)

  let dial = (value, label, read) =>
    g(
      480,
      238,
      d(0, 0, 193, D, 8) +
        d(0, 0, 176, '#243b47', 5) +
        m(41, (j) =>
          g(
            0,
            0,
            line(
              0,
              -157,
              0,
              j % 5 ? -147 : -132,
              j > 32 ? R : W,
              j % 5 ? 2 : 5,
            ),
            1,
            -121 + j * 6,
          ),
        ) +
        T(0, -73, label, 22, W, 204) +
        g(0, 0, p('M-7 12L0 -139L7 12Z', R), 1, -120 + value * 240) +
        d(0, 0, 15, Y) +
        tag(0, 93, read, 178),
    )
  let windowWall = sky + rail
  let noteCard =
    b(-52, -36, 104, 72, '#f6e5c3') +
    m(4, (j) => line(-41, -19 + j * 12, 35, -19 + j * 12, M, 2))
  let speaker = who
  let closeShot = (name, held = '', rev = false) =>
    (name === J
      ? warehouse
      : name === 'surveyor'
        ? shaft
        : rev
          ? roomWall
          : cabin) +
    person(
      name,
      rev ? 589 : 374,
      name === Q ? 563 : 550,
      name === Q ? 2.13 : 1.79,
      'idle',
      'listening',
      rev,
      held,
    ) +
    b(-140, 403, 1280, 201, '#433630') +
    g(rev ? 162 : 797, 365, H.lock_radio, 1.39)
  let engine =
    shaft +
    g(
      476,
      238,
      d(0, 0, 193, '#26343b') +
        m(12, (j) => g(0, 0, d(0, 174, 8, M), 1, j * 30)) +
        g(0, 0, H.tide_wheel, 3.13, 140 * v),
    )
  let landing =
    sky +
    g(0, 0, tower) +
    m(13, (j) => b(341 + j * 45, 211 + j * 23, 68, 24, M, 3)) +
    line(338, 131, 929, 434, M, 9) +
    sea(396)
  let deck = sky + rail
  let stack =
    warehouse +
    g(
      480,
      314,
      m(6, (j) =>
        g(
          (j % 3) * 166 - 247,
          -Math.floor(j / 3) * 114,
          b(0, 0, 162, 112, '#a57a4d') +
            b(64, 0, 33, 112, '#d7b483') +
            tag(81, 62, '20', 67),
        ),
      ),
    )
  let shot = (image, x = 480, y = 251) => {
    s = image
    focus = x
    fy = y
  }
  let close = (n, hold = '', rev = false) =>
    shot(closeShot(n, hold, rev), rev ? 585 : 375, 204)
  if (k === 'face')
    close(
      who,
      [61, 78].includes(i) ? noteCard : i == 84 ? H.lock_radio : '',
      i % 2,
    )
  if ([1, 117, 119, 120].includes(i) && cut)
    shot(
      landing +
        m(i === 1 ? 0 : i == 119 ? 1 : 16, (j) =>
          zed(495 + j * 29, 504 - v * 93 + 16 * sin(j), 1.18, j),
        ) +
        sea(395),
      665,
      339,
    )
  if ([0, 122, 127, 131].includes(i) && !cut)
    shot(
      (i >= 127 ? sky : shaft) +
        line(487, 0, 487, 165, Y, 8) +
        g(487, 248, H.tide_bell, 3.14, 22 * sin(5 * t)) +
        (i < 127 ? sea(336 + 14 * sin(t)) : ''),
      487,
      224,
    )
  if (i === 6 || i === 121)
    shot(
      shaft +
        b(243, 78, 480, 320, D, 18) +
        b(258, 92, 448, 291, M, 13) +
        m(4, (j) =>
          d(280 + (j % 2) * 404, 111 + Math.floor(j / 2) * 253, 9, D),
        ) +
        line(285, 240, 438, 222, R, 23) +
        line(439, 222, 457, 220, Y, 10) +
        line(510, 263, 666, 229, R, 23) +
        line(491, 267, 512, 263, Y, 10) +
        tag(480, 349, 'ALARM   /   OFFLINE', 273),
    )
  if (
    (i === 11 && cut) ||
    (i === 84 && cut) ||
    (i === 83 && cut) ||
    (i === 139 && cut)
  )
    shot(
      roomWall +
        b(-100, 330, 1210, 240, '#694e40') +
        g(486, 249, H.lock_radio, 3.15) +
        g(
          692 + v * 64,
          245 + v * 66,
          line(0, 0, 0, 95, W, 8) + b(-12, -66, 24, 80, R, 6),
          1,
          17 + v * (i == 84 ? 72 : 0),
        ) +
        m(12, (j) =>
          b(
            346 + j * 14,
            247,
            8,
            5 + (i == 84 ? 0 : 38 * Math.abs(sin(j + t * 14))),
            Y,
            2,
            0,
          ),
        ),
    )
  if (i === 13 && cut)
    shot(
      s +
        m(5, (j) =>
          g(
            80 + j * 145,
            411,
            b(-25, -108, 50, 239, '#644c3b') + b(-27, -97, 54, 22, Y),
            1,
            19 * v,
          ),
        ) +
        m(22, (j) =>
          d(
            202 + j * 23,
            399 - 130 * sin(Math.PI * v) * (1 + sin(j)) * 0.62,
            5,
            B,
            0,
          ),
        ),
      367,
      333,
    )
  if (i === 21)
    shot(
      sky +
        b(-100, 401, 546, 210, M) +
        b(650, 401, 450, 210, M) +
        person(
          N,
          220 + 430 * u,
          396 -
            117 * sin(Math.PI * ease((u - 0.27) * 1.6)) +
            155 * ease((u - 0.82) * 6),
          1.1,
          u < 0.4 ? 'run' : 'wave',
          'scared',
        ) +
        sea(477),
      453 + 173 * u,
      336,
    )
  if (i === 22)
    shot(
      sky +
        b(477, 195, 641, 238, M) +
        d(498, 305, 93, D) +
        d(498, 305, 55, M) +
        person(N, 415, 503, 1.06, 'wave', 'panicked') +
        sea(411 + 8 * sin(t * 4)),
      445,
      292,
    )
  if (i === 27 || i === 47)
    shot(stack + tag(479, 117, i === 27 ? '6 CASES' : '112 LEFT'))
  if (i === 28)
    shot(
      shaft +
        b(213, 54, 532, 387, '#849ba1', 55) +
        b(263, 88, 431, 318, D, 20) +
        b(274, 111 + 53 * u, 409, 275 - 53 * u, '#46a1ba', 15) +
        m(12, (j) => line(289, 115 + 22 * j, 333, 115 + 22 * j, W)) +
        tag(490, 245, '600 LITRES'),
    )
  if ([29, 38, 44, 67, 93, 104, 134].includes(i) && cut)
    shot(
      shaft +
        dial(
          i == 38 || i == 44 ? v : 1 - v,
          i == 29 ? 'BATTERY' : i == 67 ? 'CELLAR' : 'PRESSURE',
          i == 38 || i == 44
            ? 'RISING'
            : i == 134 || i == 93
              ? Math.round(21 * (1 - v)) + ' PSI'
              : i == 104
                ? 'LOCKED'
                : i == 29
                  ? 'LOW'
                  : 'FLOOD',
        ),
    )
  if ([30, 45, 115].includes(i) && cut) shot(engine)
  if (i == 40 || i == 43)
    shot(
      sky +
        g(95, 117, boat, 0.77) +
        line(166, 62, 820, 62, M, 8) +
        line(485, 62, 523 + 152 * sin(a * 1.55), 194, D, 6) +
        g(
          523 + 152 * sin(a * 1.55),
          194,
          H.mail_trolley,
          1.06,
          12 * sin(a * 1.55),
        ),
    )
  if (i == 55 || i == 57 || i == 62 || i == 63 || i == 70)
    shot(
      sky +
        g(-68, 46, tower, 0.92) +
        g(
          723,
          140,
          b(0, 0, 357, 277, '#385959') +
            p('M-21 0L116 -79L310 0Z', '#723f38') +
            b(29, 46, 85, 120, D) +
            T(128, 29, 'CANTEEN', 20, W),
        ) +
        line(130, 188, 808, 188, M, 6) +
        g(
          180 + 591 * (i === 62 ? u : 1 - u),
          243,
          H.mail_trolley,
          1.1,
          6 * sin(a * 3),
        ),
    )
  if (i == 65 || i == 82) close(Q, noteCard)
  if (i == 68 || (i == 66 && cut))
    shot(
      warehouse +
        person(N, 342, 445, 1.35, 'idle', 'focused', false, H.work_lamp) +
        g(636, 309, H.work_lamp, 2.15) +
        glow(636, 276, 240) +
        glow(425, 254, 141),
    )
  if (i == 80 || i === 81)
    shot(
      s +
        g(
          0,
          169 - 137 * sin(u * Math.PI),
          p(
            'M-150 240Q115 26 315 152T677 165T1140 131V600H-150Z',
            '#24526b',
            7,
            B,
          ),
        ),
    )
  if (i == 86 || i == 106)
    shot(
      warehouse +
        m(16, (j) => zed(59 * j + 25 * sin(j + t), 409 + 56 * sin(j), 1.68, j)),
    )
  if ([87, 107, 108, 109].includes(i) && (!cut || i == 107))
    shot(
      warehouse +
        g(
          480 + 6 * sin(t * 32) ** 11,
          242,
          b(-153, -207, 306, 414, M, 8) +
            b(-117, -151, 234, 105, D, 11) +
            zed(0, -43, 1, 2) +
            m(6, (j) => b(j * 39 - 102, -151, 7, 105, M)) +
            b(-140, 52, 280, 22, Y) +
            line(-164, 178, 147, 19, '#84624a', 29),
        ),
    )
  if ([85, 87, 88, 94, 101, 108].includes(i) && cut)
    close(J, H.lock_radio, true)
  if (i == 96 && cut)
    shot(
      roomWall +
        person(N, 328, 451, 1.32, 'idle', 'sad') +
        g(
          462 + 254 * v,
          302 + 103 * v - 40 * Math.abs(sin(v * 9)) * (1 - v),
          b(-23, -26, 46, 53, W, 5) + d(32, 0, 12, 'none', 6),
          1,
          410 * v,
        ),
    )
  if ([77, 90, 97, 105, 109, 110].includes(i) && cut)
    shot(
      b(-120, -120, 1280, 780, D) +
        m(7, (j) =>
          g(
            480,
            243,
            b(-576, -308, 1152, 616, '#192933', 25, 15) +
              b(-552, -280, 1104, 558, '#101c29', 21) +
              b(-99, -270, 198, 15, Y) +
              glow(0, -256, 189),
            Math.pow(0.71, j - v),
          ),
        ) +
        person(
          'surveyor',
          377 + 65 * v,
          428,
          0.88,
          'walk',
          'alert',
          false,
          H.work_lamp,
        ) +
        person(J, 542 + 70 * v, 435, 1.03, 'walk', 'worried') +
        glow(461 + 65 * v, 318, 154),
    )
  if (i === 111)
    shot(
      landing +
        g(
          425,
          226,
          b(-48, -26, 65, 29, '#a84f39', 11) +
            b(18, -25, 60, 28, '#bf5539', 11),
        ) +
        person(Q, 298, 236, 0.74, 'idle', 'hopeful'),
    )
  if (i == 126)
    shot(
      deck +
        person(
          N,
          262 + 195 * u,
          419,
          1.23,
          'walk',
          'determined',
          false,
          H.tide_bell,
        ),
    )
  if ((i == 135 && cut) || i == 136)
    shot(
      deck +
        person(
          i == 135 ? 'surveyor' : J,
          666,
          419,
          1.21,
          'wave',
          'relieved',
          true,
        ) +
        person(
          i == 135 ? N : Q,
          180 + 405 * (i == 135 ? v : ease(u * 1.4)),
          418,
          1.18,
          u < 0.7 ? 'run' : 'wave',
          'relieved',
        ),
      554,
      260,
    )
  if (i === 92 && cut) close(N, '', true)
  if (i == 141)
    shot(
      sky +
        m(27, (j) => zed(j * 39, 421 + 23 * sin(j), 1.18, j)) +
        sea(391) +
        boat,
    )
  if (
    cut &&
    [
      2, 5, 12, 18, 32, 42, 53, 61, 75, 78, 79, 92, 95, 100, 116, 123, 128, 140,
    ].includes(i)
  ) {
    let obj = {
      2: H.tide_bell,
      5: H.tide_wheel,
      53: H.square_key,
      61: noteCard,
      75: H.tide_bell,
      78: noteCard,
      79: H.tide_bell,
      95: H.lock_radio,
      123: H.tide_bell,
      128: H.mail_trolley,
      140: H.lock_radio,
    }[i]
    if (obj)
      shot(
        (i === 128 ? sky : roomWall) +
          b(-120, 366, 1280, 270, '#755441') +
          g(480, 250, obj, 2.76, 6 * sin(a)),
      )
    else if (i == 12 || i == 128) shot(sky + boat)
    else if (i === 116 || i === 18)
      shot(landing + m(11, (j) => zed(339 + j * 48, 394, 1.43, j)) + sea(344))
    else close(who === N ? K : N, '', true)
  }
  if (!cut && [25, 49, 68, 75, 92, 96].includes(i)) close(who, '', false)
  if (i === 69 && cut)
    shot(
      back +
        g(sun, sy, d(0, 0, 47, W, 0) + glow(0, 0, 180)) +
        person(N, 515, 559, 1.54, 'point', 'amused'),
      sun,
      sy,
    )
  if (
    span > 8.2 &&
    t > r.end - 1.79 &&
    t > cue + 0.85 &&
    !['sign', 'face', 'room', 'pair', 'day'].includes(k) &&
    ![135, 136, 141, 137, 133].includes(i)
  ) {
    let listener =
      {
        15: K,
        37: Q,
        41: N,
        43: Q,
        59: Q,
        63: Q,
        67: J,
        83: Q,
        85: Q,
        93: N,
        97: N,
        101: K,
        109: 'surveyor',
        110: J,
        114: K,
        126: N,
        130: Q,
      }[i] || (i < 20 ? K : i % 2 ? N : K)
    close(listener, i === 110 ? H.work_lamp : '', i % 2 === 1)
  }
  if (storm && i<82)
    s += m(45, (j) =>
      line(
        (j * 67 + 1170 - ((t * 122) % 1170)) % 1170,
        (j * 47 + t * 620) % 570,
        ((j * 67 + 1170 - ((t * 122) % 1170)) % 1170) - 9,
        ((j * 47 + t * 620) % 570) + 24,
        '#b4dbec55',
        1.5,
      ),
    )
  let pan = ['wide', 'runner', 'boat', 'crowd', 'ladder', 'rope'].includes(k)
  let still = ['sign', 'map', 'day'].includes(k)
  let zoom = still
    ? 1 + 0.028 * u
    : pan
      ? 1.12 + 0.06 * sin(Math.PI * u) + (cut && i % 2 ? 0.13 : 0)
      : cut
        ? 1.13 + 0.105 * (i % 3 ? v : 1 - v)
        : 1.02 + 0.086 * (i % 2 ? u : 1 - u)
  let dx = pan ? (i % 2 ? 1 : -1) * (1 - 2 * ease(u)) * 49 : 0
  if (i === 13 || i === 80 || i === 107)
    dx += 8 * sin(39 * t) * sin(Math.PI * v)
  s = g(
    Math.max(960 * (1 - zoom), Math.min(0, (1 - zoom) * focus + dx)),
    (1 - zoom) * fy,
    s,
    zoom,
  )
  if (i >= 80 && i < 82 && t % 6 < 0.096)
    s += b(0, 0, 960, 540, '#d6ecff48', 0, 0)
let P=(n,x,y,z,o={},act='idle',flip=false,hold='')=>draw(n,x,y,z,act,o.e||'focused',flip,hold,t,o)
let ghost=(j,x,y,z,flip=false)=>P(names[j%24],x,y,z,{dead:true,tilt:9+j%16},'walk',flip)
let water=y=>sea(y)+m(58,j=>b((j*179)%943+8*sin(t+j),y+7+j*13%170,7+j%23,1+j%3,'#a4d3d985',0,0))
let stairs=sky+tower+m(12,j=>b(339+j*42,193+j*25,62,30,M))+line(335,124,861,438,Y,6)
let ring=(x,y)=>m(3,j=>d(x,y,20+(t*63+j*24)%72,'none',2,6+(t*17+j*7)%22))
let cup=d(-18,0,9,'none',5)+b(-13,-14,32,32,W,5)+b(-13,-10,32,4,B,0,0)
let gap=sky+b(-50,279,448,282,M)+b(611,279,450,281,M)+line(0,279,397,279,Y,6)+line(611,279,960,279,Y,6)+d(612,367,49,D)+d(612,367,25,M)+water(437)
let mob=(n,move=false)=>m(n,j=>{let delay=j<6?918.82+j*.11:921.48+(j-6)*.067,step=move?ease((t-delay)/1.65):0;return ghost(j,80+(j*137%460)+step*307,279+j*5+step*92,.47+j*.009,!move&&t<22+j*.064)})
let L=H.work_lamp
switch(r.stage){
case 'stairs':s=stairs+water(267)+m(8,j=>b(465+j*42,269+j*25,62,28,"#47708a66",0,1))+ring(585,285);if(i===1)s+=line(821,269,821,449,Y)+tag(818,355,'16 FT',121);break
case 'listen':s=roomWall+P(K,468,570,1.92,{head:phase<.5?15:phase<2?-11:4,look:3,e:'surprised',hands:[[-38,-94],[36,-204]]});break
case 'turn':s=sky+tower+b(0,271,660,270,M)+mob(36);break
case 'switch':s=shaft+b(500,113,195,247,M,12)+b(553,164,82,135,R,6)+g(476+54*ease(u*2),237,hand('point'),4,-90);break
case 'leap':{let h=ease((t-134.75)/1.21),x=t<133.7?304-42*ease((t-132.2)*3)-44*ease((t-132.95)*3):t<134.75?218+(t-133.7)*156:382+188*h
s=gap+P(N,x,279-92*sin(h*3.14)+116*h,.76,{hands:h>.5?[[47,-161],[64,-152]]:undefined,tilt:h>.5?0:9},h>.5?'idle':'run')
if(t>136.1)s=shaft+b(445,218,570,420,M)+line(445,218,970,218,Y,9)+g(477-112*ease((t-136.65)*1.45),203+160*ease((t-137)*2),line(-73,110,-5,-5,'#eb7733',24)+hand('slip'),3.8);break}
case 'bumper':s=gap+P(N,561,493,.76,{hands:[[28,-196],[54,-197]],hand:'grip',e:'scared'})+water(449)+ring(514,449);break
case 'drop':{let limCup=z=>Math.min(1,Math.max(0,z))**2;let h=limCup((t-657.98)/.56),v=ease((t-658.54)/2.05)
s=roomWall+b(0,410,960,150,'#534637')+b(573,219,405,42,'#805946')+b(858,253,31,175,D)+P(N,358,416,1.47,{e:t<654.9?'focused':'shocked',hands:[[-38,-99],[61,-129]],hand:h?'open':'grip'})+g(474+39*h+273*v,226+167*h-25*Math.abs(sin(v*10))*(1-v),cup,1.14,45*h+765*v)+g(695,178,H.lock_radio,1.21)
if(t>658.6)s=g(-417,-269,s,1.62);break}
case 'lure':s=sky+g(480,85,boat,.52)+b(0,300,619,147,M)+mob(26,true)+water(415);break
case 'mount':s=sky+b(190,412,602,111,W)+line(487,44,487,440,M,18)+b(495,278,205,120,W)+g(554,202,H.tide_bell,1.28,26*sin(t*4))+line(554,248,631,317,Y)+g(631,317,b(-57,0,114,70,'url(#glass)'),1,24*sin(t*4-.7))+P(t<912?N:Q,439,412,1.18,{hands:[[46,-152],[88,-172]],hand:'grip'});break
case 'roof':s=sky+boat+g(458,135,b(-81,-54,162,104,W,4)+T(0,21,'11',56)+(cut?line(-58,-32,45,25,R,6)+T(49,21,'10',38):'')+g(61,-18,hand('point'),1.3,80),1,sin(t*3)*6);break
case 'case':s=warehouse+stack+tag(480,364,cut?'112 ÷ 12 = 9  +  4':'120 − 8 = 112',340);break
case 'catch':{let h=ease(u*3);s=sky+b(0,390,960,150,W)+P(Q,324,391,1.95,{hands:[[59,-119],[79,-117]],hand:'grip'})+line(539,0,539,161,D,7)+g(539+223*(1-h),247,H.mail_trolley,1.84)+g(412,221,hand('grip'),1.4)+g(446,221,hand('grip'),1.4);break}
case 'note':s=cabin+g(480,240,b(-327,-150,654,300,'#ffedc7',6)+m(6,j=>line(-312,-118+j*49,311,-118+j*49,'#cbbfa6',1))+T(0,-24,'SEND BACK EMPTY.',47,'#154784')+T(-16,72,'STILL PACKIN',49,'#154784')+g(145,56,'<g transform="scale(-1 1)">'+T(0,16,'G',49,'#154784')+'</g>')+d(172,71,3,'#154784',0),1,-4);break
case 'section':s=shaft+b(90,96,781,332,D)+m(2,j=>b(130,139+j*146,700,93,M,8)+b(140,150+j*146,680,71,j?'#36809a':D))+P('surveyor',243+u*420,220,.28,{},'walk')+tag(480,338,'FLOODED')+b(742,60,61,111,D)+line(743,63,814,41,Y,7);break
case 'link':s=shaft+b(80,102,800,300,D)+g(179,218+24*sin(t*4),b(-18,-49,36,109,R)+b(0,-6,573,12,Y)+d(547,0,19,M))+m(3,j=>b(258+j*140,162,20,115,M))+g(773,206,H.tide_bell,1.43,10*sin(t*4))+line(135,348,394,348,R,6)+line(425,348,760,348,R,6);break
case 'snag':{let h=i==114?0:ease(u*2);s=sky+b(0,122,447,463,M)+g(446,133,b(0,0,12,303,Y)+b(109,0,12,303,Y)+m(8,j=>b(0,j*39,114,9,Y)),1,-71*h)+P('Cal',529,395+304*h,.88,{dead:true,hang:true},'walk')+p('M499 213L481 209L510 229Z',M)+water(427);break}
case 'zero':s=t<944.76?shaft+dial(1-ease((t-942.8)/.83),'PRESSURE',Math.round(14*(1-ease((t-942.8)/.83)))+' PSI'):engine+g(480,238,g(0,-143,hand('grip'),2.2),1,140*v);break
case 'hug':{let child=i===136,h=ease(u*1.65),x=167+h*302
s=(child?stairs:shaft)+b(0,417,960,162,M)+P(child?J:'surveyor',559,418,1.29,{e:'relieved',tilt:child?18*h:5},'idle',true)+P(child?Q:N,x,418-(child?Math.floor((1-h)*5)*26:0),1.29,{bare:child,e:'relieved'},h<1?'run':'idle')
if(h>.92)s+=line(544,child?250:208,452,child?271:214,child?'#844d78':'#537477',26)+g(451,child?270:211,hand('grip'),1.4)
else if(!child)s+=g(640,257,L,1.2)+glow(640,257,187);break}
case 'group':s=cabin+m(24,j=>P(names[j],90+j%8*110+11*sin(j),242+Math.floor(j/8)*97,.69+Math.floor(j/8)*.065,{e:'happy'}));break
case 'end':s=water(0)+p('M0 0H960V62Q343 36 173 540H0Z',M)+m(41,j=>ghost(j,105+j*18,433-334*Math.sqrt(j/41),.28))+d(607,275,222,'none',5,142)+g(610+219*Math.cos(a),275+142*sin(a),b(-30,-54,60,113,W,19)+b(-23,-31,46,53,M,11)+m(5,j=>line(-30+j*15,58,-45+j*22,105,W,2)),1,a*57.3+180);break

}


if(r.stamp&&a<2.6)s+=b(47,38,148,44,Y,5)+T(121,69,'DAY '+r.stamp,27,D)
s=direct({s,t,r,i,a,u,sky,water,stairs,gap,P,ghost,boat,rail,roomWall,warehouse,cabin,shaft,engine,dial,tag,ring,cup,tower,ease})
let child=r.children.find(q=>q.frames[0]<=Math.round(t*30)&&Math.round(t*30)<q.frames[1])
let [cx,cy,z]=child.camera
return svg(grade(g(cx*(1-z),cy*(1-z),s,z)).replace('url(#lens)','none'))}
let [lo,hi]=process.argv.slice(2).map(Number),step=1
for(let [i,r] of rows.entries()){
let f=Math.max(r.frames[0],lo),end=Math.min(hi,r.frames[1])
f=Math.ceil(f/step)*step;while(f<end){
let n=step;let pic=new Resvg(frame(r,i,f/30),{fitTo:{mode:'width',value:1920},font:{loadSystemFonts:false,fontFiles:['C:/Windows/Fonts/trebucbd.ttf']}}).render()
let png=pic.pixels;if(f%40===0)global.gc?.()
for(let j=0;j<1;j++)if(!process.stdout.write(png))await once(process.stdout,'drain')
f+=n}}
