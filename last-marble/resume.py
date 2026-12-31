from voice import *
def recover(i):
 return subprocess.run(['node','automation/mcp.mjs','download_voice',str(p/f'{i}.json')],cwd=base,env={**os.environ,'TIC_MCP':str(base/'temporary/earth-recover.mjs')})
for i in range(1,7):
 if not (p/f'{i}.wav').exists():
  if (p/f'{i}.json').exists():recover(i)
  if not (p/f'{i}.wav').exists():subprocess.run(['python','voice.py'])
  if not (p/f'{i}.wav').exists():recover(i)
