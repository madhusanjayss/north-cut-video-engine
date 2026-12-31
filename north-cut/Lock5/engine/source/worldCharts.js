import {box as b,dot as d,g,path as p,txt as text,many,smooth,ink,blue,leaf,cream,red,teal,yellow,purple,grey,white} from './art.js'
const colors=[leaf,blue,yellow,purple,'#ffa186','#6acac7','#ee99cc','#a1aeeb']
const line=(x,y,X,Y,c=ink,w=3)=>p('M'+x+' '+y+'L'+X+' '+Y,'none',w,c)
const fmt=v=>Math.abs(v)>=1e5||Math.abs(v)<.01&&v!==0?v.toExponential(1):String(+v.toFixed(2))
const short=x=>String(x).length>15?String(x).slice(0,14)+'…':String(x)
const label=(x,y,s,w=100,z=17,c=ink)=>text(x,y,s,z,c,w*.88)
export function chart(o={},t=1){
 const k=o.donut?20:Number(o.type??0),a=smooth(t/(o.duration||1)),raw=o.values??[],n=raw.length
 if(n>8||!raw.every(Number.isFinite)||o.from&&(!Array.isArray(o.from)||o.from.length!==n||!o.from.every(Number.isFinite))||!Number.isInteger(k)||k<0||k>20)throw RangeError('Use a chart ID 0–20 and up to eight finite values')
 const data=raw.map((v,i)=>({v:o.from?.[i]!=null?o.from[i]*(1-a)+v*a:v,name:short(o.labels?.[i]??(i+1)),c:i===o.highlight?red:colors[i],i}))
 const head=b(-198,-133,396,266,cream,20)+text(0,-98,o.title??['Comparison','Trend','Share','Percentage','Progress','Count','By value','Balance','Timeline','Flow','Network','Supply & demand','Money flow','Population','Before / after','Ranking','Heatmap','Relationships','Resources','Total','Share'][k],22,teal,320)
 const empty=s=>head+text(0,20,s,18,ink,300)
 if(!n)return empty('No data')
 const min=Math.min(0,...raw,...data.map(q=>q.v)),max=Math.max(0,...raw,...data.map(q=>q.v)),span=max-min||1,abs=Math.max(max,-min)||1
 const step=348/n,h=188/n,X=i=>-174+step*(i+.5),Y=v=>74-135*(v-min)/span,row=i=>-77+h*(i+.5)
 const sum=data.reduce((s,q)=>s+q.v,0),each=f=>data.map(f).join(''),val=(q)=>fmt(q.v)
 if([2,13,18,20].includes(k)&&(sum<=0||min<0))return empty('Needs positive total and nonnegative values')
 const legend=each((q,i)=>d(14,row(i),6,q.c,2)+label(86,row(i)+5,q.name,110)+label(157,row(i)+5,val(q),53))
 if(k<2)return head+line(-179,Y(0),179,Y(0))+each((q,i)=>{
 const x=X(i),y=Y(q.v*a),y0=Y(0)
 return (k===0?b(x-step*.32,Math.min(y,y0),step*.64,Math.abs(y-y0),q.c,3):((i?line(X(i-1),Y(data[i-1].v*a),x,y,teal,4):'')+d(x,y,7,q.c)))+label(x,y+(q.v>=0?-10:19),val(q),step)+label(x,117,q.name,step)
 })
 if(k===2||k===20){
 let theta=-Math.PI/2
 return head+legend+g(-91,14,each(q=>{
 const r=76,t0=theta,f=q.v/sum*a
 theta+=2*Math.PI*f
 const pt=x=>r*Math.cos(x)+' '+r*Math.sin(x)
 return !f?'':f>=1?d(0,0,r,q.c):p('M0 0L'+pt(t0)+'A76 76 0 '+(f>.5?1:0)+' 1 '+pt(theta)+'Z',q.c,2)
 })+(k===20?d(0,0,40,cream)+label(0,7,fmt(sum),70):''))
 }
 if(k===3||k===4||k===15){
 if(k===3&&raw.some(x=>x<0||x>100))return empty('Choose percentages from 0 to 100')
 if(k===15)data.sort((a,b)=>b.v-a.v)
 return head+each((q,i)=>{
 const y=row(i),w=184,H=Math.min(h*.6,26),base=k===3?0:-min/span,v=k===3?Math.max(0,Math.min(1,q.v/100)):base+a*q.v/span
 return label(-127,y+5,(k===15?i+1+'. ':'')+q.name,97)+b(-72,y-H/2,w,H,white,5,2)+b(-72+w*Math.min(base,v),y-H/2,w*Math.abs(v-base)*(k===3?a:1),H,q.c,4,1)+label(149,y+5,val(q)+(k===3?'%':''),65)
 })
 }
 if(k===5||k===6||k===14||k===16){
 const cols=n<=3?n:Math.ceil(n/2),w=350/cols,H=n>3?90:150
 return head+each((q,i)=>g((i%cols-(cols-1)/2)*w,15+(n>3?(Math.floor(i/cols)-.5)*H:0),
 (k===16?'<g opacity="'+(.12+.88*a*(q.v-min)/span)+'">'+b(4-w/2,4-H/2,w-8,H-8,q.i===o.highlight?teal:red,9)+'</g>':k===14?b(7-w/2,22-65*a*Math.abs(q.v/abs),w-14,65*a*Math.abs(q.v/abs),q.c,6):k===6?d(0,-8,Math.min(w*.43,H*.34)*(.25+.75*a*Math.sqrt(Math.abs(q.v/abs))),q.c):line(-w*.34,13,w*.34,13,q.c,7))+label(0,2,fmt(k===5?q.v*a:q.v),w-8,k===5?54:27)+label(0,k===6||k===14?H*.44:34,q.name,w-10)))
 }
 if(k===7){
 if(n!==2)return empty('Choose two quantities')
 const tilt=18*a*(data[1].v-data[0].v)/span+3*Math.sin(Math.PI*a)
 return head+p('M-50 100L0 -8L50 100Z',teal)+g(0,0,line(-120,0,120,0,ink,7)+d(0,0,9,yellow)+each((q,i)=>g(i?110:-110,0,p('M-56 43L0 0L56 43Z',white)+b(-60,40,120,34,q.c,10)+label(0,63,q.name,112)+label(0,-10,val(q),100,24),1,-tilt)),1,tilt)
 }
 if(k===8||k===9||k===12||k===18){
 const start=-174
 let offset=start
 return head+(k===8?line(start,10,start+a*348,10,teal,6):'')+each((q,i)=>{
 const x=X(i),w=k===18?348*q.v/sum:0,left=offset
 offset+=w
 return (k===18?b(left,0,w*a,25,q.c,2)+line(left+w/2,25,x,57,q.c,2):k===8?d(x,10,6+6*a,q.c):g(x,10,(i<n-1?line(0,0,step*.68*a,0)+g(step*.68*a,0,p('M-9 -6L0 0L-9 6',ink)):'')+(k===12?d(0,0,Math.min(24,step*.28),q.i===o.highlight?red:yellow)+label(0,6,'$',26):b(-step*.28,-19,step*.56,38,q.c,8)),.8+.2*a))+label(x,-30,val(q),step)+label(x,79,q.name,step,17,q.i===o.highlight?'#a33231':ink)
 })
 }
 if(k===10||k===17){
 const pos=i=>[(106+18*a)*Math.cos(2*Math.PI*i/n),(60+10*a)*Math.sin(2*Math.PI*i/n)]
 return head+g(0,15,each((q,i)=>{let [x,y]=pos(i),[u,v]=k===10?pos((i+1)%n):[0,0];return line(x,y,x+(u-x)*a,y+(v-y)*a,teal,4)})+(k===17?d(0,0,15,ink):'')+each((q,i)=>g(...pos(i),b(-38,-20,76,40,q.c,9)+label(0,-2,q.name,70,14)+label(0,15,val(q),70,14))))
 }
 if(k===11){
 if(n<2)return empty('Use two or more price points')
 const supply=data.map(q=>q.v),demand=o.demand??[...supply].reverse()
 if(demand.length!==n||!demand.every(Number.isFinite))throw Error('Demand must match supply')
 const top=Math.max(...supply,...demand,0),low=Math.min(...supply,...demand,0),py=v=>78-(v-low)*117/(top-low||1)
 return head+label(-90,-67,'Supply',118,17,teal)+label(85,-67,'Demand',118,17,'#a33231')+line(-176,py(0),176,py(0))+[supply,demand].map((s,j)=>each((q,i)=>{const y=py(s[i]*a),x=X(i),c=j?red:teal;return (i?line(X(i-1),py(s[i-1]*a),x,y,c):'')+d(x,y,q.i===o.highlight?7:5,c,q.i===o.highlight?3:1)+label(x,y+(s[i]>= (j?supply:demand)[i]?-8:16),j&&s[i]===supply[i]?'':fmt(s[i]),step,14)+(j?label(x,116,q.name,step):'')})).join('')
 }
 if(k===13)return head+legend+many(100,i=>{
 let u=0,c=data.find(q=>(u+=q.v/sum)>(i+.5)/100)?.c
 return g(-171+17*(i%10),-65+18*Math.floor(i/10),d(0,-3,3,c,1)+b(-5,1,10,8,c,3,1),i<a*100?1:.12)
 })
 return head+each((q,i)=>g(X(i),-24,label(0,-18,q.name,step)+label(0,17,val(q),step*.8,25,q.i===o.highlight?red:ink)+(i?label(-step/2,17,'+',16):'')))+label(0,74,'= '+fmt(sum),284,42+8*a,teal)
}




