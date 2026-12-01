import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest

from harness.memory import MemoryError, ProjectMemory


class ProjectMemoryTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name).resolve()
        self.a = self.root / "video"
        self.b = self.root / "other"
        for folder in (self.a, self.b):
            folder.mkdir()
        (self.a / "Lesson.md").write_text("VoxCPM2 builds phrase WAVs. ភាសាខ្មែរសម្រាប់វីដេអូ", encoding="utf-8")
        (self.b / "Private.md").write_text("otherprojectsecret VoxCPM2", encoding="utf-8")
        self.config = self.root / "projects.json"
        self.config.write_text(json.dumps({"projects": {
            "video": {"memory": str(self.a)},
            "other": {"memory": str(self.b)},
        }}), encoding="utf-8")
        self.memory = ProjectMemory(self.config, "video")

    def test_read_and_search_only_enrolled_root(self):
        self.assertIn("VoxCPM2", self.memory.read("Lesson.md"))
        self.assertEqual([hit["path"] for hit in self.memory.search("VoxCPM2")], ["Lesson.md"])
        self.assertEqual(self.memory.search("otherprojectsecret"), [])
        self.assertEqual(self.memory.search("ខ្មែរ")[0]["path"], "Lesson.md")
        with self.assertRaises(MemoryError):
            ProjectMemory(self.config, "unregistered")

    def test_reject_unsafe_paths(self):
        for name in ("../other/Private.md", "C:/Private.md", "Lesson.md:secret",
                     "//server/share/note.md", "directory\\note.md", "NUL.md",
                     ".obsidian/settings.md", "folder./note.md", "Lesson.txt"):
            with self.subTest(name=name), self.assertRaises(MemoryError):
                self.memory.read(name)

    def test_reject_hard_link(self):
        os.link(self.b / "Private.md", self.a / "Alias.md")
        with self.assertRaises(MemoryError):
            self.memory.read("Alias.md")
        self.assertEqual(self.memory.search("otherprojectsecret"), [])

    @unittest.skipUnless(os.name == "nt", "Windows junction test")
    def test_reject_junction(self):
        link = self.a / "Alias"
        subprocess.run(["cmd.exe", "/c", "mklink", "/J", str(link), str(self.b)],
                       check=True, capture_output=True)
        self.addCleanup(os.rmdir, link)
        with self.assertRaises(MemoryError):
            self.memory.read("Alias/Private.md")
        self.assertEqual(self.memory.search("otherprojectsecret"), [])

