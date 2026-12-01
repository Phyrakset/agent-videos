# Three-client mailbox pilot

Each desktop runs the same stdio MCP server with a different launch argument. They share the local SQLite mailbox in the harness folder. The mailbox handles structured synthetic handoffs and acknowledgments. Launch arguments identify clients for this trusted-user pilot. Anyone with the same Windows account and access to the files can choose another launch identity. Keep real scripts and private data out of the pilot.

Use this Python executable for all three configurations:

    C:/Users/SOPHY/AppData/Local/Programs/Python/Python312/python.exe

Use these arguments, replacing the last argument with the corresponding client identity:

    -B
    D:/My Agent/multi-ai-harness/harness/mailbox.py
    --agent
    claude

## Add a server to each desktop

Use the server name harness-pilot-mailbox.

- Claude Desktop. Add a local stdio entry to mcpServers in claude_desktop_config.json and use claude as the identity. Preserve the existing entries.
- Codex. Add a STDIO server in MCP settings or add a new mcp_servers table to config.toml. Use codex as the identity.
- Antigravity IDE. Open its MCP configuration editor and add a command-based entry under mcpServers. Use antigravity as the identity. Use the config file opened by this installation.

Back up each config first. Restart each app or reload its MCP servers as supported. Remove the single added entry to roll back.

## Live test

1. In Claude, call pilot_send_handoff with task ID synthetic-lesson-1, request ID draft-1, recipient codex, objective Review an invented narration draft and deliverable Test draft only. NEEDS NARRATION.
2. In Codex, call pilot_inbox, acknowledge the received handoff ID, and send a synthetic implementation request to antigravity with the same task ID and request ID review-1.
3. In Antigravity, read and acknowledge the request. Send an invented QA receipt to claude with request ID qa-1. In Claude, read the receipt. Use fresh request IDs for a new run.

A human opens each desktop session and asks it to check the inbox. The mailbox keeps messages between sessions. It does not launch a desktop turn or execute the voice worker.

