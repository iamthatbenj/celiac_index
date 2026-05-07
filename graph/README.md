# Graph Exports

This directory is for merged graph exports intended for loading into a triple store.

## Intended Contents

Examples:
- merged Turtle export
- N-Triples export
- query-oriented subsets

## Upstream Inputs

- `../wiki/skos-lexicon.ttl`
- `../ontology/relation-vocabulary.ttl`
- `../ontology/domain-ontology.ttl`
- `../extractions/*.ttl`

## Near-Term Workflow

1. maintain concepts in the wiki + SKOS layer
2. maintain predicates in `ontology/`
3. maintain assertions in `extractions/`
4. periodically merge them into this directory

## Future

Once paper ingestion becomes routine, this directory should hold graph snapshots suitable for SPARQL querying and downstream tooling.

## Test Query

- `test-query-01.rq` — first provenance-aware SPARQL sketch focused on glutenase therapies
- `TEST_QUERY.md` — explanation of the query and expected result shape
