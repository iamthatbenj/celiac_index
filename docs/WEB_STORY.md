# Web Story

Celiac Index helps a curious reader with only superficial familiarity build real, research-backed understanding of celiac disease — read first, explore connections second, and verify with published studies whenever desired.

## Product framing

Celiac Index is an educational, research-backed guide to celiac disease. It is not medical advice, a patient portal, or a clinical decision-support tool.

The reading flow is **narrative-first and concept-augmented**:

1. **Start simple** — readable articles introduce each topic in plain English before diving into biomedical detail.
2. **Go deeper** — sidebars, topic pages, and local relationship maps let interested readers follow mechanisms, tests, and complications.
3. **Check the evidence** — source links and publication cards trace claims back to clinical guidelines, reviews, and trials.

## Internal vocabulary vs. reader-facing copy

> **Important guardrail:** Keep internal architecture terms from `CONTEXT.md` out of reader-facing UI copy.

| Internal term (`CONTEXT.md`) | Reader-facing label in the web UI |
|---|---|
| Knowledge Explorer | Celiac Index / Celiac Guide |
| Motivated Learner | Reader / you |
| Wiki Page | Article / Guide |
| Concept | Topic / Key topic |
| Graph Assertion | Relationship / How it connects |
| Source / Source Card | Research paper / Source |
| Evidence Role | Source type (e.g., Review, Guideline, Trial or Study) |
| Learning Journey | Reading path |
| Ontology Reference | Topic atlas |

### Copy rules

- Lead with plain, warm, jargon-light prose aimed at someone with superficial familiarity with celiac disease.
- Never repeat meta instructions on every page (e.g., *"How to read this page: use the right sidebar..."*). Let clean layout and labels do the guiding.
- Exclude internal planning/maintainer files (`INDEX.md`, `ingest_queue.md`, `research_plan.md`, `skos-lexicon.md`) from public navigation, stats, and search.
- Avoid clinical-action language such as treatment prescriptions, drug rankings, or safety guarantees.
- Keep the medical safety boundary as a clean global footer rather than claim-level warnings.

## Page roles

- **Home page**: welcomes newcomers, offers guided reading paths, browsable subject areas, and recent research.
- **Article page (`/pages/[slug]`)**: primary readable explanation with a real article title, linked sources, and a non-intrusive sidebar of connected topics and papers.
- **Topic page (`/concepts/[slug]`)**: collects definition, plain-English article links, subtopics, and relationships around one concept.
- **Source page (`/sources/[id]`)**: displays publication details, DOI link, source type, related plain-English articles, and extracted relationships.
- **Follow-up checklist (`/follow-up`)**: practical orientation to what is commonly monitored after diagnosis.
- **Topic atlas (`/ontology`)**: columnar reference browser for exploring the full topic hierarchy.
- **Active research hub (`/research`)**: synoptic dossiers aggregating active studies by perspective (Diagnosis, Diet & Exposure, Drug Candidates, Complications & Recovery, Biology & Mechanism) and maturity stage.
- **Per-article research band**: visually differentiated *"What researchers are exploring"* section embedded below established guide prose on relevant pages so readers never confuse experimental work with standard care today.

## Data flow for newly ingested sources and research dossiers

Running `python scripts/merge_graph.py` updates both `graph/merged.ttl` (for SPARQL/Fuseki) and `graph/graph-data.json` (used directly by the Next.js app with no runtime database dependency). It folds both paper extractions (`extractions/*.ttl`) and concept-level assertions from synoptic research dossiers (`research/*.json`) into the graph while keeping research dossier citations as lightweight display-only bibliography.

- search results and recent research on the home page
- source cards and source detail pages with its source type (`cel:evidenceRole`) and DOI link
- clickable `View source` links wherever its `raw/<filename>` is cited in wiki `Source Basis` sections
- paper-prioritized topic sidebars and relationship lists
