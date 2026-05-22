# Corpus Re-ingest Summary

Status: completed/triaged across four batches.

## What changed

- Raw PDFs now have extraction/source records or are represented through existing wiki extraction records.
- New and touched source records include `cel:evidenceRole` where appropriate.
- New source records are registered as `cel:PaperExtraction` in `ontology/domain-ontology.ttl`.
- Batch work connected sources to wiki Source Basis sections, SKOS concepts, graph assertions, and web source cards where useful.
- Parked/background sources were kept as source records rather than forced into low-value graph assertions.

## Batch outcomes

1. **Guideline and long-term maintenance backbone** — integrated.
2. **Practice summaries and position guidance** — integrated.
3. **Therapy landscape and trials refresh** — integrated.
4. **Background, epidemiology, mechanisms, and remaining reviews** — integrated/triaged.

See `docs/REINGEST_BATCHES.md` for batch details.

## Current validation baseline

Expected warning-only backlogs remain:

- unmapped wiki pages in `app/page-concept-map.json`
- remaining `cel:associatedWith` audit backlog
- two concept-only wiki links: `[[nexvax2]]` and `[[kan-101]]`
- legacy iron-deficiency anemia identifiers

These are post-reingest cleanup items, not blockers for the current corpus state.

## Recommended next housekeeping

1. Triage page-concept mapping for the unmapped wiki pages.
2. Continue replacing `cel:associatedWith` with stronger predicates where semantics are clear.
3. Decide whether to migrate the legacy iron-deficiency anemia identifier.
4. Consider whether concept-only therapy pages should be created for Nexvax2 and KAN-101 or whether wiki links should point to existing therapy/tolerance pages.
