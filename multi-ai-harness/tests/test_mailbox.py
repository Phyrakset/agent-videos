import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

from harness.mailbox import Mailbox


class MailboxTests(unittest.TestCase):
    def test_tracked_request_claim_result_and_alert(self):
        with tempfile.TemporaryDirectory() as folder:
            db = Path(folder) / "mailbox.db"
            claude, codex, antigravity = (Mailbox(agent, db) for agent in ("claude", "codex", "antigravity"))
            args = {"recipient": "codex", "request_id": "review-1",
                    "objective": "Review sync evidence", "context": "Use the fixture report"}
            task = claude.call("task_request", args)
            self.assertEqual(task, claude.call("task_request", args))
            ref = {"task_id": task["id"]}
            self.assertEqual(task["id"], codex.call("pilot_inbox", {})["handoffs"][0]["task_id"])
            with self.assertRaises(ValueError):
                antigravity.call("task_status", ref)
            with self.assertRaises(ValueError):
                claude.call("task_claim", ref)
            self.assertEqual("running", codex.call("task_claim", ref)["state"])
            with self.assertRaises(ValueError):
                codex.call("task_claim", ref)
            receipt = {**ref, "state": "completed", "result": "Fixture checks passed"}
            self.assertEqual("completed", codex.call("task_report", receipt)["state"])
            self.assertEqual("Fixture checks passed", claude.call("task_status", ref)["result"])
            self.assertEqual("Task completed", claude.call("pilot_inbox", {})["handoffs"][0]["objective"])

    def test_three_client_handoff_and_acknowledgement(self):
        with tempfile.TemporaryDirectory() as folder:
            db = Path(folder) / "mailbox.db"
            claude, codex, antigravity = (Mailbox(agent, db) for agent in ("claude", "codex", "antigravity"))
            payload = {
                "task_id": "synthetic-1", "request_id": "draft-1", "recipient": "codex",
                "objective": "Review a synthetic narration draft", "deliverable": "សាកល្បង",
            }
            handoff = claude.call("pilot_send_handoff", payload)
            self.assertEqual(handoff, claude.call("pilot_send_handoff", payload))
            with self.assertRaises(ValueError):
                claude.call("pilot_send_handoff", {**payload, "deliverable": "different"})
            self.assertEqual([], antigravity.call("pilot_inbox", {})["handoffs"])
            with self.assertRaises(ValueError):
                antigravity.call("pilot_acknowledge", handoff_id(handoff))
            self.assertEqual("claude", codex.call("pilot_inbox", {})["handoffs"][0]["sender"])
            self.assertTrue(codex.call("pilot_acknowledge", handoff_id(handoff))["acknowledged_at"])
            codex.call("pilot_send_handoff", {**payload, "recipient": "antigravity"})
            self.assertEqual("codex", antigravity.call("pilot_inbox", {})["handoffs"][0]["sender"])
            antigravity.call("pilot_send_handoff", {**payload, "recipient": "claude"})
            self.assertEqual("antigravity", claude.call("pilot_inbox", {})["handoffs"][0]["sender"])

    def test_stdio_handshake(self):
        original = Path(__file__).resolve().parents[1] / "harness" / "mailbox.py"
        with tempfile.TemporaryDirectory() as folder:
            copy = Path(folder) / "harness" / "mailbox.py"
            copy.parent.mkdir()
            copy.write_bytes(original.read_bytes())
            calls = [
                {"jsonrpc": "2.0", "id": 1, "method": "initialize",
                 "params": {"protocolVersion": "2025-11-25"}},
                {"jsonrpc": "2.0", "method": "notifications/initialized"},
                {"jsonrpc": "2.0", "id": 2, "method": "tools/list"},
            ]
            run = subprocess.run([sys.executable, str(copy), "--agent", "claude"],
                                 input="\n".join(map(json.dumps, calls)) + "\n",
                                 encoding="utf-8", capture_output=True, check=True)
            init, tools = [json.loads(line)["result"] for line in run.stdout.splitlines()]
            self.assertEqual("2025-11-25", init["protocolVersion"])
            self.assertEqual(17, len(tools["tools"]))

            def call(agent, name, arguments):
                request = {"jsonrpc": "2.0", "id": 3, "method": "tools/call",
                           "params": {"name": name, "arguments": arguments}}
                run = subprocess.run(
                    [sys.executable, str(copy), "--agent", agent],
                    input="\n".join(map(json.dumps, [*calls, request])) + "\n",
                    encoding="utf-8", capture_output=True, check=True,
                )
                result = json.loads(run.stdout.splitlines()[-1])["result"]
                self.assertFalse(result.get("isError"), result)
                return json.loads(result["content"][0]["text"])

            for sender, recipient in (("claude", "codex"), ("codex", "antigravity"),
                                      ("antigravity", "claude")):
                receipt = call(sender, "pilot_send_handoff", {
                    "task_id": "loop", "request_id": "first", "recipient": recipient,
                    "objective": "Synthetic QA", "deliverable": "Fixture only",
                })
                inbox = call(recipient, "pilot_inbox", {})["handoffs"]
                self.assertEqual((receipt["handoff_id"], sender), (inbox[0]["id"], inbox[0]["sender"]))
                self.assertTrue(call(recipient, "pilot_acknowledge", handoff_id(receipt))["acknowledged_at"])


def handoff_id(handoff):
    return {"handoff_id": handoff["handoff_id"]}

