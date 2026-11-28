#!/usr/bin/env python3
from __future__ import annotations

import json
from pathlib import Path

from rdflib import Graph, Namespace, RDF, RDFS

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "graph" / "merged.ttl"
OUT_JSON = ROOT / "graph" / "graph-data.json"
RESEARCH_DIR = ROOT / "research"

SKOS = Namespace("http://www.w3.org/2004/02/skos/core#")
DCTERMS = Namespace("http://purl.org/dc/terms/")
CEL = Namespace("https://benjosefson.net/ontology/celiac/")
KB = Namespace("https://benjosefson.net/kb/celiac/")
SRC = Namespace("https://benjosefson.net/source/celiac/")

SOURCES = [
    ROOT / "wiki" / "skos-lexicon.ttl",
    ROOT / "ontology" / "relation-vocabulary.ttl",
    ROOT / "ontology" / "domain-ontology.ttl",
]
EXTRACTIONS = sorted(
    path for path in (ROOT / "extractions").glob("*.ttl") if not path.name.startswith("TEMPLATE-")
)
RESEARCH_FILES = sorted(RESEARCH_DIR.glob("*.json")) if RESEARCH_DIR.exists() else []

TOP_CONCEPT_ORDER = [
    "celiac-disease",
    "pathogenesis",
    "diagnosis",
    "management",
    "manifestations",
    "complications",
    "gluten-related-disorders",
    "therapeutics-research",
]


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8").strip() + "\n"


def short_form(uri: object) -> str:
    value = str(uri)
    if "#" in value:
        return value.rsplit("#", 1)[-1]
    return value.rsplit("/", 1)[-1]


def humanize_term(slug: str) -> str:
    out = []
    for i, ch in enumerate(slug.replace("-", " ").replace("_", " ")):
        if i > 0 and ch.isupper() and slug[i - 1].islower():
            out.append(" ")
        out.append(ch)
    return "".join(out)


def normalize_locator(value: str) -> str:
    for marker in ("raw/", "wiki/"):
        idx = value.find(marker)
        if idx != -1:
            return value[idx:]
    return value


def load_research_items() -> list[dict]:
    items: list[dict] = []
    for path in RESEARCH_FILES:
        items.append(json.loads(path.read_text(encoding="utf-8")))
    return items


def build_research_ttl(research_items: list[dict]) -> str:
    if not research_items:
        return ""
    lines = [
        "@prefix cel: <https://benjosefson.net/ontology/celiac/> .",
        "@prefix kb: <https://benjosefson.net/kb/celiac/> .",
        "",
        "# Concept assertions contributed by synoptic research dossiers (citations remain display-only in research/*.json)",
    ]
    seen: set[tuple[str, str, str]] = set()
    for item in research_items:
        for edge in item.get("graphAssertions", []):
            key = (edge["subject"], edge["predicate"], edge["object"])
            if key in seen:
                continue
            seen.add(key)
            lines.append(f"kb:{edge['subject']} cel:{edge['predicate']} kb:{edge['object']} .")
    return "\n".join(lines) + "\n"


def build_graph_json(research_items: list[dict]) -> dict:
    base_graph = Graph()
    for path in SOURCES:
        base_graph.parse(path, format="turtle")

    predicate_labels: dict[str, str] = {}
    for pred in base_graph.subjects(RDF.type, RDF.Property):
        slug = short_form(pred)
        label = next((str(o) for o in base_graph.objects(pred, RDFS.label)), None)
        predicate_labels[slug] = label or humanize_term(slug)

    top_concepts_set = {
        short_form(o) for o in base_graph.objects(KB.scheme, SKOS.hasTopConcept)
    }
    top_concepts = [slug for slug in TOP_CONCEPT_ORDER if slug in top_concepts_set] + sorted(
        top_concepts_set - set(TOP_CONCEPT_ORDER)
    )

    concepts: dict[str, dict] = {}
    for subj in sorted(set(base_graph.subjects(RDF.type, SKOS.Concept)), key=short_form):
        slug = short_form(subj)
        pref = next((str(o) for o in base_graph.objects(subj, SKOS.prefLabel)), humanize_term(slug))
        aliases = sorted({str(o) for o in base_graph.objects(subj, SKOS.altLabel)})
        definition = next((str(o) for o in base_graph.objects(subj, SKOS.definition)), "")
        types = sorted(
            {
                humanize_term(short_form(o))
                for o in base_graph.objects(subj, RDF.type)
                if str(o).startswith(str(CEL))
            }
        )
        broader = sorted({short_form(o) for o in base_graph.objects(subj, SKOS.broader)})
        narrower = sorted({short_form(o) for o in base_graph.objects(subj, SKOS.narrower)})
        related = sorted({short_form(o) for o in base_graph.objects(subj, SKOS.related)})
        concepts[slug] = {
            "slug": slug,
            "iri": f"kb:{slug}",
            "label": pref,
            "aliases": aliases,
            "definition": definition,
            "types": types,
            "broader": broader,
            "narrower": narrower,
            "related": related,
        }

    # Ensure inverse broader/narrower consistency in the exported JSON
    for slug, concept in concepts.items():
        for b in concept["broader"]:
            if b in concepts and slug not in concepts[b]["narrower"]:
                concepts[b]["narrower"].append(slug)
        for n in concept["narrower"]:
            if n in concepts and slug not in concepts[n]["broader"]:
                concepts[n]["broader"].append(slug)
    for concept in concepts.values():
        concept["broader"].sort()
        concept["narrower"].sort()

    source_classes: dict[str, str] = {}
    for cls in (CEL.PaperExtraction, CEL.WikiExtraction):
        cls_name = short_form(cls)
        for subj in base_graph.subjects(RDF.type, cls):
            source_classes[short_form(subj)] = cls_name

    sources: dict[str, dict] = {}
    raw_to_source: dict[str, str] = {}
    assertions: list[dict] = []
    seen_assertions: set[tuple[str, str, str, str]] = set()

    for path in EXTRACTIONS:
        ext_graph = Graph()
        ext_graph.parse(path, format="turtle")

        file_source_id = path.stem
        for subj in ext_graph.subjects(RDF.type, DCTERMS.BibliographicResource):
            sid = short_form(subj)
            file_source_id = sid
            title = next((str(o) for o in ext_graph.objects(subj, DCTERMS.title)), humanize_term(sid))
            creator = next((str(o) for o in ext_graph.objects(subj, DCTERMS.creator)), "")
            date = next((str(o) for o in ext_graph.objects(subj, DCTERMS.date)), "")
            identifiers = sorted({str(o) for o in ext_graph.objects(subj, DCTERMS.identifier)})
            evidence_role = next((str(o) for o in ext_graph.objects(subj, CEL.evidenceRole)), "")
            description = next((str(o) for o in ext_graph.objects(subj, DCTERMS.description)), "")
            locators = sorted({normalize_locator(str(o)) for o in ext_graph.objects(subj, DCTERMS.source)})
            src_class = source_classes.get(
                sid, "PaperExtraction" if sid.startswith("paper-") else "WikiExtraction"
            )
            sources[sid] = {
                "id": sid,
                "title": title,
                "creator": creator,
                "date": date,
                "identifier": " | ".join(identifiers),
                "evidenceRole": evidence_role,
                "locator": locators[0] if locators else "",
                "description": description,
                "sourceClass": src_class,
            }
            for loc in locators:
                if loc.startswith("raw/"):
                    existing = raw_to_source.get(loc)
                    if not existing or (
                        src_class == "PaperExtraction"
                        and sources.get(existing, {}).get("sourceClass") != "PaperExtraction"
                    ):
                        raw_to_source[loc] = sid

        for s, p, o in ext_graph:
            if not str(p).startswith(str(CEL)):
                continue
            pred_slug = short_form(p)
            if pred_slug == "evidenceRole":
                continue
            if not str(s).startswith(str(KB)) or not str(o).startswith(str(KB)):
                continue
            subj_slug = short_form(s)
            obj_slug = short_form(o)
            key = (subj_slug, pred_slug, obj_slug, file_source_id)
            if key in seen_assertions:
                continue
            seen_assertions.add(key)
            assertions.append(
                {
                    "subject": subj_slug,
                    "predicate": pred_slug,
                    "predicateLabel": predicate_labels.get(pred_slug, humanize_term(pred_slug)),
                    "object": obj_slug,
                    "sourceId": file_source_id,
                }
            )

    # Fold concept-level assertions from research dossiers into the graph without adding bibliographic RDF nodes.
    for item in research_items:
        linked_source_ids = [c["sourceId"] for c in item.get("citations", []) if c.get("sourceId") in sources]
        attribution_source = linked_source_ids[0] if linked_source_ids else ""
        for edge in item.get("graphAssertions", []):
            subj_slug = edge["subject"]
            pred_slug = edge["predicate"]
            obj_slug = edge["object"]
            key = (subj_slug, pred_slug, obj_slug, attribution_source)
            if key in seen_assertions:
                continue
            seen_assertions.add(key)
            assertions.append(
                {
                    "subject": subj_slug,
                    "predicate": pred_slug,
                    "predicateLabel": predicate_labels.get(pred_slug, humanize_term(pred_slug)),
                    "object": obj_slug,
                    "sourceId": attribution_source,
                }
            )

    assertions.sort(key=lambda a: (a["subject"], a["predicate"], a["object"], a["sourceId"]))

    return {
        "topConcepts": top_concepts,
        "concepts": concepts,
        "sources": dict(sorted(sources.items())),
        "rawToSourceId": dict(sorted(raw_to_source.items())),
        "assertions": assertions,
        "researchItems": research_items,
    }


def main() -> None:
    research_items = load_research_items()

    parts = []
    parts.append("# Auto-generated merged graph export\n")
    for path in SOURCES + EXTRACTIONS:
        rel = path.relative_to(ROOT)
        parts.append(f"\n# --- BEGIN {rel} ---\n")
        parts.append(read_text(path))
        parts.append(f"# --- END {rel} ---\n")

    research_ttl = build_research_ttl(research_items)
    if research_ttl:
        parts.append("\n# --- BEGIN research/*.json assertions ---\n")
        parts.append(research_ttl)
        parts.append("# --- END research/*.json assertions ---\n")

    OUT.write_text("".join(parts), encoding="utf-8")

    graph_json = build_graph_json(research_items)
    OUT_JSON.write_text(json.dumps(graph_json, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print(f"Wrote {OUT.relative_to(ROOT)}")
    print(
        f"Wrote {OUT_JSON.relative_to(ROOT)} "
        f"({len(graph_json['concepts'])} concepts, {len(graph_json['sources'])} sources, "
        f"{len(graph_json['assertions'])} assertions, {len(research_items)} research dossiers)"
    )
    print(
        f"Merged {len(SOURCES)} ontology/source files, {len(EXTRACTIONS)} extraction files, "
        f"and {len(research_items)} research dossiers."
    )


if __name__ == "__main__":
    main()
