"""Approval-scoped local narration queue and VoxCPM2 worker."""

import argparse
import array
import base64
from contextlib import contextmanager
from hashlib import sha256
import io
import json
import math
import msvcrt
from pathlib import Path
import re
import socket
import sqlite3
import subprocess
from tempfile import TemporaryDirectory
import time
import urllib.request
import wave


ROOT = Path(__file__).resolve().parents[1]
WORKSPACE = ROOT.parent / "video-generate" / "khmer-stats-video"
DATA = ROOT / "narration-jobs"
PROFILE = WORKSPACE / "private" / "voice" / "profile.json"
LOCAL_APPROVAL = WORKSPACE / "private" / "voice" / "local-approved-profile.sha256"
APPROVED_PROFILE = "669f4d94bbe8e99baff072bcee970dd847354bc66febe787a1d130d534da504e"
URL = "http://127.0.0.1:8766/v1/audio/speech"


def approved_profile_digest(raw_profile):
    """Return profile SHA-256 if it matches the canonical digest or this machine's local approval file."""
    digest = sha256(raw_profile).hexdigest()
    if digest == APPROVED_PROFILE:
        return digest
    if LOCAL_APPROVAL.is_file():
        expected = LOCAL_APPROVAL.read_text(encoding="utf-8").strip().lower()
        if re.fullmatch(r"[0-9a-f]{64}", expected) and digest == expected:
            doc = json.loads(raw_profile)
            if (doc.get("model") == "VoxCPM2" and doc.get("runtime") and doc.get("reference")
                    and doc.get("referenceHash") and isinstance(doc.get("models"), dict)):
                return digest
    raise ValueError("The voice profile changed and requires review before auto-approval")


def lesson_slug(lesson):
    if not re.fullmatch(r"lesson-[0-9]+-[0-9]+-[a-z0-9]+(?:-[a-z0-9]+)*", lesson) or len(lesson) > 64:
        raise ValueError("Expected a lesson ID such as lesson-4-3-feed-forward")
    return lesson


def script_path(lesson):
    path = WORKSPACE / "src" / "videos" / lesson_slug(lesson) / "narration-script.json"
    if path.resolve(strict=True) != path:
        raise ValueError("Unexpected lesson script location")
    return path


@contextmanager
def database():
    DATA.mkdir(exist_ok=True)
    db = sqlite3.connect(DATA / "queue.sqlite3", timeout=10)
    db.row_factory = sqlite3.Row
    try:
        with db:
            db.execute("""
                CREATE TABLE IF NOT EXISTS jobs (
                    id TEXT PRIMARY KEY, script TEXT NOT NULL, profile_digest TEXT NOT NULL,
                    state TEXT NOT NULL, result TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP
                )
            """)
            yield db
    finally:
        db.close()


def lesson_lines(raw, lesson=None):
    document = json.loads(raw)
    actual = lesson_slug(document["id"])
    lines = document["lines"]
    if (lesson is not None and actual != lesson) or not 1 <= len(lines) <= 100:
        raise ValueError("Unexpected lesson script")
    ids = set()
    for line in lines:
        phrase, text = line["id"], line["text"]
        if not re.fullmatch(r"l[0-9]{2,3}", phrase) or phrase in ids:
            raise ValueError("Invalid or duplicate phrase ID")
        if not isinstance(text, str) or not 1 <= len(text.strip()) <= 600:
            raise ValueError("Invalid phrase text length")
        ids.add(phrase)
    return lines


def list_lessons():
    entries = []
    for path in sorted((WORKSPACE / "src" / "videos").glob("*/narration-script.json")):
        lesson = path.parent.name
        try:
            lines = lesson_lines(script_path(lesson).read_bytes(), lesson)
        except (ValueError, OSError, KeyError, TypeError):
            continue
        entries.append({"lesson_id": lesson, "phrase_count": len(lines)})
    return {"lessons": entries}


def submit(lesson):
    script = script_path(lesson).read_bytes()
    lesson_lines(script, lesson)
    profile = approved_profile_digest(PROFILE.read_bytes())
    digest = sha256(script + profile.encode()).hexdigest()
    with database() as db:
        db.execute("INSERT OR IGNORE INTO jobs(id,script,profile_digest,state) VALUES (?,?,?,'queued')",
                   (digest, script.decode("utf-8-sig"), profile))
    return status(digest)


def status(job_id):
    if not re.fullmatch(r"[0-9a-f]{64}", job_id):
        raise ValueError("Invalid narration job ID")
    with database() as db:
        job = db.execute("SELECT id,script,state,result FROM jobs WHERE id=?", (job_id,)).fetchone()
    if job is None:
        raise ValueError("Narration job not found")
    lines = lesson_lines(job["script"])
    staging = DATA / job["id"]
    ready = sum((staging / f"{line['id']}.wav").is_file() for line in lines)
    return {"job_id": job["id"], "lesson": json.loads(job["script"])["id"], "state": job["state"],
            "phrase_count": len(lines), "phrases_staged": ready,
            "result": json.loads(job["result"]) if job["result"] else None}


def wav_receipt(data):
    with wave.open(io.BytesIO(data)) as audio:
        fmt = audio.getnchannels(), audio.getsampwidth(), audio.getframerate()
        frames = audio.getnframes()
        if fmt != (1, 2, 48000) or not .25 < frames / 48000 < 25.7:
            raise ValueError("Expected a 48 kHz mono PCM16 phrase of valid duration")
        pcm = audio.readframes(frames)
    if len(pcm) != frames * 2:
        raise ValueError("Incomplete phrase WAV")
    samples = array.array("h", pcm)
    if max(map(abs, samples)) >= 32767:
        raise ValueError("Phrase clips")
    rms = math.sqrt(sum(sample * sample for sample in samples) / frames) / 32768
    if rms <= 10 ** (-45 / 20):
        raise ValueError("Phrase is too quiet")
    return {"sample_count": frames, "duration_seconds": frames / 48000,
            "sha256": sha256(data).hexdigest()}


def port_open():
    try:
        with socket.create_connection(("127.0.0.1", 8766), timeout=.3):
            return True
    except OSError:
        return False


@contextmanager
def local_speech(profile):
    if port_open():
        raise ValueError("Port 8766 is occupied. Stop the other voice server before retrying.")
    runtime = WORKSPACE / profile["runtime"]
    base = WORKSPACE / profile["models"]["baseLM"]
    acoustic = WORKSPACE / profile["models"]["acoustic"]
    reference = (WORKSPACE / profile["reference"]).read_bytes()
    if profile["model"] != "VoxCPM2" or sha256(reference).hexdigest() != profile["referenceHash"]:
        raise ValueError("The authorized voice reference or model does not match the profile")
    command = [str(runtime), "--voxcpm2-base-lm", str(base), "--voxcpm2-acoustic", str(acoustic),
               "--voxcpm2-n-gpu-layers", "0", "--host", "127.0.0.1", "--port", "8766",
               "--threads", "4", "--threads-http", "2"]
    child = subprocess.Popen(command, cwd=runtime.parent, stdin=subprocess.DEVNULL,
                             stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
                             creationflags=subprocess.CREATE_NO_WINDOW)
    try:
        deadline = time.monotonic() + 180
        while not port_open():
            if child.poll() is not None or time.monotonic() > deadline:
                raise ValueError("The approved local voice server failed to start")
            time.sleep(.5)

        class LoopbackOnly(urllib.request.HTTPRedirectHandler):
            def redirect_request(self, *args, **kwargs):
                return None

        opener = urllib.request.build_opener(urllib.request.ProxyHandler({}), LoopbackOnly())
        reference_audio = base64.b64encode(reference).decode("ascii")

        def synthesize(text):
            if child.poll() is not None:
                raise ValueError("The approved local voice server stopped")
            payload = dict(model="voxcpm2", input=text, voice="default",
                           reference_audio=reference_audio, response_format="wav", **profile["settings"])
            request = urllib.request.Request(URL, data=json.dumps(payload, ensure_ascii=False).encode(),
                                             headers={"Content-Type": "application/json"})
            with opener.open(request, timeout=900) as response:
                return response.read(3 * 1024 * 1024)

        yield synthesize
    finally:
        if child.poll() is None:
            child.terminate()
        child.wait(timeout=10)


def produce(job, synthesize):
    folder = DATA / job["id"]
    folder.mkdir(exist_ok=True)
    phrases = []
    for line in lesson_lines(job["script"]):
        path = folder / (line["id"] + ".wav")
        if path.is_file():
            try:
                receipt = wav_receipt(path.read_bytes())
            except (ValueError, EOFError, wave.Error):
                pass
            else:
                phrases.append({"id": line["id"], "wav": str(path), **receipt})
                continue
        try:
            data = synthesize(line["text"])
            receipt = wav_receipt(data)
        except Exception as error:
            raise ValueError(f"Phrase {line['id']} failed ({type(error).__name__})") from error
        staged = path.with_suffix(".tmp")
        try:
            staged.write_bytes(data)
            staged.replace(path)
        except OSError as error:
            raise ValueError(f"Could not save phrase {line['id']} (OS error {error.errno})") from error
        phrases.append({"id": line["id"], "wav": str(path), **receipt})
    return {"phrases": phrases, "pronunciation_review": "pending",
            "total_speech_seconds": sum(phrase["sample_count"] for phrase in phrases) / 48000}


def run_job(job):
    profile = PROFILE.read_bytes()
    digest = approved_profile_digest(profile)
    if job["profile_digest"] != digest:
        raise ValueError("The voice profile changed and requires review before auto-approval")
    with local_speech(json.loads(profile)) as synthesize:
        result = produce(job, synthesize)
    return deliver_to_project(json.loads(job["script"])["id"], result)


def deliver_to_project(lesson, result):
    """Publish a verified, complete bundle to the worker's enrolled project."""
    target = WORKSPACE / "public" / "audio" / f"{lesson_slug(lesson)}-voiced" / "chunks"
    if target.resolve() != target or not target.is_relative_to(WORKSPACE):
        raise ValueError("Unexpected narration delivery folder")
    target.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=target.parent) as scratch:
        staged = Path(scratch) / "chunks"
        staged.mkdir()
        delivered = []
        for phrase in result["phrases"]:
            if not re.fullmatch(r"l[0-9]{2,3}", phrase["id"]):
                raise ValueError("Invalid phrase identifier")
            name = phrase["id"] + ".wav"
            data = Path(phrase["wav"]).read_bytes()
            actual = wav_receipt(data)
            if any(phrase[key] != value for key, value in actual.items()):
                raise ValueError(f"Receipt mismatch for {name}")
            (staged / name).write_bytes(data)
            delivered.append({**phrase, "wav": str(target / name)})
        if not target.exists():
            staged.rename(target)
        for phrase in delivered:
            path = Path(phrase["wav"])
            if not path.is_file() or path.resolve() != path or sha256(path.read_bytes()).hexdigest() != phrase["sha256"]:
                raise ValueError(f"Delivery conflicts with existing project audio: {path.name}")
    return {**result, "phrases": delivered}


def redeliver(job_id):
    job = status(job_id)
    if job["state"] != "completed":
        raise ValueError("Only completed jobs can be delivered")
    result = deliver_to_project(job["lesson"], job["result"])
    with database() as db:
        db.execute("UPDATE jobs SET result=? WHERE id=? AND state='completed'", (json.dumps(result), job_id))


def process_one(generate=run_job):
    with database() as db:
        job = db.execute("""
            UPDATE jobs SET state='running'
            WHERE id=(SELECT id FROM jobs WHERE state='queued' ORDER BY rowid LIMIT 1)
            RETURNING *
        """).fetchone()
    if job is None:
        return False
    try:
        result = generate(job)
        state = "completed"
    except Exception as error:
        state = "failed"
        result = {"error": str(error) if isinstance(error, ValueError) else type(error).__name__}
    with database() as db:
        db.execute("UPDATE jobs SET state=?, result=? WHERE id=?", (state, json.dumps(result), job["id"]))
    print(f"Narration job {job['id']} {state}", flush=True)
    return True


def retry(job_id):
    status(job_id)
    with database() as db:
        changed = db.execute("UPDATE jobs SET state='queued', result=NULL WHERE id=? AND state='failed'", (job_id,))
        if not changed.rowcount:
            raise ValueError("Only failed jobs can be retried")
    return status(job_id)


def publish_alerts():
    from .mailbox import Mailbox

    with database() as db:
        jobs = db.execute("SELECT id,script,state,result FROM jobs WHERE state IN ('completed','failed')").fetchall()
    if not jobs:
        return
    mailbox = Mailbox("narration-worker")
    for job in jobs:
        result = json.loads(job["result"])
        if job["state"] == "completed":
            detail = (f"{len(result['phrases'])} WAVs ready, {result['total_speech_seconds']:.2f} seconds of speech. "
                      f"Call narration_status with job_id {job['id']} for paths, hashes and durations.")
        else:
            detail = f"{result['error']}. Call narration_status with job_id {job['id']} for details."
        mailbox.narration_alert(job["id"], job["state"], detail, json.loads(job["script"])["id"])


def main():
    parser = argparse.ArgumentParser()
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--auto-approve", action="store_true")
    mode.add_argument("--retry")
    mode.add_argument("--smoke", metavar="LESSON_ID")
    mode.add_argument("--publish-alerts", action="store_true")
    mode.add_argument("--deliver")
    args = parser.parse_args()
    if args.deliver:
        redeliver(args.deliver)
        return
    if args.retry:
        retry(args.retry)
        return
    if args.publish_alerts:
        publish_alerts()
        return
    DATA.mkdir(exist_ok=True)
    with (DATA / "worker.lock").open("a+b") as lock:
        lock.seek(0)
        msvcrt.locking(lock.fileno(), msvcrt.LK_NBLCK, 1)
        if args.smoke:
            profile = PROFILE.read_bytes()
            approved_profile_digest(profile)
            with local_speech(json.loads(profile)) as synthesize:
                lines = lesson_lines(script_path(args.smoke).read_bytes(), args.smoke)
                print(json.dumps(wav_receipt(synthesize(lines[0]["text"]))))
            return
        with database() as db:
            db.execute("UPDATE jobs SET state='queued' WHERE state='running'")
        print("Auto-approved local VoxCPM2 worker running for project lesson scripts. Ctrl+C stops it.", flush=True)
        while True:
            try:
                publish_alerts()
            except (OSError, sqlite3.Error) as error:
                print(f"Mailbox alert delivery will retry: {type(error).__name__}", flush=True)
            if not process_one():
                time.sleep(2)


if __name__ == "__main__":
    main()

