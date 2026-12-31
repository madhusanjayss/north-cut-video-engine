import json,os,pathlib,subprocess
p=pathlib.Path.cwd()
base=(p/'../../../new-chat-4/outputs/The_Invisible_City').resolve()
v=[x['line'] for s in json.load(open('board.json',encoding='utf8')) for x in s['voice']]
groups=[0,17,30,42,54,68,84,104]
if __name__=='__main__':
 for i,(a,b) in enumerate(zip(groups,groups[1:])):
  t=' '.join(v[a:b])
  print(i,len(t.split()),flush=True)
  req=p/f'{i}.json'
  req.write_text(json.dumps(dict(text=t,outPath=str(p/f'{i}.wav'),voice='Sadaltager',style='Narration',expression='American English, warm medium low male storyteller. Tell one listener a fast suspenseful funny sci-fi adventure at 155 words per minute, dry humor, clear short pauses after sentences, Bea pronounced Bee. Speak all words including the ending.',timeoutMs=240000)))
  if not (p/f'{i}.wav').exists():
   subprocess.run(['node','automation/mcp.mjs','generate_tts_chunk',str(req)],cwd=base,env={**os.environ,'TIC_MCP':str(base/'temporary/earth-original.mjs')})
  if not (p/f'{i}.wav').exists():break


