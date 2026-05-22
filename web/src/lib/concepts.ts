import { getBinding, humanizeTerm, runNamedQuery, shortForm, unique } from "@/lib/sparql";

export type ConceptSummary = {
  slug: string;
  iri: string;
  label: string;
  definition?: string;
  aliases: string[];
  types: string[];
};

export type ContextRow = {
  section: string;
  predicate: string;
  neighbor: string;
  neighborLabel?: string;
  sourceTitle?: string;
  identifier?: string;
  sourceClass?: string;
};

export type SourceCardData = {
  source: string;
  title: string;
  identifier?: string;
  date?: string;
  evidenceRole?: string;
  description?: string;
  sourceClass?: string;
};

export type NeighborhoodEdge = {
  from: string;
  fromLabel: string;
  predicate: string;
  to: string;
  toLabel: string;
  sourceTitle?: string;
};

export type AssertionGroup = {
  predicate: string;
  target: string;
  targetLabel?: string;
  sourceTitles: string[];
  sourceCount: number;
};

export type TaxonomyLink = {
  relation: "broader" | "narrower";
  slug: string;
  label: string;
};

function kbCurie(slug: string) {
  return `kb:${slug}`;
}

function sourcePriority(sourceClass?: string) {
  if (sourceClass?.endsWith("PaperExtraction")) return 0;
  if (sourceClass?.endsWith("WikiExtraction")) return 1;
  return 2;
}

function preferPaperRows<T extends { sourceClass?: string }>(items: T[]) {
  const hasPaper = items.some((item) => item.sourceClass?.endsWith("PaperExtraction"));
  return hasPaper ? items.filter((item) => item.sourceClass?.endsWith("PaperExtraction")) : items;
}

export async function getConceptSummary(slug: string): Promise<ConceptSummary> {
  try {
    const data = await runNamedQuery("ui-concept-summary.rq", { concept: kbCurie(slug) });
    const rows = data.results.bindings;
    const label = rows.map((r) => getBinding(r, "label")).find(Boolean) ?? humanizeTerm(slug);
    const definition = rows.map((r) => getBinding(r, "definition")).find(Boolean);
    const aliases = unique(rows.map((r) => getBinding(r, "altLabel")).filter(Boolean) as string[]);
    const types = unique(rows.map((r) => getBinding(r, "type")).filter(Boolean).map(humanizeTerm));
    return { slug, iri: kbCurie(slug), label, definition, aliases, types };
  } catch {
    return {
      slug,
      iri: kbCurie(slug),
      label: humanizeTerm(slug),
      definition: "Fuseki not connected or no concept summary found.",
      aliases: [],
      types: [],
    };
  }
}

export async function getConceptContext(slug: string): Promise<ContextRow[]> {
  try {
    const data = await runNamedQuery("ui-page-context.rq", { concept: kbCurie(slug) });
    const rows = data.results.bindings.map((r) => ({
      section: getBinding(r, "section") ?? "related",
      predicate: humanizeTerm(getBinding(r, "predicate") ?? "relatedConcept"),
      neighbor: shortForm(getBinding(r, "neighbor") ?? ""),
      neighborLabel: getBinding(r, "neighborLabel") ?? undefined,
      sourceTitle: getBinding(r, "sourceTitle") ?? undefined,
      identifier: getBinding(r, "identifier") ?? undefined,
      sourceClass: getBinding(r, "sourceClass") ?? undefined,
    }));
    return preferPaperRows(rows).sort((a, b) => sourcePriority(a.sourceClass) - sourcePriority(b.sourceClass));
  } catch {
    return [];
  }
}

export async function getConceptSources(slug: string): Promise<SourceCardData[]> {
  try {
    const data = await runNamedQuery("ui-source-cards-for-concept.rq", { concept: kbCurie(slug) });
    const bySource = new Map<string, SourceCardData>();
    for (const row of data.results.bindings) {
      const source = getBinding(row, "source") ?? "unknown";
      if (!bySource.has(source)) {
        bySource.set(source, {
          source: shortForm(source),
          title: getBinding(row, "sourceTitle") ?? shortForm(source),
          identifier: getBinding(row, "identifier") ?? undefined,
          date: getBinding(row, "date") ?? undefined,
          evidenceRole: getBinding(row, "evidenceRole") ?? undefined,
          description: getBinding(row, "description") ?? undefined,
          sourceClass: getBinding(row, "sourceClass") ?? undefined,
        });
      }
    }
    return preferPaperRows(Array.from(bySource.values())).sort((a, b) => {
      const sourceCmp = sourcePriority(a.sourceClass) - sourcePriority(b.sourceClass);
      if (sourceCmp !== 0) return sourceCmp;
      return (b.date ?? "").localeCompare(a.date ?? "");
    });
  } catch {
    return [];
  }
}

export async function getConceptAssertions(slug: string): Promise<AssertionGroup[]> {
  try {
    const data = await runNamedQuery("concept-assertions.rq", { concept: kbCurie(slug) });
    const filteredRows = preferPaperRows(
      data.results.bindings.map((r) => ({ binding: r, sourceClass: getBinding(r, "sourceClass") ?? undefined }))
    ).map((item) => item.binding);
    const groups = new Map<string, AssertionGroup>();
    for (const r of filteredRows) {
      const predicate = humanizeTerm(getBinding(r, "predicate") ?? "relatedConcept");
      const target = shortForm(getBinding(r, "target") ?? "");
      const targetLabel = getBinding(r, "targetLabel") ?? undefined;
      const sourceTitle = getBinding(r, "sourceTitle") ?? undefined;
      const key = `${predicate}|${target}`;
      if (!groups.has(key)) {
        groups.set(key, {
          predicate,
          target,
          targetLabel,
          sourceTitles: [],
          sourceCount: 0,
        });
      }
      const item = groups.get(key)!;
      if (sourceTitle && !item.sourceTitles.includes(sourceTitle)) item.sourceTitles.push(sourceTitle);
      item.sourceCount = item.sourceTitles.length;
    }

    const items = Array.from(groups.values());
    items.sort((a, b) => {
      const aAssociated = a.predicate.toLowerCase() === "associated with" ? 1 : 0;
      const bAssociated = b.predicate.toLowerCase() === "associated with" ? 1 : 0;
      if (aAssociated !== bAssociated) return aAssociated - bAssociated;
      if (b.sourceCount !== a.sourceCount) return b.sourceCount - a.sourceCount;
      return `${a.predicate} ${a.targetLabel ?? a.target}`.localeCompare(`${b.predicate} ${b.targetLabel ?? b.target}`);
    });
    return items;
  } catch {
    return [];
  }
}

export async function getConceptTaxonomy(slug: string): Promise<TaxonomyLink[]> {
  try {
    const data = await runNamedQuery("ui-concept-taxonomy.rq", { concept: kbCurie(slug) });
    return data.results.bindings.map((r) => {
      const neighbor = shortForm(getBinding(r, "neighbor") ?? "");
      return {
        relation: (getBinding(r, "relation") as "broader" | "narrower") ?? "narrower",
        slug: neighbor,
        label: getBinding(r, "label") ?? humanizeTerm(neighbor),
      };
    });
  } catch {
    return [];
  }
}

export async function getNeighborhoodEdges(slug: string): Promise<NeighborhoodEdge[]> {
  try {
    const data = await runNamedQuery("ui-neighborhood-edges.rq", { concept: kbCurie(slug) });
    return data.results.bindings.map((r) => {
      const from = shortForm(getBinding(r, "from") ?? "");
      const to = shortForm(getBinding(r, "to") ?? "");
      return {
        from,
        fromLabel: humanizeTerm(from),
        predicate: humanizeTerm(getBinding(r, "predicate") ?? "relatedConcept"),
        to,
        toLabel: humanizeTerm(to),
        sourceTitle: getBinding(r, "sourceTitle") ?? undefined,
      };
    });
  } catch {
    return [];
  }
}

const clusterPageMap: Record<string, string> = {
  "celiac-disease": "/pages/overview",
  pathogenesis: "/pages/mechanism",
  diagnosis: "/pages/diagnosis",
  management: "/pages/management",
  complications: "/pages/follow-up-after-diagnosis",
  "gluten-related-disorders": "/pages/gluten-related-disorders",
  "therapeutics-research": "/pages/glutenases",
};

export async function getHomeClusters() {
  try {
    const data = await runNamedQuery("ui-home-clusters.rq");
    const base = data.results.bindings.map((r) => ({
      slug: shortForm(getBinding(r, "topConcept") ?? ""),
      label: getBinding(r, "label") ?? humanizeTerm(getBinding(r, "topConcept") ?? "concept"),
      definition: getBinding(r, "definition") ?? "",
    }));

    const taxonomies = await Promise.all(base.map((cluster) => getConceptTaxonomy(cluster.slug)));
    return base.map((cluster, index) => ({
      ...cluster,
      href: clusterPageMap[cluster.slug] ?? `/concepts/${cluster.slug}`,
      subtopics: taxonomies[index].filter((item) => item.relation === "narrower").slice(0, 5),
    }));
  } catch {
    return [
      { slug: "celiac-disease", label: "Celiac disease", definition: "Core condition and overview.", href: "/pages/overview", subtopics: [] },
      { slug: "diagnosis", label: "Diagnosis", definition: "Serology, biopsy, and diagnostic framing.", href: "/pages/diagnosis", subtopics: [] },
      { slug: "management", label: "Management", definition: "Diet, follow-up, persistent symptoms, and complications.", href: "/pages/management", subtopics: [] },
    ];
  }
}
