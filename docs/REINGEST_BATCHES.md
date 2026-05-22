# Corpus Re-ingest Batches

This plan breaks the `raw/` corpus re-ingest into small validation-friendly batches. Each batch should end with `python scripts/merge_graph.py`, `python scripts/health_check.py`, `python scripts/check_terminology.py`, and `cd web && npx tsc --noEmit && npm run build` when web-visible data changed.

## Batch 1 — guideline and long-term maintenance backbone

Goal: strengthen diagnosis/management/follow-up consensus and long-term nutrition maintenance.

1. `raw/WJG-28-154.pdf` — *Current guidelines for the management of celiac disease: A systematic review with comparative analysis* — Evidence Role: Review
2. `raw/american_college_of_gastroenterology_guidelines.17.pdf` — *American College of Gastroenterology Guidelines Update: Diagnosis and Management of Celiac Disease* — Evidence Role: Guideline
3. `raw/medicina-55-00337.pdf` — *Micronutrients Dietary Supplementation Advices for Celiac Patients on Long-Term Gluten-Free Diet with Good Compliance: A Review* — Evidence Role: Review

Expected outputs: paper extractions, management/follow-up/diagnosis prose checks, source cards, concept sidebar support for diagnosis, gluten-free diet, non-responsive celiac disease, and micronutrient topics.

## Batch 2 — practice summaries and position guidance

Status: integrated.

Goal: add patient-facing/guideline-translation sources where they improve story clarity.

1. `raw/practice-guidelines-celiac-disease.pdf` — ACG guideline summary/translation — Evidence Role: Reputable Medical Resource
2. `raw/cjg21649.pdf` — Canadian Celiac Association oats position statement — Evidence Role: Guideline
3. `raw/bidmc-avoiding-cross-contact-with-gluten.pdf` — cross-contact practical guidance — Evidence Role: Reputable Medical Resource
4. `raw/bidmc-non-responsive-celiac-disease.pdf` — NRCD practical guidance — Evidence Role: Reputable Medical Resource

Outputs: source records, selected graph assertions, and source-basis updates for diagnosis, oats, cross-contact, and non-responsive celiac disease.

## Batch 3 — therapy landscape and trials refresh

Status: integrated for therapy-relevant sources; `0640433.pdf` was deferred to Batch 4 because it is a bone-health practical review rather than a therapy-landscape source.

Goal: reconcile emerging therapy concepts, status framing, and trial/source cards.

Integrated/audited sources: `cogas-41-124.pdf`, `PIIS001650851400242X.pdf`, `PIIS0016508517354744.pdf`, `PIIS095362052500038X.pdf`, and `1-s2.0-S2405457725031602-main.pdf`.

Outputs: new `New therapies in celiac disease` extraction, Evidence Role metadata added to older candidate extractions, stronger therapy source-basis notes, and replacement of several broad `associatedWith` assertions with stronger predicates for oats/cross-contact sources.

## Batch 4 — background, epidemiology, mechanisms, and remaining reviews

Status: integrated/triaged.

Goal: triage remaining unintegrated PDFs into parked/source-record/full-integration outcomes rather than forcing every file into graph assertions.

Integrated with selected graph assertions: follow-up review, bone-health guide, NRCD/RCD reviews, micronutrient reviews/studies, cross-contact handling review, oats review, and upcoming-therapy review.

Parked as source records/background: prognosis by age at diagnosis, additional clinical-trial landscape review, older RCD approach review, bone-density background review, commercial-oats letter, patient-perspectives study, gluten-threshold letter, osteoporosis-screening study, and older oats review.

Outputs: all raw PDFs now have source records or prior extractions, selected wiki Source Basis updates were added, and no new `associatedWith` backlog was introduced.
