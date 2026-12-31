import fs from 'node:fs'
import {frame,rows} from './diagnostics.mjs'
import {draw,names} from './cast.mjs'
import {probes} from './sockets.mjs'
process.env.TRACE='contacts.csv'
fs.writeFileSync('contacts.csv','frame,socket,x,y,targetX,targetY,error1080\n')
let idle=[]
for(let n of names.slice(0,3).concat(['june','surveyor']))for(let view of ['front','three','profile','away','back']){
 probes.length=0
 for(let i=0;i<90;i++)draw(n,200,420,1.26,'idle','focused',false,'',i/30,{view})
 let delta=Math.max(...probes.map(([name,x,y])=>Math.hypot(x-probes.find(p=>p[0]===name)[1],y-probes.find(p=>p[0]===name)[2])))
 idle.push({n,view,samples:90,peak:delta*2})}
fs.writeFileSync('idle.json',JSON.stringify(idle,null,1))
for(let [i,r] of rows.entries()){
 for(let f=r.frames[0];f<r.frames[1];f++)frame(r,i,f/30)
 if(i%15===0)console.log(i)
}

