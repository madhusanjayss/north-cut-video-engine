// brow height, asymmetry, eye aperture, smile, jaw, brow angle, mouth offset, tear, sweat, pupil
export const expressions = {}
for (const row of `neutral 0 0 1 0 0 0
happy -2 0 .87 14 0 -3
excited -6 1 1.15 15 12 3
extremely_happy -6 0 .14 19 14 0
proud -2 -2 .67 10 0 8 3
confident 0 2 .76 11 0 11 5
relieved 2 0 .22 9 3 -6
amused -1 4 .67 13 0 3 4
laughing -5 0 0 18 16 2
hopeful -4 0 1.07 7 0 -10 0 0 0 1.3
grateful -1 0 .6 10 0 -13 0 .45
curious -2 6 1.04 5 0 6 3
inspired -7 1 1.12 10 6 -3 0 0 0 1.3
playful -1 -6 .84 14 0 7 6
satisfied 1 0 .34 11 0 1
sad 0 0 .82 -12 0 18
extremely_sad 2 0 .55 -18 5 24 0 .6
crying 1 0 .09 -14 13 22 0 1
angry 5 0 .72 -11 0 -24
furious 6 0 .85 -16 12 -32 0 0 0 .7
frustrated 4 2 .52 -9 5 -19 4
annoyed 4 -2 .56 -7 0 -13 4
disappointed 3 0 .53 -9 0 9
embarrassed 0 4 .71 -3 0 10 -5 0 .5
guilty 2 3 .54 -6 0 15 5
jealous 3 -4 .61 -5 0 -18 -5
lonely -1 3 .79 -8 0 14 -2
exhausted 5 0 .34 -6 7 4 0 0 .6
disgusted 3 -5 .48 -14 4 -14 6
hopeless 4 0 .3 -14 0 16
scared -5 0 1.14 -11 7 16 0 0 0 .72
terrified -7 0 1.22 -15 14 15 0 0 .7 .55
nervous -1 4 .98 -5 0 11 3 0 .8
anxious -3 2 1.07 -8 4 14 0 0 .6
suspicious 3 -4 .49 -2 0 -10 5
worried -2 1 .94 -10 0 16
shocked -8 0 1.2 0 11 0 0 0 0 .53
panicked -7 4 1.16 -13 12 12 -3 0 1
horrified -6 1 1.13 -18 15 21 0 .28 0 .65
alert -4 0 1.13 0 0 -7 0 0 0 .8
uncomfortable 1 -3 .76 -6 0 8 -5 0 .4
frozen_in_fear -6 0 1.24 -2 0 9 0 0 0 .48
thinking 1 -5 .74 -1 0 5 6
confused -1 6 .92 -6 4 5 -4
questioning -4 -6 1 2 5 -4 4
focused 3 0 .71 0 0 -10
concentrating 4 0 .57 -2 0 -14
determined 3 0 .89 1 0 -21
serious 1 0 .87 -2 0 -6
doubtful 1 5 .62 -4 0 3 -5
surprised -6 0 1.13 3 8 2
realization -7 -2 1.12 6 5 1
listening -2 2 1 2 0 2
explaining -2 -3 .95 8 6 1
sarcastic 2 -6 .52 8 0 5 7
bored 4 0 .37 -2 0 0
unimpressed 4 2 .44 0 0 -4
sleeping 3 0 0 2 0 0
sleepy 4 1 .24 1 0 2
dizzy -1 -5 .68 -3 7 7 4 0 0 .5
tired 4 0 .42 -5 0 6
out_of_breath 2 0 .62 -3 10 8 0 0 .8
shivering 1 2 .8 -9 3 14 0 0 .35
sweating 1 1 .88 0 0 3 0 0 1
sneezing 5 0 0 -9 9 -18 -3
yawning -2 0 .08 0 15 7
straining 6 0 .23 -12 0 -26 0 0 .8`.split('\n')) {
  let [name, ...v] = row.split(' ')
  expressions[name] = [0, 0, 1, 0, 0, 0, 0, 0, 0, 1].map((x, i) => +(v[i] ?? x))
}
export const mouths = {
  rest: [11, 0],
  closed: [13, 0],
  open: [9, 8],
  wide: [16, 6],
  rounded: [6, 8],
  smiling: [15, 5],
  angry: [14, 6],
  sad: [10, 5],
  shout: [16, 14],
  whisper: [6, 3],
  laugh: [15, 12],
  pause: [0, 0],
  breath: [5, 4],
  fv: [12, 2],
  th: [10, 4],
  ee: [15, 3],
  oo: [4, 6],
  aa: [12, 11],
  l: [8, 5],
  ch: [7, 5],
}
export const phones = {
  closed: 'M P B',
  fv: 'F V',
  th: 'TH DH',
  ee: 'IY IH EY Y',
  oo: 'UW UH W',
  rounded: 'OW AO OY R',
  aa: 'AA AE AH AY AW',
  ch: 'CH JH SH ZH',
  wide: 'S Z EH',
  l: 'L N T D',
  open: 'K G NG HH ER',
  pause: 'SIL SP',
}
export function viseme(ph) {
  return Object.keys(phones).find((k) =>
    phones[k].split(' ').includes(ph.toUpperCase().replace(/[012]$/, '')),
  )
}
