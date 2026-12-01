#!/bin/bash
# queue.sh <Comp> <slug> <prevSlug> : waits for prev ALLDONE, then render + finish + effects review
cd /home/claude/l11cmp; export CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome ENTRY=src/index-cloud.ts
if [ -n "$3" ]; then until grep -q ALLDONE out/$3/render.log 2>/dev/null; do sleep 20; done; fi
mkdir -p out/$2
node build/render_generic.mjs $1 $2 > out/$2/render.log 2>&1 && bash build/finish.sh $2 >> out/$2/render.log 2>&1 && python3 build/effects_generic.py $2 >> out/$2/render.log 2>&1; python3 build/presenter_check.py $2 >> out/$2/render.log 2>&1
echo ALLDONE >> out/$2/render.log
