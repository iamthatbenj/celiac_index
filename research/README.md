# Research Dossiers (`research/`)

Each JSON file in this directory represents one **aggregated item of study** (a therapy class, diagnostic method, exposure question, or emerging clinical area) rather than a single paper.

## Design Goals

- **Synoptic for readers:** Combines multiple papers into one plain-English overview (`summary`, `whatsKnown`, `openQuestions`, and explicit maturity `stage`) so readers don't have to synthesize individual studies themselves.
- **Graph-connected without bibliographic RDF bloat:** `conceptSlug` and `graphAssertions` are merged automatically into `graph/merged.ttl` and `graph/graph-data.json` by `python3 scripts/merge_graph.py`. `citations` remain display-only bibliographic metadata (with optional `doi` and `sourceId` links) and are not turned into RDF nodes.
- **Ingest-ready:** Future automated or agent-assisted research sweeps can append citations and update `whatsKnown`, `stage`, and `lastReviewed` on an existing dossier without touching prose articles or Turtle files.

## Perspectives

Every item tags one or more perspectives matching the web UI:
- `diagnosis` — Diagnosis & Testing
- `diet` — Diet & Gluten Exposure
- `drug-candidates` — Drug Candidates
- `complications` — Complications & Recovery
- `mechanism` — Biology & Mechanism

## Stage Keys

- `early` — Preclinical / early lab / pilot
- `clinical-trials` — Active human clinical trials (Phase 1–3)
- `setback` — Did not meet late-stage trial goal / paused
- `emerging-tool` — Emerging clinical or consumer tool
- `active-evidence` — Active clinical/observational evidence synthesis
