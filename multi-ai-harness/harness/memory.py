"""Local read-only access to enrolled project memory."""

import json
from itertools import islice
from pathlib import Path, PureWindowsPath
import sqlite3
import stat


class MemoryError(ValueError):
    """An invalid project, note, or search request."""


MAX_NOTE_BYTES = 256 * 1024


def _regular_entry(path):
    info = path.lstat()
    if path.is_symlink() or (
        getattr(info, "st_file_attributes", 0) & stat.FILE_ATTRIBUTE_REPARSE_POINT
    ):
        raise MemoryError("Links and reparse points are outside the memory scope")
    return info


def _note_parts(name):
    parts = name.split("/")
    for part in parts:
        windows = PureWindowsPath(part)
        if (
            not part or part.startswith(".") or part.endswith((" ", "."))
            or any(character in part for character in '\\:*?"<>|')
            or any(ord(character) < 32 for character in part)
            or windows.is_reserved()
        ):
            raise MemoryError("Use a relative Markdown note path")
    if Path(parts[-1]).suffix.lower() != ".md":
        raise MemoryError("Only Markdown notes are available")
    return parts


class ProjectMemory:
    def __init__(self, config, project_id):
        projects = json.loads(config.read_text(encoding="utf-8"))["projects"]
        if project_id not in projects:
            raise MemoryError("Unknown project")
        self.root = Path(projects[project_id]["memory"])
        if not self.root.is_absolute():
            raise MemoryError("The registered memory root must be absolute")
        for path in (*reversed(self.root.parents), self.root):
            _regular_entry(path)
        if not self.root.is_dir():
            raise MemoryError("The registered memory root must be a directory")

    def read(self, name):
        path = self.root
        parts = _note_parts(name)
        for index, part in enumerate(parts):
            path /= part
            info = _regular_entry(path)
            if index < len(parts) - 1 and not stat.S_ISDIR(info.st_mode):
                raise MemoryError("Invalid note directory")
        if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1:
            raise MemoryError("Only regular Markdown notes are available")
        with path.open("rb") as note:
            data = note.read(MAX_NOTE_BYTES + 1)
        if len(data) > MAX_NOTE_BYTES:
            raise MemoryError("Note exceeds the size limit")
        return data.decode("utf-8-sig")

    def _notes(self, directory):
        for entry in sorted(directory.iterdir()):
            if entry.name.startswith("."):
                continue
            try:
                info = _regular_entry(entry)
            except (MemoryError, OSError):
                continue
            if stat.S_ISDIR(info.st_mode):
                yield from self._notes(entry)
            elif stat.S_ISREG(info.st_mode) and entry.suffix.lower() == ".md":
                name = entry.relative_to(self.root).as_posix()
                try:
                    yield name, self.read(name)
                except (MemoryError, OSError, UnicodeError):
                    continue

    def list_notes(self, limit=100):
        return [name for name, _ in islice(self._notes(self.root), limit)]

    def search(self, query, limit=10):
        query = query.strip()
        if not query or len(query) > 256 or not 1 <= limit <= 50:
            raise MemoryError("Enter 1–256 search characters and a limit from 1 to 50")
        db = sqlite3.connect(":memory:")
        try:
            db.execute("CREATE VIRTUAL TABLE notes USING fts5(path, body)")
            db.executemany("INSERT INTO notes VALUES (?, ?)", self._notes(self.root))
            phrase = '"' + query.replace('"', '""') + '"'
            matches = db.execute(
                "SELECT path, snippet(notes, 1, '[', ']', '…', 20) "
                "FROM notes WHERE notes MATCH ? ORDER BY rank, path LIMIT ?",
                (phrase, limit),
            ).fetchall()
            seen = {path for path, _ in matches}
            # Khmer text can lack spaces at word boundaries. Search literal
            # substrings as well as FTS tokens.
            for path, body in db.execute(
                "SELECT path, body FROM notes WHERE instr(lower(body), lower(?)) > 0 ORDER BY path",
                (query,),
            ):
                if len(matches) == limit:
                    break
                if path not in seen:
                    start = max(0, body.lower().find(query.lower()) - 50)
                    matches.append((path, body[start:start + 180].strip()))
            return [{"path": path, "excerpt": excerpt} for path, excerpt in matches]
        finally:
            db.close()

