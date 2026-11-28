import { promises as fs } from "fs";
import path from "path";
import type {
  ResearchCitation,
  ResearchItem,
  ResearchPerspectiveId,
  ResearchStageTone,
} from "@/lib/researchMeta";

export type { ResearchCitation, ResearchItem, ResearchPerspectiveId, ResearchStageTone };

export type GraphConcept = {
  slug: string;
  iri: string;
  label: string;
  aliases: string[];
  definition: string;
  types: string[];
  broader: string[];
  narrower: string[];
  related: string[];
};

export type GraphSource = {
  id: string;
  title: string;
  creator: string;
  date: string;
  identifier: string;
  evidenceRole: string;
  locator: string;
  description: string;
  sourceClass: "PaperExtraction" | "WikiExtraction" | string;
};

export type GraphAssertion = {
  subject: string;
  predicate: string;
  predicateLabel: string;
  object: string;
  sourceId: string;
};

export type GraphData = {
  topConcepts: string[];
  concepts: Record<string, GraphConcept>;
  sources: Record<string, GraphSource>;
  rawToSourceId: Record<string, string>;
  assertions: GraphAssertion[];
  researchItems?: ResearchItem[];
};

const ROOT = path.resolve(process.cwd(), "..");
const GRAPH_JSON_PATH = path.join(ROOT, "graph", "graph-data.json");

let cachedGraph: GraphData | null = null;

export async function loadGraphData(): Promise<GraphData> {
  if (cachedGraph && process.env.NODE_ENV === "production") {
    return cachedGraph;
  }
  const raw = await fs.readFile(GRAPH_JSON_PATH, "utf8");
  const parsed = JSON.parse(raw) as GraphData;
  cachedGraph = parsed;
  return parsed;
}
