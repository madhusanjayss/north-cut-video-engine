from pathlib import Path as P
s=P('stage.mjs').read_text(encoding='utf-8-sig')
s=s.replace('let splash=',P('inserts.txt').read_text(encoding='utf-8-sig')+'\nlet splash=')
P('tmp6').write_text(s,encoding='utf8')
P('tmp6').replace('stage.mjs')

