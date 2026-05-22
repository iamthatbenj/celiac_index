import { getBinding, humanizeTerm, runNamedQuery, shortForm, unique } from "@/lib/sparql";

type SourceAssertion = {
  predicate: string;
  target: string;
  targetLabel?: string;
  sourceTitle?: string;
  subject?: string;
  subjectLabel?: string;
};

type LinkedConcept = {
  slug: string;
  label: string;
};

function conceptFromValue(value?: string, label?: string): LinkedConcept | null {
  if (!value) return null;
  const slug = shortForm(value);
  if (!slug || slug.startsWith("src:")) return null;
  return { slug, label: label ?? humanizeTerm(slug) };
}

export async function getSourceDetail(id: string) {
  try {
    const data = await runNamedQuery("ui-source-detail.rq", { source: `src:${id}` });
    const rows = data.results.bindings;
    const title = rows.map((r) => getBinding(r, "sourceTitle")).find(Boolean) ?? id;
    const identifiers = unique(rows.map((r) => getBinding(r, "identifier")).filter(Boolean) as string[]);
    const description = rows.map((r) => getBinding(r, "description")).find(Boolean) ?? "";
    const date = rows.map((r) => getBinding(r, "date")).find(Boolean) ?? "";
    const evidenceRole = rows.map((r) => getBinding(r, "evidenceRole")).find(Boolean) ?? "";
    const assertions: SourceAssertion[] = rows
      .filter((r) => getBinding(r, "predicate") && getBinding(r, "object"))
      .map((r) => ({
        predicate: humanizeTerm(getBinding(r, "predicate") ?? "relatedConcept"),
        target: shortForm(getBinding(r, "object") ?? ""),
        targetLabel: getBinding(r, "objectLabel") ?? undefined,
        sourceTitle: getBinding(r, "subjectLabel") ?? shortForm(getBinding(r, "subject") ?? ""),
        subject: shortForm(getBinding(r, "subject") ?? ""),
        subjectLabel: getBinding(r, "subjectLabel") ?? undefined,
      }));

    const concepts = new Map<string, LinkedConcept>();
    for (const row of rows) {
      const subject = conceptFromValue(getBinding(row, "subject"), getBinding(row, "subjectLabel") ?? undefined);
      const object = conceptFromValue(getBinding(row, "object"), getBinding(row, "objectLabel") ?? undefined);
      for (const concept of [subject, object]) {
        if (concept) concepts.set(concept.slug, concept);
      }
    }

    return {
      id,
      title,
      identifier: identifiers.join(" | "),
      description,
      date,
      evidenceRole,
      assertions,
      concepts: Array.from(concepts.values()).sort((a, b) => a.label.localeCompare(b.label)),
    };
  } catch {
    return {
      id,
      title: id,
      identifier: "Fuseki not connected or no source detail found.",
      description: "Source detail unavailable.",
      date: "",
      evidenceRole: "",
      assertions: [],
      concepts: [],
    };
  }
}
