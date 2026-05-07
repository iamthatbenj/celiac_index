# Extractions

This directory stores graph-ready assertions extracted from the wiki and, later, from individual papers.

## Current Pattern

- `wiki-core.ttl` — broad pilot extraction
- `mechanism.ttl` — page-level mechanism/pathogenesis assertions
- `diagnosis.ttl` — page-level diagnostic assertions
- `management.ttl` — page-level management assertions

## Extraction Rule of Thumb

Encode:
- stable, queryable claims
- relations reused across pages
- assertions worth attaching to sources

Do not encode yet:
- every sentence
- weakly implied claims unless the relation semantics are clear
- complex trial claims without provenance structure

## Next Likely Files

- `gluten-related-disorders.ttl`
- `research.ttl`
- paper-specific extraction files keyed to DOI/PMID or source filename
