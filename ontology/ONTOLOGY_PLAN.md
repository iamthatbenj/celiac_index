# Ontology Plan

This directory introduces a graph-oriented layer alongside the readable wiki.

## Design Goal

Keep `wiki/` as the human-readable explanatory layer while building a parallel RDF/TTL representation that can eventually be loaded into a triple store.

## Modeling Layers

### 1. Concepts
Stable domain entities and abstractions.

Examples:
- celiac disease
- gliadin
- HLA-DQ2/DQ8
- villous atrophy
- TTG IgA
- gluten-free diet

Primary representation:
- `skos:Concept`

### 2. Relations
Controlled predicates used to connect concepts.

Examples:
- `cel:triggers`
- `cel:predisposesTo`
- `cel:diagnosedBy`
- `cel:treatedBy`
- `cel:complicates`

Primary representation:
- `rdf:Property`

### 3. Claims
Concrete assertions made by the knowledge base.

Examples:
- gliadin triggers zonulin release
- HLA-DQ2 predisposes to celiac disease
- TTG IgA is used in diagnosis of celiac disease

Primary representation:
- RDF triples in extraction files
- optionally reified later if claim-level metadata becomes necessary

### 4. Evidence / Provenance
Where a claim came from and how trustworthy or direct it is.

Examples:
- source document
- wiki page compiled from source
- paper DOI / PMID
- evidence type: review / trial / guideline / background summary

Primary representation:
- `dcterms:*`
- later: `prov:*`

## File Roles

- `relation-vocabulary.ttl` — controlled predicates
- `domain-ontology.ttl` — classes, high-value entities, and structural constraints
- `../wiki/skos-lexicon.ttl` — concept scheme and lexical layer
- `../extractions/*.ttl` — source- or page-level assertions
- `shapes/` — future SHACL validation
- `../graph/` — merged exports for loading into a triple store

## Identifier Strategy

Use stable local IRIs under one namespace.

- concepts: `kb:*`
- relations/classes: `cel:*`
- source records: `src:*`
- extraction assertions: `ext:*`

Current namespaces:
- `kb:` concept identifiers
- `cel:` ontology vocabulary

## Scope Rules

### Model as a concept when
- it recurs across pages
- it organizes multiple claims
- it is likely to appear in future papers

### Model as a relation when
- it expresses a reusable semantic pattern across many concepts
- it will be queried repeatedly

### Model as a source-linked claim when
- it is specific, contingent, or likely to evolve with new evidence

## Initial Competency Questions

The graph should eventually answer questions like:
- What mechanisms connect gluten exposure to villous atrophy?
- Which concepts are used to diagnose celiac disease?
- Which complications arise downstream of malabsorption?
- Which therapies target the barrier vs adaptive immunity vs innate immunity?
- Which concepts belong to disease-boundary differentials rather than core celiac disease?

## Near-Term Workflow

1. Update wiki pages normally
2. Add or revise SKOS concepts when a term becomes stable
3. Encode reusable predicates in `relation-vocabulary.ttl`
4. Extract high-value claims into `extractions/*.ttl`
5. Periodically merge/export into `graph/`

## Assertion Selection Discipline

To keep the graph educational rather than noisy:
- avoid reasserting the same high-level wiki claim in multiple page-level wiki extractions
- prefer `wiki-core.ttl` for backbone overview facts and page-level files for added structure
- use `skos:broader`, `skos:narrower`, and `skos:related` for taxonomy/navigation rather than `cel:associatedWith`
- reserve repeated multi-source support mainly for papers, reviews, and guidelines where provenance density is genuinely useful
- treat "mentioned on the same page" as insufficient reason to add a triple

## Near-Term Priorities

1. stabilize relation vocabulary
2. pilot extraction from:
   - `mechanism`
   - `diagnosis`
   - `management`
   - `gluten-related-disorders`
3. add source/provenance pattern before ingesting research papers at scale

## Anti-Goals for Now

- heavy OWL reasoning
- premature class hierarchies for everything
- modeling every sentence in the wiki
- paper-by-paper reification before the basic predicate set is stable
