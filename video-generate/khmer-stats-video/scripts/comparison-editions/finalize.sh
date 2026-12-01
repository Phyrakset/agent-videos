#!/bin/bash
# finalize.sh <Lkey e.g. L2.3> <slug> <kd> "<note>" : deliver docs, mark DONE, rebuild laptop root + checklist, print commit JSON
cd /home/claude/l11cmp
python3 build/deliver.py $2 >&2
python3 - "$1" "$2" "$4" <<'PY'
import json,sys;k,n,note=sys.argv[1:4];s=json.load(open('build/status.json'));tl=json.load(open(f'src/videos/{n}/timeline.json'))
s[k].update(status='DONE',runtime=f"{tl['durationInFrames']/30:.2f} s",note=note or s[k].get('note',''));json.dump(s,open('build/status.json','w'),ensure_ascii=False,indent=1)
PY
python3 build/laptop_root.py >&2; python3 build/checklist.py | tail -1 >&2
python3 build/commitlist.py $2 $3
