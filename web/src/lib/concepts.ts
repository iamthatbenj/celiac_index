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
};

export type SourceCardData = {
  source: string;
  title: string;
  identifier?: string;
  date?: string;
  description?: string;
};

export type NeighborhoodEdge = {
  from: string;
  fromLabel: string;
  predicate: string;
  to: string;
  toLabel: string;
  sourceTitle?: string;
};

function kbCurie(slug: string) {
  return `kb:${slug}`;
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
    return data.results.bindings.map((r) => ({
      section: getBinding(r, "section") ?? "related",
      predicate: humanizeTerm(getBinding(r, "predicate") ?? "relatedConcept"),
      neighbor: shortForm(getBinding(r, "neighbor") ?? ""),
      neighborLabel: getBinding(r, "neighborLabel") ?? undefined,
      sourceTitle: getBinding(r, "sourceTitle") ?? undefined,
      identifier: getBinding(r, "identifier") ?? undefined,
    }));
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
          description: getBinding(row, "description") ?? undefined,
        });
      }
    }
    return Array.from(bySource.values());
  } catch {
    return [];
  }
}

export async function getConceptAssertions(slug: string) {
  try {
    const data = await runNamedQuery("concept-assertions.rq", { concept: kbCurie(slug) });
    return data.results.bindings.map((r) => ({
      predicate: humanizeTerm(getBinding(r, "predicate") ?? "relatedConcept"),
      target: shortForm(getBinding(r, "target") ?? ""),
      targetLabel: getBinding(r, "targetLabel") ?? undefined,
      sourceTitle: getBinding(r, "sourceTitle") ?? undefined,
    }));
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

export async function getHomeClusters() {
  try {
    const data = await runNamedQuery("ui-home-clusters.rq");
    return data.results.bindings.map((r) => ({
      slug: shortForm(getBinding(r, "topConcept") ?? ""),
      label: getBinding(r, "label") ?? humanizeTerm(getBinding(r, "topConcept") ?? "concept"),
      definition: getBinding(r, "definition") ?? "",
    }));
  } catch {
    return [
      { slug: "celiac-disease", label: "Celiac disease", definition: "Core condition and overview." },
      { slug: "diagnosis", label: "Diagnosis", definition: "Serology, biopsy, and diagnostic framing." },
      { slug: "management", label: "Management", definition: "Diet, follow-up, persistent symptoms, and complications." },
    ];
  }
}
