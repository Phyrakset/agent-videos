# Multi-AI Harness

Phase 1 starts with a human-operated, read-only memory CLI. It uses Python 3.12 and SQLite FTS5 from the standard runtime. It rebuilds a small in-memory index per search, so Obsidian may be closed. Run from this repository:

    python -m harness --project video-generate search VoxCPM2
    python -m harness --project video-generate read Overview.md
    python -m unittest discover -s tests -v

Open D:/My Agent/AI-Shared-Brain as a folder in Obsidian. The existing OneDrive vault remains separate. Enrollment is human-managed in projects.json. The CLI scopes each command to the selected project, and any person with access to this CLI and its config can select any enrolled project. Keep this pilot local and trusted. The path checks cover static filesystem entries. Before exposing a service, enforce per-principal enrollment and use an OS-backed file access boundary against concurrent path substitution.

## Video narration handoff

A session without laptop shell access can submit a Khmer narration script and its source references. Mark the lesson draft NEEDS NARRATION. The eventual worker should receive the project and task IDs, script path and hash, reviewed voice profile ID, output directory and acceptance checks. Require human authorization for synthesis runs during the pilot. A local worker can then start the existing CPU voice runtime and run the video project's narration script. Return phrase WAV references and hashes, measured duration, checks performed, and any pronunciation issues. Keep the private voice reference, model files and profile out of Obsidian and provider payloads.

## Gradio control panel

Double-click Start-Control-Panel.cmd or run .venv/Scripts/python.exe -B -m harness.ui from this repository. The console shows the temporary operator password for the loopback page. For a fresh setup, create a Python virtual environment and install requirements-ui.txt into it.

Select a project and preview each MCP entry. The Approve and save button changes only the selected client's mailbox configuration and backs up any existing file. For Antigravity, confirm the global file path using View raw config in the IDE. Reload the MCP servers or restart each desktop app after saving, then follow the Handoff test prompts. The panel records initialization and successful tool calls as timestamped evidence and counts acknowledged handoffs for the generated test ID. It cannot wake an idle desktop session.

The Obsidian tab shows the configured vault folder and the selected project's notes folder. You can search and read local Markdown before Obsidian registers the vault. For the initial setup, click Open vault in Obsidian, choose Open folder as vault, and select D:/My Agent/AI-Shared-Brain. Refresh project notes to see the registration state. After registration you can open individual notes in Obsidian. This integration uses local Markdown files and requires no community plugin.

## Session memory and coordination

You are the operator and approver. Claude is the configured coordinator for video-generate. New projects can choose their coordinator at enrollment. A coordinator helps triage tasks and review outcomes. The role does not grant human approval or permission to execute protected operations.

At the start of a session, call memory_policy, search the project notes and check assigned work. After a material result, decision or change to a procedure, call memory_propose with a concise summary, evidence status and references. Keep routine conversations, private assets and secrets out of proposals. A proposal goes to SQLite and alerts the coordinator. Open Obsidian → Memory review in Gradio to preview it and approve or reject it. Approval creates a new Markdown note with source and author metadata. The agent memory tools search the approved vault files. Rejection leaves the proposal out of shared memory.

The Project Library folder is a read-only mirror of the video project, refreshed by `vp.py knowledge` in video-generate/khmer-stats-video (user decision 2026-11-22; it starts with knowledge/SOURCES-REGISTRY and knowledge/MEDIA-LIBRARY). Treat it as source material, not approved memory. Reference the latest project source when requirements conflict. Record durable changes as new decisions with links to what they supersede. Automatic session detection, editing or superseding existing notes, agent runner dispatch, and OS-enforced separation are future capabilities.

Project switching updates the panel immediately. Preview and save each client for the selected project, then reload those clients to switch their MCP mailbox. Each project has a separate SQLite mailbox. The panel has a per-launch local login, while stdio identities come from local launch arguments. Treat those identities as labels until OS-backed or authenticated client isolation is added.

## Auto-approved lesson narration

Run Start-Narration-Worker.cmd to opt in for this Windows session. Keep its window open. Stop it with Ctrl+C. A queued job waits if the worker is offline. The worker starts and stops the approved native voice server, which requires port 8766 to be free. Auto-approval covers valid scripts discovered in the video project's src/videos/LESSON_ID/narration-script.json with the approved local VoxCPM2 profile.

Restart Claude Desktop so the existing mailbox connection discovers narration_list_lessons, narration_submit and narration_status. Claude can discover lesson IDs, submit the requested ones and check their progress by job ID before using the WAV paths. Repeated submission of the same script and profile returns the same job. For a failed job, fix the reported cause, then run .venv/Scripts/python.exe -B -m harness.narration --retry JOB_ID. The worker will pick up the retry automatically.

The worker snapshots the script at submission and returns WAV paths, measured sample counts and hashes after all phrases for that lesson succeed. It stages the files in narration-jobs/JOB_ID and delivers a verified bundle to public/audio/LESSON_ID-voiced/chunks in the video workspace. It rejects conflicts with existing audio. Pronunciation review is pending. The worker leaves the lesson source, draft MP4 and final render to the video workflow. A Claude session that has already ended can query the job in a subsequent turn.

## Tracked requests between agents

Reload the mailbox in each app to discover task_request, task_inbox, task_claim, task_report and task_status. Use task_request with a recipient, a unique request ID, the objective and project-relative context. The recipient gets an inbox entry, claims the task, and reports progress, a blocker or a completed result. The requester gets an inbox alert when it is blocked or complete. Both can check the same task ID. These requests do not authorize protected actions or start idle desktop conversations. An enrolled local worker can run an explicit capability such as narration. General desktop dispatch requires a separately verified runner.

