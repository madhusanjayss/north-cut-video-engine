def drift(fov,elapsed,duration,dialogue=True):
 from math import atan,tan,radians,degrees
 if duration<=90 or not dialogue:return fov
 t=min(1,max(0,elapsed/duration))
 return degrees(2*atan(tan(radians(fov/2))/(1+.032*t*t*(3-2*t))))
