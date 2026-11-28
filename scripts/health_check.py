#!/usr/bin/env python3
"""Warning-only repository health checks for Celiac Index."""
from __future__ import annotations

from pathlib import Path
import json
import re

from rdflib import Graph

ROOT = Path(__file__).resolve().parents[1]
GRAPH = ROOT / "graph" / "merged.ttl"
GRAPH_JSON = ROOT / "graph" / "graph-data.json"
RESEARCH = ROOT / "research"
PAGE_CONCEPT_MAP = ROOT / "app" / "page-concept-map.json"
SKOS = ROOT / "wiki" / "skos-lexicon.ttl"
RELATIONS = ROOT / "ontology" / "relation-vocabulary.ttl"
EXTRACTIONS = ROOT / "extractions"
ONTOLOGY = ROOT / "ontology"
WIKI = ROOT / "wiki"
WEB_SRC = ROOT / "web" / "src"


WARNING_COUNT = 0
NOTE_COUNT = 0


def warn(message: str):
    global WARNING_COUNT
    WARNING_COUNT += 1
    print(f"WARNING: {message}")


def note(message: str):
    global NOTE_COUNT
    NOTE_COUNT += 1
    print(f"NOTE: {message}")


def check_ttl_syntax():
    ttl_files = [path for path in EXTRACTIONS.glob("*.ttl") if not path.name.startswith("TEMPLATE-")]
    ttl_files += list(ONTOLOGY.glob("*.ttl"))
    ttl_files.append(SKOS)
    for path in sorted(ttl_files):
        try:
            Graph().parse(path, format="turtle")
        except Exception as exc:
            warn(f"invalid Turtle syntax in {path.relative_to(ROOT)}")
            print(f"  {exc}")


def check_stale_graph():
    if not GRAPH.exists() or not GRAPH_JSON.exists():
        warn("graph/merged.ttl or graph/graph-data.json does not exist; run python scripts/merge_graph.py")
        return
    graph_mtime = min(GRAPH.stat().st_mtime, GRAPH_JSON.stat().st_mtime)
    inputs = (
        [path for path in EXTRACTIONS.glob("*.ttl") if not path.name.startswith("TEMPLATE-")]
        + list(ONTOLOGY.glob("*.ttl"))
        + [SKOS]
        + (list(RESEARCH.glob("*.json")) if RESEARCH.exists() else [])
    )
    stale = [path.relative_to(ROOT) for path in inputs if path.exists() and path.stat().st_mtime > graph_mtime]
    if stale:
        warn("graph/merged.ttl is older than graph inputs; run python scripts/merge_graph.py")
        for path in stale[:12]:
            print(f"  newer: {path}")
        if len(stale) > 12:
            print(f"  ... and {len(stale) - 12} more")


def declared_predicates() -> set[str]:
    text = RELATIONS.read_text(encoding="utf-8")
    return set(re.findall(r"^(cel:[A-Za-z0-9-]+)\s+a\s+rdf:Property", text, flags=re.MULTILINE))


def used_predicates() -> dict[str, list[Path]]:
    used: dict[str, list[Path]] = {}
    for path in sorted(EXTRACTIONS.glob("*.ttl")):
        if path.name.startswith("TEMPLATE-"):
            continue
        text = path.read_text(encoding="utf-8")
        for predicate in re.findall(r"\b(cel:[A-Za-z0-9-]+)\b", text):
            if predicate == "cel:evidenceRole":
                continue
            used.setdefault(predicate, []).append(path.relative_to(ROOT))
    return used


def check_undeclared_predicates():
    declared = declared_predicates()
    used = used_predicates()
    for predicate, paths in sorted(used.items()):
        if predicate not in declared:
            warn(f"predicate {predicate} is used but not declared in ontology/relation-vocabulary.ttl")
            for path in sorted(set(paths))[:8]:
                print(f"  used in: {path}")


def relation_blocks() -> dict[str, str]:
    text = RELATIONS.read_text(encoding="utf-8")
    blocks: dict[str, str] = {}
    for block in re.split(r"\n(?=cel:[A-Za-z0-9-]+\s+a\s+rdf:Property)", text):
        match = re.match(r"^(cel:[A-Za-z0-9-]+)\s+a\s+rdf:Property", block)
        if match:
            blocks[match.group(1)] = block
    return blocks


def check_relation_metadata():
    for predicate, block in sorted(relation_blocks().items()):
        if "rdfs:label" not in block:
            warn(f"relation vocabulary predicate {predicate} is missing rdfs:label")
        if "rdfs:comment" not in block:
            warn(f"relation vocabulary predicate {predicate} is missing rdfs:comment")


def skos_concepts() -> set[str]:
    text = SKOS.read_text(encoding="utf-8")
    return set(re.findall(r"^kb:([A-Za-z0-9-]+)\s+a\s+skos:Concept", text, flags=re.MULTILINE))


def skos_concept_blocks() -> dict[str, str]:
    text = SKOS.read_text(encoding="utf-8")
    blocks: dict[str, str] = {}
    for block in re.split(r"\n(?=kb:[A-Za-z0-9-]+\s+a\s+skos:Concept\s*;)", text):
        match = re.match(r"^kb:([A-Za-z0-9-]+)\s+a\s+skos:Concept\s*;", block)
        if match:
            blocks[match.group(1)] = block
    return blocks


def literal_values_from_block(block: str, predicate: str) -> list[str]:
    match = re.search(rf"{re.escape(predicate)}\s+([^.;]+(?:,[^.;]+)*)[.;]", block)
    if not match:
        return []
    return [m.group(1) for m in re.finditer(r'"([^"]+)"@en', match.group(1))]


def check_skos_labels_and_definitions():
    pref_labels: dict[str, list[str]] = {}
    for slug, block in sorted(skos_concept_blocks().items()):
        labels = literal_values_from_block(block, "skos:prefLabel")
        alt_labels = literal_values_from_block(block, "skos:altLabel")
        if not labels:
            warn(f"SKOS concept kb:{slug} is missing skos:prefLabel")
        else:
            pref_labels.setdefault(labels[0].lower(), []).append(slug)
        if "skos:definition" not in block:
            warn(f"SKOS concept kb:{slug} is missing skos:definition")
        for alt_label in alt_labels:
            if labels and alt_label.lower() == labels[0].lower():
                warn(f"SKOS concept kb:{slug} has altLabel equal to prefLabel: {alt_label}")
    for label, slugs in sorted(pref_labels.items()):
        if len(slugs) > 1:
            warn(f"duplicate SKOS prefLabel '{label}' on concepts: {', '.join('kb:' + slug for slug in slugs)}")


def check_skos_internal_refs():
    concepts = skos_concepts()
    text = SKOS.read_text(encoding="utf-8")
    for predicate in ("skos:broader", "skos:narrower", "skos:related"):
        for line_no, line in enumerate(text.splitlines(), start=1):
            if predicate not in line:
                continue
            for slug in re.findall(r"\bkb:([A-Za-z0-9-]+)\b", line):
                if slug not in concepts:
                    warn(f"wiki/skos-lexicon.ttl:{line_no} {predicate} references missing SKOS concept kb:{slug}")


def extraction_source_records(path: Path) -> list[str]:
    text = path.read_text(encoding="utf-8")
    return re.findall(r"^src:([A-Za-z0-9-]+)\s+a\s+dcterms:BibliographicResource\s*;", text, flags=re.MULTILINE)


def domain_source_types() -> set[str]:
    text = (ONTOLOGY / "domain-ontology.ttl").read_text(encoding="utf-8")
    return set(re.findall(r"^src:([A-Za-z0-9-]+)\s+a\s+cel:(?:WikiExtraction|PaperExtraction)\s*\.", text, flags=re.MULTILINE))


def check_extraction_source_records():
    typed_sources = domain_source_types()
    for path in sorted(EXTRACTIONS.glob("*.ttl")):
        if path.name.startswith("TEMPLATE-"):
            continue
        source_ids = extraction_source_records(path)
        if not source_ids:
            warn(f"extraction {path.relative_to(ROOT)} has no top-level src:* dcterms:BibliographicResource record")
            continue
        if len(source_ids) > 1:
            warn(f"extraction {path.relative_to(ROOT)} has multiple top-level source records: {', '.join('src:' + s for s in source_ids)}")
        for source_id in source_ids:
            if source_id != path.stem:
                warn(f"extraction filename {path.relative_to(ROOT)} does not match Source ID src:{source_id}")
            if source_id not in typed_sources:
                warn(f"source src:{source_id} from {path.relative_to(ROOT)} is not typed in ontology/domain-ontology.ttl")


def page_concept_map() -> dict:
    return json.loads(PAGE_CONCEPT_MAP.read_text(encoding="utf-8"))


def wiki_page_slugs() -> set[str]:
    return {path.stem for path in WIKI.glob("*.md") if path.name != "INDEX.md"}


def check_domain_ontology_concept_refs():
    concepts = skos_concepts()
    text = (ONTOLOGY / "domain-ontology.ttl").read_text(encoding="utf-8")
    used = sorted(set(re.findall(r"^kb:([A-Za-z0-9-]+)\s+a\s+", text, flags=re.MULTILINE)))
    for slug in used:
        if slug not in concepts:
            warn(f"domain ontology types missing SKOS concept kb:{slug}")


def check_extraction_concept_refs():
    concepts = skos_concepts()
    for path in sorted(EXTRACTIONS.glob("*.ttl")):
        if path.name.startswith("TEMPLATE-"):
            continue
        text = path.read_text(encoding="utf-8")
        used = sorted(set(re.findall(r"\bkb:([A-Za-z0-9-]+)\b", text)))
        for slug in used:
            if slug not in concepts:
                warn(f"extraction {path.relative_to(ROOT)} references missing SKOS concept kb:{slug}")


def check_page_concept_map_refs():
    concepts = skos_concepts()
    data = page_concept_map()
    pages = wiki_page_slugs()
    for page, entry in sorted(data.items()):
        if page not in pages:
            warn(f"page-concept-map contains page key '{page}' but wiki/{page}.md does not exist")
        for key in ("primaryConcepts", "secondaryConcepts"):
            for curie in entry.get(key, []):
                slug = curie.replace("kb:", "", 1)
                if slug not in concepts:
                    warn(f"page-concept-map references missing SKOS concept {curie} on page {page} ({key})")


def normalize_wiki_target(target: str) -> str:
    target = target.strip().strip("\\")
    target = target.replace("\\", "")
    target = target.lower()
    target = re.sub(r"[^a-z0-9]+", "-", target)
    return target.strip("-")


def check_wiki_links():
    pages = wiki_page_slugs()
    concepts = skos_concepts()
    ignored = set()
    broken: list[tuple[Path, int, str, str | None]] = []
    concept_only: list[tuple[Path, int, str]] = []
    for path in sorted(WIKI.glob("*.md")):
        for line_no, line in enumerate(path.read_text(encoding="utf-8").splitlines(), start=1):
            for raw_target in re.findall(r"\[\[([^\]|#]+)(?:#[^\]|]+)?(?:\|[^\]]+)?\]\]", line):
                target = raw_target.strip()
                normalized = normalize_wiki_target(target)
                if not target or target in ignored or normalized in ignored:
                    continue
                if target == "INDEX" or normalized == "index":
                    continue
                if target in pages or normalized in pages:
                    continue
                if normalized in concepts:
                    concept_only.append((path.relative_to(ROOT), line_no, target))
                    continue
                suggestion = None
                if normalized != target:
                    candidates = [page for page in pages if page.startswith(normalized) or normalized.startswith(page)]
                    suggestion = candidates[0] if candidates else normalized
                broken.append((path.relative_to(ROOT), line_no, target, suggestion))
    if concept_only:
        note(f"found {len(concept_only)} wiki links pointing to concept-only targets without wiki pages")
        for path, line_no, target in concept_only[:10]:
            print(f"  concept-only: {path}:{line_no}: [[{target}]]")
        if len(concept_only) > 10:
            print(f"  ... and {len(concept_only) - 10} more")
    if broken:
        warn(f"found {len(broken)} wiki links pointing to missing pages")
        for path, line_no, target, suggestion in broken[:20]:
            suffix = f" (normalized: {suggestion})" if suggestion else ""
            print(f"  {path}:{line_no}: [[{target}]]{suffix}")
        if len(broken) > 20:
            print(f"  ... and {len(broken) - 20} more")


def check_web_page_routes():
    pages = wiki_page_slugs()
    broken: list[tuple[Path, int, str]] = []
    for path in sorted(WEB_SRC.rglob("*.tsx")) + sorted(WEB_SRC.rglob("*.ts")):
        text = path.read_text(encoding="utf-8")
        for line_no, line in enumerate(text.splitlines(), start=1):
            for slug in re.findall(r"[\"'](/pages/([A-Za-z0-9-]+))[\"']", line):
                route, page_slug = slug
                if page_slug not in pages:
                    broken.append((path.relative_to(ROOT), line_no, route))
    if broken:
        warn(f"found {len(broken)} web routes pointing to missing wiki pages")
        for path, line_no, route in broken[:20]:
            print(f"  {path}:{line_no}: {route}")
        if len(broken) > 20:
            print(f"  ... and {len(broken) - 20} more")


def check_unmapped_wiki_pages():
    mapped = set(page_concept_map().keys())
    intentionally_unmapped = {"glossary", "ingest_queue", "research_plan", "skos-lexicon", "terminology"}
    unmapped = sorted(wiki_page_slugs() - mapped - intentionally_unmapped)
    if unmapped:
        warn(f"{len(unmapped)} wiki pages are not present in app/page-concept-map.json")
        for slug in unmapped[:10]:
            print(f"  unmapped: wiki/{slug}.md")
        if len(unmapped) > 10:
            print(f"  ... and {len(unmapped) - 10} more")


def check_associated_with_usage():
    rows: list[tuple[Path, int, str]] = []
    for path in sorted(EXTRACTIONS.glob("*.ttl")):
        for line_no, line in enumerate(path.read_text(encoding="utf-8").splitlines(), start=1):
            if "cel:associatedWith" in line:
                rows.append((path.relative_to(ROOT), line_no, line.strip()))
    if rows:
        warn(f"found {len(rows)} cel:associatedWith usages; prefer stronger predicates when semantics are clear")
        for path, line_no, line in rows[:20]:
            print(f"  {path}:{line_no}: {line}")
        if len(rows) > 20:
            print(f"  ... and {len(rows) - 20} more")


def check_research_dossiers():
    if not RESEARCH.exists():
        return
    valid_perspectives = {"diagnosis", "diet", "drug-candidates", "complications", "mechanism"}
    concepts = skos_concepts()
    predicates = {p.replace("cel:", "", 1) for p in declared_predicates()}
    pages = wiki_page_slugs()

    for path in sorted(RESEARCH.glob("*.json")):
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except Exception as exc:
            warn(f"invalid JSON in {path.relative_to(ROOT)}: {exc}")
            continue
        for req in ("slug", "title", "perspectives", "stage", "summary"):
            if not data.get(req):
                warn(f"research dossier {path.relative_to(ROOT)} is missing required field '{req}'")
        if data.get("slug") and data["slug"] != path.stem:
            warn(f"research dossier {path.relative_to(ROOT)} slug '{data['slug']}' does not match filename")
        for perspective in data.get("perspectives", []):
            if perspective not in valid_perspectives:
                warn(f"research dossier {path.relative_to(ROOT)} has unknown perspective '{perspective}'")
        concept_slug = data.get("conceptSlug")
        if concept_slug and concept_slug not in concepts:
            warn(f"research dossier {path.relative_to(ROOT)} conceptSlug kb:{concept_slug} not in SKOS lexicon")
        for page_slug in data.get("relatedPages", []):
            if page_slug not in pages:
                warn(f"research dossier {path.relative_to(ROOT)} relatedPages references missing wiki/{page_slug}.md")
        for edge in data.get("graphAssertions", []):
            if edge.get("subject") not in concepts:
                warn(f"research dossier {path.relative_to(ROOT)} assertion subject kb:{edge.get('subject')} not in SKOS")
            if edge.get("object") not in concepts:
                warn(f"research dossier {path.relative_to(ROOT)} assertion object kb:{edge.get('object')} not in SKOS")
            if edge.get("predicate") not in predicates:
                warn(f"research dossier {path.relative_to(ROOT)} assertion predicate cel:{edge.get('predicate')} not declared")


def main() -> int:
    print("Celiac Index health check (warning-only)")
    check_ttl_syntax()
    check_stale_graph()
    check_undeclared_predicates()
    check_relation_metadata()
    check_skos_labels_and_definitions()
    check_skos_internal_refs()
    check_extraction_source_records()
    check_domain_ontology_concept_refs()
    check_extraction_concept_refs()
    check_page_concept_map_refs()
    check_wiki_links()
    check_web_page_routes()
    check_unmapped_wiki_pages()
    check_associated_with_usage()
    check_research_dossiers()
    print(f"Done. {WARNING_COUNT} warning group(s), {NOTE_COUNT} note group(s).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
