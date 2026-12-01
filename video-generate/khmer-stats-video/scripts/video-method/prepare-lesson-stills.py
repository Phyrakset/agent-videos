"""Prepare a temporary silent timeline for a new lesson's visual review."""
import json
from pathlib import Path
import re
import runpy
import shutil
import sys
import wave

slug = sys.argv[1]
if not re.fullmatch(r"lesson-[a-z0-9-]+", slug):
    raise ValueError("Expected a project lesson slug")

source = Path("src/videos") / slug
timeline = source / "timeline.json"
if timeline.exists():
    raise FileExistsError(f"Timeline already exists: {timeline}")
manifest = json.loads((source / "narration-script.json").read_text(encoding="utf-8"))
phrases = {line["id"]: line["text"] for line in manifest["lines"]}
items = []
start = 0
for item_id, kind, reference, scene, pose, effect in runpy.run_path(str(source / "plan.py"))["PLAN"]:
    text = phrases[reference] if kind == "say" else ""
    duration = 240 if text else round(reference * 30)
    items.append(dict(id=item_id, kind="line" if text else "hold", text=text, startFrame=start,
                      durationFrames=duration, speechFrames=duration - 6 if text else 0,
                      scene=scene, pose=pose, effect=effect))
    start += duration

total = start + 45
assets = Path("public")
presenter = assets / "presenter"
presenter_copy = presenter / slug / "presenter-poses-v2.png"
presenter_copy.parent.mkdir(parents=True, exist_ok=True)
shutil.copyfile(presenter / presenter_copy.name, presenter_copy)
audio = assets / "audio" / slug / "narration.wav"
audio.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(audio), "wb") as wav:
    wav.setparams((1, 2, 48000, 0, "NONE", "not compressed"))
    wav.writeframes(bytes(total * 1600 * 2))

document = dict(id=slug, durationInFrames=total, items=items, narration="Silent still review only")
timeline.write_text(json.dumps(document, ensure_ascii=False, indent=2), encoding="utf-8")
