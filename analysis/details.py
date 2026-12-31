from s import *
for i,t,k in [(4,133,'jump'),(4,958,'meet'),(4,783,'lad'),(3,1360,'press'),(1,4,'run'),(2,567,'climb'),(0,838,'cab'),(4,658,'roll'),(4,284,'boat'),(4,907,'bell')]:
 sheet(i,[t+j*.4 for j in range(12)],4,248,k)
