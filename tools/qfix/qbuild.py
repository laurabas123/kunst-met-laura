import json,re,glob
p='/home/claude/kunst-met-laura/index.html'; s=open(p).read()
data={}
for f in ['pb36.json']+sorted(x.split('/')[-1] for x in glob.glob('/home/claude/kunst-met-laura/tools/qfix/*_out.json')):
  for k,v in json.load(open('/home/claude/kunst-met-laura/tools/qfix/'+f)).items():
    data.setdefault(k,{}).update(v)
new="window.QFIX=Object.assign(window.QFIX||{},%s);" % json.dumps(data,ensure_ascii=False)
s,n=re.subn(r"window\.QFIX=Object\.assign\(window\.QFIX\|\|\{\},.*?\);\n", lambda m:new+"\n", s, count=1, flags=re.S)
assert n==1
s=re.sub(r"const BUILD='(\d+)'",lambda m:"const BUILD='%d'"%(int(m.group(1))+5),s)
open(p,'w').write(s); print('QFIX entries',len(data))
