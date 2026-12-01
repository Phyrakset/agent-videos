"""Human-operated command line for the read-only memory pilot."""

import argparse
import json
from pathlib import Path
import sys

from .memory import MemoryError, ProjectMemory


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--config", type=Path, default=Path(__file__).resolve().parents[1] / "projects.json")
    parser.add_argument("--project", required=True)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("read").add_argument("note")
    search = commands.add_parser("search")
    search.add_argument("query")
    search.add_argument("--limit", type=int, default=10)
    args = parser.parse_args()

    try:
        memory = ProjectMemory(args.config, args.project)
        if args.command == "read":
            result = memory.read(args.note)
        else:
            result = memory.search(args.query, args.limit)
    except (MemoryError, OSError, UnicodeError) as error:
        parser.exit(1, f"Memory access failed: {error}\n")
    sys.stdout.reconfigure(encoding="utf-8")
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()

