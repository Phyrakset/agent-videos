"""Local Gradio control panel for the synthetic mailbox pilot."""

from datetime import datetime
from pathlib import Path
import secrets
import sqlite3

import gradio as gr

from .control import AGENT_LABELS, apply_config, config_plan, dashboard, projects, register
from .obsidian import describe, open_in_obsidian, project_memory
from .memory_review import decide, review_queue


def refresh_proposals(project):
    try:
        pending = review_queue(project)
        choices = [(f"{row['author']} · {row['title']} · {row['id'][:8]}", row["id"]) for row in pending]
        coordinator = projects()[project].get("coordinator")
        return (gr.Dropdown(choices=choices, value=None), "", None,
                f"{len(choices)} pending · Coordinator: {coordinator or 'unassigned'}")
    except (OSError, ValueError, KeyError, sqlite3.Error):
        return gr.Dropdown(choices=[]), "", None, "Memory review unavailable."


def review_preview(project, proposal_id):
    if not proposal_id:
        return "", None
    try:
        row = next((row for row in review_queue(project) if row["id"] == proposal_id), None)
        if row:
            return (f"{row['kind']} · {row['author']} · evidence: {row['evidence_status']}\n\n"
                    f"{row['title']}\n\n{row['summary']}\n\nSources\n{row['sources']}", [project, proposal_id])
    except (OSError, ValueError, sqlite3.Error):
        pass
    return "This proposal is unavailable. Refresh the review queue.", None


def review_decision(project, proposal_id, shown, approve):
    if not proposal_id or shown != [project, proposal_id]:
        return "Select and review a pending proposal first."
    try:
        return decide(project, proposal_id, approve)
    except (OSError, ValueError, sqlite3.Error) as error:
        return str(error)


def browse_memory(project, query=""):
    try:
        memory, vault, state, _ = describe(project)
        matches = memory.search(query, 50) if query.strip() else []
        choices = [match["path"] for match in matches] if query.strip() else memory.list_notes(limit=500)
        rows = [[match["path"], match["excerpt"]] for match in matches]
        if not query.strip():
            rows = [[name, ""] for name in choices]
        return (str(vault or memory.root), str(memory.root), f"Notes readable · {state}",
                rows, gr.Dropdown(choices=choices, value=None), "")
    except (OSError, ValueError, sqlite3.Error):
        return "", "", "Project notes unavailable. Check the registered notes folder.", [], gr.Dropdown(choices=[]), ""


def read_memory(project, note):
    try:
        return project_memory(project).read(note) if note else ""
    except (OSError, ValueError):
        return "The selected note is unavailable. Refresh the project notes."


def open_memory(project, note=None):
    try:
        return open_in_obsidian(project, note)
    except (OSError, ValueError) as error:
        return str(error)


def preview(agent, project, antigravity_path):
    try:
        path, _, _, matching, snippet, fingerprint = config_plan(agent, project, antigravity_path)
        state = "Already configured" if matching else "Ready for review"
        return f"{state}\nTarget {path}\n\n{snippet}", fingerprint
    except (OSError, TypeError, ValueError) as error:
        return str(error), ""


def save(agent, project, antigravity_path, fingerprint):
    try:
        return apply_config(agent, project, antigravity_path, fingerprint), ""
    except (OSError, TypeError, ValueError) as error:
        return str(error), ""


def refresh(project, antigravity_path, run):
    try:
        rows, handoffs = dashboard(project, antigravity_path)
        report = ""
        if run and run["project"] == project:
            task = run["task"]
            acknowledged = {(row[1], row[2]) for row in handoffs if row[0] == task and row[6]}
            steps = [("claude", "codex"), ("codex", "antigravity"), ("antigravity", "claude")]
            report = f"{task} · {sum(step in acknowledged for step in steps)}/3 handoffs acknowledged"
        return rows, handoffs, "", report
    except (OSError, ValueError, sqlite3.Error):
        return gr.skip(), gr.skip(), "Status temporarily unavailable. Refresh to retry.", gr.skip()


def enroll(project, workspace, memory, coordinator=None):
    try:
        register(project, workspace, memory, coordinator)
        return gr.Dropdown(choices=list(projects()), value=project), f"Registered {project}."
    except (OSError, ValueError) as error:
        return gr.skip(), str(error)


def test_prompts(project):
    task = "pilot-" + secrets.token_hex(4)
    prefix = f"Use the harness-pilot-mailbox tools. Stop if pilot_check_in reports a project other than {project}. "
    prompts = (
        f"1. Claude\n{prefix}Then send a synthetic handoff to codex with task_id {task}, "
        "request_id draft-" + task + ", objective Review an invented narration draft, "
        "and deliverable Synthetic test only. NEEDS NARRATION.\n\n"
        f"2. Codex\n{prefix}Read pilot_inbox and acknowledge Claude's handoff for {task}. "
        f"Send a synthetic QA request to antigravity for the same task with request_id review-{task}.\n\n"
        f"3. Antigravity\n{prefix}Read and acknowledge Codex's handoff for {task}. "
        f"Send an invented QA result to claude for the same task with request_id qa-{task}.\n\n"
        f"4. Claude\nRead and acknowledge Antigravity's reply for {task}."
    )
    return prompts, {"project": project, "task": task}, f"{task} · 0/3 handoffs acknowledged"


def build():
    choices = list(projects())
    with gr.Blocks(title="Multi-AI Harness") as app:
        gr.Markdown("# Multi-AI Harness\nSelect a project, connect its desktop clients, and verify a synthetic handoff.")
        project = gr.Dropdown(choices, value=choices[0] if choices else None, label="Active project")
        with gr.Tab("Connections"):
            gr.Markdown("Activity is recorded by MCP. A previous check-in shows evidence of a successful call at that time.")
            status = gr.Dataframe(headers=["Client", "Configuration", "Evidence", "Handshake UTC", "Last tool call UTC"],
                                  interactive=False)
            refresh_button = gr.Button("Refresh status")
            notice = gr.Textbox(label="Status notices", interactive=False)
            with gr.Accordion("Configure a desktop client", open=True):
                agent = gr.Dropdown([(label, key) for key, label in AGENT_LABELS.items()], value="claude", label="Client")
                anti = gr.Textbox(value=str(Path.home() / ".gemini" / "config" / "mcp_config.json"),
                                  label="Antigravity global config path",
                                  info="Confirm with MCP Servers → Manage MCP Servers → View raw config.")
                plan = gr.Textbox(label="Configuration preview", interactive=False, lines=8)
                fingerprint = gr.State("")
                preview_button = gr.Button("Preview change")
                apply_button = gr.Button("Approve and save this client", variant="primary")
                setup_result = gr.Textbox(label="Setup result", interactive=False)
                inputs = [agent, project, anti]
                preview_button.click(preview, inputs, [plan, fingerprint], api_visibility="private")
                apply_button.click(save, [*inputs, fingerprint], [setup_result, fingerprint], api_visibility="private")
        with gr.Tab("Handoff test"):
            gr.Markdown("Open each desktop session and paste its prompt in order. Use invented test data.")
            prompts = gr.Textbox(label="Copy these prompts into the desktop apps", lines=12, interactive=False)
            make_prompts = gr.Button("Generate test prompts")
            run = gr.State()
            result = gr.Textbox(label="Handoff verification", interactive=False)
            handoffs = gr.Dataframe(headers=["Task", "Sender", "Recipient", "Objective", "Deliverable", "Sent UTC",
                                             "Acknowledged UTC", "Handoff ID"], interactive=False)
            make_prompts.click(test_prompts, project, [prompts, run, result], api_visibility="private")
        with gr.Tab("Obsidian"):
            gr.Markdown("Browse the selected project's Markdown notes. Vault registration reflects Obsidian's local settings.")
            with gr.Row():
                vault = gr.Textbox(label="Vault folder", interactive=False)
                memory_folder = gr.Textbox(label="Project notes folder", interactive=False)
            vault_status = gr.Textbox(label="Obsidian connection", interactive=False)
            with gr.Row():
                open_vault = gr.Button("Open vault in Obsidian")
                refresh_memory = gr.Button("Refresh project notes")
            open_result = gr.Textbox(label="Obsidian action", interactive=False)
            with gr.Row():
                query = gr.Textbox(label="Search project notes", placeholder="VoxCPM2")
                search_notes = gr.Button("Search")
            note_results = gr.Dataframe(headers=["Note", "Matching excerpt"], interactive=False)
            note = gr.Dropdown(label="Read a note", choices=[])
            note_body = gr.Textbox(label="Note contents", interactive=False, lines=10)
            open_note = gr.Button("Open selected note in Obsidian")
            outputs = [vault, memory_folder, vault_status, note_results, note, note_body]
            for event in (app.load, project.change):
                event(browse_memory, project, outputs, api_visibility="private")
            for event in (refresh_memory.click, search_notes.click, query.submit):
                event(browse_memory, [project, query], outputs, api_visibility="private")
            note.change(read_memory, [project, note], note_body, api_visibility="private")
            open_vault.click(open_memory, project, open_result, api_visibility="private")
            open_note.click(open_memory, [project, note], open_result, api_visibility="private")
            with gr.Accordion("Memory review", open=True):
                gr.Markdown("Approve useful session summaries, decisions and procedures before they enter shared memory.")
                queue_status = gr.Textbox(label="Review queue", interactive=False)
                refresh_queue = gr.Button("Refresh proposals")
                proposal = gr.Dropdown(label="Pending proposal", choices=[])
                proposal_text = gr.Textbox(label="Proposal and evidence", lines=8, interactive=False)
                shown = gr.State()
                with gr.Row():
                    approve = gr.Button("Approve and publish note", variant="primary")
                    reject = gr.Button("Reject proposal")
                review_result = gr.Textbox(label="Review result", interactive=False)
                queue_outputs = [proposal, proposal_text, shown, queue_status]
                for event in (app.load, project.change, refresh_queue.click):
                    event(refresh_proposals, project, queue_outputs, api_visibility="private")
                proposal.change(review_preview, [project, proposal], [proposal_text, shown], api_visibility="private")
                for button, choice in ((approve, True), (reject, False)):
                    button.click(review_decision, [project, proposal, shown, gr.State(choice)],
                                 review_result, api_visibility="private").then(
                        refresh_proposals, project, queue_outputs, api_visibility="private")
        with gr.Tab("Projects"):
            gr.Markdown("Register existing directories. Selecting a different project changes the dashboard scope. "
                        "Preview and save each client to switch its mailbox, then reload its MCP server.")
            new_id = gr.Textbox(label="Project ID", placeholder="example-project")
            workspace = gr.Textbox(label="Existing workspace directory")
            memory = gr.Textbox(label="Existing Obsidian project notes directory")
            coordinator = gr.Dropdown([(label, key) for key, label in AGENT_LABELS.items()], label="Coordinator")
            enroll_button = gr.Button("Register project")
            enroll_result = gr.Textbox(label="Registration result", interactive=False)
            enroll_button.click(enroll, [new_id, workspace, memory, coordinator], [project, enroll_result], api_visibility="private")

        for event in (app.load, project.change, anti.change, refresh_button.click, gr.Timer(5).tick):
            event(refresh, [project, anti, run], [status, handoffs, notice, result], api_visibility="private")
    return app


def main():
    password = secrets.token_urlsafe(12)
    print(f"Local panel login at {datetime.now():%H:%M}: operator / {password}", flush=True)
    build().launch(server_name="127.0.0.1", server_port=7860, share=False,
                   auth=("operator", password), inbrowser=True, show_error=False)


if __name__ == "__main__":
    main()

