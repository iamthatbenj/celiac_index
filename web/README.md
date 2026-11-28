# Celiac Index Web Explorer

Next.js web frontend for the hybrid wiki + graph explorer.

## What is wired now
- renders wiki pages from `../wiki/` with Obsidian-style `[[wikilinks]]`, heading/glossary anchors, GFM tables, and Mermaid diagrams
- page, concept, source, search, follow-up dashboard, and columnar ontology reference routes
- `app/page-concept-map.json` mapping across all learner-facing wiki pages
- Fuseki/SPARQL execution for concept summaries, grouped assertions, source cards, and local SVG neighborhood mini-graphs
- light/dark theme toggle

## Known limitations / next improvements
- **Fuseki runtime dependency:** graph panels fall back to empty/unavailable states if Fuseki is not running locally; pre-compiling `graph/merged.ttl` into a build-time JSON index would enable zero-dependency static hosting
- **Mobile navigation:** sidebar is currently hidden below `800px` without a mobile nav drawer
- **Full-text search:** `/search` currently inspects only the first paragraph of each wiki page
- **Clickable graph edges:** concept references inside `ConceptSidebar` and `AssertionList` are currently plain text rather than links

## Routes
- `/` — home & learning journeys
- `/pages/[slug]` — wiki page view
- `/concepts/[slug]` — concept view
- `/sources/[id]` — source detail view
- `/follow-up` — follow-up dashboard
- `/ontology` — columnar ontology browser
- `/search` — search across concepts, pages, and sources

## Start
From repo root:

```bash
cd web
cp .env.example .env.local
npm install
npm run dev
```
