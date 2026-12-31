import {box as b,dot as d,g,path as p,txt,many,smooth,ink,blue,leaf,cream,red,teal,yellow,purple,grey,white,market} from './art.js'
import {art} from './objects.js'
import catalog from '../../presets/catalog.json' with {type:'json'}
export {chart} from './worldCharts.js'
export {simulate,Simulation} from './worldSim.js'
const colors=[leaf,blue,yellow,purple,red,'#ffba81']
const obj=(name,x,y,k=1,r=0)=>g(x,y,art[name].s,k,r)
const sites=[23,13,15,22,21,3,4,18,16,7,12,11,9,17,6]
const districts='Agricultural Educational Healthcare Technology Technology Residential Residential Recreation Government Financial Industrial Industrial Commercial Commercial Commercial'.split(' ')
const parent=[3,3,3,3,4,6,6,7,7,9,17,11,12,13,13,15,16,17,18,19,20,21,22,23,24]
export const locations=catalog.environment.map((name,id)=>{
 const j=sites.indexOf(parent[id]),x=j<0?480:108+j%5*186,y=j<0?245:90+Math.floor(j/5)*146
 return {id,name,x,y,district:districts[j]??'Central',building:parent[id],entrance:[x,y+38],exit:[x+10,y+38],focus:[x,y],interiors:parent.flatMap((v,i)=>v===parent[id]&&i!==parent[id]?[i]:[]),occupancy:0,state:'Normal',walkable:[40,406,880,48],safe:[40,25,880,425],interactions:[[175,306],[775,306]],compositions:[[480,236,1],[272,305,1.55],[681,302,1.55]]}
})
const sky=(t)=>b(-300,-100,1600,700,'#c6edfc',0,0)+d(826,82,47,yellow,0)+many(5,i=>obj('cloud',((i*248+t*7)%1200)-96,50+60*(i%2),1.6))+many(12,i=>b(i*96-50,155+i%3*24,98,208,'#a0cbdb',8,0))+b(-200,309,1390,290,'#93d6a3',0,0)
const tree=(x,y,k,t)=>g(x,y,b(-7,-89,14,89,'#ab754f')+g(0,-85,d(0,-15,44,leaf,3,60)+d(-16,-41,13,'#b4ef9f',0)+p('M0 52V-8M0 20L17 4M0 34L-17 15'),1,3*Math.sin(t+x)),k)
const person=(x,y,k,i,t,carry=false)=>g(x,y,d(0,1,16,'#628896',0,4)+g(0,-21,p('M-4 7l'+(-5-5*Math.sin(7*t+i))+' 14M4 7l'+(5+5*Math.sin(7*t+i))+' 14','none',5)+b(-11,-12,22,24,colors[i%6],8)+d(0,-19,13,cream)+d(-4,-20,2,ink,0)+d(4,-20,2,ink,0)+(carry?obj('bag',16,5,.29):'')),k)
const names={3:'PIP',4:'WILLOW COURT',6:'SUMMIT',7:'CITY BANK',9:'PIP’S MARKET',11:'WORKS',12:'DEPOT',13:'SCHOOL',15:'CLINIC',16:'CITY HALL',17:'ARCADE',21:'DATA',22:'LAB',23:'FARM'}
function facade(id,t,closed=false,night=false){
 const tower=[4,6,21].includes(id),temple=[7,16].includes(id),home=[3,13,23].includes(id),shop=[9,17].includes(id),factory=[11,12].includes(id)
 const c=colors[id%6],fill=night?yellow:blue,h=tower?310:202
 return b(-240,-h,480,h,home?cream:c,8)+
 (home||temple?p('M-269 -198L0 -304L269 -198Z',home?red:cream)+d(0,-245,22,white)+(id===13?p('M0 -259V-244L11 -241'):txt(0,-237,id===7?'$':id===16?'C':'•',24)):factory?b(-212,-275,39,98,red)+p('M-244 -200L-80 -282V-200L80 -282V-200L244 -282V-170H-244Z',grey):b(-250,-h-14,500,23,teal,6))+
 (tower?many(2,j=>many(7,i=>b(-217+i*64,-h+15+j*50,48,36,fill,4))):'')+
 (id===15?obj('hospital_sign',0,-246,1.25):id===16?obj('flag',0,-308,.68):'')+
 many(2,i=>g(i?143:-143,-80,b(-73,-52,146,105,fill,4)+p('M0 -51V53M-73 -8H73')+(temple?many(2,j=>b(-86+j*158,-74,19,155,white)):'')+(shop?many(3,j=>obj(id===17?['smartphone','bag','books'][j]:j%2?'apple':'bread',-42+j*42,32,.39)):'')))+
 b(-50,-121,100,121,ink)+b(-48,-119,96-(closed?0:65*smooth(Math.sin(t*2))),119,teal)+d(-36,-54,5,yellow)+
 (shop?many(12,i=>b(-246+i*41,-165,41,38,i%2?cream:red,9)):'')+
 (id===4?many(2,i=>g(i?142:-142,-41,b(-81,0,162,18,cream)+many(9,j=>b(-80+j*19,-28,5,28,ink))+b(-81,-34,162,9,cream))):id===6?many(3,i=>b(-41+i*30,-258-i*11,18,48+i*11,yellow)):id===13?obj('flag',214,-263,1.1):id===17?obj('bag',0,-244,1):id===3?obj('flower',-171,-53,.72):'')+
 b(-154,-196,308,37,ink,9)+txt(0,-169,closed?'CLOSED':names[id],25,white,282)
}
function signal(t,phase){return b(-4,-96,8,96,ink)+b(-18,-137,36,92,ink,9)+many(3,i=>d(0,-118+i*27,10,(phase??(t%8<4?0:t%8<5?1:2))===i?[red,yellow,leaf][i]:'#65707b',0))}
function city(t,n,cars,closed,night){
 return b(-300,-120,1600,850,'#a5dcaa',0,0)+many(4,i=>g(0,i*146,b(0,-17,960,34,grey,0,0)+b(0,-12,960,24,'#647582',0,0)+many(32,j=>b(j*30,0,14,1.5,cream,0,0))))+many(6,i=>b(i*186,-20,29,560,'#647582',0,0))+
 sites.map((id,j)=>{
 const {x,y}=locations[id]
 return g(x,y,b(-75,-69,150,104,cream,12,1)+b(-64,-62,128,74,leaf,12,0)+(id===18?obj('pond',0,-29,1.1):g(0,8,facade(id,t,closed,night),.218))+tree(-60,9,.23,t)+tree(58,-3,.21,t)+txt(0,29,names[id]??'PARK',13,ink,132))
 }).join('')+many(cars*3,i=>obj(['car','bus','taxi'][i%3],((i*281+55*t)%1020)-30,146*(i%3+1)+4,.33))+many(n,i=>person((i*117+t*19)%960,132+146*(i%3),.35,i,t))
}
function outdoors(id,t,n,cars,closed,night,road){
 const light=road&&(t<(road.switchAt??0)?road.previous:road.phase)
 const phase={off:-1,red:0,amber:1,green:2}[light]
 const lane=()=>road.vehicles.map((key,i)=>{
  const speed=road.speed??0,move=road.stop?road.stop*smooth(t/(road.ramp||1)):t*speed
  const x=road.startX-116*i+move
  return g(x,361,key==='car'?art.car.s.replaceAll(red,'#508add'):art[key].s,.95)
 }).join('')

 const street=[19,20].includes(id)
 const f=t%8,carX=f<2?105+105*f:f<5?315:315+225*(f-5)
 return sky(t)+(id===18?d(569,336,217,blue,3,18)+obj('flower',271,319,.7)+many(4,i=>tree(78+i*250,310,.8+i%2*.7,t))+obj('bicycle',784,314,1.2):id===23?many(9,i=>p('M'+(105*i)+' 310l'+(i-4)*66+' 190','none',30,'#d0a562'))+g(293,310,facade(23,t),.73)+g(735,305,p('M-45 0L-15 -156H15L45 0Z',cream)+g(0,-156,many(4,i=>g(0,0,p('M0 0L-16 -90L14 -98Z',red),1,i*90))+d(0,0,12,yellow),1,t*27)):street?many(3,i=>g(170+i*320,280,facade([4,9,6][i],t,closed,night),.59)):g(480,349,facade(id,t,closed,night)))+
 (street?b(0,285,960,117,'#627787',0,0)+many(13,i=>b(i*80,340,43,5,white,0,0))+(id===20?b(430,280,125,260,'#627787',0,0)+many(7,i=>b(385,291+i*16,43,9,white,0,0))+g(372,296,signal(t,phase),.79)+many(Math.min(n,3),i=>person(388+18*i,f<5?284+21*f:394,.49,i,t))+(road?lane():cars?many(Math.min(4,cars),i=>obj(i?'truck':'car',carX-130*i,363,.96))+obj('taxi',f<5?665:665-172*Math.min(.98,f-5),f<6?312:312+(f-6)*96,.85,-90*smooth(f-5)):''):obj('bus_stop',135,285,1.6)+many(cars,i=>obj(['bus','car','truck'][i%3],(t*114+Math.floor(i/2)*1220/Math.ceil(cars/2)+i%2*143)%1220-130,313+i%2*54,.9))):'')+
 (id===20?b(-160,401,590,230,'#edd4ae',0,0)+b(555,401,590,230,'#edd4ae',0,0):b(-160,street?401:350,1300,230,'#edd4ae',0,0))+many(10,i=>id===20&&[4,5].includes(i)?'':p('M'+i*109+' 410l'+(i-4)*15+' 130','none',2,'#d5b992'))+tree(63,388,1.5,t)+tree(906,387,1.68,t)+g(851,street?405:370,b(-4,-159,8,159,ink)+b(-28,-176,56,18,night?yellow:cream,6))+
 many(n,i=>i===0&&!street&&![18,23].includes(id)&&!closed?g(480+96*(1-Math.sin(2*t)),352,person(0,0,.85,i,t),1,0,'opacity="'+smooth(2*(1-Math.sin(2*t)))+'"'):person((i*(id===20?427:1020)/n+t*40)%(id===20?427:1020)-30,(street?424:375)+i%3*8,.78,i,t,i%4===2))
}
const furniture={
0:'bed,194,301,3.1 lamp,409,342,1.8 cupboard,777,288,2.9 alarm_clock,629,385,.65 books,856,386,.9',
1:'sofa,252,309,3.7 lamp,489,311,2.1 television,747,213,2.7 table,742,326,2.2',
2:'fridge,169,262,3.1 cupboard,771,245,2.2 table,688,321,2.7 bread,634,287,.9 milk,733,262,1.1',
5:'desk,207,303,3 desktop,208,229,1.9 cabinet,822,307,2.7 office_chair,427,320,2 calendar,782,103,1.2',
8:'safe,789,285,2.7 atm,152,278,2.6 desk,429,318,2.5 gold_bar,440,290,.9 security_camera,870,78,1',
10:'table,221,312,2.7 chair,78,346,1.8 pizza,211,255,1.1 table,729,312,2.7 burger,695,272,1 coffee,784,271,.9',
11:'gear,185,165,2 gear,305,149,1.1 wrench,773,158,1.9',
12:'shelf,200,269,3.5 crate,818,347,1.8 crate,818,221,1.8 box,682,369,1.4 truck,476,317,2.5',
14:'whiteboard,490,177,3 globe,135,252,1.5 desk,152,318,2.3 desk,769,325,2.2 open_book,751,269,1.2 backpack,875,384,.9',
21:'router,473,278,1.7',
22:'table,224,307,2.9 flask,164,241,1.6 flask,280,254,1.2 atom,739,129,2.2 desktop,753,274,1.7 desk,750,341,2'
}
function room(id,t,n,state,o){
 const off=/outage/.test(state),empty=/shortage|empty/.test(state),auto=/automation|upgraded|expansion/.test(state)
 if(id===9)return market()+(empty?many(2,i=>b(124+i*560,153,154,222,'#74bba5',5,0)+many(3,j=>b(120+i*560,207+j*74,163,9,cream))):'')+obj('cash_register',774,287,1.28)+many(n,i=>person(83+(i+.5)*310/Math.max(4,n)+5*Math.sin(t+i),416-i%2*11,Math.min(1.36,7/n),i,t,true))+(/closed/.test(state)?b(338,234,282,77,ink,12)+txt(479,288,'CLOSED',44,white):'')
 const industrial=[11,12,21].includes(id)
 const bg=o.background??(industrial?'#aec6d6':['#ffdfaa','#d7e8cf','#f7c4ac','#dae9f9'][id%4])
 return b(-200,-100,1400,700,bg,0,0)+b(0,305,960,103,colors[id%6],0,0)+b(0,396,960,15,cream)+b(-200,410,1400,240,'#e9c49b',0,0)+many(12,i=>p('M'+i*88+' 410l'+(i-5)*23+' 150','none',2,'#cdab89'))+
 (industrial?many(3,i=>p('M'+(60+i*25)+' 410V'+(32+i*19)+'H980','none',12,teal)):g(480,135,b(-121,-92,242,184,white,8)+b(-108,-79,216,158,blue)+obj('cloud',47*Math.sin(t*.35),-22,1.2)+p('M0 -80V80M-108 0H108')+b(-136,80,272,19,cream,5)))+
 many(2,i=>g(216+536*i,0,p('M0 0V50')+p('M-45 75Q0 2 45 75Z',yellow)+b(-46,75,92,9,cream,5)))+
 (!industrial?d(476,431,289,'#cf956f',0,37)+d(476,428,278,cream,0,29):'')+
 furniture[id].split(' ').map(item=>{let [name,x,y,s]=item.split(',');const v=o.furniture?.[name]??{}
 return v.hidden?'':obj(name,v.x??+x,v.y??+y,v.scale??+s,name==='gear'?(+x===185?1:-2)*t*37:0)
 }).join('')+
 (id===11?many(6,i=>obj('conveyor',106+i*150,363,1.54))+obj('crate',80+((off?0:t)*107)%810,276,1.1)+(auto?many(Math.min(3,o.simulation?.businesses[1].robots||3),i=>obj('robot_arm',205+i*264,244,1.42,9*Math.sin(t*3+i))):''):id===21?many(4,i=>g(113+i*166+(i>1?211:0),256,obj('server',0,0,3.35)+many(3,j=>d(-68,96*j-96,7,off?red:Math.sin(t*4+j+i)>0?yellow:leaf,0)))):[5,22].includes(id)?many(5,i=>b((id===5?153:704)+i*20,(id===5?229:274)-8,13,off?4:13+9*Math.sin(t*4+i),off?red:teal,1,0)):'')+
 obj('clock',industrial?480:80,113,.87)+g(industrial?480:80,113,p('M0 0V-19'),1,t*6)+many(n,i=>person((i*193+t*23)%964,414,.95,i,t))
}
export function environment(id=24,t=0,o={}){
 if(!locations[id])throw RangeError('Unknown environment '+id)
 const sim=o.simulation
 const store=sim?.businesses?.[0],factory=sim?.businesses?.[1]
 const inferred=sim?!sim.online?'Internet outage':id===9&&store?.inventory===0?'Supermarket shortage':id===11&&factory?.robots?'Factory automation':sim.traffic?.queue?.length>4?'Heavy traffic':'Normal':'Normal'
 const state=String(o.state??inferred).toLowerCase().replace(/[_-]/g,' '),night=/night|power outage/.test(state),closed=/closed|abandoned/.test(state)
 const n=/empty|absent|abandoned|closed/.test(state)?0:Math.max(0,Math.min(250,o.population??(sim?Math.min(id===20?7:5,sim.citizens.length):null)??(/busy|growth|growing/.test(state)?(id===24?54:9):/slowdown|declining/.test(state)?1:id===24?23:id===11?2:id in furniture?0:3)))
 const cars=/empty|abandoned/.test(state)?0:/heavy|busy/.test(state)?7:/reduced/.test(state)?1:3
 let content=id===24?city(t,n,cars,closed,night):id===9||id in furniture?room(id,t,n,state,o):outdoors(id,t,n,cars,closed,night,o.road)
 if(sim&&[9,11,20].includes(id)){
  const info=sim.created?'Cash created '+sim.created:id===9?'Stock '+store.inventory+'   ·   Price '+store.price:id===11?'Stock '+factory.inventory+'   ·   Robots '+factory.robots:'Queue '+sim.traffic.queue.length
  content+=b(17,14,284,42,ink,10)+txt(159,43,info,21,white,254)
 }
 const tint=night?'#14204a':/evening|emergency/.test(state)?'#f56238':/morning/.test(state)?'#ffee85':/afternoon/.test(state)?'#ffba68':''
 if(tint)content+='<g opacity="'+(night?(/power/.test(state)?.7:.46):.19)+'">'+b(-220,-110,1450,800,tint,0,0)+'</g>'
 if(/internet|power|technology|growth|slowdown|growing|declining|absent|heavy|reduced/.test(state))content+=b(692,12,250,39,ink,9)+txt(817,39,state.toUpperCase(),18,white,223)
 const z=Math.max(1,o.zoom??1),focus=Array.isArray(o.focus)?o.focus:locations[o.focus]?.focus??[480,236]
 return g(Math.min(0,Math.max(960*(1-z),480-z*focus[0])),Math.min(0,Math.max(472*(1-z),236-z*focus[1])),content,z)
}



