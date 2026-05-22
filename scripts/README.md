# Scripts

## `merge_graph.py`
Merges the current graph inputs into `graph/merged.ttl`.

Run:

```bash
python scripts/merge_graph.py
```

## `new_paper_extraction.py`
Creates a new paper extraction scaffold from `extractions/TEMPLATE-paper.ttl`.

Run:

```bash
python scripts/new_paper_extraction.py "Paper Title" 2024 source.pdf --identifier doi:10.xxxx/example --evidence-role Review
```

This creates:
- `extractions/paper-paper-title.ttl`

The script derives `src:paper-paper-title`, keeps the raw PDF filename as a locator, supports a separate external identifier, adds `cel:evidenceRole`, registers the source as `cel:PaperExtraction` in `ontology/domain-ontology.ttl`, and refuses to overwrite existing files unless `--force` is passed. Use `--no-register-source` only when deliberately managing source typing by hand.

## `health_check.py`
Runs warning-only repository health checks for Turtle syntax, stale merged graph data, undeclared predicates, relation metadata, SKOS label/definition completeness, SKOS internal references, extraction filename/source-ID alignment, source type registration, domain ontology concept references, extraction concept references, page-concept map references, wiki links, web page routes, unmapped wiki pages, and broad `associatedWith` usage.

Install Python dependencies first:

```bash
python -m pip install -r requirements.txt
```

Run:

```bash
python scripts/health_check.py
```

## `check_terminology.py`
Runs a warning-only terminology health check over authored repository content.

Run:

```bash
python scripts/check_terminology.py
```

It flags non-canonical spellings while separating authored prose/display-label warnings from known legacy identifier warnings.

## Recommended test loop
1. create or edit an extraction file
2. run `python scripts/merge_graph.py`
3. inspect `graph/merged.ttl`
4. run `python scripts/health_check.py` after graph, ontology, or mapping changes
5. run `python scripts/check_terminology.py` when touching authored prose or labels
6. repeat with another extraction file
