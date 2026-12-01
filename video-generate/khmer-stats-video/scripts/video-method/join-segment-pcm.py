"""Join contiguous Remotion PCM segments at the exact 30 FPS boundaries."""
import json
from pathlib import Path
import sys
import wave

segments = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
audio_format = None
receipts = []
with wave.open(sys.argv[2], "wb") as joined:
    for segment in segments:
        with wave.open(segment["file"], "rb") as part:
            fmt = (part.getnchannels(), part.getsampwidth(), part.getframerate())
            if audio_format is None:
                audio_format = fmt
                joined.setnchannels(fmt[0])
                joined.setsampwidth(fmt[1])
                joined.setframerate(fmt[2])
            expected_samples = segment["frames"] * 1600
            excess = part.getnframes() - expected_samples
            # Remotion can round a frame-range endpoint up by a fractional ms.
            # Keep exact frame boundaries; reject missing audio or larger overruns.
            if fmt != audio_format or fmt[1:] != (2, 48000) or not 0 <= excess <= 48:
                raise ValueError(f"Unexpected PCM format or sample count: {segment['file']}")
            joined.writeframesraw(part.readframes(expected_samples))
            receipts.append(dict(file=segment['file'], expectedSamples=expected_samples, trimmedTailSamples=excess))
Path(sys.argv[2]).with_suffix('.join.json').write_text(json.dumps(receipts, indent=2), encoding='utf-8')
