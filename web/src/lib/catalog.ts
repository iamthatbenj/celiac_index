import { promises as fs } from "fs";
import path from "path";
import map from "../../../app/page-concept-map.json";
import { humanizeTerm } from "@/lib/sparql";

const ROOT = path.resolve(process.cwd(), "..");
const WIKI_DIR = path.join(ROOT, "wiki");
const EXTRACTIONS_DIR = path.join(ROOT, "extractions");

type PageConceptMap = Record<string, { primaryConcepts?: string[]; secondaryConcepts?: string[] }>;

export type SearchResult = {
  type: "page" | "concept" | "source";
  slug: string;
  href: string;
  title: string;
  snippet?: string;
  meta?: string;
};

export async function listWikiPages() {
  const files = (await fs.readdir(WIKI_DIR)).filter((file) => file.endsWith(".md") && file !== "INDEX.md");
  const pages = await Promise.all(
    files.map(async (file) => {
      const slug = file.replace(/\.md$/, "");
      const content = await fs.readFile(path.join(WIKI_DIR, file), "utf8");
      const title = content.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? humanizeTerm(slug);
      const firstParagraph = content
        .split(/\n\s*\n/)
        .map((block) => block.replace(/^#+\s+/gm, "").trim())
        .find((block) => block && !block.startsWith("[[") && !block.startsWith("##"));
      return { slug, title, snippet: firstParagraph };
    })
  );
  return pages.sort((a, b) => a.title.localeCompare(b.title));
}

export async function listExtractionSources() {
  const files = (await fs.readdir(EXTRACTIONS_DIR)).filter((file) => file.startsWith("paper-") && file.endsWith(".ttl"));
  const sources = await Promise.all(
    files.map(async (file) => {
      const id = file.replace(/\.ttl$/, "");
      const content = await fs.readFile(path.join(EXTRACTIONS_DIR, file), "utf8");
      const title = content.match(/dcterms:title\s+"([^"]+)"@en/)?.[1] ?? humanizeTerm(id.replace(/^paper-/, ""));
      const description = content.match(/dcterms:description\s+"([^"]+)"@en/)?.[1] ?? "";
      const date = content.match(/dcterms:date\s+"([^"]+)"/)?.[1] ?? "";
      const stat = await fs.stat(path.join(EXTRACTIONS_DIR, file));
      return { id, title, description, date, updatedAt: stat.mtimeMs };
    })
  );
  return sources.sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function getHomeStats() {
  const [pages, sources] = await Promise.all([listWikiPages(), listExtractionSources()]);
  const conceptMap = map as PageConceptMap;
  const concepts = new Set<string>();
  Object.values(conceptMap).forEach((entry) => {
    (entry.primaryConcepts ?? []).forEach((c) => concepts.add(c));
    (entry.secondaryConcepts ?? []).forEach((c) => concepts.add(c));
  });
  return {
    pageCount: pages.length,
    conceptCount: concepts.size,
    sourceCount: sources.length,
  };
}

export async function searchCatalog(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [] as SearchResult[];

  const [pages, sources] = await Promise.all([listWikiPages(), listExtractionSources()]);
  const conceptMap = map as PageConceptMap;

  const pageResults: SearchResult[] = pages
    .filter((page) => [page.slug, page.title, page.snippet].filter(Boolean).some((v) => v!.toLowerCase().includes(q)))
    .slice(0, 8)
    .map((page) => ({
      type: "page",
      slug: page.slug,
      href: `/pages/${page.slug}`,
      title: page.title,
      snippet: page.snippet,
      meta: page.slug,
    }));

  const conceptResults: SearchResult[] = Object.entries(conceptMap)
    .flatMap(([pageSlug, entry]) => [...(entry.primaryConcepts ?? []), ...(entry.secondaryConcepts ?? [])].map((concept) => ({ pageSlug, concept })))
    .filter(({ concept }) => concept.toLowerCase().includes(q) || humanizeTerm(concept).toLowerCase().includes(q))
    .slice(0, 8)
    .map(({ pageSlug, concept }) => {
      const slug = concept.replace(/^kb:/, "");
      return {
        type: "concept" as const,
        slug,
        href: `/concepts/${slug}`,
        title: humanizeTerm(slug),
        snippet: `Primary page: ${pageSlug}`,
        meta: concept,
      };
    });

  const sourceResults: SearchResult[] = sources
    .filter((source) => [source.id, source.title, source.description].some((v) => v.toLowerCase().includes(q)))
    .slice(0, 8)
    .map((source) => ({
      type: "source",
      slug: source.id.replace(/^paper-/, ""),
      href: `/sources/${source.id}`,
      title: source.title,
      snippet: source.description,
      meta: source.date || source.id,
    }));

  return [...pageResults, ...conceptResults, ...sourceResults].slice(0, 18);
}
