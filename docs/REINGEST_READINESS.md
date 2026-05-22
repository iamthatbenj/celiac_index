# Re-ingest Readiness

Use this checklist when re-ingesting documents from `raw/` so new papers become usable in the wiki, ontology, graph, and web view.

## 1. Scaffold the source record

Create each paper extraction with:

```bash
python scripts/new_paper_extraction.py "Paper Title" 2024 raw-file.pdf --identifier doi:10.xxxx/example --evidence-role Review
```

The scaffold should:

- create `extractions/paper-{title-slug}.ttl`
- assign a stable local `src:paper-{title-slug}` identifier
- keep DOI/PMID/trial IDs in `dcterms:identifier`
- keep the raw filename or URL as a locator in `dcterms:source`
- include `cel:evidenceRole`
- register the source as `cel:PaperExtraction` in `ontology/domain-ontology.ttl`

## 2. Extract only query-worthy assertions

For each source, prefer assertions that support navigation, comparison, provenance lookup, or concept context. Keep nuance in wiki prose.

Before adding a new predicate, check `ontology/relation-vocabulary.ttl`. Use a new predicate only when an existing one would mislead the learner and the relationship is expected to recur.

Avoid `cel:associatedWith` unless the source really gives only a broad association; it is intentionally surfaced as an audit backlog.

## 3. Connect concepts deliberately

For every `kb:*` concept used in an extraction:

- ensure it exists in `wiki/skos-lexicon.ttl`
- include `skos:prefLabel` and `skos:definition`
- add useful `skos:altLabel` values for search aliases, not as replacement primary labels
- type important concepts in `ontology/domain-ontology.ttl` when a lightweight class applies
- create or update a wiki page only when sustained explanation is needed

## 4. Close the loop into the web view

After promoted ingestion, check whether the source should update:

- wiki prose
- page-concept mapping in `app/page-concept-map.json`
- search aliases in `wiki/skos-lexicon.ttl`
- navigation/learning journeys on the home page
- source cards and concept context via graph assertions

The web view reads source records from extraction files and graph context from `graph/merged.ttl`/Fuseki queries, so source metadata, Evidence Role, source typing, concepts, and predicates all affect presentation.

## 5. Validate

Run:

```bash
python scripts/merge_graph.py
python scripts/health_check.py
python scripts/check_terminology.py
cd web && npx tsc --noEmit && npm run build
```

Expected current backlogs may remain warning-only: unmapped page-concept mappings, `associatedWith` audit, two concept-only wiki links, and the legacy iron-deficiency anemia identifier migration.
