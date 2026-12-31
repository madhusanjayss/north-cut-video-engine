import {
  g,
  box as b,
  dot as d,
  path as p,
  many as m,
  txt,
} from '../engine/source/art.js'
const ink = '#111d2b',
  gold = '#dfaa49',
  metal = '#536776',
  light = '#c4d4d6'
export const harborCast = {
  lock_keeper: {
    name: 'Keeper',
    skin: '#d5a580',
    hair: '#352c32',
    shirt: '#286887',
    shoes: ink,
    haircut: 'part',
  },
  nell: {
    name: 'Nell',
    skin: '#ac7253',
    hair: '#482939',
    shirt: '#dc6b35',
    style: 1,
    shoes: ink,
  },
  kit: {
    name: 'Kit',
    skin: '#e6b68c',
    hair: '#8d4932',
    shirt: '#87aa71',
    style: 2,
    shoes: ink,
    height: 0.81,
    width: 0.85,
  },
  june: {
    name: 'June',
    skin: '#efb592',
    hair: '#884637',
    shirt: '#807194',
    style: 1,
    glasses: true,
  },
  surveyor: {
    name: 'Surveyor',
    skin: '#a97754',
    hair: '#a3a5aa',
    shirt: '#627782',
    style: 2,
    glasses: true,
  },
}
export const harborArt = {
  tide_bell:
    d(0, -39, 7, gold) +
    p('M-38 27Q-23 20 -23 -7Q-23 -32 0 -32Q23 -32 23 -7Q23 20 38 27Z', gold) +
    b(-39, 22, 78, 8, '#a26831', 3) +
    d(0, 35, 7, gold) +
    p('M-15 7Q-16 -14 -6 -21', 'none', 4, '#ffe8ae'),
  tide_wheel:
    d(0, 0, 41, 'none', 6) +
    m(6, (i) => g(0, 0, b(-2, -47, 4, 47, metal, 2, 1), 1, i * 60)) +
    d(0, 0, 9, gold),
  mail_trolley:
    b(-49, -19, 98, 54, '#487561', 5) +
    m(6, (i) => b(-44 + 16 * i, -15, 8, 44, '#293f3c', 2, 1)) +
    p('M-44 -18L0 -46L44 -18', 'none', 4) +
    b(-50, -24, 100, 10, '#b94b3e', 2) +
    d(0, -47, 7, metal),
  square_key:
    p('M-33 -7H29V6H20V16H10V6H-33Z', gold) +
    d(-26, 0, 17, gold) +
    b(-33, -7, 14, 14, ink),
  flood_meter:
    b(-30, -53, 60, 106, metal, 5) +
    m(11, (i) => b(-22, -46 + i * 9, i % 5 ? 14 : 30, 2, light, 0, 0)) +
    b(-22, 0, 46, 4, gold, 1, 0),
  lock_radio:
    b(-55, -35, 110, 70, '#485661', 6) +
    b(-46, -26, 64, 20, ink) +
    txt(-13, -12, 'CH 12', 12, gold) +
    m(6, (i) => b(-44, 2 + i * 5, 58, 2, ink, 1, 0)) +
    d(35, -16, 9, gold) +
    d(34, 15, 12, ink) +
    p('M-37 -35L-22 -63'),
  work_lamp:
    b(-26, -33, 52, 69, metal, 6) +
    b(-20, -28, 40, 47, '#fff6c4', 5) +
    b(-19, 24, 37, 6, gold) +
    p('M-16 -33V-46H16V-33', 'none', 4),
}
