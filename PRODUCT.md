# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary audience:** External curious non-specialist readers of all ages — including young patients as well as newly diagnosed adults, parents, family members, and caregivers — using Celiac Index as a public web guide to build genuine, research-backed understanding.
- **Maintainer:** The repository owner, who curates sources, compiles articles, maintains the ontology and extractions with LLM assistance, and reviews the knowledge base locally.

## Product Purpose

Celiac Index is a plain-language, research-backed educational guide to celiac disease. It helps non-specialists move from approachable orientation to deeper biomedical understanding: read clear prose first, explore connected topics and mechanisms second, and verify claims against published guidelines, reviews, and clinical studies whenever desired.

Success means a reader can quickly understand a topic in plain English, see how it connects to related conditions, tests, management practices, and emerging therapies, and follow provenance links to real publications without needing clinical or ontology expertise. Celiac Index is strictly educational — it is not medical advice, a patient portal, or a clinical decision-support system.

## Positioning

Celiac Index is a **wiki + graph hybrid** built around a narrative-first, concept-augmented experience. Unlike conventional health explainers that hide their evidence behind generic summaries — or formal biomedical knowledge graphs that overwhelm ordinary readers — Celiac Index keeps readable markdown articles at the center while anchoring them to a lightweight SKOS/RDF learning ontology, controlled relationships, and tiered evidence roles (`Background Reference`, `Reputable Medical Resource`, `Review`, `Guideline`, `Trial or Study`, `Internal Synthesis`) that trace claims back to published literature.

## Operating Context

- **Public web guide (`web/`):** A Next.js web application offering a mobile-readable core experience (reading articles, searching, viewing topic context, and inspecting source cards) alongside desktop-enhanced reference and local neighborhood map views. It reads pre-compiled `graph/graph-data.json`, `wiki/*.md`, and `app/page-concept-map.json` directly with no runtime database dependency.
- **Maintainer authoring pipeline:** Question-driven and triage-first opportunistic ingest (`raw/` source files -> `wiki/` markdown articles + `extractions/` RDF/Turtle assertions -> `python scripts/merge_graph.py` -> `graph/merged.ttl` and `graph/graph-data.json`), operated with LLM tooling and Obsidian, with optional local Fuseki/SPARQL querying (`graph/queries/`).
- **Canonical reading paths:** Five guided paths orient readers across the knowledge base: *Understand Celiac Disease*, *Get Oriented After Diagnosis*, *Navigate Gluten Exposure*, *Track Complications and Recovery*, and *Explore Emerging Therapies*.

## Capabilities and Constraints

- **Core web routes (`web/`):**
  - `/` — Home, guided reading paths, subject areas, and recent research
  - `/pages/[slug]` — Plain-language articles (markdown, Obsidian-style wikilinks, tables, Mermaid diagrams) with topic and source sidebars
  - `/concepts/[slug]` — Topic overview, aliases, linked articles, relationships, and local neighborhood view
  - `/sources/[id]` — Publication details, source type, DOI/external links, related articles, and extracted relationships
  - `/follow-up` — Post-diagnosis follow-up orientation checklist
  - `/research` — Active research hub organizing synoptic items of study by perspective and maturity stage (with matching visually differentiated "What researchers are exploring" bands on relevant guides)
  - `/ontology` — Columnar topic atlas
  - `/search` — Full-text search across articles, topics/aliases, and sources
- **Copyright and raw-source boundary:** Keep `raw/` PDFs strictly local-only for maintainer reference. Never publicly host or expose copyrighted PDF files through the web guide; public source views and citations must link only to DOIs, external identifiers, and bibliographic metadata.
- **Medical safety boundary:** Present the educational, non-medical-advice disclaimer as one clean global footer rather than repeating per-claim warnings. Avoid clinical prescriptions, drug rankings, treatment recommendations, or safety guarantees (for example, never imply a universally safe gluten threshold or present investigational therapies without clear therapy-status context).
- **Reader-facing vocabulary guardrails (`docs/WEB_STORY.md` and `CONTEXT.md`):**
  - Keep internal architecture terms out of reader-facing UI: use *Article / Guide* (not *Wiki Page*), *Topic* (not *Concept*), *Relationship / How it connects* (not *Graph Assertion*), *Research paper / Source* (not *Source Card*), *Source type* (not *Evidence Role*), *Reading path* (not *Learning Journey*), *Topic atlas* (not *Ontology Reference*), and *Reader / you* (not *Motivated Learner*).
  - Use American spelling (`celiac`) in authored prose and primary labels; retain UK variants (`coeliac`, `anaemia`) only as search aliases or redirects, while preserving original spellings inside cited source titles and quotations.
  - Preserve precise domain distinctions: *Cause* vs. *Trigger* vs. *Mechanism*; *Diagnosis* vs. *Management* (follow-up belongs under Management); *Persistent symptoms* vs. *Non-responsive celiac disease* vs. *Refractory celiac disease*; *Cross-contact* (canonical) vs. *cross-contamination* (search alias); and *Adjunctive therapy* with explicit status context.
  - Exclude internal maintainer files (`INDEX.md`, `ingest_queue.md`, `research_plan.md`, `skos-lexicon.md`) and personal `learning-trace/` notes from public navigation, statistics, and search.
  - Avoid repeating meta reading instructions on every page, and avoid global hairball graphs (default to prose, grouped relationship lists, and depth-limited local neighborhoods).
- **Open / deferred decisions:**
  - Formal evidence-strength scoring and contradiction surfacing across conflicting studies are intentionally deferred; assertion-level provenance is reserved for contested claims rather than applied by default.
  - Public deployment host/domain is not yet fixed (`NEXT_PUBLIC_BASE_PATH` is supported in `web/next.config.ts`).

## Brand Commitments

- **Canonical name:** **Celiac Index** everywhere. Retire the secondary `"Celiac Guide"` label currently used in the sidebar (`web/src/components/Layout.tsx`).
- **Voice & tone:** Credible yet non-clinical, welcoming to users of all ages (including young patients), plain, warm, jargon-light, and evidence-grounded — approachable for someone with superficial familiarity without oversimplifying the underlying science or feeling sterile.

## Evidence on Hand

- `wiki/` — 64 markdown files (excluding maintainer/planning files from public navigation), strongest on post-diagnosis management, follow-up, non-responsive and refractory celiac disease, oats, cross-contact and food environments, gluten thresholds, bone health and nutritional recovery, and emerging therapies.
- `extractions/` — 52 RDF/Turtle assertion and provenance files (`wiki-core.ttl`, page-level extractions, and paper extractions).
- `graph/graph-data.json` and `graph/merged.ttl` — merged graph bundle powering the web app and optional SPARQL queries (`graph/queries/`).
- `ontology/relation-vocabulary.ttl`, `ontology/domain-ontology.ttl`, `wiki/skos-lexicon.ttl`, and `app/page-concept-map.json` — controlled predicates, concept scheme/aliases, and page-to-concept mappings.
- `raw/` — 48 local source documents (maintainer-only reference; not publicly hosted).
- **Absences not to fabricate:** No user testimonials, clinician endorsements, medical review board claims, traffic/reader metrics, or universally validated gluten safety thresholds exist — future work must not invent them.

## Product Principles

1. **Narrative leads, structure augments** — Readable plain-English articles are the primary experience; topics, grouped relationships, and local maps clarify without competing with the prose.
2. **Progressive depth without silos** — Welcome readers with superficial familiarity first and let them drill into mechanisms, related topics, and published studies on demand instead of splitting into beginner vs. specialist tracks.
3. **Traceable, tiered evidence** — Surface what kind of source backs a claim (guideline, review, trial, reference) and link cleanly via DOIs/citations without reducing research to simplistic truth scores or hosting copyrighted PDFs.
4. **Plain reader language, strict domain accuracy** — Hide internal repository and ontology jargon from readers while maintaining accurate distinctions across causes, diagnostics, management, cross-contact, and investigational therapies.
5. **Educational clarity over clinical authority** — Maintain a single global non-medical boundary and never prescribe care, rank treatments, or guarantee dietary safety.
