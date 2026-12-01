import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from harness import mailbox, memory_review


class MemoryReviewTests(unittest.TestCase):
    def test_proposal_is_private_until_human_approval(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder).resolve()
            notes = root / "notes"
            notes.mkdir()
            registry = root / "projects.json"
            registry.write_text(json.dumps({"projects": {"fixture": {
                "memory": str(notes), "coordinator": "claude"
            }}}))
            db = root / "queue.sqlite3"
            with patch.object(mailbox, "REGISTRY_PATH", registry), patch.object(
                memory_review, "REGISTRY_PATH", registry
            ), patch.object(memory_review, "project_database", return_value=db):
                author = mailbox.Mailbox("codex", db, "fixture")
                coordinator = mailbox.Mailbox("claude", db, "fixture")
                request = {
                    "request_id": "fixture-1", "kind": "session", "title": "Fixture result",
                    "summary": "A useful summary", "sources": "Task fixture-1", "evidence_status": "verified",
                }
                proposal = author.call("memory_propose", request)
                self.assertEqual(proposal, author.call("memory_propose", request))
                self.assertEqual("claude", author.call("memory_policy", {})["coordinator"])
                self.assertEqual(1, len(coordinator.call("pilot_inbox", {})["handoffs"]))
                self.assertEqual([], coordinator.call("memory_search", {"query": "useful"})["matches"])
                self.assertEqual(1, len(memory_review.review_queue("fixture")))
                memory_review.decide("fixture", proposal["proposal_id"], True)
                published = author.call("memory_propose", request)
                self.assertEqual("approved", published["state"])
                note = coordinator.call("memory_read", {"path": published["published_path"]})
                self.assertIn("evidence_status: verified", note["markdown"])
                self.assertIn("A useful summary", note["markdown"])
                self.assertEqual([], memory_review.review_queue("fixture"))

                rejected = author.call("memory_propose", {**request, "request_id": "fixture-2"})
                memory_review.decide("fixture", rejected["proposal_id"], False)
                self.assertEqual(1, len(list(notes.rglob("*.md"))))

