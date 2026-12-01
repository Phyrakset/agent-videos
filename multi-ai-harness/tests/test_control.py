import json
from pathlib import Path
import tempfile
import tomllib
import unittest
from unittest.mock import patch

from harness import control
from harness.mailbox import Mailbox, response


class ControlTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        self.registry = self.root / "projects.json"
        self.registry.write_text('{"projects":{"video-generate":{}}}', encoding="utf-8")
        self.addCleanup(patch.stopall)
        patch.object(control, "REGISTRY_PATH", self.registry).start()

    def test_config_preview_prevents_stale_write_and_preserves_entries(self):
        config = self.root / "client.json"
        patch.object(control, "configuration_path", return_value=config).start()
        config.write_text('{"mcpServers":{"existing":{"command":"example"}}}', encoding="utf-8")
        old = control.config_plan("claude", "video-generate", "")[-1]
        config.write_text('{"mcpServers":{"existing":{"command":"new"}}}', encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "Preview"):
            control.apply_config("claude", "video-generate", "", old)
        before = config.read_bytes()
        plan = control.config_plan("claude", "video-generate", "")[-1]
        control.apply_config("claude", "video-generate", "", plan)
        saved = json.loads(config.read_bytes())["mcpServers"]
        self.assertEqual(saved["existing"]["command"], "new")
        self.assertEqual(saved[control.SERVER]["args"][-1], "video-generate")
        self.assertEqual(next(self.root.glob("*.bak")).read_bytes(), before)

    def test_register_and_switch_codex(self):
        control.register("demo", str(self.root), str(self.root))
        config = self.root / "config.toml"
        config.write_text('model = "test"\n[mcp_servers.other]\ncommand = "keep"\n', encoding="utf-8")
        patch.object(control, "configuration_path", return_value=config).start()
        for project in ("video-generate", "demo"):
            plan = control.config_plan("codex", project, "")[-1]
            control.apply_config("codex", project, "", plan)
        settings = tomllib.loads(config.read_text(encoding="utf-8"))
        self.assertEqual(settings["mcp_servers"]["other"]["command"], "keep")
        self.assertEqual(settings["mcp_servers"][control.SERVER]["args"][-1], "demo")

    def test_dashboard_activity_is_project_scoped(self):
        paths = {project: self.root / f"{project}.db" for project in ("video-generate", "demo")}
        patch.object(control, "project_database", side_effect=paths.__getitem__).start()
        mailbox = Mailbox("claude", paths["video-generate"])
        response({"id": 1, "method": "initialize", "params": {}}, mailbox)
        response({"id": 2, "method": "tools/call", "params": {"name": "pilot_check_in"}}, mailbox)
        activity, _ = control.evidence("video-generate")
        self.assertTrue(activity["claude"]["initialized_at"])
        self.assertTrue(activity["claude"]["last_call_at"])
        self.assertEqual(control.evidence("demo"), ({}, []))

