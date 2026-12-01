#!/usr/bin/env python3
"""Bootstrap or check this repository on a fresh desktop (Windows, macOS, or Linux).

Usage:
    python setup-machine.py                  # Recreate skill links, update projects.json, check prerequisites
    python setup-machine.py --check          # Read-only audit (changes nothing)
    python setup-machine.py --global         # Also link ~/.codex/skills and register ~/.gemini/config/skills.json
    python setup-machine.py --with-voxcpm    # Also clone https://github.com/Phyrakset/VoxCPM.git into ./VoxCPM
    python setup-machine.py --download-models # Download public VoxCPM2 GGUF weights (~3.4 GB) into private/voice/models/
"""
from __future__ import annotations

import argparse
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

VOXCPM_REPO_URL = "https://github.com/Phyrakset/VoxCPM.git"
VOXCPM2_MODELS = [
    (
        "VoxCPM2-BaseLM-Q8_0.gguf",
        "https://huggingface.co/DennisHuang648/VoxCPM2-GGUF/resolve/main/VoxCPM2-BaseLM-Q8_0.gguf",
    ),
    (
        "VoxCPM2-Acoustic-F16.gguf",
        "https://huggingface.co/DennisHuang648/VoxCPM2-GGUF/resolve/main/VoxCPM2-Acoustic-F16.gguf",
    ),
]

REPO_LINK_DIRS = [
    ROOT / ".agents" / "skills",
    ROOT / ".claude" / "skills",
    WS / ".agents" / "skills",
    WS / ".claude" / "skills",
    PROJECT / ".claude" / "skills",
]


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


def download_voxcpm2_models() -> None:
    models_dir = VOICE_DIR / "models"
    models_dir.mkdir(parents=True, exist_ok=True)
    for filename, url in VOXCPM2_MODELS:
        dest = models_dir / filename
        if dest.exists() and dest.stat().st_size > 100 * 1024 * 1024:
            print(f"OK    {filename} already present ({dest.stat().st_size / 1024 / 1024:.1f} MB)")
            continue
        tmp = dest.with_suffix(dest.suffix + ".part")
        print(f"DOWN  {filename} from {url} ...")
        with urllib.request.urlopen(url, timeout=120) as resp, tmp.open("wb") as out:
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
                        print(f"      {filename}: {pct}% ({done / 1024 / 1024:.0f} / {total / 1024 / 1024:.0f} MB)")
                        last_pct = pct
        tmp.replace(dest)
        print(f"DONE  {dest} ({dest.stat().st_size / 1024 / 1024:.1f} MB)")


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

    models_ok = all((VOICE_DIR / "models" / name).exists() for name, _ in VOXCPM2_MODELS)
    print("\n=== Khmer Voice (VoxCPM2) & Private Assets (NOT in public git) ===")
    private_items = [
        (
            "VoxCPM2 GGUF models (~3.4 GB, public HuggingFace)",
            models_ok,
            "Run: python setup-machine.py --download-models",
        ),
        (
            "Private voice profile & reference (profile.json + reference/ + bin/)",
            (VOICE_DIR / "profile.json").exists() and (VOICE_DIR / "bin" / "llama-tts-server.exe").exists(),
            "Transfer `video-generate/khmer-stats-video/private/voice/` privately (USB/Drive/LAN). Never edit profile.json.",
        ),
        (
            "Companion VoxCPM repository (reference/training)",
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
    args = parser.parse_args()

    print(f"Repository root: {ROOT}")
    issues = []
    issues.extend(check_or_fix_skills(args.check, args.include_global))
    issues.extend(check_or_fix_projects_json(args.check))

    if not args.check:
        if args.with_voxcpm:
            clone_voxcpm_repo()
        if args.download_models:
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
