# Make the next video · AI Voice and Smart Slides

## The prompt to paste (same every time)

```
Make the next lesson video.
Read and follow: D:/My Agent/video-generate/knowledge/AI Voice and Smart Slides/videos/NEXT-LESSON-VIDEO-PROMPT.md
```

---

## Instructions for the agent

Read first, in order: `D:/My Agent/AGENTS.md` (workspace map) → `D:/My Agent/video-generate/VIDEO-METHOD.md` → `video-generate/AGENTS.md` → the skill `khmer-stats-video/.agents/skills/khmer-presenter-video/SKILL.md` and its references (tool-playbook, tools, sound-design, real-images, effects, accuracy) → `SESSION-MEMORY.md` → this source's `SOURCE.md`.

All commands run from `D:/My Agent/video-generate/khmer-stats-video` with `python scripts/video-method/vp.py …` (see `vp.py --help`).

1. **Find the next row** in `videos/LESSON-ORDER.md`: the first row not DONE. Never skip. If a row is mid-way (VOICED, RENDERED), continue it. Tell the user in one line: lesson, title, slug.
2. **Read the source for that lesson**: the real pages in `extracted/pages/` (PDF page = book page + offset in SOURCE.md), or the transcript / web text. List every substantive point (coverage table).
   **For this source:** read the lesson's section in `videos/LESSON-PLANS.md` , its brief in `videos/RESEARCH-BRIEFS.md` (verified facts, corrections, blockers; it overrides older wording) and the note sections it cites in `extracted/big-data-engineer-key-note.txt` (its CORRECTIONS 2026-11-24 section overrides earlier lines). The video must cover every step of that plan in order, including part E (Limitations), the worked example, the key points and the quiz. Never narrate items listed under "Do not say yet" or marked [UNVERIFIED]; open each SEARCH-ONLY source in `research.md` before using it. Deep lessons run 3–5 min; split into parts rather than cutting steps.
3. **Scaffold**: `vp.py new-video --source "AI Voice and Smart Slides" --number <n.n> --topic <short-topic> --title "<clear topic title>"`. It creates the Remotion files, image plan, scene plan and a row in LESSON-ORDER.
4. **Write**: `narration-script.json` (Khmer, English technical terms, ≤ ~20 s per line, ids l01…), `plan.py`, `SCENE-PLAN.md` (fresh look vs the previous video), `sources.md` (quotes + pages, recomputed numbers), `Video.tsx` (replace every TODO).
5. **Images**: `image-plan.json` per part → `find-image.py search … --sheet` → `get … --part` → `vp.py images <slug>` must not FAIL.
6. **Draft check**: `vp.py draft <slug>` then `vp.py stills <slug>`; look at the sheet; fix overlaps.
7. **Ask the user to approve the Khmer script** (unless they gave standing auto-approval in this source's README or the request).
8. **Voice**: `vp.py voice <slug>` (needs `D:/My Agent/multi-ai-harness/Start-Narration-Worker.cmd` running); then `vp.py voice <slug> --status` until completed.
9. **Assemble + render**: `vp.py assemble <slug>` → `vp.py stills <slug>` (look) → `vp.py export <slug>`.
10. **QA**: `vp.py qa <slug>` (audio + images) and look at the encoded effects sheet. Pass the VIDEO-METHOD §10 gate.
11. **Deliver**: write `videos/lessons/LNN-<n.n>-<topic>/DELIVERY.md` (links, runtime, QA, media credits, not-completed list); set the LESSON-ORDER row to DONE; add one line to `SESSION-MEMORY.md`; propose a memory note through the harness (`memory_propose`) if the procedure changed.
