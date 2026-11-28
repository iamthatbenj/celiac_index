# Mechanism / Pathogenesis

> **In brief:** When someone with celiac disease eats gluten, tough protein fragments survive digestion, slip across the lining of the [[small-intestine|small intestine]], and get chemically altered by one of the body's own enzymes. That altered fragment looks like a threat to a genetically predisposed immune system — triggering a friendly-fire attack that flattens the intestine's nutrient-absorbing lining.

## The 30-Second Version (Plain English)

1. **Gluten resists digestion.** Unlike most food proteins, gluten proteins ([[prolamins]]) are packed with amino acids that human stomach enzymes struggle to chop up completely, leaving relatively large fragments intact.
2. **Fragments cross the gut lining.** Those leftover fragments pass into the tissue just beneath the intestinal wall, partly by loosening the microscopic seals ([[tight-junctions|tight junctions]]) between cells.
3. **A body enzyme accidentally supercharges them.** A local repair enzyme called **[[tissue-transglutaminase|tissue transglutaminase (tTG)]]** chemically tweaks the gluten fragments — making them stick much more tightly to the immune system's genetic "display racks" ([[hla-dq2-dq8|HLA-DQ2 or HLA-DQ8]]).
4. **The immune system attacks the gut wall.** Helper immune cells ([[cd4-t-cells|CD4+ T cells]]) sound an alarm, releasing inflammatory chemicals ([[cytokines-celiac|cytokines]]) and driving killer cells inside the gut lining to destroy the finger-like projections ([[villi]]) that absorb food.
5. **Flattened villi cause [[malabsorption]] — and blood antibodies appear.** As the absorptive surface shrinks, nutrients pass through unabsorbed. Meanwhile, the immune system also produces antibodies against the tTG enzyme itself — which is what the [[ttg-iga-test|TTG IgA blood test]] detects.

---

## Visual Overview of the Pathway

```mermaid
flowchart TD
    A[Dietary gluten ingestion] --> B[Prolamins: gliadin, hordein, secalin<br/>resist gut proteases]
    B --> C[Cross intestinal epithelial barrier<br/>zonulin / tight-junction pathway]
    C --> D[tTG / TG2 modifies gliadin peptides]
    D --> E[Deamidation: glutamine to glutamate<br/>much stronger HLA binding]
    D --> F[Transamidation: gliadin cross-links to tTG<br/>neoepitopes and anti-tTG antibodies]
    E --> G[HLA-DQ2 / HLA-DQ8 on APCs<br/>present modified peptides]
    F --> G
    G --> H[CD4+ T-cell activation via antigen presentation<br/>adaptive immune response]
    H --> I[Cytokine release: IFN-gamma, IL-18, IL-21, IL-6]
    I --> J[Villous atrophy plus crypt hyperplasia<br/>malabsorption]
```

## Going Deeper: Key Molecular Players

### Prolamins (Why Gluten Survives Digestion)
Gluten-containing grains carry storage proteins rich in **proline** (*prol-*) and **glutamine** (*-amin*). That chemical structure makes them **resistant to human digestive proteases**, so immunogenic fragments (such as the famous 33-mer peptide of wheat [[gliadin]]) reach the small intestine intact:

- Wheat: **[[gliadin]]** and glutenin
- Barley: **hordein**
- Rye: **secalin**
- Oats: **avenin** (structurally distinct and far less immunogenic for most patients; see [[oats]])

### Crossing the Barrier (Tight Junctions & Zonulin)
Intestinal lining cells ([[enterocytes]]) are normally sealed together by **[[tight-junctions|tight junctions]]**. Gluten exposure can increase **[[intestinal-permeability|intestinal permeability]]** — in part through **[[zonulin]]** signaling — allowing intact gluten peptides to cross into the underlying tissue layer (the lamina propria). This step is why barrier-modulating drugs like [[larazotide-acetate]] have been studied.

### Tissue Transglutaminase (tTG / TG2)
A ubiquitous tissue-repair enzyme that modifies [[gliadin]] in two crucial ways:

1. **[[deamidation|Deamidation]]:** Converts neutral glutamine residues into negatively charged glutamate. Because [[hla-dq2-dq8|HLA-DQ2/DQ8]] binding pockets prefer negative charges, this single chemical tweak dramatically increases binding stability.
2. **Transamidation:** Cross-links [[gliadin]] directly to the tTG enzyme itself, creating hybrid **neoepitopes** that trick B cells into making **[[autoantibodies-celiac|anti-tTG autoantibodies]]**.

> Because anti-tTG IgA antibodies spill into the bloodstream during active disease, they serve as the foundation of first-line blood testing ([[ttg-iga-test]]). Blocking tTG itself is also an active drug-development strategy (e.g., ZED1227; see [[research]]).

### Adaptive vs. Innate Immune Arms
Both branches of the immune system contribute to intestinal injury:

- **Adaptive arm ([[antigen-presentation]] & [[cd4-t-cells|CD4+ T cells]]):** Antigen-presenting cells display deamidated gluten peptides on [[hla-dq2-dq8|HLA-DQ2/DQ8]], activating gluten-specific CD4+ T cells that release inflammatory [[cytokines-celiac|cytokines]] (including IFN-γ and IL-21).
- **Innate arm ([[il-15|IL-15]] & [[intraepithelial-lymphocytes|IELs]]):** Shorter gluten fragments (such as p31–43) stress epithelial cells directly, prompting release of **[[il-15|IL-15]]**. IL-15 arms resident [[intraepithelial-lymphocytes|intraepithelial lymphocytes (IELs)]] to kill stressed enterocytes — a pathway that also becomes central in [[refractory-celiac|refractory celiac disease]].

## What Damage Looks Like Under the Microscope

Together, these immune signals remodel the small-intestinal lining in three classic ways:
- **Intraepithelial lymphocytosis:** Elevated [[intraepithelial-lymphocytes|IEL]] count (>25–40 per 100 [[enterocytes]])
- **[[crypt-hyperplasia|Crypt hyperplasia]]:** Elongation of the [[glossary#Crypts of Lieberkühn|crypts of Lieberkühn]] as the gut tries frantically to replace damaged cells
- **[[villous-atrophy|Villous atrophy]]:** Blunting, shortening, or complete flattening of [[villi]], slashing absorptive surface area and driving **[[malabsorption]]**

Pathologists grade this progression using the **[[marsh-classification|Marsh-Oberhuber classification]]** (see [[diagnosis]]).

## Why Effects Extend Beyond the Gut

Because tTG is expressed across many organs (and inflammatory cytokines circulate systemically), immune effects and nutrient malabsorption combine to affect distant tissues — including liver ([[celiac-hepatitis]]), skin ([[dermatitis-herpetiformis]]), nervous system ([[gluten-ataxia]], [[peripheral-neuropathy-celiac]]), and bone ([[osteoporosis-celiac]]):

- Villous atrophy → reduced calcium, vitamin D, iron, and B12 absorption
- Endocrine disruption → lower IGF-1, parathyroid hormone (PTH) dysregulation, hormonal shifts
- Chronic inflammatory cytokines (IFN-γ, IL-18, IL-6) → accelerated bone breakdown → [[osteoporosis-celiac|osteoporosis]]

## Source Basis
- `raw/PIIS0016508524004165.pdf` (*How Future Pharmacologic Therapies for Celiac Disease Will Complement the Gluten-Free Diet*, 2024)
- `raw/UEG2-14-e70222.pdf` (*Upcoming Treatments in Celiac Disease: From Luminal Enzymes to Oral Immune Tolerance*, 2026)
- `raw/1-s2.0-S0016508524003603-main.pdf` (*Advances in Nonresponsive and Refractory Celiac Disease*, 2024)
- `raw/nutrients-15-01089.pdf` (*Osteoporosis and Celiac Disease: Updates and Hidden Pitfalls*, 2023)
- `raw/Celiac_disease.pdf` (Wikipedia background reference)

## Related Articles
[[overview]] | [[causes]] | [[antigen-presentation]] | [[tissue-transglutaminase]] | [[villous-atrophy]] | [[symptoms]] | [[diagnosis]] | [[research]]
