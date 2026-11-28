import { promises as fs } from "fs";
import path from "path";
import { humanizeTerm } from "@/lib/sparql";
import { INTERNAL_WIKI_PAGES } from "@/lib/catalog";

const ROOT = path.resolve(process.cwd(), "..");
const WIKI_DIR = path.join(ROOT, "wiki");
const SAFE_SLUG_PATTERN = /^[a-z0-9][a-z0-9_-]*$/i;

export type PageHeading = {
  id: string;
  text: string;
};

export function slugifyAnchor(text: string) {
  return text
    .replace(/\\\|/g, "|")
    .trim()
    .toLowerCase()
    .replace(/[()\[\].,:/]+/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function cleanHeadingMarkdown(raw: string) {
  return raw
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`~]/g, "")
    .trim();
}

export function extractHeadings(body: string): PageHeading[] {
  const headings: PageHeading[] = [];
  let inCodeFence = false;

  for (const line of body.split("\n")) {
    if (line.trim().startsWith("```")) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;
    const match = line.match(/^##\s+(.+)$/);
    if (!match) continue;
    const text = cleanHeadingMarkdown(match[1]);
    if (!text) continue;
    headings.push({ id: slugifyAnchor(text), text });
  }

  return headings;
}

export async function getWikiPage(slug: string) {
  if (!SAFE_SLUG_PATTERN.test(slug) || INTERNAL_WIKI_PAGES.has(slug)) {
    throw new Error(`Wiki page not available: ${slug}`);
  }
  const filePath = path.join(WIKI_DIR, `${slug}.md`);
  const content = await fs.readFile(filePath, "utf8");
  const title = content.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? humanizeTerm(slug);
  const body = content.replace(/^#\s+.+\n+/, "");
  return { slug, title, content, body, headings: extractHeadings(body) };
}

export async function getWikiPageTitle(slug: string) {
  const { title } = await getWikiPage(slug);
  return title;
}
