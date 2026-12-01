"""Display the Obsidian vault mapped to a project's local notes."""

import json
import os
from pathlib import Path
from urllib.parse import quote

from .control import projects
from .mailbox import REGISTRY_PATH
from .memory import ProjectMemory


def vault_info(memory, preferred=None):
    root = memory.root.resolve()
    preferred = Path(preferred).resolve() if preferred else None
    if preferred and not root.is_relative_to(preferred):
        raise ValueError("The project's notes must be inside its configured vault.")
    registry = Path(os.environ["APPDATA"]) / "obsidian" / "obsidian.json"
    try:
        registered = json.loads(registry.read_text(encoding="utf-8-sig")).get("vaults", {})
    except FileNotFoundError:
        registered = {}
    except (OSError, ValueError):
        return preferred, "Obsidian registry unavailable", None

    matches = []
    for identifier, item in registered.items():
        path = Path(item["path"]).resolve()
        if (preferred is None and root.is_relative_to(path)) or path == preferred:
            matches.append((path, identifier, item.get("open")))
    if matches:
        path, identifier, is_open = max(matches, key=lambda item: len(item[0].parts))
        state = "Registered · marked open in Obsidian" if is_open else "Registered · closed in Obsidian"
        return path, state, identifier
    return preferred, "Not registered in Obsidian", None


def project_memory(project):
    return ProjectMemory(REGISTRY_PATH, project)


def describe(project):
    memory = project_memory(project)
    vault, state, identifier = vault_info(memory, projects()[project].get("vault"))
    return memory, vault, state, identifier


def open_in_obsidian(project, note=None):
    memory, _, state, identifier = describe(project)
    if note:
        memory.read(note)
        if not identifier:
            raise ValueError("Open the vault in Obsidian first, then select this note again.")
        uri = "obsidian://open?path=" + quote(str(memory.root / note), safe="")
    elif identifier:
        uri = "obsidian://open?vault=" + quote(identifier, safe="")
    else:
        uri = "obsidian://choose-vault"
    os.startfile(uri)
    return "Open request sent to Obsidian. " + (
        "Choose Open folder as vault and select the displayed vault folder." if not identifier else state
    )

