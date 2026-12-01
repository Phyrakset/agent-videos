# [AI Voice and Smart Slides] Handoff: FINISH one lesson (for claude-code / any laptop agent)

Used by mailbox tasks `avss-<n>-finish` from Claude Desktop after the user approved the Khmer script and the narration job completed.

Work in `D:/My Agent/video-generate/khmer-stats-video` with `python scripts/video-method/vp.py`. The task gives the slug and the narration job id.

1. Check the claim is yours (`vp.py claims`; agent claude-code). Check the voiced chunks exist (`vp.py voice <slug> --status` or `public/audio/<slug>-voiced/chunks/`).
2. `vp.py assemble <slug>` → `vp.py stills <slug>` and look: exactly one highlighted caption word, no overlaps, presenter clear of content.
3. `vp.py export <slug>` (check `df -h /d` first) → `vp.py qa <slug>` and the encoded effects sheet. Fix and rebuild until the VIDEO-METHOD §10 gate passes.
4. Write `videos/lessons/LNN-<n.n>-<topic>/DELIVERY.md` (links, runtime, QA, media credits, not-completed list). Set the planned row in `LESSON-ORDER.md` to DONE. Add one line to `D:/My Agent/video-generate/SESSION-MEMORY.md`.
5. `vp.py release <slug> --agent claude-code --status done`, then `vp.py knowledge`.
6. **Final report**: final + preview MP4 paths · runtime · QA results · image credits · anything pending (e.g. human pronunciation review).
