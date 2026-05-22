export type RelationshipGroupName =
  | "Mechanism"
  | "Diagnosis"
  | "Management"
  | "Complications and Manifestations"
  | "Disease Boundaries"
  | "Therapeutics"
  | "Evidence"
  | "Other";

export type RelationshipGroup = {
  name: RelationshipGroupName;
  description: string;
  predicates: string[];
};

export function normalizePredicate(value: string) {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

export const relationshipGroups: RelationshipGroup[] = [
  {
    name: "Mechanism",
    description: "Biological processes and causal chains.",
    predicates: ["triggers", "activates", "modifies", "binds to", "degrades", "causes", "attenuates", "predisposes to", "located in"],
  },
  {
    name: "Diagnosis",
    description: "Tests, biomarkers, and diagnostic distinctions.",
    predicates: ["diagnosed by", "uses biomarker", "monitored by"],
  },
  {
    name: "Management",
    description: "Treatment, monitoring, and practical management relationships.",
    predicates: ["treated by"],
  },
  {
    name: "Complications and Manifestations",
    description: "Ways celiac disease presents or produces downstream harms.",
    predicates: ["has complication", "has manifestation", "complicates"],
  },
  {
    name: "Disease Boundaries",
    description: "Subtypes, mimics, differentials, and adjacent conditions.",
    predicates: ["has subtype", "has differential diagnosis", "mimics", "associated with"],
  },
  {
    name: "Therapeutics",
    description: "Therapies and their biological targets.",
    predicates: ["targets", "has component"],
  },
  {
    name: "Evidence",
    description: "Source and provenance relationships.",
    predicates: [],
  },
];

const predicateToGroup = new Map<string, RelationshipGroup>(
  relationshipGroups.flatMap((group) => group.predicates.map((predicate) => [normalizePredicate(predicate), group] as const))
);

export function getRelationshipGroup(predicate: string): RelationshipGroup {
  return predicateToGroup.get(normalizePredicate(predicate)) ?? {
    name: "Other",
    description: "Other graph relationships.",
    predicates: [],
  };
}

export function groupByRelationship<T extends { predicate: string }>(items: T[]) {
  const grouped = new Map<RelationshipGroupName, { group: RelationshipGroup; items: T[] }>();
  for (const item of items) {
    const group = getRelationshipGroup(item.predicate);
    if (!grouped.has(group.name)) grouped.set(group.name, { group, items: [] });
    grouped.get(group.name)!.items.push(item);
  }
  const order = [...relationshipGroups.map((group) => group.name), "Other"];
  return Array.from(grouped.values()).sort((a, b) => order.indexOf(a.group.name) - order.indexOf(b.group.name));
}
