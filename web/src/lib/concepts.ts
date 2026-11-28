import { loadGraphData, type GraphData } from "@/lib/graphData";
import { loadPageConceptMap } from "@/lib/pageConceptMap";
import { listWikiPages } from "@/lib/catalog";
import { humanizeTerm } from "@/lib/sparql";

export type ConceptSummary = {
  slug: string;
  iri: string;
  label: string;
  definition?: string;
  aliases: string[];
  types: string[];
  pages: Array<{ slug: string; title: string; isPrimary: boolean }>;
};

export type ContextRow = {
  section: "outgoing" | "incoming";
  predicate: string;
  neighbor: string;
  neighborLabel: string;
  sourceId?: string;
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
  sourceIds: string[];
  sourceCount: number;
};

export type TaxonomyLink = {
  relation: "broader" | "narrower";
  slug: string;
  label: string;
};

const CANONICAL_LABEL_OVERRIDES: Record<string, string> = {
  "gluten-cross-contamination": "Cross-contact",
  "cross-contamination": "Cross-contact",
};

export function formatDisplayLabel(label: string, slug?: string) {
  const normalizedSlug = slug?.toLowerCase();
  if (normalizedSlug && CANONICAL_LABEL_OVERRIDES[normalizedSlug]) {
    return CANONICAL_LABEL_OVERRIDES[normalizedSlug];
  }
  const trimmed = label.trim();
  if (!trimmed) return trimmed;
  if (trimmed.toLowerCase() === "gluten cross-contamination") {
    return "Cross-contact";
  }
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function conceptLabel(graph: GraphData, slug: string) {
  const raw = graph.concepts[slug]?.label ?? humanizeTerm(slug);
  return formatDisplayLabel(raw, slug);
}

function sourcePriority(sourceClass?: string) {
  if (sourceClass === "PaperExtraction") return 0;
  if (sourceClass === "WikiExtraction") return 1;
  return 2;
}

function preferPaperRows<T extends { sourceClass?: string }>(items: T[]) {
  const hasPaper = items.some((item) => item.sourceClass === "PaperExtraction");
  return hasPaper ? items.filter((item) => item.sourceClass === "PaperExtraction") : items;
}

export async function getPagesForConcept(slug: string) {
  const [pageMap, pages] = await Promise.all([loadPageConceptMap(), listWikiPages()]);
  const titleBySlug = new Map(pages.map((p) => [p.slug, p.title]));
  const targetCurie = `kb:${slug}`;
  const matches: Array<{ slug: string; title: string; isPrimary: boolean }> = [];

  for (const [pageSlug, entry] of Object.entries(pageMap)) {
    const isPrimary = (entry.primaryConcepts ?? []).includes(targetCurie);
    const isSecondary = (entry.secondaryConcepts ?? []).includes(targetCurie);
    if (isPrimary || isSecondary) {
      matches.push({
        slug: pageSlug,
        title: titleBySlug.get(pageSlug) ?? humanizeTerm(pageSlug),
        isPrimary,
      });
    }
  }

  return matches.sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary) || a.title.localeCompare(b.title));
}

export async function getConceptSummary(slug: string): Promise<ConceptSummary> {
  const [graph, pages] = await Promise.all([loadGraphData(), getPagesForConcept(slug)]);
  const concept = graph.concepts[slug];
  if (!concept) {
    return {
      slug,
      iri: `kb:${slug}`,
      label: formatDisplayLabel(humanizeTerm(slug), slug),
      definition: undefined,
      aliases: [],
      types: [],
      pages,
    };
  }
  return {
    slug: concept.slug,
    iri: concept.iri,
    label: formatDisplayLabel(concept.label, concept.slug),
    definition: concept.definition || undefined,
    aliases: concept.aliases,
    types: concept.types,
    pages,
  };
}

export async function getConceptContext(slug: string): Promise<ContextRow[]> {
  const graph = await loadGraphData();
  const rows: ContextRow[] = [];

  for (const assertion of graph.assertions) {
    if (assertion.subject !== slug && assertion.object !== slug) continue;
    const isOutgoing = assertion.subject === slug;
    const neighbor = isOutgoing ? assertion.object : assertion.subject;
    const source = graph.sources[assertion.sourceId];
    rows.push({
      section: isOutgoing ? "outgoing" : "incoming",
      predicate: assertion.predicateLabel,
      neighbor,
      neighborLabel: conceptLabel(graph, neighbor),
      sourceId: assertion.sourceId,
      sourceTitle: source?.title,
      identifier: source?.identifier || undefined,
      sourceClass: source?.sourceClass,
    });
  }

  return preferPaperRows(rows).sort((a, b) => {
    const prio = sourcePriority(a.sourceClass) - sourcePriority(b.sourceClass);
    if (prio !== 0) return prio;
    if (a.section !== b.section) return a.section === "outgoing" ? -1 : 1;
    return `${a.predicate} ${a.neighborLabel}`.localeCompare(`${b.predicate} ${b.neighborLabel}`);
  });
}

export async function getConceptSources(slug: string): Promise<SourceCardData[]> {
  const graph = await loadGraphData();
  const bySource = new Map<string, SourceCardData>();

  for (const assertion of graph.assertions) {
    if (assertion.subject !== slug && assertion.object !== slug) continue;
    if (bySource.has(assertion.sourceId)) continue;
    const source = graph.sources[assertion.sourceId];
    if (!source) continue;
    bySource.set(assertion.sourceId, {
      source: source.id,
      title: source.title,
      identifier: source.identifier || undefined,
      date: source.date || undefined,
      evidenceRole: source.evidenceRole || undefined,
      description: source.description || undefined,
      sourceClass: source.sourceClass,
    });
  }

  return preferPaperRows(Array.from(bySource.values())).sort((a, b) => {
    const sourceCmp = sourcePriority(a.sourceClass) - sourcePriority(b.sourceClass);
    if (sourceCmp !== 0) return sourceCmp;
    return (b.date ?? "").localeCompare(a.date ?? "") || a.title.localeCompare(b.title);
  });
}

export async function getConceptAssertions(slug: string): Promise<AssertionGroup[]> {
  const graph = await loadGraphData();
  const matching = graph.assertions
    .filter((a) => a.subject === slug)
    .map((a) => ({ assertion: a, sourceClass: graph.sources[a.sourceId]?.sourceClass }));

  const preferred = preferPaperRows(matching);
  const groups = new Map<string, AssertionGroup>();

  for (const { assertion } of preferred) {
    const key = `${assertion.predicateLabel}|${assertion.object}`;
    const source = graph.sources[assertion.sourceId];
    if (!groups.has(key)) {
      groups.set(key, {
        predicate: assertion.predicateLabel,
        target: assertion.object,
        targetLabel: conceptLabel(graph, assertion.object),
        sourceTitles: [],
        sourceIds: [],
        sourceCount: 0,
      });
    }
    const item = groups.get(key)!;
    if (source && !item.sourceIds.includes(source.id)) {
      item.sourceIds.push(source.id);
      item.sourceTitles.push(source.title);
    }
    item.sourceCount = item.sourceIds.length;
  }

  return Array.from(groups.values()).sort((a, b) => {
    const aAssociated = a.predicate.toLowerCase() === "associated with" ? 1 : 0;
    const bAssociated = b.predicate.toLowerCase() === "associated with" ? 1 : 0;
    if (aAssociated !== bAssociated) return aAssociated - bAssociated;
    if (b.sourceCount !== a.sourceCount) return b.sourceCount - a.sourceCount;
    return `${a.predicate} ${a.targetLabel ?? a.target}`.localeCompare(`${b.predicate} ${b.targetLabel ?? b.target}`);
  });
}

export async function getConceptTaxonomy(slug: string): Promise<TaxonomyLink[]> {
  const graph = await loadGraphData();
  const concept = graph.concepts[slug];
  if (!concept) return [];
  const links: TaxonomyLink[] = [];

  for (const broader of concept.broader) {
    links.push({ relation: "broader", slug: broader, label: conceptLabel(graph, broader) });
  }
  for (const narrower of concept.narrower) {
    links.push({ relation: "narrower", slug: narrower, label: conceptLabel(graph, narrower) });
  }
  return links;
}

export async function getNeighborhoodEdges(slug: string): Promise<NeighborhoodEdge[]> {
  const graph = await loadGraphData();
  const seen = new Set<string>();
  const edges: NeighborhoodEdge[] = [];

  const matching = graph.assertions
    .filter((a) => a.subject === slug || a.object === slug)
    .map((a) => ({ assertion: a, sourceClass: graph.sources[a.sourceId]?.sourceClass }));

  for (const { assertion } of preferPaperRows(matching)) {
    const key = `${assertion.subject}|${assertion.predicateLabel}|${assertion.object}`;
    if (seen.has(key)) continue;
    seen.add(key);
    edges.push({
      from: assertion.subject,
      fromLabel: conceptLabel(graph, assertion.subject),
      predicate: assertion.predicateLabel,
      to: assertion.object,
      toLabel: conceptLabel(graph, assertion.object),
      sourceTitle: graph.sources[assertion.sourceId]?.title,
    });
  }

  return edges;
}

const clusterPageMap: Record<string, string> = {
  "celiac-disease": "/pages/overview",
  pathogenesis: "/pages/mechanism",
  diagnosis: "/pages/diagnosis",
  management: "/pages/management",
  manifestations: "/pages/symptoms",
  complications: "/pages/follow-up-after-diagnosis",
  "gluten-related-disorders": "/pages/gluten-related-disorders",
  "therapeutics-research": "/pages/research",
};

export async function getHomeClusters() {
  const graph = await loadGraphData();
  return graph.topConcepts
    .map((slug) => {
      const concept = graph.concepts[slug];
      if (!concept) return null;
      return {
        slug,
        label: formatDisplayLabel(concept.label, slug),
        definition: concept.definition,
        href: clusterPageMap[slug] ?? `/concepts/${slug}`,
        subtopics: concept.narrower.slice(0, 5).map((child) => ({
          slug: child,
          label: conceptLabel(graph, child),
        })),
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);
}
