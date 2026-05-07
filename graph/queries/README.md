# Query Library

This directory holds reusable SPARQL queries for the UI and for manual exploration.

## Educational / "Get a grasp" queries
- `concept-assertions.rq` — what is this concept connected to?
- `concept-sources.rq` — which sources talk about this concept?
- `therapy-sources.rq` — what do we know about this therapy and from which papers?
- `condition-complications.rq` — what complications are linked to this condition?
- `diagnostics-for-condition.rq` — how is this condition diagnosed and monitored?
- `mechanism-neighborhood.rq` — what sits immediately around this mechanism node?
- `therapies-by-target.rq` — which therapies act on this mechanism node?

## More serious provenance query
- `source-assertions.rq` — what graph assertions came from this source?

## UI-oriented queries
- `ui-page-context.rq` — compact context panel for a page's primary concept
- `ui-concept-summary.rq` — concept header metadata (label, aliases, definition, type)
- `ui-source-cards-for-concept.rq` — source cards for a concept view
- `ui-source-detail.rq` — source detail page with extracted assertions
- `ui-home-clusters.rq` — top-level concept clusters for a home page
- `ui-neighborhood-edges.rq` — local edge list for graph rendering

## Role
These queries should become the stable interface between:
- the UI layer
- the Fuseki graph store
- the ontology-backed knowledge graph

## Usage pattern
Each query uses a `VALUES` clause near the top when a target concept or source is needed.
To reuse a query:
1. open it in Fuseki
2. change the `VALUES` target concept or source
3. run the query

This keeps the query library readable and educational rather than overly abstract or parameterized.
