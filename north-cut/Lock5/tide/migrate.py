from pathlib import Path as P
s=P('draw4.mjs').read_text(encoding='utf-8-sig')
def extract(a,b):
 global s
 z=s[s.index(a):s.index(b,s.index(a))]
 s=s.replace(z,'')
 return z
dial=extract('let dial =','let windowWall')
actor=extract('let P=','let ghost=')
extract('let zoom = still','let ghost=')
extract('let sea = (y)','let storm =')
extract('let back =','let warehouse =')
s=s.replace('let storm =','let sea=y=>surface(y,t,i>=137)\nlet storm =').replace('let warehouse =','let sky=skyline(t,dawn,storm,dusk),sun=686,sy=91,back=sky\nlet warehouse =')
s="import {skyline,surface} from './quay.mjs';import {stage} from './stage.mjs';import {probes} from './sockets.mjs'\n"+s.replace('./rig.mjs','./cast.mjs').replace('performance.json','board5.json').replace('function frame','export function frame')
s=s.replace('let note = {',dial+actor+"""
const compose=art=>{
 const view=r.camera,scale=view.scale
 let layer=g((1-scale)*view.x,(1-scale)*view.y,art,scale)
 if(r.stamp&&a<2.6)layer+=b(47,38,148,44,Y,5)+T(121,69,'DAY '+r.stamp,27,D)
 if(process.env.TRACE){
 let points=probes.splice(0)
 for(let [key,x,y,X,Z] of points){
 const err=2*scale*Math.hypot(X-x,Z-y)
 fs.appendFileSync(process.env.TRACE,[Math.round(t*30),key,2*(view.x+(x-view.x)*scale),2*(view.y+(y-view.y)*scale),2*(view.x+(X-view.x)*scale),2*(view.y+(Y-view.y)*scale),err].join(',')+'\\n')
 layer+=d(view.x+(X-view.x)*scale,view.y+(Y-view.y)*scale,4,err>3?R:'#42ffe1',1)}
 layer+=T(480,47,r.id+'   F'+Math.round(t*30)+'    '+points.length+' anchors',25,W)
 }
 return svg(grade(layer).replace('url(#lens)','none'))
}
probes.length=0
let staged=stage({i,t,r,a,u,sky,cabin,roomWall,warehouse,shaft,rail,dial,tag,P,s})
if(staged!==null)return compose(staged)
let note = {""")
s=s[:s.index('if(r.stamp&&a<2.6)s+=')]+s[s.index('s=direct({'):s.index('let child=r.children')]+'return compose(s)}\nexport {rows}\n'
P('scenes.mjs').write_text(s,encoding='utf8')

