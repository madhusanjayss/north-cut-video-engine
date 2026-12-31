"""Flag likely visual transitions for human review. Requires FFmpeg on PATH."""
import argparse,csv,re,subprocess
from pathlib import Path
p=argparse.ArgumentParser()
p.add_argument("film",type=Path)
p.add_argument("csv",type=Path)
p.add_argument("--seconds",type=float)
p.add_argument("--threshold",type=float,default=.12)
a=p.parse_args()
if a.csv.suffix.lower()!=".csv" or a.csv.resolve()==a.film.resolve():p.error("Choose a separate CSV")
duration=float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",str(a.film)]))
end=min(a.seconds or duration,duration)
if end<=0 or not 0<a.threshold<1:p.error("Check duration and threshold")
vf=f"scale=256:144,crop=256:116:0:0,select='gt(scene,{a.threshold})',showinfo"
r=subprocess.run(["ffmpeg","-nostats","-hide_banner","-t",str(end),"-i",str(a.film),"-vf",vf,"-an","-f","null","-"],stderr=subprocess.PIPE,check=True)
raw=[float(t) for t in re.findall(rb"pts_time:([0-9.]+)",r.stderr)]
edges=[0.]
for t in raw:
    if t-edges[-1]>.15 and t<end:edges.append(t)
print(len(raw),"raw candidates,",len(edges)-1,"after merging")
with a.csv.open("w",newline="",encoding="utf-8-sig") as file:
    w=csv.writer(file)
    w.writerow(["from_seconds","to_seconds","span_seconds","review_question"])
    for x,y in zip(edges,edges[1:]+[end]):
        s=y-x
        cue="Can the eye locate the subject?" if s<.85 else "What changes within this hold?" if s>(4 if x<30 else 7) else "Verify action continuity"
        w.writerow([round(x,3),round(y,3),round(s,3),cue])
