# Test Query Sketch

## Goal
Find graph assertions about glutenase therapies together with their provenance.

## SPARQL
See `graph/test-query-01.rq`.

This query asks:
- which glutenase-related therapies appear in the graph
- what relations they participate in (`targets`, `degrades`, `attenuates`, `hasComponent`, `associatedWith`)
- what concept they point to
- which source record supports the assertion
- which DOI / identifier is attached to that source

## Why this is a good first test
It exercises all three layers at once:
- ontology vocabulary
- concept nodes
- provenance-bearing extraction assertions

## Expected examples
You should see rows corresponding to things like:
- `latiglutenase -> hasComponent -> ep-b2`
- `latiglutenase -> attenuates -> villous-atrophy`
- `kuma030 -> targets -> gliadin`
- each linked back to a paper or extraction source record

## Near-term follow-up queries
- all papers that mention a given therapy candidate
- all therapies targeting a given mechanism node
- all conditions diagnosed by a given method
- all complications linked to coeliac disease
