import { promises as fs } from "fs";
import path from "path";

const ROOT = path.resolve(process.cwd(), "..");
const PAGE_CONCEPT_MAP = path.join(ROOT, "app", "page-concept-map.json");

export type PageConceptEntry = {
  primaryConcepts: string[];
  secondaryConcepts: string[];
};

export type PageConceptMap = Record<string, PageConceptEntry>;

export async function loadPageConceptMap(): Promise<PageConceptMap> {
  const content = await fs.readFile(PAGE_CONCEPT_MAP, "utf8");
  return JSON.parse(content) as PageConceptMap;
}

export async function getPageConceptEntry(slug: string): Promise<PageConceptEntry | null> {
  const map = await loadPageConceptMap();
  return map[slug] ?? null;
}
