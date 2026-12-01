# python3 build/lesson_order.py <lesson e.g. 2.8> <status> <folder link>
import sys,re
l,st,fo=sys.argv[1:4]; p='build/LESSON-ORDER.md'; out=[]
for line in open(p).read().split('\n'):
    c=line.split('|')
    if len(c)>11 and c[2].strip()==l: c[9]=f' {st} '; c[10]=f' {fo} '; line='|'.join(c)
    out.append(line)
open(p,'w').write('\n'.join(out))
