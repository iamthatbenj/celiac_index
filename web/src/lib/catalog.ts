import { promises as fs } from "fs";
import path from "path";
import map from "../../../app/page-concept-map.json";
import { humanizeTerm } from "@/lib/sparql";

const ROOT = path.resolve(process.cwd(), "..");
const WIKI_DIR = path.join(ROOT, "wiki");
const EXTRACTIONS_DIR = path.join(ROOT, "extractions");
const SKOS_LEXICON = path.join(WIKI_DIR, "skos-lexicon.ttl");

type PageConceptMap = Record<string, { primaryConcepts?: string[]; secondaryConcepts?: string[] }>;

type SkosConcept = {
  slug: string;
  iri: string;
  prefLabel: string;
  altLabels: string[];
  definition?: string;
};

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
      const evidenceRole = content.match(/cel:evidenceRole\s+"([^"]+)"@en/)?.[1] ?? "";
      const stat = await fs.stat(path.join(EXTRACTIONS_DIR, file));
      return { id, title, description, date, evidenceRole, updatedAt: stat.mtimeMs };
    })
  );
  return sources.sort((a, b) => b.updatedAt - a.updatedAt);
}

function literalValues(block: string, predicate: string) {
  const escaped = predicate.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = block.match(new RegExp(`${escaped}\\s+([^.;]+(?:,[^.;]+)*)[.;]`));
  if (!match) return [];
  return Array.from(match[1].matchAll(/"([^"]+)"@en/g)).map((m) => m[1]);
}

export async function listSkosConcepts(): Promise<SkosConcept[]> {
  const content = await fs.readFile(SKOS_LEXICON, "utf8");
  const concepts: SkosConcept[] = [];
  for (const block of content.split(/\n(?=kb:[A-Za-z0-9-]+\s+a\s+skos:Concept\s*;)/g)) {
    const slug = block.match(/^kb:([A-Za-z0-9-]+)\s+a\s+skos:Concept\s*;/)?.[1];
    if (!slug) continue;
    const prefLabel = literalValues(block, "skos:prefLabel")[0] ?? humanizeTerm(slug);
    const altLabels = literalValues(block, "skos:altLabel");
    const definition = literalValues(block, "skos:definition")[0];
    concepts.push({ slug, iri: `kb:${slug}`, prefLabel, altLabels, definition });
  }
  return concepts;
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

function scoreConcept(concept: SkosConcept, q: string, pages: Awaited<ReturnType<typeof listWikiPages>>) {
  const pref = concept.prefLabel.toLowerCase();
  const aliases = concept.altLabels.map((label) => label.toLowerCase());
  const titleMatch = pages.find((page) => page.slug === concept.slug);
  if (pref === q) return { score: 100, meta: "Exact primary label" };
  if (pref.includes(q)) return { score: 90, meta: "Primary label" };
  if (aliases.some((alias) => alias === q)) return { score: 80, meta: "Exact search alias" };
  if (aliases.some((alias) => alias.includes(q))) return { score: 70, meta: "Search alias" };
  if (titleMatch?.title.toLowerCase().includes(q)) return { score: 60, meta: "Page title" };
  if (concept.definition?.toLowerCase().includes(q)) return { score: 50, meta: "Definition" };
  if (concept.slug.includes(q)) return { score: 40, meta: "Identifier" };
  return { score: 0, meta: "" };
}

export async function searchCatalog(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [] as SearchResult[];

  const [pages, sources, concepts] = await Promise.all([listWikiPages(), listExtractionSources(), listSkosConcepts()]);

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

  const conceptResults: SearchResult[] = concepts
    .map((concept) => ({ concept, ...scoreConcept(concept, q, pages) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.concept.prefLabel.localeCompare(b.concept.prefLabel))
    .slice(0, 8)
    .map(({ concept, meta }) => ({
      type: "concept" as const,
      slug: concept.slug,
      href: `/concepts/${concept.slug}`,
      title: concept.prefLabel,
      snippet: concept.definition,
      meta: `${meta} • ${concept.iri}`,
    }));

  const sourceResults: SearchResult[] = sources
    .filter((source) => [source.id, source.title, source.description].some((v) => v.toLowerCase().includes(q)))
    .slice(0, 8)
    .map((source) => ({
      type: "source",
      slug: source.id.replace(/^paper-/, ""),
      href: `/sources/${source.id}`,
      title: source.title,
      snippet: source.description,
      meta: [source.evidenceRole, source.date || source.id].filter(Boolean).join(" • "),
    }));

  return [...conceptResults, ...pageResults, ...sourceResults].slice(0, 18);
}
