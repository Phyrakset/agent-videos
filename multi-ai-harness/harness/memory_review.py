"""Human review and publication of scoped, immutable memory proposals."""

from contextlib import closing
import json
import os
from pathlib import Path
import sqlite3
from tempfile import NamedTemporaryFile

from .mailbox import Mailbox, REGISTRY_PATH, project_database
from .memory import ProjectMemory, _regular_entry


def review_queue(project):
    if project not in json.loads(REGISTRY_PATH.read_text(encoding="utf-8"))["projects"]:
        raise ValueError("Unknown project")
    db_path = project_database(project)
    if not db_path.is_file():
        return []
    with closing(sqlite3.connect(db_path.as_uri() + "?mode=ro", uri=True)) as db:
        db.row_factory = sqlite3.Row
        if not db.execute("SELECT 1 FROM sqlite_master WHERE name='memory_proposals'").fetchone():
            return []
        return [dict(row) for row in db.execute("""
            SELECT * FROM memory_proposals WHERE state='pending' ORDER BY rowid DESC LIMIT 100
        """)]


def note_content(row):
    return (
        "---\n"
        f"proposal_id: {row['id']}\nkind: {row['kind']}\nauthor: {row['author']}\n"
        f"created_utc: {json.dumps(row['created_at'])}\nreview_state: approved\nreviewed_by: operator\n"
        f"evidence_status: {row['evidence_status']}\n"
        "---\n\n"
        f"# {row['title']}\n\n{row['summary']}\n\n## Sources and evidence\n\n{row['sources']}\n"
    ).encode("utf-8")


def publish_new(path, content):
    # Publish complete bytes without replacing any user file.
    with NamedTemporaryFile(dir=path.parent, suffix=".tmp", delete=False) as stream:
        staged = Path(stream.name)
        try:
            stream.write(content)
            stream.flush()
            os.fsync(stream.fileno())
        except Exception:
            stream.close()
            staged.unlink(missing_ok=True)
            raise
    try:
        try:
            if os.name == "nt":
                staged.rename(path)
            else:
                os.link(staged, path)
        except FileExistsError:
            info = _regular_entry(path)
            if info.st_nlink != 1 or not path.is_file() or path.read_bytes() != content:
                raise ValueError("An existing note conflicts with this proposal")
    finally:
        staged.unlink(missing_ok=True)


def decide(project, proposal_id, approve):
    memory = ProjectMemory(REGISTRY_PATH, project)
    mailbox = Mailbox("operator", project_database(project), project)
    with mailbox.connect() as db:
        db.execute("BEGIN IMMEDIATE")
        row = db.execute("SELECT * FROM memory_proposals WHERE id=?", (proposal_id,)).fetchone()
        if row is None or row["state"] != "pending":
            raise ValueError("Select a pending proposal")
        relative = Path("Approved memory") / f"{row['kind']}-{row['id']}.md"
        target = memory.root / relative
        if target.parent.exists():
            _regular_entry(target.parent)
        if not approve and target.exists():
            raise ValueError("This note was already written. Approve again to reconcile its review record.")
        if approve:
            target.parent.mkdir(exist_ok=True)
            _regular_entry(target.parent)
            publish_new(target, note_content(row))
        state = "approved" if approve else "rejected"
        db.execute("""
            UPDATE memory_proposals SET state=?, reviewed_at=CURRENT_TIMESTAMP, published_path=?
            WHERE id=?
        """, (state, relative.as_posix() if approve else None, proposal_id))
    return f"Published {relative.as_posix()}." if approve else "Proposal rejected."

