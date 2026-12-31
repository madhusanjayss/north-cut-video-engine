// name, legacy pose, seconds, distance in stage units, gesture, amplitude, loop
export const actions = {}
const groups = {
  legs: `walk 2 .86 136 gait 1
run 3 .52 216 gait 1
sprint 3 .42 240 lean 10
sneak 2 1.4 90 crouch 0.55
limp 2 1.2 112 dip 12
crawl 2 1.5 75 crouch 1.5
climb 2 1 -100 climb 45
descend_stairs 2 1 125 dip 7
ascend_stairs 2 1.1 130 lean 6
walk_backward 2 .96 -136 gait -1
sidestep 2 .72 100 sway 9
start 2 .6 45 lean 8 once
stop 0 .4 0 lean -7 once
change_direction 2 .7 0 turn 3.14159 once
jump 4 .8 0 jump 76 once
land 0 .38 0 dip 21 once
fall 23 .9 0 fall 1 once
sit_down 1 .8 0 sit 1 once
stand_up 0 .76 0 rise 1 once
kneel 0 1 0 crouch 1.15
crouch 0 .85 0 crouch .8
sit 1 2 0 still 0
lie_down 19 2 0 still 0
balance 24 1.7 0 sway 12
hide 0 1.8 0 crouch 1.65
step_back 2 .55 -80 lean -9 once
nervous_pace 2 .76 60 sway 7
shuffle 2 1.3 64 dip 3
hop 4 .58 72 jump 45
skip 2 .62 130 jump 28
march 2 .74 140 dip 9
stumble 2 .6 83 dip 18 once
tiptoe 2 1.24 91 jump 7
dash_start 3 .44 156 lean 15 once`,
  body: `idle 0 2.1 0 breathe 2
breathe 0 3 0 breathe 5
stand 0 2 0 breathe 0
turn 0 1 0 turn 6.28318 once
lean 0 1.8 0 lean 12
stretch 4 2 0 stretch 18
peek 15 1.4 0 sway 21
tremble 0 .13 0 sway 4
cry 21 .62 0 nod 6
laugh 0 .39 0 dip 7
celebrate 20 .74 0 jump 31
panic 22 .3 0 sway 8
recoil 24 .55 0 sway -25 once
disappointed 16 1.5 0 nod 10 once
confident 10 2 0 lean -5
exhausted 16 1.6 0 breathe 10
bow 0 1.2 0 dip 26 once
flinch 0 .28 0 dip 12 once
sleep 19 3.2 0 breathe 3
shiver 11 .18 0 sway 3
sneeze 0 .52 0 nod 19 once
yawn 7 2.6 0 lean -11 once
sigh 0 2.1 0 dip 9 once`,
  head: `look_around 0 2 0 scan 1
listen 0 1.6 0 lean -8
nod 0 .76 0 nod 8
shake_head 0 .62 0 scan 1.4
look_up 15 1 0 lean -6
look_down 16 1 0 nod 4
double_take 0 .47 0 scan 1.6 once
agree 0 .47 0 nod 5
ponder 0 2.8 0 lean 7`,
  arms: `talk 25 1.3 0 reach 15
point 6 1.1 0 reach 7
wave 26 .64 0 wave 20
shrug 24 1.2 0 raise 16
explain 25 1.8 0 reach 24
raise_hand 7 .85 0 raise 38 once
cross_arms 11 2 0 still 0
clap 0 .53 0 clap 32
facepalm 0 1.4 0 face 13
think 8 2.2 0 nod 3
gesture 24 1.2 0 reach 34
call 0 1.1 0 face 45
pick_up 14 .8 0 scoop 47 once
put_down 14 .8 0 scoop -47 once
carry 29 1.1 0 still 0
hold 14 2 0 still 0
push 27 1.3 0 reach 20
pull 28 1.3 0 reach -22
open 0 .9 0 reach 40 once
close 0 .84 0 reach -40 once
throw 0 .75 0 wave 62 once
catch 0 .62 0 raise 28 once
read 17 2.3 0 nod 2
write 0 .48 0 reach 6
type 18 .34 0 still 0
use_phone 13 1.2 0 nod 4
operate_controls 18 .52 0 reach 9
press_button 0 .46 0 reach 25 once
open_door 0 1.4 0 reach -30 once
angry_gesture 0 .53 0 raise 21
point_up 7 1 0 still 0
hands_on_hips 10 1 0 still 0
scratch_head 9 .48 0 still 0
give 12 .74 0 reach 29 once
receive 12 .7 0 reach -29 once
count_coins 0 .55 0 clap 12
scan_shelf 6 2.1 0 wave 25
hail_bus 7 .86 0 wave 33
signal_stop 0 1.6 0 raise 50
check_watch 0 1.6 0 clap 9
present_chart 6 2.4 0 wave 13
lift_box 29 1.5 0 raise 25 once
ring_bell 0 .68 0 raise 9
direct_traffic 24 1.7 0 wave 48
sort_mail 0 .83 0 reach -13
wipe_brow 0 1.2 0 face 26
shield_eyes 0 2 0 face 36
beckon 0 .72 0 wave -18`,
}
for (const [track, rows] of Object.entries(groups))
  for (const row of rows.split('\n')) {
    const [name, p, d, x, curve, a, once] = row.split(' ')
    actions[name] = {
      track,
      pose: +p,
      duration: +d,
      distance: +x,
      curve,
      amplitude: +a,
      loop: !once,
      start: 0,
      end: once ? +p : 0,
      keys: once ? [0, 0.15, 0.65, 1] : [0, 1, 0, -1, 0],
      speed: [0.1, 5],
      interruptible: true,
      blend: 'channel override',
      attachments: ['pick_up', 'put_down'].includes(name) ? ['hand.right'] : [],
      directions: ['left', 'right'],
    }
  }
