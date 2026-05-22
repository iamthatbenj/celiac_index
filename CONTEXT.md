# Celiac Index

Celiac Index is an educational, evidence-aware knowledge explorer for celiac disease. It exists to help a non-specialist progressively build understanding while retaining access to deeper biomedical detail through concepts, graph assertions, and source provenance.

## Language

**Celiac Index**:
An educational knowledge explorer for celiac disease that combines readable explanations, ontology-backed concepts, graph assertions, and source provenance.
_Avoid_: Clinical decision-support system, medical advice app

**Knowledge Explorer**:
The web presentation and interaction model for Celiac Index, supporting approachable reading and deeper investigation through structured relationships and evidence trails.
_Avoid_: Web UI, research database, clinical tool, patient portal

**Mobile-readable Core Experience**:
A phone-friendly experience for reading wiki pages, searching, viewing concept context, and inspecting source cards, while dense graph exploration may remain desktop-enhanced.
_Avoid_: Full desktop parity, graph-first mobile experience, responsive layout only

**Focused Neighborhood View**:
A local, filtered, depth-limited graph visualization that helps a learner see nearby relationships without presenting the entire ontology.
_Avoid_: Hairball graph, global ontology map as default, graph-first navigation

**Relationship Group**:
A learner-facing category that groups exact graph predicates into broader areas such as Mechanism, Diagnosis, Management, Complications and Manifestations, Disease Boundaries, Therapeutics, and Evidence.
_Avoid_: Raw predicate list as primary display, hiding exact predicates entirely

**Medical Safety Boundary**:
A global statement that Celiac Index is educational and not medical advice or clinical decision support.
_Avoid_: Per-claim disclaimer, clinical warning system, treatment recommendation guardrail

**Primary Label**:
The canonical SKOS label used for a Concept in polished prose and user-facing concept display.
_Avoid_: Search alias, familiar term, variant spelling

**Search Alias**:
A non-canonical term, abbreviation, familiar phrase, or variant spelling that helps a learner find a Concept without replacing its Primary Label.
_Avoid_: Primary Label, canonical terminology

**Learning Question**:
A question that motivates ingestion, synthesis, extraction, or revision as the learner's understanding develops.
_Avoid_: Raw source, paper file, task ticket, isolated claim

**Opportunistic Source**:
An interesting paper, guideline, review, or other source encountered outside a structured Learning Question that may still enrich the knowledge base.
_Avoid_: Unmotivated claim dump, mandatory full synthesis

**Triage-first Opportunistic Ingest**:
An ingest approach where an Opportunistic Source is first captured with findable metadata, an Evidence Role, and a relevance note before deciding whether it deserves extraction, wiki synthesis, or graph assertions.
_Avoid_: Full extraction by default, raw PDF dumping without context

**Source Integration Level**:
The processing depth assigned to a source, such as Parked, Source Record, Claim Extraction, Wiki Synthesis, or Full Integration.
_Avoid_: Every source requires full integration

**Close-the-loop Ingest**:
An ingest workflow that ends by checking whether wiki prose, concepts, aliases, graph assertions, source records, page-concept mapping, search, navigation, and health checks need updates.
_Avoid_: Source processed in isolation, graph-only update, prose-only update without provenance review

**Staged Validation**:
A validation approach that keeps workflow hygiene, Turtle syntax validation, obvious consistency checks, and subjective modeling quality warning-only unless a future need for hard failures emerges.
_Avoid_: Hard-failing subjective ontology quality too early

**Learning Trace**:
A separate layer for personal questions, confusions, hypotheses, and topics to revisit as understanding develops.
_Avoid_: Canonical claim, polished reference prose, evidence source

**Motivated Learner**:
A non-specialist reader who wants plain-language orientation first and can then follow evidence trails into biomedical mechanisms, diagnostics, and research depth.
_Avoid_: Patient, clinician, researcher, general public

**Narrative-first, Concept-augmented Experience**:
A learning experience where readable wiki pages provide the main path and ontology concepts, graph assertions, and sources provide progressive-depth layers around the prose.
_Avoid_: Graph-first UI, ontology browser as primary interface

**Source-backed Claim**:
A specific assertion about celiac disease that can be explained in prose, represented in the graph when useful, and traced to one or more sources.
_Avoid_: Fact, note, unsupported assertion

**Source**:
A provenance-bearing record identified inside Celiac Index by a stable local `src:*` identifier.
_Avoid_: Raw file, DOI, PMID, title slug as canonical identity

**External Identifier**:
A non-local identifier for a Source, such as a DOI, PMID, or trial registration ID.
_Avoid_: Source identity, raw file path, URL

**Locator**:
A place where a Source can be accessed or found, such as a URL, raw file path, or local path.
_Avoid_: Source identity, DOI, PMID

**Source Card**:
A compact provenance display that explains why a source matters before presenting bibliographic completeness.
_Avoid_: Citation dump, raw file link only

**Source-level Provenance**:
A provenance model that links claims or graph neighborhoods to source records without separately identifying every individual assertion as its own evidence object.
_Avoid_: Claim reification by default, named graph requirement for every assertion

**Assertion-level Provenance**:
A provenance model that identifies the evidence for a specific assertion, especially when claims are contested, compared, or in conflict.
_Avoid_: Default provenance model for every background relationship

**Tiered Evidence**:
A source-quality model where baseline references, reputable medical resources, reviews, guidelines, trials, papers, and internal synthesis may all support learning but are interpreted according to their Evidence Role and strength.
_Avoid_: Flat source list, all sources are equal

**Evidence Role**:
A source label describing the kind of source and how it supports learning: Background Reference, Reputable Medical Resource, Review, Guideline, Trial or Study, or Internal Synthesis.
_Avoid_: Universal evidence score, strict source ranking, confidence score, claim truth marker, clinical actionability marker

**Evidence Assessment**:
A future evaluation of claim strength, confidence, agreement, or conflict that is separate from Evidence Role.
_Avoid_: Evidence Role, source type, automatic truth score

**Internal Synthesis**:
An Evidence Role for a source record derived from Celiac Index's own wiki synthesis rather than directly from an external source.
_Avoid_: Primary evidence, final evidence, independent authority

**Background Knowledge**:
Baseline explanatory material supported by broad reputable references and used for orientation rather than for resolving contested or high-stakes claims.
_Avoid_: Unsourced truth, primary evidence, definitive guidance

**Graph Assertion**:
A structured relationship between concepts that is important, reusable, and query-worthy enough to support navigation, comparison, provenance lookup, or concept-context display.
_Avoid_: Sentence dump, incidental mention, trivia triple

**Concept**:
A stable learning and navigation unit, such as a disease, mechanism, test, therapy, complication, molecule, process, or synthesis topic, that recurs enough to deserve an identifier and relationships.
_Avoid_: Any page, every noun phrase, OWL class by default

**Learning Ontology**:
A lightweight concept-and-relation scaffold optimized for education, navigation, source traceability, and queryability, while leaving room for later reasoning where it becomes useful.
_Avoid_: Formal biomedical ontology completeness, reasoning engine as primary goal

**Educational Reasoning**:
Inference or analysis that helps trace mechanisms, browse taxonomies, compare evidence, or check consistency without making clinical decisions.
_Avoid_: Diagnostic reasoning, treatment selection, clinical decision-making

**Wiki Page**:
A polished explanatory article for a topic that needs sustained explanation, multiple Source-backed Claims, and a role in a Learning Journey or important drill-down path.
_Avoid_: Note, source dump, one-claim page

**Page Concept Mapping**:
The association between a wiki page and the primary and secondary Concepts it explains or uses for drill-down navigation.
_Avoid_: Forced one-to-one page-concept identity

**Progressive Depth Ladder**:
A learning path that moves from plain-language orientation to structured concept relationships, evidence provenance, and advanced mechanistic or research detail.
_Avoid_: Beginner/intermediate/advanced audience labels, patient-facing vs specialist-only split

**Navigation Layer**:
The non-ontological organization of pages, Learning Journeys, sidebar links, and entry points that helps a Motivated Learner move through the knowledge base without implying biomedical relationships.
_Avoid_: Ontology, disease taxonomy, medical pathway

**Learning Journey**:
A guided path through related topics that helps a Motivated Learner know where to start and how to deepen understanding over time.
_Avoid_: Course, curriculum, onboarding funnel

**Cause**:
A factor involved in why celiac disease develops or why risk is increased.
_Avoid_: Trigger, pathogenesis, mechanism

**Trigger**:
An exposure or event that initiates a biological response.
_Avoid_: Cause, risk factor, full mechanism

**Pathogenesis**:
The disease-producing biological process that connects causes and triggers to celiac disease manifestations.
_Avoid_: Cause, diagnosis, management

**Mechanism**:
An approachable learning label for pathogenesis-related explanations.
_Avoid_: Cause as a synonym, diagnosis, management

**Diagnosis**:
The knowledge area for establishing whether celiac disease is present.
_Avoid_: Follow-up, monitoring, management

**Management**:
The knowledge area for living with and monitoring established celiac disease.
_Avoid_: Initial diagnosis, diagnostic workup

**Follow-up**:
A Management subtopic and practical view for understanding labs, diet adherence, symptom persistence, complications, and recovery over time.
_Avoid_: Separate top-level knowledge area, diagnosis

**Differential Diagnosis**:
A condition considered as an alternative explanation for symptoms, findings, or test results.
_Avoid_: Complication, manifestation, associated condition

**Manifestation**:
A way celiac disease presents or appears clinically or biologically.
_Avoid_: Differential diagnosis, complication, subtype

**Complication**:
A downstream condition or harm that can arise from celiac disease or its consequences.
_Avoid_: Manifestation, differential diagnosis, associated condition

**Associated Condition**:
A condition linked with celiac disease without being simply a manifestation, complication, subtype, or differential diagnosis.
_Avoid_: Complication, manifestation, subtype

**Subtype**:
A narrower kind within a broader disease or category.
_Avoid_: Associated condition, manifestation, differential diagnosis

**Gluten-related Disorders**:
A broad navigation category for conditions and manifestations near celiac disease, including mimics, adjacent disorders, and partial overlaps.
_Avoid_: Strict disease class, single relationship type

**Persistent Symptoms**:
An approachable umbrella for ongoing symptoms after beginning a gluten-free diet.
_Avoid_: Refractory celiac disease, failed treatment

**Non-responsive Celiac Disease**:
A formal evaluation category for celiac disease that does not improve as expected after a gluten-free diet.
_Avoid_: Persistent symptoms as a casual synonym, refractory celiac disease

**Refractory Celiac Disease**:
A narrower diagnosis for celiac disease that persists despite a strict gluten-free diet after other causes of symptoms or villous atrophy have been excluded.
_Avoid_: Persistent symptoms, ordinary gluten exposure, non-responsive celiac disease as a synonym

**Gluten-free Diet**:
The foundational management strategy for celiac disease that reduces gluten exposure while creating nutritional, practical, social, and monitoring considerations.
_Avoid_: Simple avoid-gluten rule, cure, binary diet status

**Gluten Exposure**:
The broad concept of gluten intake or contact relevant to symptoms, mucosal injury, diet adherence, or risk management.
_Avoid_: Cross-contact, cross-contamination as synonyms

**Cross-contact**:
Unintended gluten transfer in a food environment, with cross-contamination retained as a familiar search and access term.
_Avoid_: Cross-contamination as canonical term, any gluten exposure

**Gluten Threshold**:
The practical concept of gluten amounts relevant to risk, symptoms, or mucosal injury without implying a universally safe dose.
_Avoid_: Safe gluten threshold, gluten tolerance

**Gluten Dose Response**:
Evidence about how different amounts of gluten relate to symptoms, serology, mucosal injury, or other outcomes.
_Avoid_: Universal safe dose, tolerance guarantee

**Oats**:
A special-case food topic whose compatibility with celiac disease depends on purity, cross-contact risk, avenin response, and local guidance.
_Avoid_: Simply safe, simply unsafe, wheat/barley/rye gluten

**Adjunctive Therapy**:
A therapy studied or used as a complement to the gluten-free diet rather than as a replacement for it.
_Avoid_: Alternative to gluten-free diet, cure, approved treatment by default

**Therapy Status**:
The maturity or availability context for a therapy, such as investigational, approved, withdrawn, failed, or evidence-limited.
_Avoid_: Implicit availability, mechanism as recommendation

**Understand Celiac Disease**:
A Learning Journey for orienting around disease basics, causes, mechanisms, and immune response.
_Avoid_: Basic course, patient education module

**Get Oriented After Diagnosis**:
A Learning Journey for understanding diagnosis, management, follow-up, and the gluten-free diet after celiac disease is identified.
_Avoid_: Treatment plan, medical care pathway

**Navigate Gluten Exposure**:
A Learning Journey for understanding cross-contamination, gluten thresholds, oats, and persistent symptoms.
_Avoid_: Dietary prescription, safety guarantee

**Track Complications and Recovery**:
A Learning Journey for understanding malabsorption, nutrient deficiencies, bone health, and follow-up monitoring.
_Avoid_: Monitoring protocol, clinical workflow

**Explore Emerging Therapies**:
A Learning Journey for understanding glutenases, barrier therapies, immune targets, and trial evidence.
_Avoid_: Drug recommendation, treatment ranking

## Relationships

- **Celiac Index** is presented through a **Knowledge Explorer** focused on celiac disease.
- The **Knowledge Explorer** supports a **Mobile-readable Core Experience**.
- Graph visualization in the **Knowledge Explorer** should be a **Focused Neighborhood View** subordinate to prose and tables.
- **Relationship Groups** should present broad learner-facing categories while preserving exact predicates underneath.
- **Celiac Index** maintains a **Medical Safety Boundary** through a global educational-use statement rather than repeated claim-level warnings.
- A **Learning Question** is the primary ingest unit for growing **Celiac Index**.
- An **Opportunistic Source** is a secondary ingest path for interesting material encountered outside a structured question-answer flow.
- Raw sources, extractions, wiki updates, and **Graph Assertions** are downstream artifacts of **Learning Questions** or **Opportunistic Sources**.
- A **Learning Trace** is separate from **Source-backed Claims** and polished wiki explanations.
- A **Learning Trace** can inform future wiki improvements but does not itself justify a **Source-backed Claim**.
- A **Learning Trace** remains outside the **Knowledge Explorer** MVP and may later surface as clearly labeled open questions or learning notes.
- Exploratory **Learning Questions** live in the **Learning Trace**.
- **Learning Questions** that require source acquisition or synthesis work may be promoted into an ingest queue.
- Ingest generally starts by checking existing wiki, concepts, and graph context before acquiring or processing more sources.
- **Opportunistic Sources** may be ingested directly when they are clearly relevant, but should still be connected back to existing pages, concepts, or open questions.
- **Triage-first Opportunistic Ingest** prevents interesting sources from becoming uncontextualized raw files.
- Triage metadata for **Opportunistic Sources** belongs in the ingest queue until it becomes large enough to split.
- Source triage should include title, locator, **Evidence Role**, relevance note, related **Concepts** or pages, and intended action.
- **Source Integration Levels** are Parked, Source Record, Claim Extraction, Wiki Synthesis, and Full Integration.
- Not every source deserves Full Integration.
- **Source Integration Level** stays in the ingest queue during triage and may later be encoded on formal source records for Source Card display.
- **Close-the-loop Ingest** requires considering each downstream artifact after promoted ingestion, even when not every artifact changes.
- **Staged Validation** should prioritize workflow hygiene and obvious consistency before subjective learning-quality audits.
- A **Knowledge Explorer** supports progressive understanding from non-specialist explanation to challenging biomedical depth.
- A **Motivated Learner** is the primary reader of **Celiac Index**.
- **Celiac Index** uses a **Narrative-first, Concept-augmented Experience**.
- A **Source-backed Claim** is the canonical knowledge unit in **Celiac Index**.
- Wiki pages organize **Source-backed Claims** for learning; concepts organize them for navigation; sources justify them.
- **Source-backed Claims** are interpreted through **Tiered Evidence**.
- **Tiered Evidence** is expressed through **Evidence Roles** rather than a universal linear evidence score.
- **Evidence Role** may be encoded as a simple literal on source records until querying or validation needs a more formal representation.
- Existing source records may be re-ingested when rules or procedures change enough that patching metadata would be less coherent than reprocessing the current corpus.
- New or touched source records should include **Evidence Role** even before the deferred corpus re-ingest pass.
- Missing **Evidence Roles** in existing source records may remain unresolved until the corpus re-ingest pass before deeper Source Card work.
- **Evidence Assessment** is deferred until contested claims, contradictions, or evidence comparisons require it.
- **Evidence Role** should not be overloaded to mean **Evidence Assessment**.
- **Internal Synthesis** may support broad backbone **Graph Assertions** and navigation relationships.
- Contested, specific, clinical, or mechanistic-detail **Source-backed Claims** should point to stronger external sources when available.
- **Evidence Role** should appear on **Source Cards** in the **Knowledge Explorer**.
- A **Source** uses a local `src:*` identifier as its canonical identity; DOI, PMID, and trial IDs are **External Identifiers**; URLs and raw file paths are **Locators**.
- A **Source** may have multiple **External Identifiers** and multiple **Locators**.
- Source records use `dcterms:identifier` for **External Identifiers** and `dcterms:source` for **Locators** until those predicates become insufficient.
- Duplicate **Sources** are detected first by **External Identifier**, then by normalized title and year, then by manual review.
- When duplicate source records are merged, the already integrated `src:*` identifier remains canonical.
- Raw filenames are **Locators**, not **Source** identities, and should generally remain as acquired unless confusing or duplicated.
- Extraction filenames should match the local part of the canonical `src:*` identifier where practical.
- **Sources** include external sources and selected internal synthesis records.
- Not every **Wiki Page** is a **Source** by default; internal synthesis **Sources** are reserved for broad backbone assertions or transitional graph scaffolding.
- **Source** identifiers should use a source-type prefix plus human-readable slug, such as `src:paper-{title-slug}`, `src:guideline-{title-slug}`, or `src:wiki-{page-slug}`.
- **Source** identifiers freeze once referenced by graph assertions, wiki links, or source pages; corrected titles belong in metadata rather than ID changes.
- A **Source Card** should prioritize title, year, **Evidence Role**, relevance summary, and links to assertions, concepts, or raw files.
- **Celiac Index** uses **Source-level Provenance** by default.
- **Assertion-level Provenance** is reserved for contested claims, evidence comparison, or source conflict.
- Each **Concept** should have a **Primary Label** for canonical display and may have **Search Aliases** for flexible lookup.
- **Search Aliases** should make familiar terms accessible without weakening canonical terminology.
- Search should prioritize exact **Primary Label** matches, then **Search Alias** matches, page title matches, concept definition matches, and full-text prose matches.
- Celiac Index uses American spelling in authored prose and **Primary Labels**, while preserving source-original spellings in source titles or quotations.
- UK spellings may appear as **Search Aliases** when useful, but coeliac spellings should not appear in authored tracked content.
- **Background Knowledge** can support orientation without requiring **Celiac Index** to recompile every common background claim from primary literature.
- **Background Knowledge** may appear freely in prose and should be graphed only when it anchors important concepts or navigation.
- A **Graph Assertion** represents a **Source-backed Claim** only when that relationship is important, reusable, and query-worthy.
- A new graph predicate is created only when the relationship is reusable, query-worthy, expected to appear in multiple **Graph Assertions**, and using an existing broad predicate would mislead the learner.
- Prose carries explanatory nuance; **Graph Assertions** carry stable relationships for exploration.
- A **Concept** is created when a term recurs or is expected to recur, has a stable label and clear boundary, and is useful for **Graph Assertions**, querying, or navigation.
- A **Concept** may have zero, one, or multiple wiki pages.
- A wiki page may explain zero, one, or multiple **Concepts**.
- **Graph Assertions** connect **Concepts**.
- A **Learning Ontology** organizes **Concepts** and **Graph Assertions** without requiring formal biomedical ontology completeness.
- Reasoning may be added to a **Learning Ontology** where it supports **Educational Reasoning**.
- **Educational Reasoning** excludes clinical decision-making.
- A **Wiki Page** is created when a topic needs sustained explanation, has or is expected to have multiple **Source-backed Claims**, and supports a **Learning Journey** or important drill-down path.
- Otherwise, new material should improve an existing **Wiki Page**.
- **Page Concept Mapping** gives a page one primary **Concept** for its main learning purpose and zero or more secondary **Concepts** for drill-down paths.
- Section-level concept mapping may be introduced when a synthesis page becomes too dense for page-level **Page Concept Mapping**.
- **Celiac Index** uses a **Progressive Depth Ladder** to let a **Motivated Learner** move from orientation to deeper evidence and mechanisms.
- The **Navigation Layer** organizes the **Knowledge Explorer** without implying biomedical relationships.
- A **Learning Journey** organizes pages and concepts into a guided path through the **Progressive Depth Ladder**.
- **Understand Celiac Disease**, **Get Oriented After Diagnosis**, **Navigate Gluten Exposure**, **Track Complications and Recovery**, and **Explore Emerging Therapies** are canonical **Learning Journeys**.
- **Learning Journeys** are educational paths, not medical care pathways.
- **Learning Journeys** belong to the navigation layer unless they later become stable and query-worthy enough to model as **Concepts**.
- **Cause**, **Trigger**, **Pathogenesis**, and **Mechanism** are distinct concepts.
- **Mechanism** is the approachable label for pathogenesis-related explanations.
- **Diagnosis** and **Management** are separate knowledge areas.
- **Gluten-free Diet** is foundational to **Management**.
- Follow-up testing belongs primarily to **Management**, even when it uses diagnostic tools such as serology or biopsy.
- **Follow-up** is a **Management** subtopic and practical view, not a separate top-level knowledge area.
- **Differential Diagnosis**, **Manifestation**, **Complication**, **Associated Condition**, and **Subtype** are distinct boundary relationships.
- Related disorders should not be collapsed into one undifferentiated relationship when a clearer boundary relationship applies.
- **Gluten-related Disorders** is a navigation category, not a strict disease class.
- **Persistent Symptoms** is an approachable umbrella that may lead into evaluation for **Non-responsive Celiac Disease**.
- **Refractory Celiac Disease** is narrower than **Non-responsive Celiac Disease** and should not be used casually.
- **Cross-contact** is a narrower form of **Gluten Exposure**.
- Cross-contamination is a common and familiar term that should remain accessible through search, aliases, and labels, but should not be the canonical term for **Cross-contact**.
- **Gluten Dose Response** informs **Gluten Threshold** discussions.
- **Gluten Threshold** should not imply a universally safe dose.
- **Oats** are not wheat, barley, or rye gluten, but they require special handling in celiac disease discussions.
- **Adjunctive Therapies** complement the **Gluten-free Diet** unless stronger evidence explicitly establishes replacement use.
- **Therapy Status** may remain in prose and source cards initially, but should become explicit if emerging therapies become a major browsing axis.
- An **Adjunctive Therapy** should not be presented without enough **Therapy Status** context to avoid implying availability or recommendation.

## Example dialogue

> **Dev:** "Should **Learning Journeys** be graph concepts?"
> **Domain expert:** "Not by default — they belong to the navigation layer unless they later become stable and query-worthy enough to model as **Concepts**."

## Flagged ambiguities

- "knowledge base" could mean a private notebook, public reference, ontology dataset, or clinical tool — resolved: the canonical term is **Celiac Index**, a **Knowledge Explorer** for education and evidence-aware exploration.
