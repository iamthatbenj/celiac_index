# Edge Audit Notes

## Goal

Reduce low-value graph edges that inflate concept views without improving educational structure.

## Heuristics Applied

- Remove symmetric `cel:associatedWith` pairs when one direction is enough.
- Remove broad disease-level associations already implied by stronger relations or SKOS structure.
- Replace weak `cel:associatedWith` with stronger predicates when the paper clearly supports them.
- Avoid using graph edges to mean only “mentioned together in follow-up/workup”.

## Changes Made

### Replaced with stronger predicates
- `non-responsive-celiac -> associatedWith -> gluten-free-diet` → `treatedBy`
- `non-responsive-celiac -> associatedWith -> ttg-iga` → `monitoredBy`
- `non-responsive-celiac -> associatedWith -> endoscopy-biopsy` → `diagnosedBy`
- `refractory-celiac -> associatedWith -> intraepithelial-lymphocytes` → `diagnosedBy`
- `gluten-free-diet -> associatedWith -> malabsorption` → `attenuates`
- `gluten-free-diet -> associatedWith -> iron-deficiency-anaemia` → `attenuates`
- `gluten-free-diet -> associatedWith -> osteoporosis` → `attenuates`

### Removed as redundant / low-value
- reverse `gluten-free-diet <-> oats` duplication in paper extraction
- reverse `gluten-free-diet <-> cross-contamination` / `oats <-> cross-contamination` duplication
- `management associatedWith celiac-disease`
- `non-responsive-celiac associatedWith celiac-disease`
- `celiac-disease associatedWith glutenases`
- `latiglutenase associatedWith celiac-disease`
- `glutenases associatedWith celiac-disease`
- therapy-family membership edges like `an-pep associatedWith glutenases` where SKOS broader/narrower already encodes the structure
- `osteoporosis associatedWith small-intestine`
- `follow-up associatedWith celiac-disease`
- inverted monitoring edge `ttg-iga monitoredBy gluten-free-diet`
- `celiac-disease monitoredBy gluten-free-diet` when it duplicated treatment semantics rather than a true monitoring target

## Remaining Audit Targets

### Probably still acceptable but worth review later
- `cross-contamination associatedWith gluten-free-diet`
- `cross-contamination associatedWith oats`
- `cross-contamination associatedWith non-responsive-celiac`
- `oats associatedWith prolamins`
- `oats associatedWith intraepithelial-lymphocytes`
- `refractory-celiac associatedWith hla-dq2-dq8`
- `deamidation associatedWith hla-dq2-dq8` in `wiki-core.ttl` (could perhaps become `bindsTo` or be removed)

### Pattern to keep watching
- paper extractions that restate broad disease facts already captured in `wiki-core.ttl`
- inverse duplicates where only one directional clinical edge is useful in the UI
- vague paper edges added for navigational convenience rather than claim semantics

## 2026-11-28 Maintenance Pass
- Replaced all 33 remaining `cel:associatedWith` usages across 10 extraction files with stronger directional predicates (`cel:complicates`, `cel:predisposesTo`, `cel:hasDifferentialDiagnosis`, `cel:hasManifestation`, `cel:usesBiomarker`, `cel:hasSubtype`, `cel:targets`, `cel:triggers`, `cel:treatedBy`, `cel:causes`) or removed SKOS-redundant links.
- Corrected `kb:refractory-celiac cel:hasSubtype kb:intraepithelial-lymphocytes` to `cel:diagnosedBy` in `extractions/paper-advances-in-nonresponsive-and-refractory-celiac-disease.ttl`.
- Excluded `extractions/TEMPLATE-paper.ttl` from `scripts/merge_graph.py`.
