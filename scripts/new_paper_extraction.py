#!/usr/bin/env python3
from argparse import ArgumentParser
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
TEMPLATE = ROOT / "extractions" / "TEMPLATE-paper.ttl"
OUTDIR = ROOT / "extractions"
DOMAIN_ONTOLOGY = ROOT / "ontology" / "domain-ontology.ttl"

EVIDENCE_ROLES = {
    "Background Reference",
    "Reputable Medical Resource",
    "Review",
    "Guideline",
    "Trial or Study",
    "Internal Synthesis",
}


def slugify(text: str) -> str:
    text = text.strip().lower()
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-")


def parse_args():
    parser = ArgumentParser(description="Create a new paper extraction scaffold.")
    parser.add_argument("title", help="Source title")
    parser.add_argument("year", nargs="?", default="REPLACE_ME", help="Publication year")
    parser.add_argument("sourcefile", nargs="?", default="REPLACE_ME.pdf", help="Raw PDF filename or locator under raw/")
    parser.add_argument("--identifier", default=None, help="External identifier, such as DOI, PMID, or trial ID")
    parser.add_argument("--evidence-role", default="Review", choices=sorted(EVIDENCE_ROLES), help="Evidence Role for this source")
    parser.add_argument("--force", action="store_true", help="Overwrite an existing extraction file")
    parser.add_argument(
        "--no-register-source",
        action="store_true",
        help="Do not append the src:* PaperExtraction type to ontology/domain-ontology.ttl",
    )
    return parser.parse_args()


def register_source_type(source_id: str) -> bool:
    """Register source type in the domain ontology so health checks and UI priority work."""
    line = f"src:{source_id} a cel:PaperExtraction ."
    text = DOMAIN_ONTOLOGY.read_text(encoding="utf-8")
    if line in text:
        return False

    marker = "# -----------------------------------------------------------------------------\n# Typed concepts\n# -----------------------------------------------------------------------------"
    if marker not in text:
        raise RuntimeError("Could not find typed-concepts marker in ontology/domain-ontology.ttl")

    replacement = f"{line}\n{marker}"
    DOMAIN_ONTOLOGY.write_text(text.replace(marker, replacement, 1), encoding="utf-8")
    return True


def main() -> int:
    args = parse_args()
    slug = slugify(args.title)
    source_id = f"paper-{slug}"
    out = OUTDIR / f"{source_id}.ttl"

    if out.exists() and not args.force:
        print(f"Refusing to overwrite existing file: {out.relative_to(ROOT)}")
        print("Use --force to overwrite intentionally.")
        return 1

    identifier = args.identifier or args.sourcefile

    text = TEMPLATE.read_text(encoding="utf-8")
    text = text.replace("paper-REPLACE_ME", source_id)
    text = text.replace('"REPLACE_ME"@en', f'"{args.title}"@en', 1)
    text = text.replace('"REPLACE_ME"^^xsd:gYear', f'"{args.year}"^^xsd:gYear')
    text = text.replace('"DOI_OR_PMID_OR_FILENAME"@en', f'"{identifier}"@en')
    text = text.replace('cel:evidenceRole "Review"@en', f'cel:evidenceRole "{args.evidence_role}"@en')
    text = text.replace("<raw/REPLACE_ME.pdf>", f"<raw/{args.sourcefile}>")

    out.write_text(text, encoding="utf-8")
    print(f"Created {out.relative_to(ROOT)}")
    print(f"Source ID: src:{source_id}")
    print(f"Evidence Role: {args.evidence_role}")

    if not args.no_register_source:
        if register_source_type(source_id):
            print("Registered source type in ontology/domain-ontology.ttl")
        else:
            print("Source type already registered in ontology/domain-ontology.ttl")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
