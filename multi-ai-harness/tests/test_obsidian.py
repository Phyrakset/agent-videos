import json
import os
from pathlib import Path
import tempfile
from types import SimpleNamespace
import unittest
from unittest.mock import patch

from harness.obsidian import vault_info


class VaultTests(unittest.TestCase):
    def test_registration_for_exact_vault(self):
        with tempfile.TemporaryDirectory() as directory:
            base = Path(directory)
            vault = base / "Shared Brain"
            memory = SimpleNamespace(root=vault / "Projects" / "example")
            registry = base / "obsidian" / "obsidian.json"
            registry.parent.mkdir()
            with patch.dict(os.environ, {"APPDATA": directory}):
                registry.write_text(json.dumps({"vaults": {"other": {"path": str(base / "Other"), "open": True}}}))
                self.assertEqual(vault_info(memory, vault), (vault, "Not registered in Obsidian", None))
                registry.write_text(json.dumps({"vaults": {"shared": {"path": str(vault), "open": True}}}))
                self.assertEqual(vault_info(memory, vault), (vault, "Registered · marked open in Obsidian", "shared"))
                with self.assertRaises(ValueError):
                    vault_info(memory, base / "Other")

