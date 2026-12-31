import random
def variation(scene,agent):
 rng=random.Random(str(scene)+'/'+str(agent))
 return rng.uniform(-.18,.18),rng.uniform(-.18,.18),rng.uniform(-.261799,.261799),rng.uniform(.94,1.06),rng.randint(0,45),rng.choice('ab')
