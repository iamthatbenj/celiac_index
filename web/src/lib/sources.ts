import { getBinding, humanizeTerm, runNamedQuery, shortForm, unique } from "@/lib/sparql";

export async function getSourceDetail(id: string) {
  try {
    const data = await runNamedQuery("ui-source-detail.rq", { source: `src:${id}` });
    const rows = data.results.bindings;
    const title = rows.map((r) => getBinding(r, "sourceTitle")).find(Boolean) ?? id;
    const identifiers = unique(rows.map((r) => getBinding(r, "identifier")).filter(Boolean) as string[]);
    const description = rows.map((r) => getBinding(r, "description")).find(Boolean) ?? "";
    const date = rows.map((r) => getBinding(r, "date")).find(Boolean) ?? "";
    const assertions = rows
      .filter((r) => getBinding(r, "predicate") && getBinding(r, "object"))
      .map((r) => ({
        predicate: humanizeTerm(getBinding(r, "predicate") ?? "relatedConcept"),
        target: shortForm(getBinding(r, "object") ?? ""),
        targetLabel: getBinding(r, "objectLabel") ?? undefined,
        sourceTitle: getBinding(r, "subjectLabel") ?? shortForm(getBinding(r, "subject") ?? ""),
      }));

    return {
      id,
      title,
      identifier: identifiers.join(" | "),
      description,
      date,
      assertions,
    };
  } catch {
    return {
      id,
      title: id,
      identifier: "Fuseki not connected or no source detail found.",
      description: "Source detail unavailable.",
      date: "",
      assertions: [],
    };
  }
}
