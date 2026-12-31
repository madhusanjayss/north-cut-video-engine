import fs from 'node:fs'
import {draw,names,hand} from './people.mjs'
import {harborArt} from '../assets/harbor.js'
import {svg,g,box as b,dot as d,txt,path as p} from '../engine/source/art.js'
import {Resvg} from '@resvg/resvg-js'
fs.mkdirSync('library',{recursive:true})
let items=[],html='<meta charset=utf-8><style>body{background:#152337;color:white;font:18px Arial;margin:40px}figure{display:inline-block;background:#384d63;padding:12px;margin:5px}img{height:220px;width:173px}a{color:white}</style><h1>North Cut / Cast and equipment</h1>'
function add(id,art,origin,source,anchors){
let file='library/'+id
let v=svg(art,240,300)
fs.writeFileSync(file+'.svg',v);fs.writeFileSync(file+'.png',new Resvg(v).render().asPng())
items.push({id,version:3,source,origin,anchors,size:[240,300],preview:file+'.png'})
html+='<figure><a href="'+file+'.svg"><img src="'+file+'.png"><br>'+id+'</a></figure>'}
names.forEach(n=>add('cast.'+n,draw(n,120,278,1,'idle','',false,'',0),[120,278],'people.mjs',{feet:[0,0],neck:[0,-182]}))
for(let [k,v] of Object.entries(harborArt))add('prop.'+k,g(120,150,v,1.9),[120,150],'../assets/harbor.js',{pivot:[0,0]})
for(let k of ['point','grip','slip','open'])add('hand.'+k,g(120,121,hand(k),6),[120,121],'people.mjs',{wrist:[0,0]})
fs.writeFileSync('library.html',html)
fs.writeFileSync('manifest.json',JSON.stringify(items,null,2))
let plan=b(0,0,960,540,'#132337',0,0)+b(0,151,960,161,'#245d73')+b(296,118,13,223,'#dbb563')+b(747,118,13,223,'#dbb563')+b(490,82,114,70,'#638b99')+b(85,75,159,64,'#4f796f')+p('M245 91H490M170 139V379H561V152','none',4,'#efbe64')
for(let [x,y,l] of [[162,112,'Canteen'],[547,123,'Cabin'],[92,230,'City'],[880,230,'Sea'],[316,364,'River gate'],[752,364,'Sea gate'],[509,251,'Chamber'],[361,69,'Cable'],[355,412,'Tunnel'],[664,127,'Stairs'],[653,187,'Landing'],[480,490,'NORTH CUT   /   SITE PLAN']])plan+=txt(x,y,l,20,'white')
fs.writeFileSync('plan.svg',svg(plan))
