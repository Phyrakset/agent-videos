# Make the Next Lesson Video (book order)

> **READ FIRST, before any video work:** `D:/My Agent/video-generate/VIDEO-METHOD.md` is the user-approved method from the Lesson 1.1 comparison edition (2026-11-08). It covers the voice rules, the item plan with think and reading holds, full section coverage, layout zones, the choice interaction, effects, the stills-first render, the single AAC mux with range normalization, sync and effects QA, and the delivery report. Every agent (Claude, Codex, Cursor and others) must read it, together with this file, before planning, scripting or rendering a video. The user's current request overrides it, and an instructions-only request must not trigger a render.

> **ALSO REQUIRED (2026-11-22):** Node + FFmpeg + Playwright, voiceover **plus** sound design (action SFX such as mouse clicks, and a ducked music bed), and real licensed images and online research where they teach. See the section **Tools, sound and real images** at the end of this file.

## The prompt to paste (same every time)

```
Make the next lesson video.
Read and follow: D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/videos/NEXT-LESSON-VIDEO-PROMPT.md
```

That is all you paste. The agent finds the next lesson by itself. Instructions for the agent are below.

---

## Instructions for the agent

Folders:
- Book folder: `D:/My Agent/video-generate/knowledge/Build a Large Language Model (From Scratch)/`
- Master list: `videos/LESSON-ORDER.md`
- Lesson facts: `chapter-NN-*/concepts.md` and `chapters-and-lessons.md`
- PDF: [path to the PDF]. Page rule: PDF page = book page + 22.
- Video project: `D:/My Agent/video-generate/khmer-stats-video` (read `../AGENTS.md` and `.agents/skills/khmer-presenter-video/SKILL.md` first)

### Step 1 — Find the next lesson
Open `videos/LESSON-ORDER.md`. Take the **first row whose Status is not DONE**. Never skip a row.
- If its Status is already WAITING-OK or RENDERED, continue that same lesson. Do not start a new one.
- When a lesson is reopened for missing coverage, preserve the prior render and make a new edition. If a queued script was approved before the full-section requirement, check its coverage and request approval for any expanded narration before resuming production.
- **Coverage FULL** and the planned video is already DONE for an earlier row → set this row to DONE,
  write the same video folder, and move on to the next row.
- **Coverage FULL** and the video is not made yet → use that video's existing folder.
- **Coverage PART or NEW** → create a new folder:
  `videos/lessons/LNN-<lesson number>-<short-topic>/` (for example `L02-1.2-what-llms-are-used-for`).
  For PART, teach only the missing part named in the Plan column, and say "see video NN" for the rest.
- If a lesson is very thin (for example 7.4 or E.3), you may join it with the **next** row into one video.
  Mark both rows and list both lesson numbers in the video.

Tell me in one line: lesson number, title, and whether you are reusing a video or making a new one.

### Step 2 — Write the prompt and fact-check (new lessons only)
Read the lesson's pages in the PDF (not from memory). Create, in the same style as `videos/video-01-*/`:
- `VIDEO-PROMPT.md`: title, lesson number, book + PDF pages, why it works as a video, a hook (first 5 seconds),
  3 simple steps, one closing question, a scene table (time | narration | on-screen visual | presenter pose),
  an English master script long enough to teach the entire assigned section and its sub-lessons, key facts with pages, and illustrations labelled "not from the book".
  Code-heavy lessons: explain the idea in plain words with a diagram. No code on screen.
- `FACT-CHECK.md`: every claim and number → short exact quote from the PDF → page → Supported / Illustration.
  Fix or remove anything that is not in the book, and list the fixes.
Set the Status to SCRIPT-READY.

### Step 3 — Khmer script, then STOP

**Auto-approval mode.** When I ask for auto-approval, treat that as approval for each script after the source and coverage check, and for each rendered lesson after visual, format, and audio-alignment QA. Work on one lesson at a time in book order. Mark each verified lesson DONE and immediately begin the next. Continue while the run has capacity and record the next unfinished lesson at the checkpoint. Keep the same fact-check, pacing, and effects requirements.
- Translate the narration into simple, natural Khmer for students aged 15–18.
  Keep technical terms and acronyms in their original English form throughout narration, captions, and slides. Explain their meaning in Khmer. Keep every number exactly the same.
- Use the time the section needs at natural narration speed. The complete master can exceed one minute. Verify that all substantive points in the assigned section and sub-lessons appear in the script or visual plan. Keep narration within the fact-check.
- Show me the table (scene | time | Khmer narration | on-screen text). Set the Status to WAITING-OK and **wait for my OK**.

### Step 4 — Build the video (only after I say OK)
- In khmer-stats-video: vertical 1080x1920, 30 fps. Show the title in the opening, and use it in the composition ID,
  the output file names and the notes. Add "Lesson X.Y" on the title card.
- Reuse my presenter poses and cloned Khmer voice. No shaded box around me. Match the poses to the scene table.
- Review the preceding video. Give each lesson a distinct opening, central visual or simulated interaction, and effect combination. Record the visual idea and what differs from the preceding video in the scene plan. Keep the saved presenter, readable Khmer typography and caption area consistent.
- The saved “20 Video Effects” catalog is required for every video. Name the selected effects in the scene plan, show a simulated interaction when it helps the lesson, time effects to the measured narration, and verify their start, peak, and settled state in the final render. Time Khmer captions to the measured narration.
- New composition and new output folder. Never change earlier videos.

### Step 5 — Check, report, update
- Check that every number on screen, in the captions and in the voice matches FACT-CHECK.md.
- Render. Give me the output path, its length, and anything to review (for example, Khmer pronunciation).
- In LESSON-ORDER.md: set the Status to RENDERED and fill in the Video folder.
  After I approve, set it to DONE.

---

## Short replies to use in the same chat

| When | Paste |
|---|---|
| Khmer script looks good | `OK, approved. Build the video.` |
| Script needs changes | `Change scene [2]: [your change]. Keep facts and numbers the same. Show me again.` |
| Video looks good | `Approved. Mark this lesson DONE.` |
| Video needs a fix | `Fix only this: [time / scene + problem]. Re-render and recheck the numbers.` |
| Next lesson | Open a **new chat** and paste the prompt at the top again. |
| See progress | `Read LESSON-ORDER.md and tell me how many lessons are DONE, and which lesson is next.` |

## Tools, sound and real images (added 2026-11-22)

Run npm run tools:check first. Use Node (Remotion), FFmpeg and Playwright as described in the skill's references/tools.md. Every video must have my voiceover plus sound design: SFX on visible actions (mouse clicks, pops, whooshes, ticks, chimes) and a soft music bed ducked under speech (references/sound-design.md, audio_qa.py must not FAIL). Use real, licensed images and web captures, and research facts online from primary sources, when they help teaching (references/real-images.md). Plan images per part in image-plan.json so each image supports that part's content and matches its heading and the video title, and pass npm run image:review. Pass the VIDEO-METHOD.md section 10 quality gate before delivery.
