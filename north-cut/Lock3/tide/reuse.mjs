import {draw,hand} from './people.mjs'
import {harborArt as H} from '../assets/harbor.js'
import {svg,g,box as b,dot as d,many} from '../engine/source/art.js'
import {Resvg} from '@resvg/resvg-js'
import {once} from 'node:events'
export function reach(t,{name='june',prop='work_lamp',target=[380,199],duration=3,contact=.43,release=.71,camera=1}={}){
let phase=t/duration,k=Math.max(0,Math.min(phase/contact,1,(1-phase)/(1-release))),[x,y]=target
let wall=b(-200,-200,1400,1000,'#4b343f')+many(7,j=>b(35+j*152,3,139,374,'#604447'))+b(375,y+35,500,24,'#b37c59')+d(532,87,29,'#fcd39c')
return svg(g((1-camera)*362,(1-camera)*225,wall+draw(name,x-81,y+145,1,'idle','',false,'',t,{hands:[[-33,-101],[35+k*46,-102-43*k]],hand:k===1?'grip':'open'})+g(x+18,y,H[prop],.75)+(k===1?g(x,y,hand('grip')):''),camera))}
if(process.argv[1].endsWith('reuse.mjs'))for(let j=0;j<90;j++){let img=reach(j/30,{camera:j<42?1:1.6});if(!process.stdout.write(new Resvg(img).render().asPng()))await once(process.stdout,'drain')}
