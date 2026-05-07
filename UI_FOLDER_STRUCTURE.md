# Proposed UI Folder Structure

## App Layer

```text
app/
  page-concept-map.json
  ui-plan-notes.md

web/
  package.json
  next.config.js
  src/
    app/
      page.tsx
      pages/[slug]/page.tsx
      concepts/[slug]/page.tsx
      sources/[id]/page.tsx
    components/
      Layout.tsx
      MarkdownPage.tsx
      ConceptSidebar.tsx
      AssertionList.tsx
      SourceCard.tsx
      MiniGraph.tsx
      SearchBar.tsx
    lib/
      pages.ts
      concepts.ts
      sources.ts
      sparql.ts
      search.ts
    styles/
```

## Graph Query Layer

```text
graph/
  queries/
    concept-assertions.rq
    concept-sources.rq
    therapy-sources.rq
    condition-complications.rq
    diagnostics-for-condition.rq
```

## Existing Repo Inputs

- `wiki/` — markdown content
- `ontology/` — relation vocabulary and ontology scaffold
- `extractions/` — provenance-bearing assertions
- `graph/merged.ttl` — merged graph export for Fuseki
```
