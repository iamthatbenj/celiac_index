import map from "../../../app/page-concept-map.json";

export type PageConceptEntry = {
  primaryConcepts: string[];
  secondaryConcepts: string[];
};

export function getPageConceptEntry(slug: string): PageConceptEntry | null {
  return (map as Record<string, PageConceptEntry>)[slug] ?? null;
}
