import { notFound } from "next/navigation";
import { Layout } from "@/components/Layout";
import { MarkdownPage } from "@/components/MarkdownPage";
import { ConceptSidebar } from "@/components/ConceptSidebar";
import { MiniGraph } from "@/components/MiniGraph";
import { getWikiPage } from "@/lib/pages";
import { getPageConceptEntry } from "@/lib/pageConceptMap";
import { getConceptContext, getConceptSources, getConceptSummary, getNeighborhoodEdges } from "@/lib/concepts";
import { sitePath } from "@/lib/sitePath";

export default async function WikiPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const page = await getWikiPage(slug);
    const map = await getPageConceptEntry(slug);
    const primary = map?.primaryConcepts?.[0]?.replace(/^kb:/, "") ?? slug;
    const [summary, rows, sources, edges] = await Promise.all([
      getConceptSummary(primary),
      getConceptContext(primary),
      getConceptSources(primary),
      getNeighborhoodEdges(primary),
    ]);

    return (
      <Layout
        aside={
          <>
            <ConceptSidebar title={summary.label} summary={summary.definition} rows={rows} sources={sources} />
            <MiniGraph conceptSlug={primary} conceptLabel={summary.label} edges={edges} />
          </>
        }
      >
        <a className="tag" href={sitePath("/")} style={{ display: "inline-flex", marginBottom: "1rem" }}>← Home</a>
        <div className="kicker">Wiki page</div>
        <h1 className="title">{summary.label}</h1>
        <div className="card">
          <div className="kicker">How to read this page</div>
          <p>Start with the article narrative. Use the right sidebar to jump from prose into concept context, nearby graph relationships, and source provenance.</p>
        </div>
        <MarkdownPage content={page.content.replace(/^#\s+.+\n+/, "")} />
      </Layout>
    );
  } catch {
    notFound();
  }
}
