# Prompt — Make One Video at a Time

Copy the block below into your agent. Change only the video number.

```
Make video [01] from my LLM book series.

Video folder:
D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/videos/video-[01]-*/

Step 1 — Read first
- VIDEO-PROMPT.md (script, scenes, facts, presenter poses)
- FACT-CHECK.md (only these claims are allowed)
- D:/My Agent/video-generate/AGENTS.md and
  khmer-stats-video/.agents/skills/khmer-presenter-video/SKILL.md

Step 2 — Khmer script, then STOP for my approval
- Translate the English narration into simple, natural Khmer for students aged 15–18.
- Technical terms in English in brackets the first time. Keep every number exactly the same.
- Keep it about 60 seconds. Do not add new facts. Label any analogy as an illustration.
- Show me the Khmer script as a table (scene | time | Khmer narration | on-screen text) and wait for my "OK".

Step 3 — Build the video (only after I say OK)
- Work in D:/My Agent/video-generate/khmer-stats-video.
- Vertical 1080x1920, 30 fps. Use the video title from VIDEO-PROMPT.md in the opening,
  in the composition ID, in the output file names and in the notes.
- Reuse my presenter poses and cloned Khmer voice. No shaded box around me.
  Match each pose to the scene table.
- Clear animated slides, using the same style and effects as my earlier videos.
  Khmer captions timed to the measured narration.
- New composition and new output folder. Do not change earlier videos.

Step 4 — Check and report
- Check that every number on screen, in the captions and in the voice matches FACT-CHECK.md.
- Render, then give me: the output file path, its length, and anything I should listen to
  or review (for example, Khmer pronunciation).
- Add a line to videos/PROGRESS.md: video number, title, date, output path, status.
```

## Order to make them
Start with 01, then go in rank order (01 → 14), or follow the teaching order in `README.md`.
