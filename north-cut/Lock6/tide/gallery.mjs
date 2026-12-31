import {svg,g,dot as d,box as b,path as p} from '../engine/source/art.js'
import {draw,names,hand,expressions} from './cast.mjs'
import {harborArt as H} from '../assets/harbor.js'
import {sockets} from './sockets.mjs'
import {skyline,steel,cabin5,berth} from './quay.mjs'
import {minnow} from './stage.mjs'
import fs from 'node:fs'
import {Resvg} from '@resvg/resvg-js'
fs.mkdirSync('plates',{recursive:true})
let list=[],html='<meta charset=utf-8><style>body{background:#0e1c2b;color:#ffcb62;font:17px Arial;margin:3%}article{display:inline-grid;max-width:196px;vertical-align:top;margin:5px;background:#293f51;padding:10px}img{width:180px;height:190px;object-fit:contain}a{color:white;text-decoration:none}small{color:#b9ced8;padding-top:6px}input{position:sticky;top:10px;padding:12px;width:50%}</style><h1>North Cut / Drawing library 06</h1><input placeholder="Search names, views, states or modules" oninput="for(let f of document.querySelectorAll(\'article\'))f.style.display=f.textContent.toLowerCase().includes(this.value.toLowerCase())?\'inline-grid\':\'none\'"><br>'
function plate(id,art,src,pivot,anchors,use,state='variant',w=240,h=300){
let path='plates/'+id,xml=svg(art,w,h)
fs.writeFileSync(path+'.svg',xml)
fs.writeFileSync(path+'.png',new Resvg(xml,{fitTo:{mode:'width',value:320}}).render().asPng())
list.push({id,version:5,source:src,pivot,anchors,example:use,status:state,units:'960x540 scene units, x right, y down, clockwise degrees',orientation:0,mask:'SVG alpha',preview:path+'.png'})
html+='<article><a href="'+path+'.svg"><img src="'+path+'.png">'+id+'</a><small>'+src+' / '+use+'</small></article>'}
for(let [j,n] of names.entries()){
 for(let view of ([0,1,2,12,13].includes(j)?['three','profile','front','away','back']:['three']))plate('cast.'+n+'.'+view,draw(n,120,270,1,'idle','focused',false,'',0,{view}),'cast.mjs',[120,270],sockets.actor,'NC137','present / inspect view')
}
for(let k of Object.keys(expressions))plate('face.'+k,draw('nell',119,713,2.65,'idle',k,false,'',0),'cast.mjs',[119,713],sockets.actor,'expression preset')
for(let mode of ['open','point','pinch','pencil','tool','handle','ledge','rung','rope','wheel','slip','embrace'])for(let q of [-1,1])plate('hand.'+mode+(q<0?'.L':'.R'),g(120,122,hand(mode,q===1?'#35425a':'#d7a783',q),6),'cast.mjs',[120,122],{wrist:[0,0]},'grasp family','shared finger geometry')
for(let k in H)plate('prop.'+k,g(120,150,H[k],1.6),'../assets/harbor.js',[120,150],sockets[({tide_bell:'bell',mail_trolley:'rescue',tide_wheel:'wheel',work_lamp:'lamp'})[k]]||{},({tide_bell:'NC126',mail_trolley:'NC043',tide_wheel:'NC134',work_lamp:'NC135',lock_radio:'NC084',square_key:'NC056',flood_meter:'NC104'})[k],'present')
for(let j=0;j<3;j++)plate('minnow.'+['rescue','broken','rigged'][j],g(340,421,minnow(0,j>0,j===2,j===0,4),1.35),'stage.mjs',[340,421],sockets.boat,['NC045','NC113','NC131'][j],'present',700,460)
for(let i=0;i<3;i++)plate('harbor.'+['night','storm','morning'][i],skyline(1,i===2,i===1,false)+berth()+cabin5(),'quay.mjs',[0,0],sockets.bridge,'NC003','illustrative ensemble',960,540)
fs.writeFileSync('index5.html',html)
fs.writeFileSync('registry5.json',JSON.stringify({definitions:sockets,assets:list},null,2))
console.log(list.length)
