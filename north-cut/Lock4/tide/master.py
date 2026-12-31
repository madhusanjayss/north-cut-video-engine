from batch import *
P('sequence.txt').write_text(''.join(f"file 'take{x}.mp4'\n" for x,y in parts))
def run(args):sp.run(('ffmpeg -v error -y '+args).split(),check=True)
if 'samples' in sys.argv:
 for j,(l,h) in enumerate(tests):
  P('sample.txt').write_text(''.join(f"file 'take{x}.mp4'\n" for x,y in subset([(l,h)])))
  run(f'-f concat -safe 0 -i sample.txt -ss {l} -t {h-l} -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k test{j}.mp4')
 quit()
run('-f concat -safe 0 -i sequence.txt -i mix.wav -i chapters.txt -map 0:v -map 1:a -map_chapters 2 -c:v copy -c:a aac -b:a 192k -movflags +faststart ../../R4_Clean.mp4')
run('-i ../../R4_Clean.mp4 -vf ass=captions.ass -c:v libx264 -crf 17 -preset superfast -c:a copy -movflags +faststart ../../R4_Film.mp4')
