import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
import wave

from harness import narration
from harness.mailbox import Mailbox

FIXTURE_LESSON = "lesson-2-8-encoding-word-positions"


class NarrationTests(unittest.TestCase):
    def test_new_lesson_discovered_without_config_change(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder).resolve()
            lesson = "lesson-9-7-new-fixture"
            script = root / "src" / "videos" / lesson / "narration-script.json"
            script.parent.mkdir(parents=True)
            script.write_text(json.dumps({"id": lesson, "lines": [{"id": "l01", "text": "Fixture"}]}))
            with patch.object(narration, "DATA", root / "queue"), patch.object(
                narration, "WORKSPACE", root
            ):
                self.assertEqual(narration.list_lessons()["lessons"], [{"lesson_id": lesson, "phrase_count": 1}])
                self.assertEqual("queued", narration.submit(lesson)["state"])
                with self.assertRaises(ValueError):
                    narration.submit("../unregistered")

    def test_real_script_fixture_audio_round_trip(self):
        with tempfile.TemporaryDirectory() as folder:
            with patch.object(narration, "DATA", Path(folder)):
                mailbox = Mailbox("claude", Path(folder) / "mailbox.db")
                args = {"lesson_id": FIXTURE_LESSON}
                request = mailbox.call("narration_submit", args)
                self.assertEqual(request, mailbox.call("narration_submit", args))
                self.assertEqual("queued", request["state"])
                audio = io.BytesIO()
                with wave.open(audio, "wb") as wav:
                    wav.setparams((1, 2, 48000, 0, "NONE", "not compressed"))
                    wav.writeframes(b"\x00\x10\x00\xf0" * 9600)
                self.assertTrue(narration.process_one(
                    lambda job: narration.produce(job, lambda _: audio.getvalue())
                ))
                self.assertFalse(narration.process_one())
                receipt = mailbox.call("narration_status", {"job_id": request["job_id"]})
                self.assertEqual("completed", receipt["state"])
                phrases = receipt["result"]["phrases"]
                self.assertEqual(27, len(phrases))
                self.assertEqual(27, len({phrase["id"] for phrase in phrases}))
                self.assertTrue(all(Path(phrase["wav"]).is_file() for phrase in phrases))
                self.assertTrue(all(phrase["sample_count"] == 19200 for phrase in phrases))
                other = Mailbox("claude", Path(folder) / "other.db", "other")
                with self.assertRaises(ValueError):
                    other.call("narration_submit", args)

    def test_failed_job_can_be_requeued(self):
        with tempfile.TemporaryDirectory() as folder:
            with patch.object(narration, "DATA", Path(folder)):
                job = narration.submit(FIXTURE_LESSON)
                def fail(_):
                    raise ValueError("fixture failure")
                self.assertTrue(narration.process_one(fail))
                self.assertEqual("failed", narration.status(job["job_id"])["state"])
                narration.retry(job["job_id"])
                self.assertEqual("queued", narration.status(job["job_id"])["state"])

