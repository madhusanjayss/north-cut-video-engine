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
import { puppet } from '../engine/player.js'
import { expressions as E, actions as A } from '../assets/index.js'
import { harborArt as H } from '../assets/harbor.js'
import { Resvg } from '@resvg/resvg-js'
import { once } from 'node:events'
import fs from 'node:fs'
let rows = JSON.parse(fs.readFileSync('timeline.json', 'utf8')),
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
                            ? 60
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
  let person = (name, x, y, z, act = 'idle', e = 'worried', flip = false) =>
    g(
      x,
      y,
      '<g transform="scale(' +
        (flip ? -1 : 1) +
        ' 1)">' +
        puppet(
          {
            id: 'character.' + name,
            channels: E[e],
            facing: 'front_right',
            scale: 1,
            tracks: {
              [(A[act] || A.idle).track]: { name: act, u: t % 1, elapsed: t },
            },
          },
          t,
        ) +
        '</g>',
      z,
    )
  let glow = (x, y, z) => d(x, y, z, 'url(#lamp)', 0),
    tag = (x, y, text, w = 250) =>
      b(x - w / 2, y - 28, w, 44, D, 6, 1) + T(x, y + 3, text, 25, Y, w - 16)
  let zed = (x, y, z, j) =>
    g(
      x,
      y + 5 * sin(t * 4 + j),
      b(-21, -61, 42, 62, [M, '#67524c', '#41524d'][j % 3], 10) +
        g(
          8,
          -52,
          b(-6, -6, 63, 14, '#829385', 6),
          1,
          18 * sin(j + t * 2) - 16,
        ) +
        g(
          0,
          -82,
          d(0, 0, 28, '#829385') +
            p('M-26 -10L-23 -28L-10 -22L-5 -32L16 -21L26 -10L3 -16Z', D) +
            d(4, -3, 6, W) +
            d(20, -4, 5, W) +
            d(11, 14, 9, D, 2, 5),
          1,
          10 * sin(t + j),
        ),
      z,
    )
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
  let sky =
    b(-140, -130, 1280, 860, 'url(#sky)', 0, 0) +
    glow(734, 140, 190) +
    d(734, 140, 54, i >= 137 ? Y : '#c8d7d7', 0) +
    m(19, (j) =>
      g(
        j * 68 - 130,
        140 + ((j * 53) % 126),
        b(0, 0, 71, 240, '#243749', 0, 1) +
          m(6, (l) =>
            b(
              10 + (l % 3) * 19,
              14 + 29 * Math.floor(l / 3),
              9,
              16,
              (l + j) % 5 ? '#394d60' : '#bb9058',
              0,
              0,
            ),
          ),
      ),
    ) +
    sea(315)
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
      T(-62, -22, i == 13 ? 'FERRY  04' : 'MINNOW', 22, D) +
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
      (i == 13
        ? b(-206, -246, 383, 85, W) +
          m(8, (j) => b(-198 + 46 * j, -235, 40, 52, D))
        : ''),
    i == 13 ? 1.42 : 1,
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
  let note = {
    35: ['11', cut ? '10' : ''],
    48: ['FOOD LEFT', cut ? '9 DAYS' : '60 DAYS'],
    60: ['Send back empty.', 'Still packing.'],
    64: ['12 of us. Can’t leave.', 'How many on your side?'],
    74: ['If you hear this underwater,', 'open the door.'],
  }[i]
  let close = who === Q ? 340 : 390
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
      if (k == 'day') s += tag(663, 159, 'DAY ' + day, 237)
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
  if (i >= 80 && i < 89)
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

  let zoom = cut ? 1.23 + 0.06 * u : 1 + 0.067 * u
  s = g((1 - zoom) * focus, (1 - zoom) * fy, s, zoom)
  let h = r.groups.find((q) => q[0][1] <= t && t < q.at(-1)[2] + 0.08)
  let overlay = tag(103, 54, 'DAY  ' + day, 147)
  if (h)
    overlay += caption(
      h.map((q) => q[0]).join(' '),
      h.findLastIndex((q) => q[1] <= t),
    )
  if (first && t < r.start)
    overlay =
      b(0, 0, 960, 540, '#091524c9', 0, 0) +
      T(
        480,
        219,
        i
          ? 'NORTH CUT    /    0' + (r.chapter + 1)
          : '60 DAYS  •  ZOMBIE LOCKDOWN',
        25,
        Y,
      ) +
      T(480, 303, i ? r.title.toUpperCase() : 'NORTH CUT', 72, W)
  return svg(grade(s) + overlay)
}
let arg = process.argv[2],
  proof = arg == 'proof'
for (let [i, r] of rows.entries()) {
  if (!proof && +arg != r.chapter) continue
  for (let f = Math.round(r.begin * 8); f < Math.round(r.end * 8); f++) {
    let pic = new Resvg(
      frame(r, i, proof ? r.begin + (r.end - r.begin) * 0.6 : f / 8),
      {
        fitTo: { mode: 'width', value: proof ? 240 : 960 },
        font: {
          loadSystemFonts: false,
          fontFiles: [
            'C:/Windows/Fonts/trebucbd.ttf',
            'C:/Windows/Fonts/arialbd.ttf',
          ],
        },
      },
    ).render()
    if (proof) {
      fs.writeFileSync('../../../work/tide' + i + '.png', pic.asPng())
      break
    }
    if (!process.stdout.write(pic.pixels)) await once(process.stdout, 'drain')
  }
}
