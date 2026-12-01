# Writes build/laptop/RootComparisonEditions.tsx registering only lessons marked DONE in status.json
import json,re,os
s=json.load(open('build/status.json')); src=open('src/RootComparisonEditions.tsx').read()
imps=dict(re.findall(r"import \* as (L\d+) from '(\./videos/[^']+)';",src)); regs=re.findall(r"  \{C\((L\d+)\..*\n",src)
done={v['slug'] for v in s.values() if v['status'].startswith('DONE')}
keep=[k for k,p in imps.items() if p.split('/')[2] in done]
out="import React from 'react';\nimport {Composition} from 'remotion';\n"+''.join(f"import * as {k} from '{imps[k]}';\n" for k in sorted(keep))
out+="// Comparison editions (VIDEO-METHOD.md). Separate entry: the shared Root.tsx and all earlier compositions stay untouched.\n"
out+="const C = (id: string, component: React.FC, d: number) => <Composition key={id} id={id} component={component} durationInFrames={d} fps={30} width={1080} height={1920} />;\n"
out+="export const RootComparisonEditions: React.FC = () => <>\n"+''.join(l for l in re.findall(r"  \{C\(L\d+\.[^\n]*\n",src) if l[5:].split('.')[0] in keep)+"</>;\n"
os.makedirs('build/laptop',exist_ok=True); open('build/laptop/RootComparisonEditions.tsx','w').write(out); print(sorted(keep))
