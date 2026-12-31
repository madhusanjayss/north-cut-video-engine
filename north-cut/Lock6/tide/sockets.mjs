export const names='lock_keeper nell kit Mira Sol Leo Rae Cal Bev Tom Gwen Ash june surveyor Jean Gil Ned Pat Lex Lou Em Hal Vic Joy'.split(' ')
export const sockets={
 actor:{soleL:[-20,0],soleR:[20,0],toeL:[-1,-4],toeR:[39,-4],elbowL:[-50,-128],elbowR:[50,-128],palmL:[-47,-94],palmR:[47,-94],eyes:[0,-212],snag:[-22,-174]},
 bridge:{ledgeL:[614,279],ledgeR:[652,279],bumperL:[580,323],bumperR:[616,314],hinge:[428,107]},
 rescue:{eye:[0,-47],rimL:[-42,-22],rimR:[-14,-22]},toolbox:{handle:[0,-41]},lamp:{handle:[0,-44]},cup:{handle:[-18,0]},
 booth:{switch:[614,154],mic:[414,256]},brake:{key:[0,0],pawl:[33,13]},boat:{bow:[231,-84],mast:[36,-269],hinge:[-66,-137],guide:[186,-65],hornL:[155,-67],hornR:[178,-67]},bell:{clapper:[0,35],hanger:[0,-39]},wheel:{spoke:[-41,0]},ladder:Object.fromEntries(Array.from({length:12},(_,j)=>['rung'+j,[0,30*j]])),stairs:Object.fromEntries(Array.from({length:9},(_,j)=>['tread'+j,[180+51*j,202+27*j]]))}
export const transform=([x,y],X,Y,z=1,deg=0)=>{let a=deg*Math.PI/180;return [X+z*(x*Math.cos(a)-y*Math.sin(a)),Y+z*(x*Math.sin(a)+y*Math.cos(a))]}
export const socket=(key,...args)=>{let [obj,part]=key.split('.');return transform(sockets[obj][part],...args)}
export const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
export function elbow([x,y],[a,b],side=1,len=51){let dx=a-x,dy=b-y,r=Math.max(1,Math.hypot(dx,dy)),v=Math.sqrt(Math.max(0,len*len-r*r/4))*side/r;return [x+dx/2-dy*v,y+dy/2+dx*v]}
export function soles({phase=0,gait=false,seated=false,stride=37,width=20}={}){
return [-1,1].map(s=>{
 if(!gait)return [s*width,-10-(seated?34:0)]
 let v=((phase/(2*Math.PI)+(s>0?.5:0))%1+1)%1,r=(v-.5)*2
 return [v<.5?stride*(1-4*v):stride*(2*ease(r)-1),-10-(v<.5?0:26*Math.sin(Math.PI*r))]})}
export function stairsAt(t,origin,dx,dy,count,scale=1){
let n=Math.min(count,Math.max(0,t*count)),k=Math.floor(n),root=[origin[0]+dx*n,origin[1]+dy*n]
return {root,feet:[0,1].map(j=>{let u=(k+j)%2,step=Math.max(0,k-u),v=u?ease(n-k):0,to=Math.min(count,k+1),p=step+(to-step)*v;if(n===count)p=count;return [(p-n)*dx/scale,-10+((p-n)*dy-20*Math.sin(v*Math.PI))/scale]})}}
export function suspension(t,pivot,length,angle){let a=angle*(1-ease(t));return [pivot[0]+length*Math.sin(a),pivot[1]+length*Math.cos(a)]}
export function grip(target,x,y,z,flip=false){return [(target[0]-x)/z*(flip?-1:1),(target[1]-y)/z]}
export const probes=[]
export function mark(name,point,target){if(process.env.TRACE)probes.push([name,...point,...target])}

