import {spawn} from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
const p=spawn(process.execPath,[path.join(process.env.USERPROFILE,'.gemini/antigravity/scratch/chrome-aistudio-mcp/server.mjs')],{stdio:['pipe','pipe','inherit']})
const send=(id,method,params)=>p.stdin.write(JSON.stringify({jsonrpc:'2.0',id,method,params})+'\n')
let b=JSON.parse(fs.readFileSync('R5_Edit_Overlay.json')).beats
send(1,'initialize',{protocolVersion:'2024-11-05',capabilities:{},clientInfo:{name:'edit',version:'1'}})
let text=b.filter((x,i)=>x.replace_voice||[8,9,10].includes(i)).map(x=>x.voice).join('\n\n')
fs.writeFileSync('pickup.txt',text)
send(2,'tools/call',{name:'inspect_aistudio_ui',arguments:{voice:'Sadaltager',style:'Narration',text,outPath:path.resolve('pickup.wav'),expression:'Low, conversational survival narrator, dry understated humor, brisk natural American English. Start quietly with urgency. Separate each paragraph with a short clean pause. Hold the question. Warm, wry final punchline.'}})
for await(let line of (await import('node:readline')).createInterface({input:p.stdout})){let o=JSON.parse(line);if(o.id==2){console.log(line.slice(0,1100));p.kill();break}}

