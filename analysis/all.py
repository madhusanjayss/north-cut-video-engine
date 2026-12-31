from rev import *
b=json.load(open('../new-chat-4/outputs/Lock3/tide/board.json',encoding='utf8'))
for j in range(0,142,40):sheet(5,[(r['start']+r['end'])/2 for r in b[j:j+40]],5,208,'all'+str(j))
