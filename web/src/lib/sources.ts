import { loadGraphData } from "@/lib/graphData";
import { loadPageConceptMap } from "@/lib/pageConceptMap";
import { listWikiPages } from "@/lib/catalog";
import { humanizeTerm } from "@/lib/sparql";
import { formatDisplayLabel } from "@/lib/concepts";

export type SourceAssertion = {
  predicate: string;
  target: string;
  targetLabel?: string;
  subject?: string;
  subjectLabel?: string;
};

export type LinkedConcept = {
  slug: string;
  label: string;
};

export type LinkedPage = {
  slug: string;
  title: string;
};

export function sanitizePublicIdentifier(identifier?: string): string {
  if (!identifier) return "";
  const cleaned = identifier
    .split("|")
    .map((part) => part.trim())
    .filter((part) => part && !part.toLowerCase().startsWith("raw:"))
    .join(" | ");
  return cleaned;
}

export function doiUrl(identifier: string): string | undefined {
  const match = identifier.match(/doi:\s*([^\s|]+)/i);
  if (!match) return undefined;
  return `https://doi.org/${match[1]}`;
}

export async function getSourceDetail(id: string) {
  const [graph, pageMap, wikiPages] = await Promise.all([
    loadGraphData(),
    loadPageConceptMap(),
    listWikiPages(),
  ]);
  const source = graph.sources[id];
  if (!source) {
    return null;
  }

  const conceptLabel = (slug: string) =>
    formatDisplayLabel(graph.concepts[slug]?.label ?? humanizeTerm(slug), slug);
  const matchingAssertions = graph.assertions.filter((a) => a.sourceId === id);

  const assertions: SourceAssertion[] = matchingAssertions.map((a) => ({
    predicate: a.predicateLabel,
    target: a.object,
    targetLabel: conceptLabel(a.object),
    subject: a.subject,
    subjectLabel: conceptLabel(a.subject),
  }));

  const conceptsMap = new Map<string, LinkedConcept>();
  for (const a of matchingAssertions) {
    conceptsMap.set(a.subject, { slug: a.subject, label: conceptLabel(a.subject) });
    conceptsMap.set(a.object, { slug: a.object, label: conceptLabel(a.object) });
  }

  const conceptCuries = new Set(Array.from(conceptsMap.keys()).map((slug) => `kb:${slug}`));
  const titleBySlug = new Map(wikiPages.map((p) => [p.slug, p.title]));
  const relatedPagesMap = new Map<string, LinkedPage>();

  for (const [pageSlug, entry] of Object.entries(pageMap)) {
    const primaryHit = (entry.primaryConcepts ?? []).some((c) => conceptCuries.has(c));
    if (primaryHit && titleBySlug.has(pageSlug)) {
      relatedPagesMap.set(pageSlug, { slug: pageSlug, title: titleBySlug.get(pageSlug)! });
    }
  }

  const publicIdentifier = sanitizePublicIdentifier(source.identifier);

  return {
    id: source.id,
    title: source.title,
    creator: source.creator,
    identifier: publicIdentifier,
    doiHref: doiUrl(publicIdentifier),
    description: source.description,
    date: source.date,
    evidenceRole: source.evidenceRole,
    sourceClass: source.sourceClass,
    assertions,
    concepts: Array.from(conceptsMap.values()).sort((a, b) => a.label.localeCompare(b.label)),
    relatedPages: Array.from(relatedPagesMap.values()).sort((a, b) => a.title.localeCompare(b.title)),
  };
}
