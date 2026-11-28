#!/usr/bin/env python3
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "graph" / "merged.ttl"
SOURCES = [
    ROOT / "wiki" / "skos-lexicon.ttl",
    ROOT / "ontology" / "relation-vocabulary.ttl",
    ROOT / "ontology" / "domain-ontology.ttl",
]
EXTRACTIONS = sorted(
    path for path in (ROOT / "extractions").glob("*.ttl") if not path.name.startswith("TEMPLATE-")
)


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8").strip() + "\n"


def main() -> None:
    parts = []
    parts.append("# Auto-generated merged graph export\n")
    for path in SOURCES + EXTRACTIONS:
        rel = path.relative_to(ROOT)
        parts.append(f"\n# --- BEGIN {rel} ---\n")
        parts.append(read_text(path))
        parts.append(f"# --- END {rel} ---\n")
    OUT.write_text("".join(parts), encoding="utf-8")
    print(f"Wrote {OUT.relative_to(ROOT)}")
    print(f"Merged {len(SOURCES)} ontology/source files and {len(EXTRACTIONS)} extraction files.")


if __name__ == "__main__":
    main()
