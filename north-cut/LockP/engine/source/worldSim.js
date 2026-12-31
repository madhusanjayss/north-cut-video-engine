import scenarios from '../../world/scenarios.json' with {type:'json'}
const clone=structuredClone
const check=v=>{if(!v)throw RangeError('Invalid scenario action or insufficient resources')}
const quantity=v=>{check(Number.isSafeInteger(v)&&v>=0);return v}
const money=s=>[...s.citizens,...s.businesses].reduce((n,c)=>n+c.cash+(c.bank||0),0)
function join(s){
 const id=s.citizens.length
 s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0
 s.citizens.push({id,name:['Ari','Mo','Lin','Jo'][s.seed%4]+' '+id,occupation:'customer',employer:null,location:3,destination:[9,11,15,13][s.seed>>>30],bank:0,cash:0,income:0,expenses:0,inventory:0,action:'walking',profile:s.seed%2?'saver':'spender',motivation:'food',available:true,reaction:'neutral'})
}
function hire(c,b){check(c.employer===null&&b.open);c.employer=b.id;b.employees.push(c.id);c.occupation=b.category;c.destination=b.location;c.available=false}
function fire(c,b){check(c.employer===b.id);b.employees.splice(b.employees.indexOf(c.id),1);c.employer=null;c.occupation='customer';c.available=true;c.reaction='surprised'}
function apply(s,e){
 const {type,amount=1}=e,a=quantity(amount),c=s.citizens[e.from??0],to=s.citizens[e.to??1],b=s.businesses[e.business??0]
 switch(type){
 case 'millionaire':for(const person of s.citizens)apply(s,{type:'mint',from:person.id,amount:Math.max(0,1000000-person.bank-person.cash)});break
 case 'mint':c.cash+=a;s.created+=a;c.reaction='excited';break
 case 'give':case 'transfer':{const key=type==='give'?'cash':'bank';check(key==='cash'||s.online);c[key]-=a;to[key]+=a;break}
 case 'purchase':{check(b.open&&b.inventory>=a);const cost=b.price*a;c.cash-=cost;b.cash+=cost;c.expenses+=cost;b.revenue+=cost;c.inventory+=a;b.inventory-=a;c.action='shopping';break}
 case 'salary':check(c.employer===b.id&&b.open);b.cash-=a;b.expenses+=a;c.cash+=a;c.income+=a;break
 case 'price':b.price=a;break
 case 'increase':b.price+=a;break
 case 'decrease':b.price-=a;break
 case 'add':b.inventory+=a;break
 case 'remove':b.inventory-=a;break
 case 'shortage':b.inventory=0;break
 case 'produce':check(b.open&&a<=b.capacity);b.inventory+=a;b.resources-=a*b.required;break
 case 'consume':b.resources-=a;break
 case 'resources':b.resources=a;break
 case 'employ':hire(c,b);break
 case 'dismiss':fire(c,b);break
 case 'automate':for(const id of b.employees.slice(0,a))fire(s.citizens[id],b);b.robots+=a;b.capacity+=4*a;break
 case 'close':b.open=false;break
 case 'reopen':b.open=true;break
 case 'population':check(a<=1000);for(let i=0;i<a;i++)join(s);break
 case 'route':check(a<25);c.destination=a;break
 case 'market':b.price=Math.max(1,Math.round(b.price*(1+s.elasticity*(s.citizens.length-b.inventory)/Math.max(1,s.citizens.length+b.inventory))));break
 case 'outage':s.online=false;break
 case 'restore':s.online=true;break
 default:throw Error('Unknown action '+type)
 }
 for(const c of s.citizens)for(const v of [c.bank,c.cash,c.inventory])quantity(v)
 for(const b of s.businesses)for(const v of [b.price,b.resources,b.cash,b.inventory,b.capacity])quantity(v)
 check(money(s)===s.initial+s.created)
 s.history.push({...e,tick:s.tick,total:money(s),price:b.price,inventory:b.inventory})
}
// The street and intersection form a shared two-edge corridor between locations.
export function route(from,to){return from===to?[]:from===20||to===19?[to]:from===19||to===20?(from===19&&to===20?[20]:from===19?[20,to]:[19,20]):[19,20,to]}
function travel(s){
 const traffic=s.traffic
 traffic.green=s.tick%6<3
 traffic.queue=[]
 let slots=traffic.green?3:0
 for(const c of s.citizens){
 const next=route(c.location,c.destination)[0]
 if(next==null)continue
 if(c.location===19&&slots--<=0){traffic.queue.push(c.id);c.action='waiting';continue}
 c.location=next;c.action=next===c.destination?'arrived':c.id%3?'walking':'driving'
 }
 traffic.vehicles=s.citizens.filter(c=>c.id%3===0).map(c=>({id:c.id,location:c.location,destination:c.destination}))
 traffic.congestion=traffic.queue.length/Math.max(1,s.citizens.length)
}
export class Simulation{
 constructor(o={}){
 this.config=clone(o)
 this.events=clone([...(scenarios[o.preset]?.events??[]),...(o.events??[])])
 this.speed=1;this.reset()
 }
 reset(){
 const o=this.config
 this.paused=false;this.credit=0
 const s=this.state={seed:o.seed??42,tick:0,online:true,elasticity:o.elasticity??.8,history:[],citizens:[],businesses:[9,11].map((location,id)=>({id,location,category:id?'manufacturing':'retail',employees:[],inventory:10,price:5,revenue:0,expenses:0,cash:500,capacity:4,open:true,resources:80,required:2,robots:0})),created:0,traffic:{green:true,queue:[],vehicles:[],congestion:0}}
 check(quantity(o.population??8)<=1000)
 for(let i=0;i<(o.population??8);i++){join(s);const c=s.citizens[i];c.cash=100;c.bank=200;if(i<4)hire(c,s.businesses[i%2])}
 s.initial=money(s)
 return this
 }
 start(){this.paused=false;return this}
 pause(){this.paused=true;return this}
 resume(){return this.start()}
 snapshot(){return clone({state:this.state,events:this.events,speed:this.speed,credit:this.credit,paused:this.paused,config:this.config})}
 load(x){Object.assign(this,clone(x));return this}
 branch(){return new Simulation().load(this.snapshot())}
 compare(other){return this.state.businesses.map((b,i)=>({inventory:b.inventory-other.state.businesses[i].inventory,price:b.price-other.state.businesses[i].price,revenue:b.revenue-other.state.businesses[i].revenue}))}
 export(){return JSON.stringify(this.state.history)}
 step(){
 const s=clone(this.state);s.tick++
 for(const e of this.events)if((e.tick??1)===s.tick)apply(s,e)
 travel(s);this.state=s;return this
 }
 advance(dt=1){if(!this.paused){check(Number.isFinite(dt*this.speed)&&dt*this.speed>=0&&dt*this.speed<=10000);this.credit+=dt*this.speed;while(this.credit>=1){this.step();this.credit--}}
 return this}
 replay(n=this.state.tick){this.reset();for(let i=0;i<quantity(n);i++)this.step();return this}
}
export function simulate(o={}){return new Simulation(o).advance(o.steps??6).state}

