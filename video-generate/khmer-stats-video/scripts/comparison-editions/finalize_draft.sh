#!/bin/bash
# finalize_draft.sh <Lkey> <slug> <kd> "<note>" : draft docs, mark NEEDS NARRATION in status.json, rebuild checklist
cd /home/claude/l11cmp
python3 build/deliver_draft.py $2 >&2
python3 - "$1" "$2" "$3" "$4" <<'PY'
import json,sys;k,n,kd,note=sys.argv[1:5];s=json.load(open('build/status.json'));tl=json.load(open(f'src/videos/{n}/timeline.json'))
s[k]=dict(slug=n,orig='',status='NEEDS NARRATION',runtime=f"{tl['durationInFrames']/30:.2f} s",kd=kd,note=note);json.dump(s,open('build/status.json','w'),ensure_ascii=False,indent=1)
PY
python3 build/checklist.py >&2
