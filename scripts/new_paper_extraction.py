#!/usr/bin/env python3
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
TEMPLATE = ROOT / "extractions" / "TEMPLATE-paper.ttl"
OUTDIR = ROOT / "extractions"


def slugify(text: str) -> str:
    text = text.strip().lower()
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-")


def main() -> int:
    if len(sys.argv) < 2:
        print("Usage: python scripts/new_paper_extraction.py 'Paper Title' [year] [sourcefile.pdf]")
        return 1

    title = sys.argv[1]
    year = sys.argv[2] if len(sys.argv) > 2 else "REPLACE_ME"
    sourcefile = sys.argv[3] if len(sys.argv) > 3 else "REPLACE_ME.pdf"
    slug = slugify(title)
    out = OUTDIR / f"paper-{slug}.ttl"

    text = TEMPLATE.read_text(encoding="utf-8")
    text = text.replace("paper-REPLACE_ME", f"paper-{slug}")
    text = text.replace('"REPLACE_ME"@en', f'"{title}"@en', 1)
    text = text.replace('"REPLACE_ME"^^xsd:gYear', f'"{year}"^^xsd:gYear')
    text = text.replace("DOI_OR_PMID_OR_FILENAME", sourcefile)
    text = text.replace("<raw/REPLACE_ME.pdf>", f"<raw/{sourcefile}>")

    out.write_text(text, encoding="utf-8")
    print(f"Created {out.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
