import json
from pathlib import Path
a=json.load(open('performance.json'))
changes={
'kit.shoes':[(49,'Kit','feet','pair'),(111,'Kit','top step','waiting'),(136,'Kit','foot','one missing')],
'work.lamps':[(68,'Nell','deck','packed both'),(105,'surveyor','upper passage','lit')],
'boat.frame':[(36,'Minnow','cabin','closed'),(113,'Minnow','cabin','broken'),(130,'Kit','hinge','loose and tied')],
'bell.spare':[(72,'June','basket','red tape'),(126,'Nell','rail','ringing'),(130,'Minnow','mast','hung')],
'bell.fixed':[(0,'lock','stairs','submerged'),(98,'lock','rod','linked')],
'electric.wire':[(6,'lock','panel','cut'),(7,'lock','panel','flashback intact'),(121,'keeper','switch','cut')],
'trolley':[(57,'canteen','cable','travelling'),(81,'river','below pier','lost')],
'mail.line':[(40,'keeper','ledge','slack'),(43,'crew','bow','attached'),(132,'keeper','hands','feeding')],
'tide':[(0,'lock','stair','high'),(44,'Nell','gate','equal'),(104,'lock','hatch','pinned'),(134,'Nell','hatch','clear')],
'captive':[(36,'Minnow','inside','trapped'),(113,'Minnow','inside','gone'),(114,'ladder','rung','snagged'),(115,'river','under water','fallen')],
'scrap':[(115,'ladder','rung','torn')],
'rations':[(27,'locker','cases','120'),(47,'locker','cases','112'),(48,'locker','cases','nine days plus four')],
'people':[(7,'keeper','cabin','1'),(25,'crew','cabin','2'),(45,'crew','deck','12'),(137,'crew','cabin and deck','24')]}
state={}
for i,r in enumerate(a):
 r['incoming']=dict(state)
 for obj,lst in changes.items():
  for beat,who,pos,status in lst:
   if beat==i:state[obj]=dict(owner=who,location=pos,condition=status,cause=r['id'])
 r['outgoing']=dict(state)
Path('continuity.json').write_text(json.dumps({r['id']:[r['incoming'],r['outgoing']] for r in a},indent=1))
