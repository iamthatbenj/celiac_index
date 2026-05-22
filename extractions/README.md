# Extractions

This directory stores graph-ready assertions extracted from the wiki and, later, from individual papers.

## Current Pattern

- `wiki-core.ttl` — broad pilot extraction
- `wiki-mechanism.ttl` — page-level mechanism/pathogenesis assertions
- `wiki-diagnosis.ttl` — page-level diagnostic assertions
- `wiki-management.ttl` — page-level management assertions

## Source Identity and Metadata

- Use the local `src:*` identifier as the canonical Source identity inside Celiac Index.
- Form Source identifiers with a source-type prefix plus a human-readable slug, such as `src:paper-{title-slug}`, `src:guideline-{title-slug}`, or `src:wiki-{page-slug}`.
- Once a Source is referenced by graph assertions, wiki links, or source pages, freeze the `src:*` identifier; correct titles in metadata instead.
- Match extraction filenames to the local part of the canonical `src:*` identifier where practical.
- Use `dcterms:identifier` for External Identifiers such as DOI, PMID, or trial registration ID.
- Use `dcterms:source` for Locators such as raw file paths, local paths, or URLs.
- Add `cel:evidenceRole` to new or touched source records using one of: `Background Reference`, `Reputable Medical Resource`, `Review`, `Guideline`, `Trial or Study`, or `Internal Synthesis`.
- Raw filenames are Locators, not Source identities, and should generally remain as acquired unless confusing or duplicated.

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
- Use page-level wiki extractions (`wiki-diagnosis.ttl`, `wiki-management.ttl`, etc.) for page-specific structure, not for reasserting the same overview triples.
- If a page only repeats an existing canonical edge, prefer adding prose to the wiki page rather than another graph triple.
- Reserve multiple supporting sources for paper- or guideline-level evidence where provenance multiplicity is genuinely informative.
- When auditing edges, prefer replacing weak `cel:associatedWith` links with stronger directional predicates before adding more triples.

## Next Likely Files

- `gluten-related-disorders.ttl`
- `research.ttl`
- paper-specific extraction files keyed to stable local `src:*` identifiers
