import { loadGraphData } from "@/lib/graphData";
import type { ResearchItem } from "@/lib/researchMeta";

export { RESEARCH_PERSPECTIVES, getPerspectiveMeta } from "@/lib/researchMeta";
export type {
  ResearchCitation,
  ResearchItem,
  ResearchPerspectiveId,
  ResearchPerspectiveMeta,
  ResearchStageTone,
} from "@/lib/researchMeta";

export async function listResearchItems(): Promise<ResearchItem[]> {
  const graph = await loadGraphData();
  return graph.researchItems ?? [];
}

export async function getResearchForPage(pageSlug: string): Promise<ResearchItem[]> {
  const items = await listResearchItems();
  return items.filter((item) => item.relatedPages.includes(pageSlug));
}

export async function getResearchForConcept(conceptSlug: string): Promise<ResearchItem[]> {
  const items = await listResearchItems();
  return items.filter(
    (item) =>
      item.conceptSlug === conceptSlug ||
      (item.graphAssertions ?? []).some((a) => a.subject === conceptSlug || a.object === conceptSlug)
  );
}
