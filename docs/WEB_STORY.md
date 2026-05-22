# Web Story

The Celiac Index web view should tell a clear learning story: read first, deepen with concepts, then inspect sources.

## Product framing

Celiac Index is a **Knowledge Explorer** for education and evidence-aware exploration. It is not a clinical decision-support system, patient portal, or medical advice app.

The core experience is **narrative-first and concept-augmented**:

1. **Read** — wiki pages provide the approachable explanatory path.
2. **Deepen** — concept sidebars and concept pages expose nearby graph relationships.
3. **Verify** — source cards and source pages show provenance and Evidence Role.

## Page roles

- **Home page**: introduces the learning model, Learning Journeys, topic clusters, practical entry points, and recent sources.
- **Wiki page**: primary narrative surface for sustained explanation.
- **Concept page**: drill-down layer for a stable learning/navigation unit and its graph neighborhood.
- **Source page**: provenance layer for extracted assertions and source metadata.
- **Ontology page**: reference/debugging surface for the lightweight Learning Ontology.
- **Follow-up dashboard**: practical orientation view for post-diagnosis learning topics, not a care pathway.

## Copy rules

- Prefer project language from `CONTEXT.md`: Knowledge Explorer, Motivated Learner, Wiki Page, Concept, Graph Assertion, Source, Source Card, Evidence Role, Learning Journey.
- Avoid clinical-action language such as recommendations, instructions, treatment ranking, or safety guarantees.
- Present Learning Journeys as navigation paths, not care pathways.
- Present Evidence Role as source type/learning function, not confidence or truth.
- Keep the Medical Safety Boundary global rather than repeating claim-level disclaimers.

## Web integration expectations for newly ingested sources

A newly re-ingested paper should become visible through:

- a source record in search/recent sources
- Evidence Role on source cards and source pages
- linked concepts on source pages
- paper-prioritized concept sidebars when assertions connect to the current concept
- grouped assertions on concept/source pages

If a source does not appear in these places, check source ID alignment, `cel:PaperExtraction` typing, `cel:evidenceRole`, concept declarations, source links on assertions, and `graph/merged.ttl` freshness.
