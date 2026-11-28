import { promises as fs } from "fs";
import path from "path";
import { humanizeTerm } from "@/lib/sparql";

const ROOT = path.resolve(process.cwd(), "..");
const WIKI_DIR = path.join(ROOT, "wiki");

export async function getWikiPage(slug: string) {
  const filePath = path.join(WIKI_DIR, `${slug}.md`);
  const content = await fs.readFile(filePath, "utf8");
  const title = content.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? humanizeTerm(slug);
  const body = content.replace(/^#\s+.+\n+/, "");
  return { slug, title, content, body };
}

export async function getWikiPageTitle(slug: string) {
  const { title } = await getWikiPage(slug);
  return title;
}
