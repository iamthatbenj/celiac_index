# Ingest Queue — Management / Next Steps Phase

This queue prioritizes papers that best support the current goal: building a strong construct for **what happens after diagnosis**, especially around follow-up, persistent symptoms, escalation pathways, adjuncts, practical diet management, and now **guideline-level care consolidation**.

## Priority Legend
- **P1** — ingest next
- **P2** — ingest soon after
- **P3** — valuable but lower immediate urgency

## Program Status Snapshot

### Completed thematic blocks
- **Sprint A** — persistent symptoms / follow-up / oats
- **Sprint B** — contamination / practical management update
- **Sprint C** — nutrient recovery / bone / follow-up quality
- **Sprint D** — therapy landscape refresh
- **Sprint E** — thresholds / exposure / food environment
- **Sprint F** — consolidation / complications / beyond-GFD management

### Corpus strengths now
- practical post-diagnosis management
- follow-up logic and persistent-symptom framing
- oats and cross-contamination
- nutrient recovery / bone health
- therapy landscape orientation
- threshold / exposure / real-world contamination framing
- early bone-health risk in newly diagnosed young adults
- beyond-GFD management framing
- stronger RCD treatment hierarchy

### Biggest remaining gaps
- **page-concept mapping cleanup** for unmapped wiki pages
- remaining **`associatedWith` predicate audit** where stronger semantics are clear
- two concept-only therapy wiki links (`nexvax2`, `kan-101`) that need either pages or redirected prose links
- legacy **iron-deficiency anemia identifier** migration decision
- tighter conversion of guideline recommendations into page-level management checklists
- better comparative framing of where different guidelines agree vs differ

### Recommended next reset
The corpus re-ingest / rule-alignment pass is complete and summarized in `docs/CORPUS_REINGEST_SUMMARY.md`.

The cleanest next block is **post-reingest cleanup and guideline synthesis**:
- complete or explicitly triage page-concept mappings for currently unmapped wiki pages
- continue replacing weak `cel:associatedWith` links with stronger directional predicates where semantics are clear
- decide whether to migrate legacy iron-deficiency anemia identifiers
- convert guideline and follow-up synthesis into clearer page-level management checklists
- rebuild `graph/merged.ttl` and run terminology/build checks after each cleanup slice

---

## Opportunistic Source Triage

Use this section for interesting sources encountered outside a structured Learning Question. Triage first; only extract or synthesize when the source is clearly worth promoting.

### Template
- **Title:** 
- **Locator:** DOI / URL / raw filename
- **Evidence Role:** Background Reference / Reputable Medical Resource / Review / Guideline / Trial or Study / Internal Synthesis
- **Why it matters:** 
- **Related concepts/pages:** 
- **Intended action:** Park / Extract / Synthesize / Reject / Revisit

---

## P1 — Ingest Next

### 1. `raw/WJG-28-154.pdf`
**Title:** *Current guidelines for the management of celiac disease: A systematic review with comparative analysis*  
**Why prioritize:** Best bridge from the current narrative-heavy corpus into a more explicit consensus map of what major guidelines recommend and where they diverge.  
**Primary topic cluster:** Guidelines / comparative management  
**Target wiki pages:**
- [[management]]
- [[follow-up-after-diagnosis]]
- [[diagnosis]]
- [[non-responsive-celiac]]
- [[refractory-celiac]]
**Likely graph concepts affected:**
- `kb:celiac-disease`
- `kb:gluten-free-diet`
- `kb:ttg-iga`
- `kb:non-responsive-celiac`
- `kb:refractory-celiac`
**Likely output:** paper extraction + stronger consensus-oriented management/follow-up synthesis

### 2. `raw/american_college_of_gastroenterology_guidelines.17.pdf`
**Title:** *American College of Gastroenterology Guidelines Update: Diagnosis and Management of Celiac Disease*  
**Why prioritize:** High-value primary guideline source covering diagnosis, follow-up, preventive care, gluten detection tools, and NRCD differential framing.  
**Primary topic cluster:** Guideline update / practical management  
**Target wiki pages:**
- [[management]]
- [[diagnosis]]
- [[follow-up-after-diagnosis]]
- [[non-responsive-celiac]]
- [[gluten-free-diet]]
**Likely graph concepts affected:**
- `kb:ttg-iga`
- `kb:gluten-challenge`
- `kb:gluten-free-diet`
- `kb:non-responsive-celiac`
- `kb:celiac-disease`
**Likely output:** paper extraction + stronger recommendation-level wording across core pages

### 3. `raw/medicina-55-00337.pdf`
**Title:** *Micronutrients Dietary Supplementation Advices for Celiac Patients on Long-Term Gluten-Free Diet with Good Compliance: A Review*  
**Why prioritize:** Good fit for the still-underdeveloped question of what stable long-term patients may still need nutritionally even when they seem adherent.  
**Primary topic cluster:** Long-term maintenance / supplementation  
**Target wiki pages:**
- [[management]]
- [[gluten-free-diet]]
- [[malabsorption]]
- [[iron-deficiency-anaemia]]
- [[osteoporosis-celiac]]
**Likely graph concepts affected:**
- `kb:vitamin-d`
- `kb:iron-deficiency-anaemia`
- `kb:malabsorption`
- `kb:gluten-free-diet`
- `kb:celiac-disease`
**Likely output:** paper extraction + more concrete maintenance-supplement guidance

---

## P2 — Ingest Soon After

### 4. `raw/cogas-41-124.pdf`
**Title:** *New therapies in celiac disease*  
**Why prioritize:** Compact therapy refresher if another quick therapy pass is useful after Sprint F.  
**Primary topic cluster:** Therapy landscape refresher

### 5. `raw/cjg21649.pdf`
**Title:** *Consumption of pure oats by individuals with celiac disease: A position statement by the Canadian Celiac Association*  
**Why prioritize:** Useful if the oats page needs explicit practical quantity / policy framing rather than just trial evidence.  
**Primary topic cluster:** Oats / position guidance

### 6. `raw/practice-guidelines-celiac-disease.pdf`
**Title:** *Diagnosis and Management of Celiac Disease: Guidelines From the American College of Gastroenterology*  
**Why prioritize:** Lower priority than the actual ACG guideline because it appears to be a practice-summary derivative, but may still be useful as a quick communication-format source.  
**Primary topic cluster:** Guideline summary / translation

---

## P3 — Valuable, But Lower Immediate Urgency

### 7. `raw/jcm-14-04848-v3.pdf` ✅ ingested
**Title:** *Micronutrient Deficiencies Associated with a Gluten-Free Diet in Patients with Celiac Disease and Non-Celiac Gluten or Wheat Sensitivity: A Systematic Review and Meta-Analysis*  
**Primary topic cluster:** Nutrient recovery / deficiencies

### 8. `raw/nutrients-15-01089.pdf` ✅ ingested
**Title:** *Osteoporosis and Celiac Disease: Updates and Hidden Pitfalls*  
**Primary topic cluster:** Bone health / long-term complications

### 9. `raw/ijerph-21-00124-v2.pdf` ✅ ingested
**Title:** *Celiac Disease: Risks of Cross-Contamination and Strategies for Gluten Removal in Food Environments*  
**Primary topic cluster:** Food environment / contamination risk

### 10. `raw/PIIS0016508524004165.pdf` ✅ ingested
**Title:** *How Future Pharmacologic Therapies for Celiac Disease Will Complement the Gluten-Free Diet*  
**Primary topic cluster:** Adjunctive therapies

### 11. `raw/PIIS0016508524001677.pdf` ✅ ingested
**Title:** *A Look Into the Future: Are We Ready for an Approved Therapy in Celiac Disease?*  
**Primary topic cluster:** Therapy landscape / approval readiness

### 12. `raw/1-s2.0-S1359644624002381-main.pdf` ✅ ingested
**Title:** *New developments in celiac disease treatments*  
**Primary topic cluster:** Emerging therapies

### 13. `raw/biomedicines-14-00029-v2.pdf` ✅ ingested
**Title:** *Rethinking Celiac Disease Management: Treatment Approaches Beyond the Gluten-Free Diet*  
**Primary topic cluster:** Broader post-GFD management / emerging treatment

### 14. `raw/ijms-24-12800.pdf` ✅ ingested
**Title:** *Old and New Adjunctive Therapies in Celiac Disease and Refractory Celiac Disease: A Review*  
**Primary topic cluster:** Adjunctive therapies + RCD overlap

### 15. `raw/nutrients-17-03530.pdf` ✅ ingested
**Title:** *High-Quality Nutritional and Medical Care in Celiac Disease Follow-Up*  
**Primary topic cluster:** Follow-up quality / multidisciplinary care

### 16. `raw/223_2021_Article_938.pdf` ✅ ingested
**Title:** *Newly Diagnosed Celiac Disease and Bone Health in Young Adults: A Systematic Literature Review*  
**Primary topic cluster:** Early post-diagnosis bone health

### 17. `raw/1-s2.0-S0002916523278806-main.pdf` ✅ ingested
**Title:** *A prospective, double-blind, placebo-controlled trial to establish a safe gluten threshold for patients with celiac disease*  
**Primary topic cluster:** Gluten threshold / tolerance

### 18. `raw/PIIS0016508526002647.pdf` ✅ ingested
**Title:** *A Randomized Double-Blind, Placebo-Controlled Dose-Response Study to Assess the Gluten Threshold Dose in Celiac Disease*  
**Primary topic cluster:** Modern gluten threshold evidence

---

## Suggested Immediate Sprint

### Sprint A ✅ completed
1. `1-s2.0-S0016508524003603-main.pdf`
2. `nutrients-15-02048.pdf`
3. `PIIS0016508517354744.pdf`

### Sprint B ✅ completed
4. `jcm-14-06934.pdf`
5. `PIIS095362052500038X.pdf`
6. `1-s2.0-S2405457725031602-main.pdf`

### Sprint C ✅ completed — recovery / deficiencies / bone
7. `raw/jcm-14-04848-v3.pdf` ✅ ingested
8. `raw/nutrients-15-01089.pdf` ✅ ingested
9. `raw/nutrients-17-03530.pdf` ✅ ingested

### Sprint D ✅ completed — therapy landscape refresh
10. `raw/PIIS0016508524004165.pdf` ✅ ingested
11. `raw/PIIS0016508524001677.pdf` ✅ ingested
12. `raw/1-s2.0-S1359644624002381-main.pdf` ✅ ingested

### Sprint E ✅ completed — thresholds / exposure / food environment
17. `raw/1-s2.0-S0002916523278806-main.pdf` ✅ ingested
18. `raw/PIIS0016508526002647.pdf` ✅ ingested
9. `raw/ijerph-21-00124-v2.pdf` ✅ ingested

### Sprint F ✅ completed — consolidation / complications / beyond-GFD management
1. `raw/223_2021_Article_938.pdf` ✅ ingested
2. `raw/biomedicines-14-00029-v2.pdf` ✅ ingested
3. `raw/ijms-24-12800.pdf` ✅ ingested

### Sprint G — guideline consolidation / long-term maintenance care
1. `raw/WJG-28-154.pdf`
2. `raw/american_college_of_gastroenterology_guidelines.17.pdf`
3. `raw/medicina-55-00337.pdf`

---

## Current Goal Reminder

This phase is optimized for **living with diagnosed celiac disease intelligently**, not for initial diagnosis.

Core questions driving ingestion:
- What should follow-up look like after diagnosis?
- What counts as normal recovery vs a warning sign?
- How should persistent symptoms be interpreted?
- What practical diet issues matter most (oats, contamination, thresholds)?
- What therapies beyond GFD may matter in the next few years?
- Which recommendations are most consistently supported across formal guidelines?

## Backlinks
[[research_plan]] | [[management]] | [[non-responsive-celiac]] | [[refractory-celiac]] | [[oats]] | [[research]]
