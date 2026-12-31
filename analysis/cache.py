from rev import *
import pathlib
b=json.load(open('../new-chat-4/outputs/Lock3/tide/board.json',encoding='utf8'))
refs=[(0,14),(0,838.8),(1,5.6),(1,199),(2,6),(2,567.4),(2,1014),(3,1),(3,239),(3,443),(3,1157),(3,1360.8)]
def cache(it):
 j,(i,t)=it
 frame((i,t,480 if i==5 else 640)).save('work/p%d.jpg'%j,quality=88)
with concurrent.futures.ThreadPoolExecutor(4) as e:list(e.map(cache,enumerate([(5,(x['start']+x['end'])/2) for x in b]+refs)))
