# [AI Voice and Smart Slides] Handoff: PREP one lesson (for claude-code / any laptop agent)

Used by mailbox tasks `avss-<n>-prep` from Claude Desktop (the mailbox limits a task to 400 + 1600 characters, so the full instructions live here). Do NOT voice, render or export.

Work in `D:/My Agent/video-generate/khmer-stats-video` with `python scripts/video-method/vp.py`.

1. Read `D:/My Agent/AGENTS.md`, `D:/My Agent/video-generate/VIDEO-METHOD.md`, `../videos/NEXT-LESSON-VIDEO-PROMPT.md` (this folder). Run `vp.py doctor`.
2. `vp.py claims`. The task names the lesson (L-number, slug). If its slug is claimed by **codex** (out of usage until 2026-11-29), take it over:
   `vp.py release <slug> --agent codex --status abandoned --note "codex usage limit; handed to claude-code"`, then
   `vp.py claim <slug> --agent claude-code --stage full`. If claimed by another agent, report blocked.
   If the lesson has no folder yet: `vp.py new-video --source "AI Voice and Smart Slides" --number <n.n> --topic <topic> --title "<title>"` (values from the planned row in `LESSON-ORDER.md`).
3. If files already exist (e.g. partial work by Codex), **audit and fix them; do not start over**.
4. Follow the lesson's section in `LESSON-PLANS.md` step by step: hook, every step in order, worked example, **Limitations**, common mistakes, key points, quiz.
5. Facts: only [VERIFIED] items from `../extracted/big-data-engineer-key-note.txt` and the URLs it names; never "Do not say yet" items. Open the lesson's SEARCH-ONLY sources in `../research.md` in full first and mark them OPENED, or leave those facts out. Recompute every number.
6. Build: `narration-script.json` (Khmer, English technical terms), `plan.py`, `SCENE-PLAN.md`, `sources.md`, `Video.tsx` with `<K.Shell live />`; at least 3 real licensed images (`find-image.py`, `vp.py images` must not FAIL), kit visuals for other parts, SFX and a music bed.
7. `vp.py draft <slug>` and `vp.py stills <slug>`; look at the sheet (no overlaps, Khmer shaping, presenter clear of content).
8. Keep the claim. **Final report** (posted back to Claude Desktop): slug · the full Khmer script line by line (id + text) · image list with credits · stills sheet path · what you changed · anything blocked. For L10/L11: if LibreOffice is missing, report blocked.
