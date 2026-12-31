import {spawnSync} from 'node:child_process'
const [start,end]=process.argv.slice(2).map(Number)
for(let n=start;n<end;n+=105){
 const r=spawnSync(process.execPath,['native.mjs',String(n),String(Math.min(end,n+105))],{stdio:['ignore','inherit','inherit']})
 if(r.status!==0)throw Error('Render failed at '+n)
}

