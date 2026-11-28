# Celiac Index Web App

Next.js frontend for Celiac Index — a plain-language, research-backed guide to celiac disease.

## How it works
- **Zero runtime database required:** reads `../graph/graph-data.json` (generated alongside `graph/merged.ttl` by `python scripts/merge_graph.py`), `../wiki/*.md`, and `../app/page-concept-map.json` directly.
- Renders markdown articles with Obsidian-style `[[wikilinks]]`, heading/glossary anchors, GFM tables, Mermaid diagrams, and clickable `View source` links for cited `raw/` PDFs.
- Provides full-text search across articles, topics (including aliases), and research papers.
- Includes responsive desktop and mobile navigation, clickable topic/source relationships, local SVG neighborhood maps, a follow-up checklist, a columnar topic atlas, and light/dark themes.

## Routes
- `/` — home, guided reading paths, subject areas, and recent research
- `/pages/[slug]` — readable article with topic/source sidebar
- `/concepts/[slug]` — topic overview, linked articles, and relationships
- `/sources/[id]` — research paper details, DOI link, related articles, and extracted relationships
- `/follow-up` — post-diagnosis follow-up checklist
- `/ontology` — columnar topic atlas
- `/search` — full-text search

## Local development
From the repository root:

```bash
python3 scripts/merge_graph.py
cd web
npm install
npm run dev
```

## Production build

```bash
cd web
npm run lint
npm run build
npm run start
```
