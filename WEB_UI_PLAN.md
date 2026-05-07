# Web UI Plan

## Purpose

Build a hybrid knowledge explorer that combines:
- the readable markdown wiki in `wiki/`
- the structured graph in Fuseki / `graph/merged.ttl`
- the source/provenance layer in `extractions/` and `raw/`

The goal is not just browsing content, but aiding understanding of a complex biomedical topic by allowing the user to move fluidly between:
- narrative explanation
- concept structure
- graph assertions
- evidence provenance

---

## Design Principles

1. **Wiki-first readability**
   - markdown pages remain central
   - prose is the main explanatory medium

2. **Graph as structural augmentation**
   - graph data clarifies relationships and evidence
   - it should not overwhelm the page experience

3. **Evidence-aware navigation**
   - every important graph fact should be traceable to a source record

4. **Concept-centric interaction**
   - pages, concepts, assertions, and sources should all be navigable, but concept identity is the main organizing spine

5. **Avoid graph hairballs**
   - default to cards, lists, and relation tables
   - use graph visualizations as focused views, not the only interface

---

## Primary User Goals

The UI should help answer questions like:
- What does this concept mean in plain language?
- What mechanisms or downstream effects is it connected to?
- Which sources support those links?
- Which therapies target this mechanism?
- How does this concept sit inside the larger disease construct?

---

## Core Domain Objects

### 1. Page
A readable markdown article in `wiki/`.

Examples:
- `glutenases`
- `diagnosis`
- `mechanism`

### 2. Concept
A graph concept, usually represented by a `kb:*` identifier.

Examples:
- `kb:glutenases`
- `kb:latiglutenase`
- `kb:hla-dq2-dq8`

### 3. Assertion
A graph statement linking concepts through predicates.

Examples:
- `latiglutenase -> hasComponent -> ep-b2`
- `coeliac-disease -> diagnosedBy -> serology`

### 4. Source
A provenance-bearing record, often corresponding to a paper, wiki extraction, or review.

Examples:
- `src:paper-glutenase-alv003-attenuates-gluten-induced-mucosal-injury`
- `src:wiki-mechanism`

---

## MVP Information Architecture

### A. Home / Map View
Purpose:
- orient the user in the knowledge base
- expose major topic clusters
- provide search and entry points

Contents:
- global search bar
- major topic clusters:
  - overview
  - mechanism
  - diagnosis
  - management
  - complications
  - therapeutics
- recently added sources
- quick stats:
  - number of wiki pages
  - number of concepts
  - number of source records
  - number of assertions

### B. Page View
Purpose:
- read the markdown article
- inspect its structural context

Layout:
- left sidebar: navigation / page tree / backlinks
- center pane: rendered markdown
- right sidebar:
  - primary concept(s)
  - key graph assertions
  - incoming/outgoing relations
  - supporting source cards

### C. Concept View
Purpose:
- inspect a concept independent of one page

Contents:
- concept label, aliases, definition
- linked wiki page(s)
- outgoing assertions
- incoming assertions
- related sources
- mini graph neighborhood

### D. Source View
Purpose:
- inspect provenance and evidence

Contents:
- title
- authors
- year
- DOI / PMID / trial IDs
- raw file link
- extracted assertions
- linked concepts
- related wiki pages

### E. Focused Graph View
Purpose:
- visualize local neighborhoods for understanding

Constraints:
- neighborhood-limited (depth 1 or 2)
- filtered by relation types
- synchronized with current page/concept

---

## MVP Feature Set

### Essential
- render wiki markdown pages
- navigate wikilinks
- look up concept graph context for current page
- show supporting source records for graph assertions
- unified search across pages, concepts, and sources

### Strongly Recommended in v1
- relation filter chips (`causes`, `targets`, `diagnosedBy`, etc.)
- incoming vs outgoing relation grouping
- source cards with DOI / year / type
- local graph neighborhood visualization

### Later
- contradiction surfacing
- evidence strength filtering
- timeline view
- source ingestion dashboard
- graph edit/review workflow

---

## Page-to-Concept Mapping

A clean UI depends on stable mapping between wiki pages and graph concepts.

### Rule
For most topic pages:
- page slug == concept slug

Examples:
- `wiki/glutenases.md` -> `kb:glutenases`
- `wiki/mechanism.md` -> `kb:pathogenesis` or page-level pseudo-concept if needed
- `wiki/diagnosis.md` -> `kb:diagnosis`

### Special Cases
Some pages are synthesis pages and may map to multiple concepts or one broad umbrella concept.

Examples:
- `gluten-related-disorders.md`
- `research.md`
- `INDEX.md`

### Deliverable
Create a machine-readable mapping file, e.g.:
- `app/page-concept-map.json`

---

## Backend Architecture

### Responsibilities
- serve wiki content
- provide page metadata
- proxy or query Fuseki
- unify page/concept/source lookup for frontend

### Suggested API surface
- `GET /api/pages`
- `GET /api/pages/:slug`
- `GET /api/concepts/:slug`
- `GET /api/concepts/:slug/assertions`
- `GET /api/sources/:id`
- `GET /api/search?q=`

### Data sources
- `wiki/` for markdown
- `graph/merged.ttl` via Fuseki/SPARQL
- `extractions/` and ontology files for source/concept metadata when needed

---

## Frontend Architecture

### Recommended stack
- **Next.js** for full-stack web app convenience
- markdown rendering for wiki pages
- **Cytoscape.js** for graph views
- local search index (MiniSearch / FlexSearch) for fast navigation

### Layout pattern
- top bar: global search
- left nav: page tree / clusters
- main pane: markdown or concept/source detail
- right pane: graph context and provenance

---

## Query Patterns Needed by the UI

The UI will repeatedly need these graph queries:

1. assertions involving a concept
2. sources supporting a concept assertion
3. all therapies targeting a mechanism node
4. all sources mentioning a therapy candidate
5. complications of a condition
6. diagnostics and biomarkers for a condition

These should become a reusable query library.

---

## Data/UX Risks

### 1. Page/concept mismatch
Some wiki pages are broader than a single concept.
Mitigation:
- explicit mapping layer
- permit primary + secondary concepts per page

### 2. Predicate overload in UI
Too many relation labels can confuse readers.
Mitigation:
- use grouped relation sections
- offer relation filter chips
- hide low-value fallback predicates by default

### 3. Hairball graphs
Mitigation:
- default to local neighborhoods only
- provide table/list as primary interaction

### 4. Provenance opacity
Mitigation:
- every displayed assertion should expose at least one source card

---

## Recommended Implementation Sequence

### Phase 1 — Structure
1. create `page-concept-map.json`
2. create query library for common UI use cases
3. choose app framework and scaffold it

### Phase 2 — Core Reading Experience
4. implement page rendering
5. implement concept sidebar for current page
6. implement source cards for assertions

### Phase 3 — Graph-Enhanced Navigation
7. implement concept detail view
8. implement source detail view
9. implement small graph neighborhood visualization

### Phase 4 — Search / Exploration
10. implement unified search
11. implement cluster/home page
12. implement filtered graph exploration

---

## MVP Success Criteria

The first version is successful if you can:
- open a wiki page
- see the primary concept it represents
- inspect graph assertions linked to that concept
- click through to the supporting source
- move from source back to related concepts/pages
- search across pages, concepts, and sources from one interface

---

## Immediate Next Deliverables

1. `app/page-concept-map.json`
2. `graph/queries/` with reusable SPARQL files
3. `UI_QUERY_MAPPING.md` to map screens to query calls
4. app scaffold plan (likely Next.js)
5. a minimal page + concept + source navigation prototype
