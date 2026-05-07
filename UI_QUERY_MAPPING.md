# UI Screen to Query Mapping

This file maps planned UI screens/components to the current SPARQL query pack.

## Design Goal

Keep the frontend simple by making each screen primarily a composition of:
- wiki content
- a small number of focused graph queries
- stable page-to-concept mapping from `app/page-concept-map.json`

---

## 1. Home / Map View

### Purpose
Orient the user in the overall knowledge base and expose major entry points.

### UI elements
- global search bar
- top-level concept clusters
- summary statistics
- recent/important sources

### Queries
#### Primary
- `graph/queries/ui-home-clusters.rq`
  - returns top-level concept clusters from the SKOS scheme

#### Secondary / later
- not yet implemented: recent sources query
- not yet implemented: graph stats query

### Other inputs
- `wiki/INDEX.md` for human-readable overview and counts

---

## 2. Page View

### Purpose
Read a wiki article and see its graph context.

### Inputs
- markdown page from `wiki/:slug.md`
- primary concept(s) from `app/page-concept-map.json`

### Main UI elements
- center pane: rendered markdown
- right sidebar: concept context, related sources, mini graph

### Queries
#### For right sidebar context
- `graph/queries/ui-page-context.rq`
  - use the page's primary concept in the `VALUES` clause
  - shows incoming/outgoing relation rows for sidebar rendering

#### For source cards in sidebar
- `graph/queries/ui-source-cards-for-concept.rq`
  - use same primary concept
  - renders source cards with title/date/identifier/description

#### For mini graph
- `graph/queries/ui-neighborhood-edges.rq`
  - use same primary concept
  - renders a small local graph visualization

### Optional enrichment
- `graph/queries/ui-concept-summary.rq`
  - useful when the page header should also show the graph concept's definition or aliases

---

## 3. Concept Detail View

### Purpose
Inspect a graph concept independently of any single page.

### Main UI elements
- concept header
- aliases/definition/type chips
- assertion list
- sources
- local graph neighborhood

### Queries
#### Header summary
- `graph/queries/ui-concept-summary.rq`

#### Assertion table / relation list
- `graph/queries/concept-assertions.rq`
  - good for readable educational layout
- or `graph/queries/ui-page-context.rq`
  - if you want direction-grouped incoming/outgoing rows

#### Source list
- `graph/queries/ui-source-cards-for-concept.rq`

#### Graph neighborhood
- `graph/queries/ui-neighborhood-edges.rq`

### Optional enrichment
- `graph/queries/concept-sources.rq`
  - useful if you want a compact source list without assertion detail

---

## 4. Source Detail View

### Purpose
Show provenance, metadata, and extracted graph assertions for a paper or source record.

### Main UI elements
- title / citation block
- identifiers (DOI, trial IDs)
- abstract/description
- extracted assertions
- linked concepts/pages

### Queries
#### Primary
- `graph/queries/ui-source-detail.rq`
  - returns metadata + extracted assertions in one query shape

#### Secondary
- `graph/queries/source-assertions.rq`
  - useful if you want just the assertion table and already have metadata elsewhere

### Other inputs
- `raw/` file path from the source metadata for a "view/download source" link

---

## 5. Therapy Explorer View

### Purpose
Support educational understanding of treatment candidates.

### Main UI elements
- therapy summary
- mechanism target list
- source papers
- linked candidate comparisons

### Queries
#### Therapy facts
- `graph/queries/therapy-sources.rq`

#### Therapy source cards
- `graph/queries/ui-source-cards-for-concept.rq`

#### Target-centered comparison
- `graph/queries/therapies-by-target.rq`
  - useful for showing therapies that converge on the same mechanism node

### Optional enrichment
- `graph/queries/ui-neighborhood-edges.rq`
  - to render a mini mechanism-treatment network

---

## 6. Condition Explorer View

### Purpose
Help a user understand a condition at a high level.

### Example
- coeliac disease
- refractory coeliac disease
- NCGS

### Main UI elements
- summary
- diagnostics panel
- complications panel
- related sources

### Queries
#### Diagnostics panel
- `graph/queries/diagnostics-for-condition.rq`

#### Complications panel
- `graph/queries/condition-complications.rq`

#### Broader relation context
- `graph/queries/concept-assertions.rq`
  or
- `graph/queries/ui-page-context.rq`

#### Sources
- `graph/queries/ui-source-cards-for-concept.rq`

---

## 7. Mechanism Explorer View

### Purpose
Support "get a grasp" understanding of disease mechanisms.

### Main UI elements
- selected node summary
- incoming/outgoing neighborhood
- linked therapies
- supporting sources

### Queries
#### Mechanism neighborhood table
- `graph/queries/mechanism-neighborhood.rq`

#### Graph rendering edges
- `graph/queries/ui-neighborhood-edges.rq`

#### Linked therapies
- `graph/queries/therapies-by-target.rq`

#### Source cards
- `graph/queries/ui-source-cards-for-concept.rq`

---

## 8. Educational Guided Exploration Panel

### Purpose
Help a user move through a topic without needing to know SPARQL or ontology structure.

### Example prompts
- What is this?
- What causes it?
- What does it affect?
- How is it diagnosed?
- What treatments relate to it?
- Which papers support this?

### Query mapping by prompt
- "What is this?" -> `ui-concept-summary.rq`
- "What is it connected to?" -> `concept-assertions.rq`
- "Which papers support this?" -> `ui-source-cards-for-concept.rq`
- "How is it diagnosed?" -> `diagnostics-for-condition.rq`
- "What complications are linked to it?" -> `condition-complications.rq`
- "Which therapies act nearby?" -> `therapies-by-target.rq`

---

## Query Use by Screen Summary

| Screen / Component | Primary Queries |
|---|---|
| Home / map | `ui-home-clusters.rq` |
| Page sidebar | `ui-page-context.rq`, `ui-source-cards-for-concept.rq`, `ui-neighborhood-edges.rq` |
| Concept detail | `ui-concept-summary.rq`, `concept-assertions.rq`, `ui-source-cards-for-concept.rq`, `ui-neighborhood-edges.rq` |
| Source detail | `ui-source-detail.rq` |
| Therapy explorer | `therapy-sources.rq`, `ui-source-cards-for-concept.rq`, `therapies-by-target.rq` |
| Condition explorer | `diagnostics-for-condition.rq`, `condition-complications.rq`, `ui-source-cards-for-concept.rq` |
| Mechanism explorer | `mechanism-neighborhood.rq`, `ui-neighborhood-edges.rq`, `therapies-by-target.rq` |
| Guided exploration prompts | `ui-concept-summary.rq`, `concept-assertions.rq`, `ui-source-cards-for-concept.rq`, etc. |

---

## Near-Term Gaps

Useful UI queries not yet implemented:
- recent sources
- search-oriented source lookup
- page backlinks via graph mapping
- graph statistics for dashboard widgets
- contradictions / multiple-source comparison

---

## Implementation Note

The frontend should avoid raw SPARQL complexity by wrapping each of these queries in named backend functions, e.g.:
- `getPageContext(conceptSlug)`
- `getConceptSummary(conceptSlug)`
- `getSourceDetail(sourceId)`
- `getTherapiesByTarget(conceptSlug)`

That keeps the UI code educational and product-oriented rather than ontology-heavy.
