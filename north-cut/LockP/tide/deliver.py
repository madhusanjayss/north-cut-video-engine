from production import *
def run(s):sp.run(['ffmpeg','-v','error','-y']+s.split(),check=True)
assert all(P('takes/'+id+'.stamp').read_text()==version for _,_,id,_ in parts)
P('sequence5.txt').write_text(''.join(f"file 'takes/{id}.mp4'\n" for _,_,id,_ in parts))
run('-f concat -safe 0 -i sequence5.txt -i mix.wav -i chapters.txt -map 0:v -map 1:a -map_chapters 2 -c:v copy -c:a aac -b:a 192k -movflags +faststart ../../R5_Clean.mp4')
run('-i ../../R5_Clean.mp4 -vf ass=captions.ass -c:v libx264 -crf 18 -preset superfast -c:a copy -movflags +faststart ../../R5_Film.mp4')
