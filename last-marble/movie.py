from gpu import *
import json,sys,subprocess as sp,time
cuts=json.load(open('timeline.json'))
W=int(sys.argv[1]);H=W*9//16
start(W,H)
if len(sys.argv)>2:cuts=[[0,0],[1,150]]
out='Ball' if len(sys.argv)>2 else 'Marble'
enc=sp.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','15','-i','-','-i','mix.wav','-vf',"vflip,subtitles=Marble.srt:force_style='FontName=Arial,FontSize=14,Bold=1,Outline=1.2,MarginV=14'" if out=='Marble' else 'vflip','-r','30','-pix_fmt','yuv420p','-c:v','libx264','-preset','ultrafast','-crf','18','-c:a','aac','-shortest',out+'.mp4'],stdin=sp.PIPE)
z=time.time()
for (i,a),(_,b) in zip(cuts,cuts[1:]):
 for k in range(a+(a%2),b,2):enc.stdin.write(render(i,(k-a)/(b-a),k/30))
 print(i,round(time.time()-z,1),flush=True)
enc.stdin.close();assert enc.wait()==0
