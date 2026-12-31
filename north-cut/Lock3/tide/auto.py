import time,subprocess as sp,pathlib
for i in range(17):
 while True:
  p=pathlib.Path(f'part{i}.mp4')
  if p.exists() and p.stat().st_size>500000 and sp.run(['ffprobe','-v','quiet','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',p],stdout=sp.PIPE).stdout.strip()==str(1800 if i<16 else 1230).encode():break
  time.sleep(8)
 print(i,flush=True)

