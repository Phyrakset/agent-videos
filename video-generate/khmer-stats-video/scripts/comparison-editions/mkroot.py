# writes src/RootCloud.tsx from build/cloud_lessons.json [[alias, slug, ExportName], ...]
import json
L=json.load(open('build/cloud_lessons.json'))
s="import React from 'react';\nimport {Composition} from 'remotion';\n"+''.join(f"import * as {a} from './videos/{sl}/Video';\n" for a,sl,_ in L)
s+="const C = (id: string, component: React.FC, d: number) => <Composition key={id} id={id} component={component} durationInFrames={d} fps={30} width={1080} height={1920} />;\n"
s+="export const RootCloud: React.FC = () => <>\n"+''.join(f"  {{C({a}.compositionId, {a}.{e}, {a}.durationInFrames)}}\n" for a,_,e in L)+"</>;\n"
open('src/RootCloud.tsx','w').write(s)
