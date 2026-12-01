"""Configuration and status operations for the local control panel."""

from datetime import datetime, timezone
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import sqlite3
import sys
from tempfile import NamedTemporaryFile
import tomllib

from .mailbox import AGENTS, REGISTRY_PATH, project_database


SERVER = "harness-pilot-mailbox"
HOME_DIR = Path.home()
MAILBOX = Path(__file__).with_name("mailbox.py").resolve()
AGENT_LABELS = {"claude": "Claude Desktop", "codex": "Codex", "antigravity": "Antigravity IDE"}


def projects():
    return json.loads(REGISTRY_PATH.read_text(encoding="utf-8"))["projects"]


def atomic_write(path, before, data):
    with NamedTemporaryFile(dir=path.parent, delete=False) as temp:
        temp.write(data)
        temp.flush()
        os.fsync(temp.fileno())
    staged = Path(temp.name)
    try:
        if read_existing(path) != before:
            raise ValueError("The file changed. Refresh and try again.")
        staged.replace(path)
    finally:
        staged.unlink(missing_ok=True)


def read_existing(path):
    return path.read_bytes() if path.exists() else None


def register(project, workspace, memory, coordinator=None):
    if not re.fullmatch(r"[a-z0-9][a-z0-9_-]{0,63}", project):
        raise ValueError("Use lowercase letters, digits, hyphens or underscores in the project ID.")
    roots = {}
    for key, value in (("workspace", workspace), ("memory", memory)):
        candidate = Path(value.strip())
        if not candidate.is_absolute() or not candidate.is_dir():
            raise ValueError(f"Select an existing absolute {key} directory.")
        roots[key] = str(candidate.resolve(strict=True))
    before = REGISTRY_PATH.read_bytes()
    entries = json.loads(before)["projects"]
    if project in entries:
        raise ValueError("Project ID already registered.")
    if coordinator:
        if coordinator not in AGENTS:
            raise ValueError("Choose an enrolled coordinator")
        roots["coordinator"] = coordinator
    entries[project] = roots
    atomic_write(REGISTRY_PATH, before, encode({"projects": entries}))


def encode(data):
    return (json.dumps(data, indent=2, ensure_ascii=False) + "\n").encode("utf-8")


def configuration_path(agent, antigravity_path):
    if agent == "claude":
        return Path(os.environ["APPDATA"]) / "Claude" / "claude_desktop_config.json"
    if agent == "codex":
        return HOME_DIR / ".codex" / "config.toml"
    path = Path(antigravity_path.strip())
    allowed = (HOME_DIR / ".gemini").resolve()
    if (not path.is_absolute() or path.name != "mcp_config.json"
            or not path.resolve().is_relative_to(allowed)):
        raise ValueError("Use the IDE's global mcp_config.json under your .gemini directory.")
    return path.resolve()


def server_entry(agent, project):
    return {
        "command": str(Path(sys.executable).resolve()),
        "args": ["-B", str(MAILBOX), "--agent", agent, "--project", project],
    }


def settings(agent, path, project):
    before = read_existing(path)
    source = (before or b"").decode("utf-8-sig")
    entry = server_entry(agent, project)
    if agent == "codex":
        parsed = tomllib.loads(source)
        current = parsed.get("mcp_servers", {}).get(SERVER)
        section = f"[mcp_servers.{SERVER}]"
        snippet = section + "\n" + "".join(
            f"{key} = {json.dumps(value, ensure_ascii=False)}\n" for key, value in entry.items()
        )
        if current is None:
            after = (source + ("\n" if source else "") + snippet).encode("utf-8")
        elif current == entry:
            after = before
        else:
            pattern = rf"(?m)^{re.escape(section)}[ \t]*\r?\n(?:[ \t]*(?:command|args)[ \t]*=[^\r\n]*\r?\n){{2}}"
            if (set(current) != {"command", "args"} or str(MAILBOX) not in current.get("args", [])
                    or not re.search(pattern, source)):
                raise ValueError("The existing Codex mailbox entry is customized. Update it manually.")
            after = re.sub(pattern, lambda _: snippet, source, count=1).encode("utf-8")
        tomllib.loads(after.decode("utf-8-sig"))
    else:
        parsed = json.loads(source) if source.strip() else {}
        entries = parsed.setdefault("mcpServers", {})
        current = entries.get(SERVER)
        snippet = encode({SERVER: entry}).decode("utf-8")
        if current is not None and (
            not isinstance(current, dict) or set(current) != {"command", "args"}
            or str(MAILBOX) not in current.get("args", [])
        ):
            raise ValueError("The existing mailbox entry is customized. Update it manually.")
        entries[SERVER] = entry
        after = before if current == entry else encode(parsed)
    return before, after, current == entry, snippet


def config_plan(agent, project, antigravity_path):
    if agent not in AGENTS or project not in projects():
        raise ValueError("Select an enrolled project and client.")
    path = configuration_path(agent, antigravity_path)
    before, after, matching, snippet = settings(agent, path, project)
    fingerprint = sha256(str(path).encode() + b"\0" + (before or b"") + b"\0" + after).hexdigest()
    return path, before, after, matching, snippet, fingerprint


def apply_config(agent, project, antigravity_path, approved_fingerprint):
    path, before, after, matching, _, fingerprint = config_plan(agent, project, antigravity_path)
    if not approved_fingerprint or approved_fingerprint != fingerprint:
        raise ValueError("Preview this exact change before applying it.")
    if matching:
        return "This client already has the selected mailbox entry."
    path.parent.mkdir(parents=True, exist_ok=True)
    backup = None
    if before is not None:
        stamp = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S-%f")
        backup = path.with_name(f"{path.name}.harness-{stamp}.bak")
        with backup.open("xb") as file:
            file.write(before)
    atomic_write(path, before, after)
    return f"Saved {path}. Reload the app's MCP servers or restart the app. " + (
        f"Backup saved at {backup}." if backup else "A new configuration file was created."
    )


def evidence(project):
    db_path = project_database(project)
    if not db_path.is_file():
        return {}, []
    db = sqlite3.connect(db_path.as_uri() + "?mode=ro", uri=True, timeout=3)
    db.row_factory = sqlite3.Row
    try:
        tables = {row[0] for row in db.execute("SELECT name FROM sqlite_master WHERE type='table'")}
        activity = {}
        handoffs = []
        if "client_activity" in tables:
            activity = {row["agent"]: dict(row) for row in db.execute("SELECT * FROM client_activity")}
        if "handoffs" in tables:
            handoffs = [list(row) for row in db.execute("""
                SELECT task_id, sender, recipient, objective, deliverable, received_at,
                       acknowledged_at, id FROM handoffs ORDER BY rowid DESC LIMIT 40
            """)]
        return activity, handoffs
    finally:
        db.close()


def dashboard(project, antigravity_path):
    if project not in projects():
        return [], []
    activity, handoffs = evidence(project)
    rows = []
    for agent, label in AGENT_LABELS.items():
        try:
            _, _, _, matching, _, _ = config_plan(agent, project, antigravity_path)
            config = "Matches project" if matching else "Needs setup or project switch"
        except (OSError, TypeError, ValueError):
            config = "Needs configuration review"
        events = activity.get(agent, {})
        init = events.get("initialized_at")
        call = events.get("last_call_at")
        observed = "Tool call observed" if call else "Handshake observed" if init else "No activity observed"
        rows.append([label, config, observed, init or "", call or ""])
    return rows, handoffs

