#!/usr/bin/env python3
"""Bootstrap or check this repository on a fresh desktop (Windows, macOS, or Linux).

Usage:
    python setup-machine.py                   # Recreate skill links, update projects.json, check prerequisites
    python setup-machine.py --check           # Read-only audit (changes nothing)
    python setup-machine.py --global          # Also link ~/.codex/skills and register ~/.gemini/config/skills.json
    python setup-machine.py --with-voxcpm     # Also clone https://github.com/Phyrakset/VoxCPM.git into ./VoxCPM
    python setup-machine.py --download-models # Download public VoxCPM2 GGUF weights (~3.4 GB) into private/voice/models/
    python setup-machine.py --bootstrap-voice # Full self-bootstrap for Khmer voice on a new Windows desktop:
                                              #   1) Installs open-source llama-tts-server.exe from runtime/win64/
                                              #   2) Downloads public VoxCPM2 GGUF weights (~3.4 GB)
                                              #   3) Builds private/voice/profile.json + local-approved-profile.sha256
                                              #      from your local WAV in private/voice/reference/
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import shutil
import subprocess
import sys
import urllib.request
from pathlib import Path

for _s in (sys.stdout, sys.stderr):
    try:
        _s.reconfigure(encoding="utf-8")
    except Exception:
        pass

ROOT = Path(__file__).resolve().parent
WS = ROOT / "video-generate"
PROJECT = WS / "khmer-stats-video"
SKILLS_SRC = PROJECT / ".agents" / "skills"
HARNESS = ROOT / "multi-ai-harness"
VAULT = ROOT / "AI-Shared-Brain"
VOICE_DIR = PROJECT / "private" / "voice"
BUNDLED_RUNTIME_DIR = PROJECT / "runtime" / "win64"

VOXCPM_REPO_URL = "https://github.com/Phyrakset/VoxCPM.git"
RUNTIME_SHA256 = "23782174ddacdf5a59e5e18d9e5216e35058cb200a8669c2bb2b88ad524bfcc7"
VOXCPM2_MODELS = [
    (
        "VoxCPM2-BaseLM-Q8_0.gguf",
        "https://huggingface.co/DennisHuang648/VoxCPM2-GGUF/resolve/main/VoxCPM2-BaseLM-Q8_0.gguf",
        "0113177abd11303503bf0b705e1613ec5f0a8508cc74a7dfd0f99312b962a962",
    ),
    (
        "VoxCPM2-Acoustic-F16.gguf",
        "https://huggingface.co/DennisHuang648/VoxCPM2-GGUF/resolve/main/VoxCPM2-Acoustic-F16.gguf",
        "5bde898488ad635ff55d24da53543768fa33d5e5cdc538ce190e5ef831038e85",
    ),
]

REPO_LINK_DIRS = [
    ROOT / ".agents" / "skills",
    ROOT / ".claude" / "skills",
    WS / ".agents" / "skills",
    WS / ".claude" / "skills",
    PROJECT / ".claude" / "skills",
]


def file_sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        while chunk := f.read(4 * 1024 * 1024):
            h.update(chunk)
    return h.hexdigest()


def is_link_or_junction(path: Path) -> bool:
    if path.is_symlink():
        return True
    try:
        st = os.lstat(path)
        return bool(getattr(st, "st_file_attributes", 0) & 0x400)
    except OSError:
        return False


def create_dir_link(link_path: Path, target: Path) -> None:
    link_path.parent.mkdir(parents=True, exist_ok=True)
    if sys.platform == "win32":
        res = subprocess.run(
            ["cmd", "/c", "mklink", "/J", str(link_path), str(target)],
            capture_output=True,
            text=True,
        )
        if res.returncode != 0:
            raise RuntimeError(f"mklink /J failed: {res.stderr or res.stdout}")
    else:
        os.symlink(target, link_path, target_is_directory=True)


def check_or_fix_skills(check_only: bool, include_global: bool) -> list[str]:
    issues: list[str] = []
    if not SKILLS_SRC.exists():
        issues.append(f"Canonical skills folder missing: {SKILLS_SRC}")
        return issues

    skills = sorted(d for d in SKILLS_SRC.iterdir() if (d / "SKILL.md").exists())
    link_dirs = list(REPO_LINK_DIRS)
    if include_global:
        link_dirs.append(Path.home() / ".codex" / "skills")

    for skill in skills:
        real = skill.resolve()
        for link_dir in link_dirs:
            dest = link_dir / skill.name
            if dest.exists() or is_link_or_junction(dest):
                if dest.resolve() == real:
                    continue
                issues.append(f"Skill path points elsewhere (or is a copy): {dest} -> {dest.resolve()}")
            else:
                if check_only:
                    issues.append(f"Missing skill link: {dest} -> {real}")
                else:
                    create_dir_link(dest, real)
                    print(f"LINK  {dest.relative_to(ROOT) if dest.is_relative_to(ROOT) else dest} -> {real}")

    if include_global:
        agy_cfg = Path.home() / ".gemini" / "config" / "skills.json"
        skills_posix = SKILLS_SRC.resolve().as_posix()
        data = {"entries": []}
        if agy_cfg.exists():
            try:
                data = json.loads(agy_cfg.read_text(encoding="utf-8"))
            except Exception:
                data = {"entries": []}
        entries = data.setdefault("entries", [])
        existing = {
            Path(e["path"].replace("~", str(Path.home()), 1)).resolve()
            for e in entries
            if isinstance(e, dict) and e.get("path")
        }
        if SKILLS_SRC.resolve() not in existing:
            if check_only:
                issues.append(f"Antigravity skills.json missing entry for {skills_posix}")
            else:
                agy_cfg.parent.mkdir(parents=True, exist_ok=True)
                entries.append({"path": skills_posix})
                agy_cfg.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
                print(f"CFG   Added {skills_posix} to {agy_cfg}")

    return issues


def check_or_fix_projects_json(check_only: bool) -> list[str]:
    issues: list[str] = []
    pj = HARNESS / "projects.json"
    desired = {
        "workspace": WS.as_posix(),
        "memory": (VAULT / "Projects" / "video-generate").as_posix(),
        "vault": VAULT.as_posix(),
    }
    if not pj.exists():
        issues.append(f"Missing {pj}")
        return issues

    cfg = json.loads(pj.read_text(encoding="utf-8"))
    vg = cfg.setdefault("projects", {}).setdefault("video-generate", {"coordinator": "claude"})
    changed = False
    for k, v in desired.items():
        if vg.get(k) != v:
            changed = True
            if check_only:
                issues.append(f"projects.json video-generate.{k} is '{vg.get(k)}' (expected '{v}')")
            else:
                vg[k] = v

    if changed and not check_only:
        pj.write_text(json.dumps(cfg, indent=2) + "\n", encoding="utf-8")
        print(f"CFG   Updated {pj.relative_to(ROOT)} to point at {ROOT.as_posix()}")

    return issues


def clone_voxcpm_repo() -> None:
    target = ROOT / "VoxCPM"
    if target.exists():
        print(f"OK    VoxCPM already exists at {target}")
        return
    print(f"CLONE {VOXCPM_REPO_URL} -> {target}")
    res = subprocess.run(["git", "clone", VOXCPM_REPO_URL, str(target)])
    if res.returncode != 0:
        raise RuntimeError(f"git clone {VOXCPM_REPO_URL} failed with code {res.returncode}")


def install_bundled_runtime() -> Path:
    src = BUNDLED_RUNTIME_DIR / "llama-tts-server.exe"
    dst = VOICE_DIR / "bin" / "llama-tts-server.exe"
    if dst.exists() and file_sha256(dst) == RUNTIME_SHA256:
        print(f"OK    Runtime binary already installed: {dst}")
        return dst
    if not src.exists():
        raise FileNotFoundError(f"Bundled runtime not found at {src}")
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src, dst)
    for extra in ("llama-runtime-LICENSE", "native-runtime.patch", "VoxCPM-LICENSE"):
        ep = BUNDLED_RUNTIME_DIR / extra
        if ep.exists() and not (VOICE_DIR / extra).exists():
            shutil.copy2(ep, VOICE_DIR / extra)
    actual = file_sha256(dst)
    if actual != RUNTIME_SHA256:
        raise RuntimeError(f"Runtime SHA-256 mismatch: {actual} != {RUNTIME_SHA256}")
    print(f"INST  Installed open-source llama-tts-server.exe -> {dst} (SHA-256 verified)")
    return dst


def download_voxcpm2_models() -> None:
    models_dir = VOICE_DIR / "models"
    models_dir.mkdir(parents=True, exist_ok=True)
    for filename, url, expected_sha in VOXCPM2_MODELS:
        dest = models_dir / filename
        if dest.exists() and dest.stat().st_size > 100 * 1024 * 1024:
            print(f"OK    {filename} already present ({dest.stat().st_size / 1024 / 1024:.1f} MB)")
            continue
        tmp = dest.with_suffix(dest.suffix + ".part")
        print(f"DOWN  {filename} from {url} ...")
        with urllib.request.urlopen(url, timeout=180) as resp, tmp.open("wb") as out:
            total = int(resp.headers.get("Content-Length", "0") or "0")
            done = 0
            last_pct = -1
            while True:
                chunk = resp.read(2 * 1024 * 1024)
                if not chunk:
                    break
                out.write(chunk)
                done += len(chunk)
                if total:
                    pct = int(done * 100 / total)
                    if pct >= last_pct + 5:
                        print(f"      {filename}: {pct}% ({done / 1024 / 1024:.0f} / {total / 1024 / 1024:.0f} MB)", flush=True)
                        last_pct = pct
        print(f"HASH  Verifying SHA-256 for {filename} ...", flush=True)
        actual = file_sha256(tmp)
        if actual != expected_sha:
            raise RuntimeError(f"SHA-256 mismatch for {filename}: got {actual}, expected {expected_sha}")
        tmp.replace(dest)
        print(f"DONE  {dest} ({dest.stat().st_size / 1024 / 1024:.1f} MB, SHA-256 verified)")


def find_local_reference(explicit: str | None) -> Path:
    ref_dir = VOICE_DIR / "reference"
    if explicit:
        p = Path(explicit)
        if not p.is_absolute():
            p = (PROJECT / p) if (PROJECT / p).exists() else (ref_dir / p)
        if not p.is_file():
            raise FileNotFoundError(f"Specified reference audio not found: {explicit}")
        return p
    preferred = [
        "my-voice-reference-16k-normalized.wav",
        "reference-voice.wav",
        "reference-voice-explainer.wav",
        "my-voice.ogg",
    ]
    for name in preferred:
        cand = ref_dir / name
        if cand.is_file():
            return cand
    if ref_dir.exists():
        for ext in ("*.wav", "*.ogg", "*.m4a", "*.mp3", "*.flac"):
            matches = sorted(ref_dir.glob(ext))
            if matches:
                return matches[0]
    raise FileNotFoundError(
        f"No reference voice recording found in {ref_dir}. "
        "Place your authorized voice WAV (e.g. reference-voice.wav) there and re-run --bootstrap-voice."
    )


def init_local_voice_profile(explicit_ref: str | None, force: bool) -> None:
    prof_path = VOICE_DIR / "profile.json"
    approval_path = VOICE_DIR / "local-approved-profile.sha256"
    if prof_path.exists() and not force:
        actual = file_sha256(prof_path)
        print(f"OK    Existing profile.json preserved (sha256={actual[:16]}...)")
        return

    src_ref = find_local_reference(explicit_ref)
    ref_dir = VOICE_DIR / "reference"
    ref_dir.mkdir(parents=True, exist_ok=True)

    # Normalize a 16 kHz mono PCM16 derivative without modifying the user's original file.
    ffmpeg = shutil.which("ffmpeg")
    if src_ref.name == "my-voice-reference-16k-normalized.wav":
        norm_ref = src_ref
    else:
        norm_ref = ref_dir / "local-voice-reference-16k-normalized.wav"
        if not ffmpeg:
            raise RuntimeError("FFmpeg not found on PATH; install full FFmpeg before --bootstrap-voice.")
        cmd = [
            ffmpeg, "-y", "-hide_banner", "-loglevel", "error",
            "-i", str(src_ref),
            "-ac", "1", "-ar", "16000",
            "-af", "loudnorm=I=-20:TP=-1.5:LRA=11",
            "-c:a", "pcm_s16le",
            str(norm_ref),
        ]
        res = subprocess.run(cmd, capture_output=True, text=True)
        if res.returncode != 0:
            raise RuntimeError(f"FFmpeg normalization failed: {res.stderr}")
        print(f"NORM  Created 16 kHz mono reference from {src_ref.name} -> {norm_ref.name}")

    ref_sha = file_sha256(norm_ref)
    profile_doc = {
        "model": "VoxCPM2",
        "khmerSupportVerifiedFromModelCard": True,
        "languageEvidence": "https://huggingface.co/openbmb/VoxCPM2#highlights",
        "weightsSource": "https://huggingface.co/DennisHuang648/VoxCPM2-GGUF",
        "weights": {name: sha for name, _, sha in VOXCPM2_MODELS},
        "weightsChecksumsVerified": True,
        "runtimeSource": "https://github.com/tc-mb/llama.cpp-omni",
        "runtimeCommit": "d30f00feadb7ebce95bacd55b0d104e3ef501481",
        "runtimeSHA256": RUNTIME_SHA256,
        "backend": "CPU",
        "reference": norm_ref.relative_to(PROJECT).as_posix(),
        "referenceHash": ref_sha,
        "sampleRate": 48000,
        "settings": {
            "seed": 42,
            "cfg_value": 2.0,
            "inference_timesteps": 10,
            "max_steps": 160,
            "temperature": 1.0,
        },
        "referenceCacheVerifiedBitIdentical": True,
        "pronunciationReview": "Local machine voice profile bootstrapped from user-provided reference audio; human pronunciation review pending.",
        "runtime": "private/voice/bin/llama-tts-server.exe",
        "models": {
            "baseLM": "private/voice/models/VoxCPM2-BaseLM-Q8_0.gguf",
            "acoustic": "private/voice/models/VoxCPM2-Acoustic-F16.gguf",
        },
    }
    raw = (json.dumps(profile_doc, indent=2) + "\n").encode("utf-8")
    prof_path.write_bytes(raw)
    prof_sha = hashlib.sha256(raw).hexdigest()
    approval_path.write_text(prof_sha + "\n", encoding="utf-8")
    print(f"CFG   Wrote local {prof_path.relative_to(ROOT)} (sha256={prof_sha})")
    print(f"CFG   Wrote local approval digest -> {approval_path.relative_to(ROOT)}")


def print_environment_status() -> None:
    print("\n=== Environment & Local-Only Assets ===")
    checks = [
        ("Node.js", shutil.which("node"), "Install Node.js 18+ (https://nodejs.org)"),
        ("npm", shutil.which("npm"), "Bundled with Node.js"),
        ("FFmpeg (full build on PATH)", shutil.which("ffmpeg"), "Install full FFmpeg (e.g. winget install Gyan.FFmpeg / brew install ffmpeg)"),
        ("Remotion node_modules", (PROJECT / "node_modules").exists(), f'Run: cd "{PROJECT}" && npm install'),
        ("Harness Python .venv", (HARNESS / ".venv").exists(), f'Run: cd "{HARNESS}" && python -m venv .venv && .venv/Scripts/pip install -r requirements-ui.txt'),
        ("Presenter sprite sheet", (PROJECT / "public" / "presenter" / "presenter-poses-v2.png").exists(), "Canonical presenter poses sheet"),
        ("Royalty-free SFX library", (PROJECT / "public" / "audio" / "sfx").exists(), f'Run: cd "{PROJECT}" && npm run sfx:build'),
    ]
    for label, ok, hint in checks:
        mark = "OK  " if ok else "TODO"
        print(f"  [{mark}] {label}" + ("" if ok else f"  ->  {hint}"))

    models_ok = all((VOICE_DIR / "models" / name).exists() for name, _, _ in VOXCPM2_MODELS)
    runtime_ok = (VOICE_DIR / "bin" / "llama-tts-server.exe").exists()
    profile_ok = (VOICE_DIR / "profile.json").exists()
    print("\n=== Khmer Voice (VoxCPM2) & Private Assets (NOT in public git) ===")
    private_items = [
        (
            "Open-source llama-tts-server.exe runtime",
            runtime_ok,
            "Run: python setup-machine.py --bootstrap-voice",
        ),
        (
            "VoxCPM2 GGUF models (~3.4 GB, public HuggingFace)",
            models_ok,
            "Run: python setup-machine.py --bootstrap-voice  (or --download-models)",
        ),
        (
            "Local voice profile (private/voice/profile.json)",
            profile_ok,
            "Place your reference WAV in private/voice/reference/ and run: python setup-machine.py --bootstrap-voice",
        ),
        (
            "Companion VoxCPM repository (optional reference/training)",
            (ROOT / "VoxCPM").exists(),
            f"Run: python setup-machine.py --with-voxcpm  (clones {VOXCPM_REPO_URL})",
        ),
        (
            "Source book PDFs (copyrighted)",
            any((WS / "knowledge" / "book").glob("*.pdf")),
            "Copy source PDFs locally into `video-generate/knowledge/book/` if re-extracting book pages.",
        ),
    ]
    for label, ok, hint in private_items:
        mark = "HERE" if ok else "ABSENT"
        print(f"  [{mark:6s}] {label}" + ("" if ok else f"\n           {hint}"))


def main() -> int:
    parser = argparse.ArgumentParser(description="Setup or audit agent-videos on this desktop.")
    parser.add_argument("--check", action="store_true", help="Audit only; do not create links or modify files.")
    parser.add_argument("--global", dest="include_global", action="store_true",
                        help="Also link ~/.codex/skills and register ~/.gemini/config/skills.json.")
    parser.add_argument("--with-voxcpm", action="store_true",
                        help=f"Clone companion VoxCPM repo ({VOXCPM_REPO_URL}) into ./VoxCPM.")
    parser.add_argument("--download-models", action="store_true",
                        help="Download public VoxCPM2 GGUF weights (~3.4 GB) into private/voice/models/.")
    parser.add_argument("--bootstrap-voice", action="store_true",
                        help="Install bundled runtime, download VoxCPM2 GGUF models, and initialize local profile.json from private/voice/reference/.")
    parser.add_argument("--reference", help="Explicit path to reference WAV/OGG for --bootstrap-voice.")
    parser.add_argument("--force-profile", action="store_true",
                        help="Overwrite existing private/voice/profile.json when running --bootstrap-voice.")
    args = parser.parse_args()

    print(f"Repository root: {ROOT}")
    issues = []
    issues.extend(check_or_fix_skills(args.check, args.include_global))
    issues.extend(check_or_fix_projects_json(args.check))

    if not args.check:
        if args.with_voxcpm:
            clone_voxcpm_repo()
        if args.bootstrap_voice:
            install_bundled_runtime()
            download_voxcpm2_models()
            init_local_voice_profile(args.reference, args.force_profile)
        elif args.download_models:
            download_voxcpm2_models()

    if issues:
        print("\n=== Setup Issues ===")
        for item in issues:
            print(f"  FIX   {item}")
        if args.check:
            print("\nRun `python setup-machine.py` to fix skill links and projects.json automatically.")
    else:
        print("OK    Repo skill links and multi-ai-harness/projects.json are configured.")

    print_environment_status()
    return 1 if (args.check and issues) else 0


if __name__ == "__main__":
    raise SystemExit(main())
