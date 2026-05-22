# Ingest Workflow

Celiac Index grows through two ingest paths:

- **Learning Questions** — questions that motivate synthesis as understanding develops.
- **Opportunistic Sources** — interesting sources encountered outside a structured question-answer flow.

## Learning Question workflow

1. Start with the current knowledge base: read relevant wiki pages, concepts, graph context, and source cards.
2. Identify the gap: what is unclear, missing, stale, or too shallow?
3. Acquire or process sources only where the current knowledge base does not already answer the question.
4. Update polished wiki prose when the answer changes the learning path.
5. Add or revise Concepts when a stable, recurring learning/navigation unit emerges.
6. Add Graph Assertions only when relationships are important, reusable, and query-worthy.
7. Update source records and provenance so the claim trail remains visible.
8. Check page-concept mapping, search aliases, navigation, and health checks before finishing.

## Opportunistic Source workflow

Use triage before full processing.

Minimum triage fields:

- **Title**
- **Locator** — DOI, URL, or raw filename
- **Evidence Role** — Background Reference, Reputable Medical Resource, Review, Guideline, Trial or Study, or Internal Synthesis
- **Why it matters**
- **Related concepts/pages**
- **Intended action** — Park, Extract, Synthesize, Reject, or Revisit

Triage metadata currently belongs in `wiki/ingest_queue.md`.

## Evidence Roles

Use one of these source roles when assigning evidence metadata:

- **Background Reference** — broad orientation source.
- **Reputable Medical Resource** — trusted medical organization or patient-facing institution.
- **Review** — narrative, scoping, systematic, or expert review.
- **Guideline** — clinical guideline or consensus recommendation.
- **Trial or Study** — primary research, trial, observational study, dose-response study, or similar.
- **Internal Synthesis** — Celiac Index wiki-derived synthesis.

Evidence Role describes source type and learning function. It is not a confidence score, claim truth marker, or clinical actionability marker.

## Source Integration Levels

- **Parked** — findable metadata only; no claim extraction yet.
- **Source Record** — bibliographic/source record exists, but no substantial extraction.
- **Claim Extraction** — source-backed graph assertions or structured claims extracted.
- **Wiki Synthesis** — source has informed polished wiki prose.
- **Full Integration** — source record, claim extraction, wiki synthesis, and relevant mapping/navigation updates are complete.

Not every source deserves Full Integration.

## Close-the-loop checklist

After promoted ingestion, consider whether each artifact needs an update:

- wiki prose
- Concepts and Primary Labels
- Search Aliases
- Graph Assertions
- source records and Evidence Roles
- page-concept mapping
- navigation or Learning Journeys
- generated graph (`python scripts/merge_graph.py`)
- repository health check (`python scripts/health_check.py`) for Turtle syntax, stale graph, undeclared predicates, relation metadata, SKOS label/definition completeness, SKOS internal references, source-ID alignment, source type registration, domain ontology concept references, extraction concept references, mapping references, wiki links, web page routes, unmapped wiki pages, and `associatedWith` backlog
- terminology health check (`python scripts/check_terminology.py`)
- web build (`cd web && npm run build`) when UI-visible data changed
