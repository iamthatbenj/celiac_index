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
python scripts/new_paper_extraction.py "Paper Title" 2024 source.pdf
```

This creates:
- `extractions/paper-paper-title.ttl`

## Recommended test loop
1. create or edit an extraction file
2. run `python scripts/merge_graph.py`
3. inspect `graph/merged.ttl`
4. repeat with another extraction file
