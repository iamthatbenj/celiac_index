import { promises as fs } from "fs";
import path from "path";

const ROOT = path.resolve(process.cwd(), "..");
const WIKI_DIR = path.join(ROOT, "wiki");

export async function getWikiPage(slug: string) {
  const filePath = path.join(WIKI_DIR, `${slug}.md`);
  const content = await fs.readFile(filePath, "utf8");
  return { slug, content };
}
