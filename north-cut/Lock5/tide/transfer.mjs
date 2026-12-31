import {draw,names} from './rig.mjs'
import {harborArt as H} from '../assets/harbor.js'
import {svg,g,box as b,dot as d,many} from '../engine/source/art.js'
import {Resvg} from '@resvg/resvg-js'
import {once} from 'node:events'
let clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
export function demonstrate(t,{width=960,height=540,subject='June',prop='lock_radio',step=31,depth=55}={}){
let x=width*.72,y=height*.78,scale=1.36
let name=names.find(n=>n.toLowerCase()==subject.toLowerCase())
let wall=b(0,0,width,height,'#263442')+many(9,j=>b(j*width/8,0,5,height,'#435976'))+d(width*.51,80,32,'#fcecbe')
let h=smooth((t-1.1)/1.7),reach=smooth(t/1.1)-smooth((t-2.8)/.92)
let objX=x-scale*(68+25*h),objY=y-scale*(101+61*h+20*Math.sin(h*Math.PI))
let art=wall+b(0,y,width,height-y,"#4f5961")+many(2,j=>b(x-scale*(95+25*j),y-scale*(71+61*j),scale*54,13,'#dc9659'))+g(objX,objY,H[prop],.81)
art+=draw(name,x,y,scale,'idle','focused',true,'',t,{view:'profile',hands:[[-34,-95],[31+reach*((x-objX)/scale-31),-94+reach*((objY-y)/scale+94)]],hand:reach>=.999?'grip':'open'})
if(t>=4){
 let f=clamp((t-4)/4)*8,k=Math.min(7,Math.floor(f)),p=smooth(f-k),root=width*.82-depth*f,base=height*.84-step*f
 let feet=[0,1].map(j=>{let start=k-(k+j)%2,slot=Math.max(0,start),to=Math.min(8,k+1),moving=(k+j)%2
 let pos=slot+(moving?p*(to-slot):0)
 return [root-(width*.82-depth*pos),height*.84-step*pos-base-10-(moving?Math.sin(p*Math.PI)*31:0)]})
 art=wall+many(9,j=>b(width*.82-depth*j-depth*.5,height*.84-step*j,depth,height,'#51636b'))+draw(name,root,base,1,'idle','alert',true,'',t,{feet,view:'profile',tilt:6,look:3})
}
return svg(art)}
for(let f=0;f<240;f++){
 let png=new Resvg(demonstrate(f/30)).render().asPng()
 if(!process.stdout.write(png))await once(process.stdout,'drain')
}

