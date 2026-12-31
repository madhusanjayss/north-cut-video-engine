import {draw} from './cast.mjs'
import {minnow} from './stage.mjs'
import {suspension,stairsAt,socket,ease} from './sockets.mjs'
import {steel,surface,grad} from './quay.mjs'
import {g,box as b,dot as d,path as p,svg,many as m} from '../engine/source/art.js'
import {harborArt as H} from '../assets/harbor.js'
import {once} from 'node:events'
import {Resvg} from '@resvg/resvg-js'
export function pass(t,{carrier='june',partner='Mira',origin=[187,438],dx=113,dy=-37,size=1.16,angle=1.05}={}){
let u=Math.min(1,Math.max(0,(t-1.45)/3.95))
let {root:[x,y],feet}=stairsAt(u,origin,dx,dy,3,1.08)
let right=origin[0]+dx*3+168,top=origin[1]+dy*3,grab=ease(t/.94),leave=ease((t-6.24)/.81),take=ease((t-5.43)/.78)
let tx=x+76+leave*79,ty=y-113-43*ease((t-.95)/.5)+45*leave
let set=grad('demo','#3a354b','#bf7c62')+b(-40,-40,1100,720,'url(#demo)')+m(9,j=>b(j*146-36,-41,14,577,'#333749'))+m(4,j=>steel(origin[0]-dx/2+j*dx,origin[1]+dy*j,j===3?470:dx,340))+steel(origin[0]+47,origin[1]-24,63,27)
let prop=g(tx,ty+44*size,H.work_lamp,size)
let a=draw(carrier,x,y,1.08,'idle','focused',false,'',t,{targets:[[x-32,y-128],[x+37+(tx-x-37)*grab*(1-leave),y-93+(ty-y+93)*grab*(1-leave)]],view:'profile',hand:'handle',feet})
let bdy=draw(partner,right,top,1.03,'idle','happy',true,'',t,{view:'profile',hand:'handle',targets:[[right+40,top-114],[right-41+(tx-right+41)*take,top-94+(ty-top+94)*take]]})
return g(480*(1-angle),270*(1-angle),set+prop+a+bdy,angle)}
export function mooring(t,{angle=-16,length=183,pivot=[368,68]}={}){
let [x,y]=suspension(t/4,pivot,length,1.1)
return surface(0,t)+g(429,360,minnow(t,true,true,false,4),1.33,angle+sin(t*3)*3)+p('M'+pivot+'L'+[x,y],'none',4,'#ffc75a')+g(x,y+47,H.mail_trolley)+d(...pivot,17,'#eee3ce')}
const sin=Math.sin
for(let f=0;f<375;f++){
let pic=new Resvg(svg(f<240?pass(f/30):mooring(f/30-8))).render()
if(!process.stdout.write(pic.pixels))await once(process.stdout,'drain')}
