import {frame,rows} from './scenes.mjs'
import {Resvg} from '@resvg/resvg-js'
import {once} from 'node:events'
import fs from 'node:fs'
let [l,h,mode]=process.argv.slice(2)
for(let [i,r] of rows.entries()){
let [start,end]=r.frames
for(let f=Math.max(+l,start);f<Math.min(+h,end);f+=mode==='test'?Math.ceil((end-start)/4):1){
let scene=frame(r,i,f/30)
if(mode=='test')continue
let img=new Resvg(scene,{fitTo:{mode:'width',value:1920},font:{loadSystemFonts:false,fontFiles:['C:/Windows/Fonts/trebucbd.ttf']}}).render()
if(mode==='png')fs.writeFileSync('check'+f+'.png',img.asPng())
else if(!process.stdout.write(img.pixels))await once(process.stdout,'drain')
}}
