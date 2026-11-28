import { promises as fs } from "fs";
import path from "path";
import { loadGraphData, type GraphConcept } from "@/lib/graphData";
import { humanizeTerm } from "@/lib/sparql";

const ROOT = path.resolve(process.cwd(), "..");
const WIKI_DIR = path.join(ROOT, "wiki");

// Internal maintainer/planning notes excluded from public navigation, stats, and search.
export const INTERNAL_WIKI_PAGES = new Set([
  "INDEX",
  "ingest_queue",
  "research_plan",
  "skos-lexicon",
]);

let cachedWikiPages: WikiPageCatalogItem[] | null = null;

export type WikiPageCatalogItem = {
  slug: string;
  title: string;
  snippet?: string;
  plainText: string;
};

export type SearchResult = {
  type: "page" | "concept" | "source" | "research";
  slug: string;
  href: string;
  title: string;
  snippet?: string;
  meta?: string;
};

function stripMarkdown(md: string) {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/[#>*_`~|-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildMatchSnippet(plainText: string, query: string, fallback?: string) {
  const lower = plainText.toLowerCase();
  const idx = lower.indexOf(query);
  if (idx === -1) return fallback;
  const start = Math.max(0, idx - 60);
  const end = Math.min(plainText.length, idx + query.length + 120);
  const prefix = start > 0 ? "…" : "";
  const suffix = end < plainText.length ? "…" : "";
  return `${prefix}${plainText.slice(start, end).trim()}${suffix}`;
}

export async function listWikiPages(): Promise<WikiPageCatalogItem[]> {
  if (cachedWikiPages && process.env.NODE_ENV === "production") {
    return cachedWikiPages;
  }

  const files = (await fs.readdir(WIKI_DIR)).filter((file) => {
    if (!file.endsWith(".md")) return false;
    const slug = file.replace(/\.md$/, "");
    return !INTERNAL_WIKI_PAGES.has(slug);
  });

  const pages = await Promise.all(
    files.map(async (file) => {
      const slug = file.replace(/\.md$/, "");
      const content = await fs.readFile(path.join(WIKI_DIR, file), "utf8");
      const title = content.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? humanizeTerm(slug);
      const bodyWithoutH1 = content.replace(/^#\s+.+\n+/, "");
      const firstParagraph = bodyWithoutH1
        .split(/\n\s*\n/)
        .map((block) => stripMarkdown(block))
        .find((block) => block.length > 20);
      return {
        slug,
        title,
        snippet: firstParagraph,
        plainText: stripMarkdown(bodyWithoutH1),
      };
    })
  );
  const sorted = pages.sort((a, b) => a.title.localeCompare(b.title));
  if (process.env.NODE_ENV === "production") {
    cachedWikiPages = sorted;
  }
  return sorted;
}

export async function listExtractionSources() {
  const graph = await loadGraphData();
  return Object.values(graph.sources)
    .filter((source) => source.sourceClass === "PaperExtraction")
    .sort((a, b) => (b.date || "").localeCompare(a.date || "") || a.title.localeCompare(b.title));
}

export async function getHomeStats() {
  const [pages, graph] = await Promise.all([listWikiPages(), loadGraphData()]);
  const paperCount = Object.values(graph.sources).filter((s) => s.sourceClass === "PaperExtraction").length;
  return {
    pageCount: pages.length,
    conceptCount: Object.keys(graph.concepts).length,
    sourceCount: paperCount,
    researchCount: (graph.researchItems ?? []).length,
  };
}

function scoreConcept(concept: GraphConcept, q: string) {
  const pref = concept.label.toLowerCase();
  const aliases = concept.aliases.map((label) => label.toLowerCase());
  if (pref === q) return { score: 100, meta: "Exact topic match" };
  if (pref.includes(q)) return { score: 90, meta: "Topic name" };
  if (aliases.some((alias) => alias === q)) return { score: 85, meta: "Also known as" };
  if (aliases.some((alias) => alias.includes(q))) return { score: 75, meta: "Also known as" };
  if (concept.definition?.toLowerCase().includes(q)) return { score: 55, meta: "Topic definition" };
  if (concept.slug.includes(q)) return { score: 40, meta: "Topic" };
  return { score: 0, meta: "" };
}

function scorePage(page: WikiPageCatalogItem, q: string) {
  const title = page.title.toLowerCase();
  const slug = page.slug.toLowerCase();
  const body = page.plainText.toLowerCase();
  if (title === q) return 100;
  if (title.includes(q)) return 85;
  if (slug.includes(q)) return 75;
  if (body.includes(q)) return 50;
  return 0;
}

export async function searchCatalog(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [] as SearchResult[];

  const [pages, sources, graph] = await Promise.all([
    listWikiPages(),
    listExtractionSources(),
    loadGraphData(),
  ]);

  const pageResults: SearchResult[] = pages
    .map((page) => ({ page, score: scorePage(page, q) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.page.title.localeCompare(b.page.title))
    .slice(0, 10)
    .map(({ page }) => ({
      type: "page",
      slug: page.slug,
      href: `/pages/${page.slug}`,
      title: page.title,
      snippet: buildMatchSnippet(page.plainText, q, page.snippet),
      meta: "Article",
    }));

  const conceptResults: SearchResult[] = Object.values(graph.concepts)
    .map((concept) => ({ concept, ...scoreConcept(concept, q) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.concept.label.localeCompare(b.concept.label))
    .slice(0, 8)
    .map(({ concept, meta }) => ({
      type: "concept" as const,
      slug: concept.slug,
      href: `/concepts/${concept.slug}`,
      title: concept.label,
      snippet: concept.definition || undefined,
      meta,
    }));

  const researchResults: SearchResult[] = (graph.researchItems ?? [])
    .filter((item) =>
      [
        item.slug,
        item.title,
        item.summary,
        item.stage,
        ...item.perspectives,
        ...item.whatsKnown,
        ...item.openQuestions,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q)
    )
    .slice(0, 6)
    .map((item) => ({
      type: "research",
      slug: item.slug,
      href: `/research#${item.slug}`,
      title: item.title,
      snippet: item.summary,
      meta: item.stage,
    }));

  const sourceResults: SearchResult[] = sources
    .filter((source) =>
      [source.id, source.title, source.description, source.creator, source.evidenceRole, source.identifier]
        .filter(Boolean)
        .some((v) => v.toLowerCase().includes(q))
    )
    .slice(0, 8)
    .map((source) => ({
      type: "source",
      slug: source.id,
      href: `/sources/${source.id}`,
      title: source.title,
      snippet: source.description,
      meta: [source.evidenceRole, source.date].filter(Boolean).join(" • "),
    }));

  return [...pageResults, ...researchResults, ...conceptResults, ...sourceResults].slice(0, 24);
}
