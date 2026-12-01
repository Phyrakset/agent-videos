"""Assemble a worker receipt from the video project root, optionally for another lesson."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import wave

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("receipt", type=Path)
parser.add_argument("--lesson", default=Path(__file__).resolve().parent.name)
args = parser.parse_args()
slug = args.lesson
folder = Path("src/videos") / slug
script = json.loads((folder / "narration-script.json").read_text(encoding="utf-8"))
phrases = {line["id"]: line["text"] for line in script["lines"]}
voice_slug = f"{slug}-voiced"
chunks = Path("public/audio") / voice_slug / "chunks"
receipt = json.loads(args.receipt.read_text(encoding="utf-8"))
expected = {item["id"]: item for item in receipt}
if expected.keys() != phrases.keys() or len(expected) != len(receipt):
    raise ValueError("Verified worker receipt must contain every script phrase exactly once")
for phrase_id, item in expected.items():
    path = chunks / f"{phrase_id}.wav"
    if hashlib.sha256(path.read_bytes()).hexdigest() != item["sha256"]:
        raise ValueError(f"Worker WAV checksum mismatch for {phrase_id}")
    with wave.open(str(path)) as wav:
        if (wav.getnchannels(), wav.getsampwidth(), wav.getframerate(), wav.getnframes()) != (
            1, 2, 48000, item["sample_count"]
        ):
            raise ValueError(f"Worker WAV format or sample count mismatch for {phrase_id}")

texts = Path("build/texts") / f"{voice_slug}.json"
texts.parent.mkdir(parents=True, exist_ok=True)
texts.write_text(json.dumps(phrases, ensure_ascii=False), encoding="utf-8")
subprocess.run(
    [sys.executable, "-X", "utf8", "scripts/comparison-editions/assemble_generic.py", slug],
    env={**os.environ, "CHROOT": str(Path("public/audio").resolve())},
    check=True,
)
