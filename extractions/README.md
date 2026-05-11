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
- page-specific cross-links that add graph value beyond the overview layer

Do not encode:
- every sentence
- weakly implied claims unless the relation semantics are clear
- complex trial claims without provenance structure
- low-value mention-level links created just because concepts co-occur on a page
- repeated wiki-page assertions that merely restate `wiki-core.ttl` without adding new structure

## Anti-Redundancy Policy

- Treat `wiki-core.ttl` as the canonical overview backbone for high-level celiac-disease facts.
- Use page-level wiki extractions (`diagnosis.ttl`, `management.ttl`, etc.) for page-specific structure, not for reasserting the same overview triples.
- If a page only repeats an existing canonical edge, prefer adding prose to the wiki page rather than another graph triple.
- Reserve multiple supporting sources for paper- or guideline-level evidence where provenance multiplicity is genuinely informative.
- When auditing edges, prefer replacing weak `cel:associatedWith` links with stronger directional predicates before adding more triples.

## Next Likely Files

- `gluten-related-disorders.ttl`
- `research.ttl`
- paper-specific extraction files keyed to DOI/PMID or source filename
