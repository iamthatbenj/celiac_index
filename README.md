# Celiac Index
<img width="1530" height="812" alt="image" src="https://github.com/user-attachments/assets/358c56f0-776d-462e-960b-15d746f4be24" />

A personal celiac disease knowledge base built as a **wiki + graph hybrid**.

It is designed to remain readable as an ordinary markdown wiki while also supporting:
- structured paper extraction
- ontology-backed concept mapping
- RDF / triple-store querying
- a web UI for browsing pages, concepts, and sources

> The wiki is the main explanatory layer. The graph adds structure, provenance, and queryability.

## Why this exists

This repo treats a medical topic as an LLM-maintained knowledge construct:
- source documents are collected in `raw/`
- readable articles are compiled into `wiki/`
- structured assertions are extracted into RDF/Turtle
- the graph is merged for querying and UI use
- new explorations feed back into the corpus

The goal is not just to store papers, but to build a browsable, educational map of the topic.

## Repository at a glance

```text
raw/         source PDFs and other inputs
wiki/        human-readable knowledge base
extractions/ structured RDF/Turtle assertions
ontology/    classes, predicates, and ontology scaffolding
graph/       merged graph exports and SPARQL queries
scripts/     helper scripts for extraction and graph merging
web/         Next.js UI
app/         page-to-concept mapping
```

Key supporting docs:
- `REPO_STRUCTURE.md`
- `WEB_UI_PLAN.md`
- `docs/INGEST_WORKFLOW.md`
- `docs/REINGEST_READINESS.md`
- `docs/REINGEST_BATCHES.md`
- `docs/CORPUS_REINGEST_SUMMARY.md`
- `docs/WEB_STORY.md`
- `graph/README.md`
- `scripts/README.md`

## Current content strengths

The corpus is currently strongest on:
- post-diagnosis management
- follow-up after diagnosis
- non-responsive and refractory celiac disease
- oats
- cross-contamination and food environments
- gluten thresholds / practical exposure
- bone health and nutritional recovery
- therapies beyond the gluten-free diet

## How the workflow works

1. **Add sources** to `raw/`
2. **Write or revise wiki pages** in `wiki/`
3. **Add structured extractions** in `extractions/`
4. **Merge the graph** into `graph/merged.ttl`
5. **Browse and query** in Obsidian, Fuseki, or the web UI

This keeps the repo usable both as:
- a readable wiki
- a structured graph-backed dataset

## Quickstart

### Python tooling

```bash
python -m pip install -r requirements.txt
```

### Rebuild the merged graph

```bash
python scripts/merge_graph.py
```

### Scaffold a new paper extraction

```bash
python scripts/new_paper_extraction.py "Paper Title" 2026 paper.pdf
```

That creates a new file in `extractions/` based on the paper template.

## Web UI

The `web/` app supports:
- wiki page rendering
- concept sidebars and assertion context
- source/provenance views
- ontology browsing
- search

### Run locally

```bash
cd web
npm install
npm run dev
```

### Production build

```bash
cd web
npm run build
npm run start
```

## Fuseki / SPARQL setup

The UI expects a Fuseki SPARQL endpoint.

Default:

```text
http://localhost:3030/celiac/query
```

Override it with `web/.env.local`:

```env
FUSEKI_QUERY_ENDPOINT=http://localhost:3030/celiac/query
```

Typical flow:
1. load `graph/merged.ttl` into a local Fuseki dataset
2. start the web app
3. browse pages while the UI queries concept/source context from Fuseki

Reusable queries live in:
- `graph/queries/`

Related docs:
- `graph/TEST_QUERY.md`
- `UI_QUERY_MAPPING.md`

## Important files

- `wiki/INDEX.md` — main wiki entry point
- `wiki/overview.md` — broad disease overview
- `wiki/management.md` — current management synthesis
- `wiki/ingest_queue.md` — prioritized literature roadmap
- `wiki/skos-lexicon.ttl` — concept scheme / lexical layer
- `ontology/relation-vocabulary.ttl` — controlled predicates
- `ontology/domain-ontology.ttl` — lightweight ontology scaffold
- `extractions/wiki-core.ttl` — backbone wiki extraction
- `graph/merged.ttl` — merged graph for loading/querying
- `app/page-concept-map.json` — page-to-concept mapping used by the UI

## Project conventions

- keep the wiki readable first
- keep predicate vocabulary small and controlled
- prefer stronger canonical predicates over ad hoc relation sprawl
- use provenance rather than predicate explosion
- prefer paper-backed evidence where available
- avoid redundant restatement when wiki-core already carries the broad claim
- use American spelling (`celiac`) in tracked repo content

## Suggested reading order

If you are new to the repo, start here:
1. `wiki/INDEX.md`
2. `wiki/overview.md`
3. `wiki/management.md`
4. `wiki/follow-up-after-diagnosis.md`
5. `wiki/gluten-thresholds.md`
6. `wiki/ingest_queue.md`

## What this repo is for

- personal knowledge organization
- educational topic exploration
- LLM-assisted synthesis over a bounded source set
- graph-backed browsing of a biomedical knowledge base

## What it is not

- a clinical decision support system
- a finished ontology product
- medical advice

## Status

This is an active working repository, not a polished release product.

The intended long-term shape is:
- readable wiki first
- structured graph underneath
- evidence-aware UI on top
