from pathlib import Path
p=Path('gpu.py')
s=p.read_text().replace('if(C.r>1.1)',"""if(C.b>.88 && C.r<.1 && C.g<.58){
 vec3 k=n*6.;float f=sin(k.x+sin(k.y*2.))+cos(k.y*1.3+sin(k.z*1.6))+sin(k.z*2.+k.x*.4)+.24*sin(k.x*7.+k.z*8.)+.16*cos(k.y*10.);
 float light=.65+.34*dot(l,n);
 a=mix(vec3(.035,.35,.79),vec3(.18,.77,.53),smoothstep(.41,.58,f))*light+vec3(.22,.56,.81)*rim;
 a+=vec3(.7)*smoothstep(.94,.99,abs(n.y));
 }
 if(C.r>1.1)""")
p.write_text(s)
p=Path('scene.py')
s=p.read_text().replace("'168be3'","'1289ed'").replace('range(25)','range(0)').replace('-.09,.928,.926,.81','-.28,.897,.901,.74').replace('if x==0 and i!=0','if x==0 and i!=0').replace('h=.82+.032*w','h=.82+.032*w+.035*sin(6*t)').replace('cam=(cam[0]+.12*w','cam=(cam[0]+.23*w').replace('cam[3]+.12*sin(u*pi)','cam[3]+.19*sin(u*pi)+(.51 if u>.56 and i in (3,8,16,17,20,24,25,27,30,31,34,35,40,41,43,48,51,52,56,60,61,67,68,75,77,78,87,92,96,98,100) else 0)').replace('if i!=0:cam=',"""if i in (18,20,25,55,65,70):
  for a in [-1,1]:
   for h in [-1,1]:
    b(2.75*a,1.66*h,2,.24,.018,.02,B);b(2.98*a,1.5*h,2,.018,.17,.02,B)
 if i in (13,14,33,74):
  for a in [-1,1]:b(3.25*a,0,2,.11,4,.09,D)
 if i==58: b(0,0,5,10,8,.1,D)
 if i!=0:cam=""")
p.write_text(s)
