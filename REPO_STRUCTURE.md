# Repository Structure

## Human Layer
- `wiki/` — readable knowledge base for browsing in Obsidian
- `raw/` — source documents to be compiled into the knowledge base

## Graph Layer
- `ontology/` — ontology scaffold, relation vocabulary, and future validation shapes
- `extractions/` — structured assertions extracted from wiki pages and later from papers (currently includes page-level TTL files for mechanism, diagnosis, and management)
- `graph/` — merged graph exports for triple-store loading
- `scripts/` — helper scripts for extraction scaffolding and graph export

## Key Files
- `wiki/skos-lexicon.ttl` — concept scheme / lexical layer
- `ontology/relation-vocabulary.ttl` — controlled predicates
- `ontology/domain-ontology.ttl` — lightweight class scaffold
- `extractions/wiki-core.ttl` — pilot extraction file from the current wiki
- `extractions/wiki-mechanism.ttl`, `extractions/wiki-diagnosis.ttl`, `extractions/wiki-management.ttl` — page-level extraction scaffolds
- `extractions/TEMPLATE-paper.ttl` — template for paper-level extraction files

## Workflow Intent

1. ingest documents into `raw/`
2. compile/update readable pages in `wiki/`
3. stabilize concepts in `wiki/skos-lexicon.ttl`
4. encode reusable predicates in `ontology/`
5. extract graph-ready assertions into `extractions/`
6. merge into `graph/` for query
