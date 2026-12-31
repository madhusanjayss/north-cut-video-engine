import {
  box as b,
  dot as d,
  path as p,
  g,
  many,
  txt,
  cream as C,
  ink as K,
  yellow as Y,
  teal as T,
  blue as B,
  red as R,
  leaf as L,
  grey as G,
  purple as V,
  white as W,
} from '../engine/source/art.js'
const legs = p('M-32 0V32M32 0V32', 'none', 6),
  pole = p('M0 -22V40', 'none', 7),
  screen = b(-35, -26, 70, 52, K, 6) + b(-29, -20, 58, 35, B, 3),
  keypad = many(9, (i) => d(-10 + (i % 3) * 10, Math.floor(i / 3) * 8, 2, W, 1)),
  lines = p('M-16 -8H16M-16 1H16M-16 10H8'),
  handle = p('M-13 -16V-31H13V-16', 'none', 6)
export const extra = {
  bench: legs + b(-48, -27, 96, 22, '#d99c68', 6) + b(-50, 0, 100, 9, Y, 3),
  stool: legs + b(-39, -9, 78, 14, T, 6),
  bin: b(-23, -25, 46, 61, L, 5) + b(-28, -31, 56, 10, T, 3) + p('M-9 -10V23M9 -10V23'),
  cone: p('M-22 27L-5 -32H5L22 27Z', R) + b(-30, 25, 60, 9, K) + b(-13, -5, 26, 9, W, 1, 1),
  hydrant: b(-16, -26, 32, 59, R, 8) + b(-28, -8, 56, 16, R, 3) + d(0, 0, 10, Y) + b(-21, -31, 42, 11, R, 4),
  mailbox:
    p('M0 10V40', 'none', 8) + b(-34, -26, 68, 43, R, 11) + b(-22, -13, 44, 5, K) + b(18, -37, 7, 29, Y),
  streetlamp: p('M-15 47V-37Q-15 -49 5 -49H18V-37', 'none', 6) + d(18, -32, 14, Y) + b(-29, 40, 28, 9, G),
  stop_sign: pole + p('M-13 -46H13L29 -30V-6L13 10H-13L-29 -6V-30Z', R) + txt(0, -13, 'STOP', 14, W),
  wayfinder: pole + p('M-39 -35H15L39 -17L15 1H-39Z', T) + p('M-21 -17H16M6 -26L16 -17L6 -8', 'none', 4, W),
  signal_post: pole + b(-19, -46, 38, 55, K, 6) + d(0, -32, 9, R) + d(0, -7, 9, L),
  umbrella: p('M0 -14V28Q0 45 14 32') + p('M-46 0Q0 -68 46 0Q25 -10 0 0Q-25 -10 -46 0', V),
  suitcase:
    handle +
    b(-27, -22, 54, 55, '#c07952', 7) +
    p('M-14 -21V32M14 -21V32') +
    d(-17, 36, 4, K) +
    d(17, 36, 4, K),
  key: d(-15, 0, 14, Y) + d(-15, 0, 5, W) + p('M0 0H33V10M21 0V7', 'none', 7, Y),
  flashlight: b(-35, -10, 50, 20, T, 6) + p('M12 -10L33 -21V21L12 10Z', Y) + d(-13, 0, 5, R),
  radio: b(-27, -28, 54, 57, G, 7) + p('M-17 -26L6 -52') + d(-5, 6, 15, K) + d(14, -16, 6, R),
  walkie_talkie: p('M-10 -29V-53', 'none', 6) + b(-19, -31, 38, 66, K, 6) + b(-13, -22, 26, 15, L) + keypad,
  tablet: screen + d(0, 20, 3, W, 0),
  scanner: b(-12, -8, 19, 43, K) + b(-31, -28, 56, 28, G, 7) + b(10, -22, 12, 16, R),
  keypad: b(-21, -32, 42, 65, G, 6) + b(-15, -25, 30, 15, L) + keypad,
  remote: b(-17, -38, 34, 76, K, 9) + d(0, -22, 6, R) + keypad,
  clipboard: b(-28, -36, 56, 72, '#c07952', 5) + b(-22, -30, 44, 59, W) + b(-12, -38, 24, 12, G) + lines,
  notebook:
    b(-28, -32, 56, 64, V, 5) + b(-12, -22, 31, 13, C) + many(6, (i) => b(-34, i * 10 - 26, 13, 4, G)),
  envelope: b(-36, -22, 72, 44, C, 4) + p('M-34 -20L0 6L34 -20') + d(0, 4, 6, R),
  map:
    p('M-42 -24L-14 -34L14 -24L42 -34V24L14 34L-14 24L-42 34Z', C) +
    p('M-14 -34V24M14 -24V34') +
    p('M-32 12L0 -11L24 8', 'none', 5, T) +
    d(24, 8, 6, R),
  ticket: b(-40, -17, 80, 34, Y, 5) + p('M14 -17V17') + txt(-11, 5, 'A12', 16),
  paintbrush: p('M-5 38L-8 -12H8L5 38Z', Y) + b(-13, -31, 26, 23, T, 4) + b(-13, -14, 26, 9, G),
  scissors: d(-10, 20, 9, R) + d(10, 20, 9, R) + p('M-5 14L17 -32M5 14L-17 -32', 'none', 5) + d(0, 4, 4, G),
  screwdriver: b(-8, 0, 16, 40, R, 5) + p('M0 0V-35', 'none', 5) + b(-5, -39, 10, 10, G),
  toolbox: handle + b(-40, -19, 80, 45, R, 6) + p('M-40 -2H40') + b(-7, -8, 14, 15, Y),
  ladder: p('M-20 -48V48M20 -48V48', 'none', 6) + many(5, (i) => b(-20, i * 19 - 40, 40, 5, Y)),
  rope: d(0, 0, 30, 'none', 8) + d(0, 0, 19, 'none', 7) + p('M0 -30Q43 -30 38 39', 'none', 6),
  bottle: b(-12, -36, 24, 15, T) + b(-19, -24, 38, 63, B, 9) + b(-19, -5, 38, 24, W) + d(0, 7, 7, L),
  mug: d(22, 0, 15, C) + b(-25, -23, 48, 50, V, 9) + d(-1, -21, 22, '#834a34', 2, 5),
  plate: d(0, 0, 43, W, 3, 23) + d(0, 0, 29, B, 2, 13),
  spoon: d(0, -18, 12, G, 3, 18) + b(-3, -1, 6, 39, G, 3),
  fork: p('M0 -35V35M-11 -35V-11H11V-35', 'none', 5),
  pear:
    p('M0 -27C16 -27 12 -14 24 5C37 44 -37 44 -24 5C-12 -14 -16 -27 0 -27', L) + p('M0 -27L7 -39', 'none', 5),
  cheese: p('M-34 -6L27 -30L36 -7V22H-34Z', Y) + p('M-34 -6H36') + d(-12, 7, 5, C) + d(19, 11, 6, C),
  donut:
    d(0, 0, 32, '#ca864a') +
    d(0, -3, 28, '#ff98b4') +
    d(0, -3, 10, C) +
    p('M15 6L19 10M-19 -4L-15 -8M-4 -19H4', 'none', 4, Y),
  lunchbox: handle + b(-34, -19, 68, 46, T, 8) + b(-34, -19, 68, 14, L, 4) + b(-7, -11, 14, 13, Y),
  plant_pot:
    p('M0 10V-38') + d(-13, -14, 15, L, 3, 9) + d(12, -30, 14, T, 3, 8) + p('M-24 0H24L17 33H-17Z', R),
  window: b(-42, -39, 84, 78, C, 4) + b(-36, -33, 72, 66, B) + p('M0 -33V33M-36 0H36'),
  rug: d(0, 0, 56, V, 3, 21) + d(0, 0, 42, C, 2, 13) + d(0, 0, 26, T, 2, 7),
  pillow: b(-39, -24, 78, 48, W, 15) + p('M-30 -13L-22 -8M21 8L30 14'),
  microscope:
    p('M-10 -22Q41 -8 6 21', 'none', 11) +
    g(-12, -20, b(-8, -22, 16, 41, T), 1, 25) +
    b(-30, 20, 60, 9, G) +
    b(-30, 4, 36, 5, K),
  test_tube: b(-10, -36, 20, 72, W, 10) + b(-8, -2, 16, 35, L, 8, 0) + b(-14, -38, 28, 9, V),
  siren: b(-24, -22, 48, 46, R, 16) + b(-32, 15, 64, 12, G) + p('M-32 -19L-42 -30M0 -29V-43M32 -19L42 -30'),
  satellite:
    p('M-18 32L0 0L18 32Z', G) + p('M-36 -34Q-43 33 30 4Z', W) + p('M-12 -4L12 -34') + d(12, -34, 5, R),
}
export const sets = {
  bus_shelter: 'bench wayfinder bin streetlamp',
  rooftop: 'satellite ladder window siren',
  workshop: 'toolbox hammer wrench ladder',
  waiting_room: 'bench clock plant_pot window',
  post_office: 'mailbox envelope letter desk',
  courtyard: 'tree bench flower streetlamp',
  station: 'train clock wayfinder suitcase',
  construction_site: 'cone barrier ladder helmet',
}
