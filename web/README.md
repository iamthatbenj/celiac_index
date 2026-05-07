# Web UI Scaffold

This is a minimal Next.js scaffold for the hybrid wiki + graph explorer.

## What it already does
- renders wiki pages from `../wiki/`
- includes routes for pages, concepts, and sources
- uses `app/page-concept-map.json`
- provides placeholder panels for graph context and provenance

## What is wired now
- Fuseki/SPARQL execution for concept, page-context, source-card, and source-detail queries
- page/concept/source routes using the query layer
- wiki-link conversion from Obsidian-style `[[links]]` to web links
- heading anchors and glossary-term anchors for intra-page navigation
- basic markdown styling for tables, blockquotes, code blocks, and long-form reading

## What is not wired yet
- local graph visualization
- unified search index
- broader query coverage across every screen
- more advanced Obsidian feature support (callouts, embeds, backlinks rendering, etc.)
## Routes
- `/` — home
- `/pages/[slug]` — wiki page view
- `/concepts/[slug]` — concept view
- `/sources/[id]` — source detail view

## Start
From repo root:

```bash
cd web
cp .env.example .env.local
npm install
npm run dev
```

## Next steps
1. wire `src/lib/sparql.ts` to local Fuseki
2. wrap query files from `../graph/queries/`
3. feed results into sidebar/source/assertion components
4. add search and Cytoscape.js neighborhood rendering
